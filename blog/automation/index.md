---
date: 2026-12-19
summary: 'How EiN acts on its own. A rule is a graph of nodes in a YAML file. Readings, presses, files and the clock feed it, and it runs with the rights of its owner.'
cover: graph@2x.webp
---

# Automation: rules on readings, presses, files and the clock

The [Automation](../../docs/automation/index.md) module makes a house act on its own: a lamp comes on at motion, a plug goes off after half an hour, a scan is filed as soon as it arrives. It is built on the nodes of [the post about the core](../meet-ein/index.md) and the devices of [the first post on devices](https://einhq.eu/blog/devices/). This post starts with the **rule file**. Then it covers what **triggers** a rule, what it **does**, the **service** that runs it, and **virtual devices**.

## A rule is a graph in a file

A rule is called an **automation**. It is a YAML file, `/etc/automations/<name>.yaml`, that names a few **nodes** and wires them together. These nodes belong to the file and are not nodes of the VFS. Each node has a `type` and its settings, and it lists in `to` the nodes that it sends to. A value travels along the wires: a reading, a press, a time, a file's path, true or false.

This is the module's starting point for a motion light. When it is dark, motion switches the lamp on. The lamp goes off five minutes after the motion ends:

```yaml
description: The hall lamp on at motion when it is dark, off five minutes after the motion ends
nodes:
  motion: { type: device, endpoint: hall-sensor/motion, pos: [0, 0], to: [linger] }
  linger:
    type: timer
    off-after: 5m
    pos: [240, 0]
    to: { out: [dark-and-moving], false: [lamp-off] }
  lux: { type: device, endpoint: hall-sensor/illuminance, pos: [0, 140], to: [dark] }
  dark: { type: compare, below: 30, pos: [240, 140], to: [dark-and-moving] }
  dark-and-moving: { type: and, pos: [480, 60], to: { true: [lamp-on] } }
  lamp-on: { type: control, endpoint: hall-lamp/switch-0, value: on, pos: [720, 0] }
  lamp-off: { type: control, endpoint: hall-lamp/switch-0, value: off, pos: [720, 140] }
```

A starting point has **slots** for devices and numbers, and they are filled when the rule is made:

```bash
automation-new hall-light --from motion-light \
  --set motion=hall-sensor/motion --set lamp=hall-lamp/switch-0 \
  --set light-level=hall-sensor/illuminance
```

The **Automations** page, under **System**, shows the same file as cards and wires. While the rule runs, each wire shows the last value that went along it, and a card with a timer says when the timer runs out. The page and the file are two views of one thing: a change made in either one is saved to the file.

![The graph of a motion light. The motion and light sensors are on the left. Then come a timer and a comparison, an and node, and two cards that switch the lamp on and off. Each wire is labelled with its last value.](graph.webp "The motion light running on stand-in devices.")

## Triggers

A rule starts at an **input node**, which is a node with nothing wired into it:

| Node       | It sends                                                          |
| ---------- | ----------------------------------------------------------------- |
| `device`   | Each reading of an endpoint, or each press of a button            |
| `online`   | True when a device comes online, false when it goes               |
| `clock`    | The time: once a day at `at`, or at a set interval with `every`   |
| `between`  | True from one time until another, false outside                   |
| `file`     | The path of each file that comes into a folder                    |
| `event-in` | For an event of EiN, the path of the node that it is about        |
| `button`   | True, when it is pressed in the page or with `automation-trigger` |
| `link-in`  | What another rule sends with a `link-out` of the same name        |

For a **reading crossing a value**, a `device` node is wired into a `compare`: `above: 21`, `below: 30`, `is: on`. A comparison **sends only when its answer changes**. A sensor that reports a hundred readings below 30 switches the lamp once.

For a **button press**, a `device` node has `is: single`, `double` or `long`. A press is an event and not a state, so it never goes back to false by itself.

The **clock** follows both the time of day and the sun. `at`, `from` and `until` take a time such as `07:30`. They also take `sunrise`, `sunset`, `dawn` or `dusk`, and these can have an offset, as in `sunset-30m`. A node that follows the sun says where it is with `location`.

A **file** node waits until nothing has written to the file for two seconds. So if a scan is written in pieces, it is sent only once, when it is whole.

The nodes between the inputs and the actions decide and wait: `and`, `or`, `not` and `switch`; `math` and `aggregate` over several readings; and `delay`, `timer`, `held`, `debounce` and `throttle`.

## Actions

| Node        | It does                                                       |
| ----------- | ------------------------------------------------------------- |
| `control`   | Writes a control, as `echo on > /dev/hall-lamp/switch-0` does |
| `shell`     | Runs a command line                                           |
| `script`    | Runs one of the rule's own scripts                            |
| `event-out` | Raises an event for [pipelines](../meet-ein/index.md)         |
| `link-out`  | Sends the value to another of the owner's rules               |
| `debug`     | Writes the value to the run log                               |

A `control` node does not repeat itself. A lamp that is already on is not told to switch on again:

```ts
if (text !== 'toggle' && current && same(current.value, text)) {
  state.problem = undefined;
  return this.send(node, message, wanted);
}
```

A `shell` node is how a rule reaches the rest of EiN, because its command line can be anything that can be typed in the terminal. The value arrives in `$VALUE`, and `$TOPIC` says where it came from. They are variables and **never part of the line itself**, so what a device says is not run as a command.

## One trigger, step by step

Follow the motion light through a visit to the hall. Step through it, or choose a node:

<figure class="demo" id="rule"><p class="demo-fallback">The light sensor says 12. That is below 30, so the hall counts as dark. When motion starts, the timer says true. The <code>and</code> node now has two true inputs, so it says true, and the lamp is switched on. When the motion ends, the timer starts counting, and nothing else is sent. Five minutes later the timer says false, and the lamp is switched off.</p></figure>

The timer is what makes the light comfortable. If another true value arrives while the timer is counting, it keeps the timer on. So a person who moves now and then keeps the lamp lit.

## How it runs

One **service** of the module, `automation-engine`, runs the rules in EiN's own process. It is not a set of [pipelines](../meet-ein/index.md). A pipeline is work on one node, and a rule listens to many things and remembers what it heard. The two meet at events: `event-in` hears what EiN says, such as a failed pipeline run, and `event-out` raises an event that a pipeline waits for.

The engine reads devices from a **queue** that is bound to every device's routing key:

```ts
/** Every device's readings, presses and coming and going, as core's devices publish them. */
export const AUTOMATIONS_KEYS = ['dev.#'];
```

Events come on a second queue, which is bound only to the events that running rules listen for. A large import raises many events, but a button press does not wait behind them.

A rule **runs as the owner of its file**, with that person's rights and nothing more:

- It hears only the endpoints and files its owner may read.
- It switches only the controls its owner may write.
- Its lines and scripts run as its owner.

The engine checks those rights when it reads the file, and then every minute. If a rule has lost one of them, it is not run, and it says which one. A rule is also not run if someone other than its owner may change its file, because that person could act as the owner.

Members of the `automation` group write rules. Only the administrator raises events, because pipelines run as the administrator.

## When EiN restarts

A rule is often in the middle of something, such as a timer that is counting or a `held` node that is waiting. The engine saves these **deadlines** every few seconds, and continues with them when it starts again. A timer counts from **when the reading came**, not from when the engine received it. So if the motion ended four minutes before a restart, the lamp goes off one minute after the restart.

Before anything runs, each rule is **primed** with the latest readings. Priming sets the state of every node but performs no action, with one exception. If the wait of a `timer` or `held` ran out no more than a minute before the start, that node acts now, and the log says that it is late. If someone switched a lamp on by hand an hour after the motion ended, the lamp stays on.

The engine is careful with what it missed:

- If a reading or press waited in the queue for more than a minute before the start, it updates the rule's state and switches nothing. A press from an hour ago does not toggle a lamp now.
- A deadline more than a minute overdue is dropped. After a long stop, a lamp that should have gone off is left as it is.
- If a time of day passed during the stop, the rule does not make up for it. A file that arrived during the stop is not sent.

## Virtual devices

A **virtual device** is a device with no hardware. A member of the `devices` group makes one, with the module's `virtual` driver. It is under `/dev` with the other devices, and it has two kinds of endpoint:

- **Readings** that are worked out from the readings of other devices: `avg`, `min`, `max`, `sum`, `count`, `any`, `all` or `last`.
- **Controls** that keep what is set on them: a switch, a number, a choice, text, or a press.

```bash
device-create indoors --label Indoors --class sensor --driver virtual \
  --config 'read=temperature=avg hall-sensor/temperature kitchen-sensor/temperature' \
  --config 'set=away=bool; setpoint=number 5..30 0.5 °C'
```

`/dev/indoors/temperature` is now the average of two rooms, and it has its own history. `/dev/indoors/away` is a switch that no hardware reacts to. The last person to leave turns it on, and rules read it like any other device.

The readings are worked out with the rights of the `devices` group and no more. If access to a sensor has been limited to some people, the sensor cannot be a source. So a virtual device never shows anything that its sources would not show.

## Rules for a household

**A porch light from sunset to sunrise.** This takes one `between` node and two controls. The times change during the year:

```yaml
description: The porch lamp on from sunset until sunrise
nodes:
  dark: { type: between, from: sunset, until: sunrise, location: '51.48, 0.00', to: { true: [lamp-on], false: [lamp-off] } }
  lamp-on: { type: control, endpoint: porch-lamp/switch-0, value: on }
  lamp-off: { type: control, endpoint: porch-lamp/switch-0, value: off }
```

**A chime when the camera at the door sees motion.** A camera that supports ONVIF reports `motion` as a reading. A speaker or a screen plays what is written to its `show`:

```yaml
description: A chime on the kitchen speaker when the camera at the door sees motion
nodes:
  motion: { type: device, endpoint: front-door/motion, is: on, to: [chime] }
  chime: { type: shell, run: 'echo /home/helen/chime.wav > /dev/kitchen-speaker/show' }
```

EiN sends no push messages. To tell the household something, a rule uses what is in the house: a speaker, or a [screen](../../docs/devices/index.md#play-on-a-speaker-or-a-screen).

**A plug off after a time.** A `held` node says true once its value has been true for the set time. It starts over if the plug is switched off before then:

```yaml
description: The plug goes off after half an hour on
nodes:
  plug: { type: device, endpoint: iron-plug/switch-0, to: [still-on] }
  still-on: { type: held, for: 30m, to: { true: [off] } }
  off: { type: control, endpoint: iron-plug/switch-0, value: off }
```

Other starting points are a button that toggles a lamp, a heater that is kept between two temperatures, a lamp that goes on at half past six on weekdays, and a folder whose PDFs are moved somewhere else.

## Trying a rule first

`automation-check` runs the latest readings through a rule and says what each node would say now, without switching anything:

```text
$ automation-check hall-light
hall-light has no problems
  hall-sensor/motion: false
  hall-sensor/illuminance: 12
  hall-lamp/switch-0: false
  motion says false
  lux says 12
  dark says true
  dark-and-moving says false
```

The page can do more. The flask in the corner of the graph **simulates** the rule in the browser, with the same engine that EiN runs. In the simulation, the clock can be moved forward by an hour, and readings can be typed in by hand. No device is switched.

Once the rule runs, `automation-status hall-light` says what each node last sent and what it waits for. Each rule has a run log, `/var/logs/automations/<name>`, that keeps 30 days of actions and errors.

## Read more

- [Automations](../../docs/automation/automations.md): every node and its settings.
- [Virtual devices](../../docs/automation/virtual-devices.md).
- [Devices](../../docs/devices/index.md): sensors, plugs, cameras and speakers.
- [module-automation](https://github.com/einhq/module-automation) on GitHub.
