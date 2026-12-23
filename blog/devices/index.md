---
date: 2026-12-18
summary: 'How EiN talks to sensors, plugs, screens and cameras: a device is a node, a driver turns its language into readings, and a sidecar runs the broker.'
cover: devices@2x.webp
---

# Devices: drivers, device nodes and the sidecar

EiN is also a household's hub for sensors, plugs, lights, speakers, screens and cameras. Core keeps each of them as **nodes under `/dev`**, and the [Devices](../../docs/devices/index.md) module teaches EiN to talk to them. This post starts with the nodes. Then it covers the **drivers** that fill them, the **sidecar** container beside EiN, the history that is kept, and camera video. It is the first post on devices, and builds on [the post about the core](../meet-ein/index.md): nodes, types, registries and the shell.

## A device is a folder

A device is something outside EiN that reports, or can be told what to do. It is a node of the type `device`, directly under `/dev`, and the nodes in it are its **endpoints**:

```text
/dev/
├── greenhouse/             found by the ha-discovery driver
│   ├── temperature         a log of readings, in °C
│   ├── humidity            a log of readings, in %
│   └── fan                 a control: on or off
└── kettle-plug/            found by the shelly driver
    ├── switch-0            a control: the relay
    ├── switch-0-power      a log of readings, in W
    └── switch-0-energy     a log of readings, in Wh
```

The device node holds no values. Its attributes say what it is: a label, a class such as `plug` or `sensor`, the driver, and whether it is online. The endpoints hold the values. There are four types of endpoint:

| Type      | What it is                   | Reading it gives               | Writing it                                  |
| --------- | ---------------------------- | ------------------------------ | ------------------------------------------- |
| `log`     | A series of values or events | Each value with its time       | Appends an entry                            |
| `track`   | A series of positions        | Each position with its time    | Appends a fix                               |
| `control` | Something that can be set    | The states the device reported | Checked, then sent to the device            |
| `stream`  | Live bytes: a camera's video | The bytes as they arrive       | Only its driver writes, and nothing is kept |

Each endpoint is an ordinary node, with an owner, a group, mode bits and attributes. Its attributes give its `unit`, what it measures (`deviceClass`), and how long its entries are kept (`retention`).

![The Devices page with two cards, greenhouse and kettle-plug, each with its main reading, its class and its number of endpoints.](devices.webp "Two stand-in devices, announced on the broker.")

## Controls: writing is asking

In Unix, writing to a file stores what you wrote. A `control` works differently. **A write is not stored.** It is a request, and the VFS passes it to the device's driver. `cat` gives back what **the device then reports**.

A control's **schema** says which values it takes:

```ts
export type ControlSchema =
  | { type: 'bool' }
  | { type: 'number'; min?: number; max?: number; step?: number }
  | { type: 'enum'; options: string[] }
  | { type: 'text'; lines?: true }
  | { type: 'color' }
  | { type: 'momentary' };
```

A value that the schema does not accept never leaves EiN:

```text
$ echo 7 > /dev/greenhouse/fan
Error: greenhouse/fan takes on, off or toggle, not '7'
```

When the schema accepts a value, EiN notes it on the node as `requested`, with who asked and when. The page shows the switch as waiting until the device answers. If the driver refuses the value, the earlier `requested` is put back. The write fails if the driver has not taken the value within 45 seconds.

**Nothing is queued for later.** While the broker is away, a write is refused. A lamp that switches on an hour after you asked would be a surprise.

## Drivers

A **driver** translates between a device's own language and endpoints. Core has drivers for phones, for webhooks and for the machine that EiN runs on. A module brings more:

| Driver                    | What it drives                                                                                            |
| ------------------------- | --------------------------------------------------------------------------------------------------------- |
| `ha-discovery`            | Anything that announces itself over MQTT the way Home Assistant reads it: ESPHome, Zigbee2MQTT and others |
| `shelly`, `shelly-gen1`   | Shelly relays, lights and covers over MQTT                                                                |
| `ipp`, `snmp`, `network`  | A printer's state and ink, a NAS or router's load and volumes, anything that answers                      |
| `cast`, `dlna`, `browser` | Speakers and screens: what to play on them, volume, pause                                                 |
| `http`                    | A web API that answers with JSON: the weather, the price of electricity                                   |
| `rtsp`, `onvif`           | Cameras: their video, pictures, events and turning                                                        |

Zigbee devices reach EiN through a bridge such as Zigbee2MQTT. This works as far as the bridge's announcements match what ESPHome sends. The `ipp`, `snmp`, `cast` and similar drivers need no broker. They **ask the device** on a schedule.

A **service** of the driver's module registers the driver, in EiN's own process. The driver lives as long as the service runs:

```ts
const unregister = devices.registerDriver('weather-json', weatherDriver(cmd, devices));
```

The driver itself is an object. Every hook except the description is optional:

```ts
export type Driver = {
  description: string;
  module?: string;
  config?: DriverConfigField[];
  input?(raw: DriverInput): Promise<DriverAnswer | void>;
  write?(command: DriverWrite): Promise<{ message?: string } | void>;
  forget?(device: string): Promise<void>;
  setup?(device: string): Promise<void>;
};
```

`write` receives a control's value, which has already been checked. `input` receives raw bytes that are written to the device itself. A webhook posts its data this way. When a person makes a device, `setup` gives it its first endpoints.

In the other direction, the driver calls core. `ensureDevice` and `ensureEndpoint` make nodes when they are missing. `append` adds a reading. So a driver for a device that posts JSON is mostly a loop over the fields:

```ts
const value = body[name];
if (typeof value === 'number' && await devices.append(cmd.access, raw.device, name, value)) taken++;
```

[Writing a driver](../../docs/develop/drivers.md) explains that driver step by step, from the service to the tests.

## From an MQTT message to a node

Most home devices speak **MQTT**: they publish to a broker, and subscribe to the topics that they should hear. The `devices-bridge` service holds one connection to it. It hands each message to the drivers, and each driver reads only its own topics.

The `ha-discovery` driver listens for **announcements**. A device publishes a retained message under `homeassistant/`. The message names the device's entities, their units, and the topics that their states and commands use. EiN makes the device and its endpoints from this message. Nothing is entered by hand. You only need to point an ESPHome board at the broker:

```yaml
mqtt:
  broker: 192.0.2.10 # the machine EiN runs on
  username: device
  password: !secret mqtt_password
```

A Shelly sends no announcement of that kind. Its driver reads `<prefix>/status/switch:0` and the other status topics, asks the device what it is, and sends commands as JSON-RPC on `<prefix>/rpc`.

Follow one temperature reading. Step through it, or choose a part:

<figure class="demo" id="reading"><p class="demo-fallback">A sensor publishes 21.4 to its state topic. The broker passes it to the devices-bridge service, where the ha-discovery driver reads it. Core appends it to the log <code>/dev/greenhouse/temperature</code>, and <code>tail -f</code> and the device's page read it there. Core also publishes it on <code>dev.greenhouse.temperature</code>, and a queue that is bound to that key keeps it.</p></figure>

Not every reading is kept. A driver passes everything it hears to EiN, and core decides:

```ts
export const decide = (last: Published | undefined, value: DeviceValue, now: number, minIntervalMs: number): Decision => {
  if (!last) return { publish: 'now' };
  if (last.value === value) return { publish: 'no' };
  if (typeof value !== 'number' || typeof last.value !== 'number') return { publish: 'now' };
  const due = last.at + minIntervalMs;
  return now >= due ? { publish: 'now' } : { publish: 'later', at: due };
};
```

- A value that **repeats** the last one is dropped.
- EiN keeps a number at most once every `minInterval` seconds, which is 10 by default for the module's drivers. A number that comes sooner waits, and only the newest one is kept.
- On and off, words and button presses are kept as they arrive.

So a sensor that reports every second costs about one row every ten seconds while its value changes, and none while the value stays the same.

## Finding devices on the network

EiN also finds a device that is on the network but not yet on the broker. Every two minutes, a **listener** asks the network what is there. It uses mDNS, SSDP and WS-Discovery, which printers, speakers and cameras already use to make themselves known. It does not scan addresses. It hears only what announces itself.

```bash
devices-found                  # what can become a device, and is none yet
devices-adopt a8032ab12345     # point a Shelly at the broker, and restart it
```

When you adopt a Shelly, EiN sets its MQTT settings for you. A printer, a Cast speaker or an SNMP agent becomes a device whose driver asks it directly. For a camera that speaks ONVIF, EiN first asks for the camera's account.

## The sidecar

Some of this does not belong inside EiN. With `--devices`, the installer runs a **sidecar**: one container that runs three programs under a small supervisor.

- **Mosquitto**, the MQTT broker. It does not accept anonymous clients. EiN signs in as `ein`, and the devices sign in as `device`.
- **The listener**, the discovery program described above.
- **go2rtc**, a restreamer. It keeps **one connection to each camera**, no matter how many viewers the camera has.

They run beside EiN for three reasons:

- mDNS and SSDP use **multicast**, and multicast stays on the network where it is sent. The sidecar runs on the machine's own network, but EiN's container has a separate network.
- The devices connect to the broker themselves, so the broker has to be there for them even while EiN is restarting.
- A broker and a restreamer are separate programs, and EiN stays a single TypeScript process.

A restreamer's configuration can name commands to run. So the sidecar allows the restreamer's API to answer only the three paths that EiN uses:

```ts
/** The API paths EiN uses (lib/cameras/restreamer.ts); go2rtc answers any other with 404. */
const RESTREAMER_PATHS = ['/api/streams', '/api/stream.ts', '/api/stream.mp4'];
```

The broker speaks plain MQTT, without TLS. Keep the broker's port and the restreamer's port on the home network, and never forward them on the router. You can also use a broker that you already run. Give EiN its address under **Settings → System → MQTT broker**.

## Readings kept over time

A `log` is a row in PostgreSQL, and its entries are stored in a table that all logs with the same retention share. If the retention is a duration or `forever`, that table is a **TimescaleDB hypertable**, which means that it is split into chunks by time. Old data is removed by dropping whole chunks. Chunks are compressed when their data is kept for 30 days or more.

By default, the module's endpoints keep a year of readings. The page shows a day, a week, a month or a year, and the terminal reads the same data:

```bash
tail -f /dev/greenhouse/temperature
log-read /dev/greenhouse/temperature --since 30d --bucket 1d --field value --agg max
```

Every reading is also published on a **routing key**, `dev.<device>.<endpoint>`. A queue or a log can be bound to keys, so that it keeps a copy of everything that matches:

```bash
# as the administrator
mkqueue -k 'dev.porch-button.#' ~/presses
mklog -k 'dev.*.temperature' -r '90 day' ~/temperatures
```

Only the administrator binds keys, because a queue that is bound to `dev.#` hears every device.

## Cameras: the stream type

A camera's video is too much data to keep as entries. It is a `stream`: **live bytes from one writer to any number of readers**. The bytes are held in memory and nowhere else. A camera made with the `rtsp` driver gets `main.ts` and `main.mp4`. When the camera has a second stream, it also gets a smaller `sub` pair.

```bash
device-create 'Front door' --driver rtsp \
  --config url=rtsp://192.0.2.30:554/main --config user=viewer --config password='…'
```

The driver reads the restreamer **only while someone reads the node**. A new reader starts at the latest keyframe. A reader that falls 8 MiB behind is disconnected, so a slow reader never holds up the others. This means that you can record a camera with a redirect:

```bash
cat /dev/front-door/main.ts > door.ts     # until Ctrl+C
cat /dev/front-door/sub.jpg > door.jpg    # one picture, taken now
```

EiN contacts a camera on the home network only after the administrator has named that network under **Local networks devices are on**. The **Live** tab on the camera's page uses the same nodes. With the [media service](../../docs/ems/index.md) and the Archive, EiN also watches the camera for faces.

## From the shell, and who may

Everything above is files and commands:

```bash
devices                                   # the devices and their main readings
device-show greenhouse                    # each endpoint, with its latest value
cat /dev/greenhouse/temperature           # the readings
echo on > /dev/kettle-plug/switch-0       # switch the relay
echo toggle > /dev/greenhouse/fan
devices --drivers                         # the drivers running now
```

Devices belong to the administrator and the **`devices` group**. The members of this group read and switch them. Nobody else sees them, so a door sensor does not tell everyone when someone came home. A member shares a device with a person or a group. Each control is a separate node, so you can use `chmod` and an access list to keep a heater's switch from some of them, as with any file.

The [Automation](../../docs/automation/index.md) module has the rules that act by themselves on a reading or a press. It reads the same keys and writes the same controls.

## Read more

- [Devices](../../docs/devices/index.md): installing the module, each driver, speakers, screens and cameras.
- [Devices, endpoints and drivers](../../docs/concepts/devices.md): the model in full.
- [Devices and their keys](../../docs/admin/devices.md): sharing, and keys for devices that post over HTTP.
- [Writing a driver](../../docs/develop/drivers.md).
- [module-devices](https://github.com/einhq/module-devices) on GitHub.
