# Automations

An automation makes things happen in the house by itself: a lamp goes on at motion when it is dark
and off a while after, a heater keeps a room between two temperatures while someone is home, a
button toggles a lamp, a line runs at half past six on weekdays, a scan is filed as it lands in a
folder. It is made of **nodes wired together**: inputs that hear devices, the clock, files coming
into a folder and EiN's own events, logic that compares and combines, values worked out from
readings, timers, and actions that switch controls, run command lines and raise events for
pipelines. Each automation
is a YAML file, written by members of the `automation` group, and runs with the rights of the person
whose file it is. This page is for those members. [Automation](index.md) covers installing the
module, [Devices](../guide/devices.md) the devices themselves, and the
[Devices module](../devices/index.md) connecting sensors, plugs, lights and cameras.

## The Automations page

**System → Automations** in the sidebar, for members of the `automation` group, opens the
automation in the whole of the page below its bar. The list of automations is a drawer over its left
edge, each with a dot that says whether it runs (green), is off (grey) or is held back (red, with
why under its name); tap or drag the handle on the drawer's edge to slide it away to the left and
back. **+** beside the list's filter makes one, empty or from a starting point. On a phone the
drawer covers the page, and closes when you pick one.

An automation opens on four tabs, under its name in the bar:

- **Graph**: its nodes as cards wired together, which you drag and zoom as a map (the wheel or
  two fingers, a double tap to zoom in). With no card selected, the panel on the right lists the kinds of node by group,
  each with what it does, and a filter; click one to add it in the middle of what is in view (on a
  phone, **+** in the canvas's corner lists them). Drag a card to move it. Drag from one of a
  card's outputs on its right edge to another card to wire them (while you drag, the inputs it may go
  to light up, and the others dim): `true` is the green output, `false`
  the red one, and a switch has one per case. Each kind of node has a colour of its own, on the band
  behind its card's title. Tap a card to set it up in the panel instead (a drawer on a phone; × goes back to the list): its **Name**, which is what wires and math name it by and its
  key in the YAML (renaming it renames it there too), a **Label** shown on its card instead, and its
  settings, the required ones starred. A button node has **Press**, while the automation runs; a
  script node picks one of the automation's scripts, and the button beside it opens that one on the
  **Scripts** tab. At
  the panel's foot, **About … nodes** says what the kind does, what it sends and what each setting
  means; fold it away and it stays folded. A card that reads or switches a device has the device to
  pick, and under it the device's endpoints (its controls, on a card that switches) with their
  latest values; picking a device picks its first endpoint, and tapping another picks that. Tap a wire and the red bin in the corner, or press Delete, to take it out; the bin at the top right of a node's panel, or Delete on a selected node, asks before the node and its wires go. While the
  automation runs, each wire is labelled at its middle with the last value that went along it and
  how long ago, lit for a moment when one just did; a true wire keeps its last true after its node has
  sent false since. A card says when its timer runs out, and its problems.
- **YAML**: the file itself, to read or change as typed.
- **Scripts**: the automation's own scripts ([Scripts of its own](#scripts-of-its-own)), one at a
  time in an editor, picked at the top. **New script** makes one, starting with a few lines on what
  it is given; each change saves itself a moment after you make it, as the YAML does, and the bin
  deletes the one open.
- **Runs**: what it did, as its [run log](#see-what-automations-did) has it, as it happens.

The bar also says whether it runs, or how many problems it has: tap **3 problems** to read them,
and one of them to pick the card it is about. Each card with a problem has a red border and says
what it is. There is no Save: every change saves itself a moment after you make it, also when it
leaves problems, and an automation with problems is not run until they are gone. The bar says
**Saving…** and then **Saved**; YAML typed in the YAML tab is saved once it is YAML again, and
until then the bar says **Not saved** and why: tap it to try again, or the round arrow beside it to
read the file again, dropping what was not saved. **On** turns the automation on and off. A change
in the graph writes the YAML anew, so comments in the file are lost; one in the YAML tab keeps it
as typed.
Opening an automation's file in **System → Nodes** ([Nodes](../concepts/nodes.md)) opens it here
too.

A module's automation is shown but not changed here, with the module's name in the bar, and only
the administrator turns it on and off.

## Try one out without switching anything

The flask among the buttons in the graph's corner simulates the automation: it runs the graph as it
is in your browser, on the same engine EiN runs, with nothing real behind it. The bar says
**Simulating**, cards can be moved meanwhile but not wired, set or removed, and the panel on the right (at the foot on a
phone) has:

- **A clock** of the simulation's own, which keeps pace with the real one, holds still with the
  pause button, and moves on with **+1 min**, **+10 min**, **+1 h** or **Next timer**, so a timer of
  five minutes need not take five minutes. Clocks and between nodes go off as it passes their times.
  Times are in your browser's time zone, written in your date and time format (Settings → Language).
- **Inputs**, one for each node that starts things: a device node takes a reading of **on** or **off**, or any value
  you type, sent as a reading, or as a **Press** (a button's single or long); an online node is set
  online or offline; a button node is pressed; a clock node is run on to its next time; a link in is
  sent a value; a file node is given a file's name, as if it came into its folder; an event in is
  sent the path of a node, as if its event had come about it.
- **Controls**, what each control the automation writes holds in the simulation.
- **Log**, newest first: each input you fed, each node that sent something and on which
  output, each value a node held back and why (a compare or an and that would send what it sent
  last, a reading a device node does not pass on), and each control it would set, command line it
  would run and link out it would send to, with what its debug nodes say. **What it would do** shows
  only those last.

It starts from the devices' latest readings, which it reads but never writes. A control it sets is
not switched: the simulated device takes the value, as a real one would report it back, and a toggle
flips what it holds. A command line is not run, and sends on an empty value. A link out reaches the
automation's own links in, and no other automation. The wires say what went along them, as while it
runs. The flask again, or the cross at the top of the panel, ends the simulation; nothing of it is
kept.

## A first automation

The hall lamp goes on at motion when it is dark, and off five minutes after the motion ends. On the
Automations page, that is **+**, **Motion light**, then the devices set to yours on the cards. In
the terminal:

```bash
# in EiN's terminal
automation-new hall-light --from motion-light
```

```text
made /etc/automations/hall-light.yaml from motion-light: change its devices to yours
```

The file it makes:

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

Read it along its wires (`to`): the motion sensor's readings go to a timer, which says true at once
and false five minutes after the motion went false. The light sensor's readings go to a compare,
which says true while it is below 30. The `and` is true while both are, and when it becomes true the
lamp is switched on; when the timer says false, it is switched off.

1. Change the devices to yours: `edit /etc/automations/hall-light.yaml`
   ([The editor](../shell/editor.md)), then save it with `automation-set`, which checks it first:

   ```bash
   # in EiN's terminal
   automation-set hall-light < /etc/automations/hall-light.yaml
   ```

   An automation that is wrong somewhere is not written, and `automation-set` says which node and
   what is wrong with it. `--draft` writes it anyway, to finish later; it is not run until it is
   right. Text that is not YAML at all is never written.
2. Check it:

   ```bash
   # in EiN's terminal
   automation-check hall-light
   ```

   ```text
   hall-light has no problems
     hall-sensor/motion: false
     hall-sensor/illuminance: 12
     hall-lamp/switch-0: false
     motion says false
     lux says 12
     dark says true
     dark-and-moving says false
   ```

   It runs the latest readings you may read through the automation and says what each node would
   say now, without switching anything.

### A starting point with your devices

A starting point's devices and numbers are its slots, and `--set` gives them yours as it is made, so
there is nothing to change afterwards:

```bash
# in EiN's terminal
automation-new hall-light --from motion-light --set motion=hall-sensor/motion \
  --set lamp=hall-lamp/switch-0 --set light-level=none --description 'The hall lamp on at motion'
```

```text
made /etc/automations/hall-light.yaml from motion-light
```

`none` leaves out a device a starting point can do without: this motion light has no light sensor,
so it goes on at motion at any light. Set like this, the automation is checked first, as
`automation-check` does, and is not made while something is wrong with it: a slot left unset, or an
endpoint you may not read or a control you may not switch. `--dry-run` makes nothing, and prints the
YAML it would write and what is wrong with it. `automation-set --dry-run` checks YAML of your own
the same way, writing nothing.

`automation-check` also names a node left out of the flow: one that sends nowhere though it is no
action, or one nothing sends to though it only acts on what comes in. The engine runs such an
automation as it is, so the check is where you hear of it.

| Starting point  | Slots                                                                                                                                                                           |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `motion-light`  | `motion`, `lamp`, `light-level` (or `none`), `dark-below` (30), `off-after` (5m)                                                                                                |
| `button-toggle` | `button`, `lamp`, `press`: `single`, `double` or `long`, or `none` for every press (single)                                                                                     |
| `heater`        | `temperature`, `heater`, `on-below` (19) and `off-above` (21), one of them `none` to only switch it off or only on, `away`: a switch that is on while no one is home, or `none` |
| `morning`       | `lamp`, `at` (06:30), `days`: `weekdays`, `weekends` or some of `mon,tue,…`, or `none` for every day (weekdays), `value` written to the lamp (on)                               |
| `dusk-to-dawn`  | `lamp`, `location` as `<latitude>, <longitude>`, `from` (sunset), `until` (sunrise)                                                                                             |
| `inbox`         | `folder` watched, `match` (`*.pdf`, or `none` for every file), `to`: the folder each file is moved to                                                                           |

A device is given as `<device>/<endpoint>`, as `device-show <device>` lists them, and a number or a
time in parentheses is what the slot holds when it is not set.

The automation engine reads the folder again within a second of a change, so the automation works
from the moment it is saved. `automations` lists them all, and `automation-status hall-light` says
what each of its nodes last sent while it runs.

## Where automations are

- Each automation is a file `/etc/automations/<name>.yaml`, called by its name: `hall-light`.
  `automation-new` makes one, empty or from a starting point, with its devices set or not
  (`automation-new --examples` lists them), on the database, so it is backed up with everything
  else.
- Only members of the `automation` group see the folder and write in it. The administrator adds
  someone with `group-add-member automation helen`, or in **Settings → Groups**.
- `automation-disable hall-light` turns one off without removing it, and `automation-enable
  hall-light` on again. To remove one, remove its file: `rm`, or `rm -r` once it has scripts, which
  go with it.
- Its own scripts are under the file itself, as its children: `/etc/automations/<name>.yaml/scripts/`
  ([Scripts of its own](#scripts-of-its-own)). Moving or removing the file takes them with it.
- A module can bring automations of its own. They are under `/etc/automations.d/<module>/`, called
  `<module>/<name>`, run as the administrator, and change only with the module. The administrator
  turns one off with `automation-disable <module>/<name>`.

### Whose automation it is

An automation runs as the owner of its file, with that person's rights and nothing more: Helen's
automation hears only the endpoints Helen may read, switches only what Helen may switch, hears only
of the files Helen may read, and runs its lines and scripts as Helen. One whose owner may not read an endpoint it
listens to, write a control it switches, or read a folder it watches, is not run, and says which: rights are checked when the file is read and every minute
after, so taking a device from someone stops their automations that use it. Copying someone's
automation into a file of your own makes it yours.

A file that others than its owner may change, by its mode or by an entry on its access list, is not
run, since whoever could change it could act as its owner. `automation-new` makes the file yours
alone; after a `chmod` or a `access-set` that let others write it, `chmod 755` and removing the entry
are the way out. The same goes for its scripts and their folder: each must be the owner's, and no
one else's to change.

When an account or a group [gets a new name](../admin/accounts.md#username), its home moves, and the
paths under it in everyone's automations (`folder`, `under`, and what an event out is about) are set to
the new one; the rest of the file, comments too, stays as it is. A shell line, any
other setting and a script are the owner's own text: whoever renames is told which still name the old
home, for the owner to change. `~` in a line is the owner's home whatever it is called. If a home was
renamed before EiN did this, the administrator runs `renamed-automation user helen helen.okafor` (or
`group`) with the old name and the new one, which also lists what is left.

The same paths follow any other folder that is moved, such as one in an album that gets a new name, within half a
minute. A path that still leads somewhere is left as it is, and so is that of a folder in the trash. If you move a
watched folder aside to start an empty one, make the new one at once: after a few seconds the automation
has followed the old folder, and you set it again. Which
shell lines and scripts still name the old path is in the log of the `path-follower` service,
`/var/logs/services/path-follower/stdout.log`. For a folder moved before EiN did this, the
administrator runs `moved-automation` with the old path and the new one, which lists them too.

What an automation's nodes say, in `automation-status <name>` and its run log, is for its owner (and
whoever may change its file) to see: it holds the readings the owner may read.

## What an automation says

| Key           | What it is                                                          | Needed |
| ------------- | ------------------------------------------------------------------- | ------ |
| `description` | A sentence for people, which `automations` shows                    | No     |
| `enabled`     | `false` to keep it from running; `automation-disable` does the same | No     |
| `nodes`       | The nodes, each under an id of its own                              | Yes    |

Each node has:

| Key     | What it is                                                                                                                                                                                                                                            |
| ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `type`  | Its kind, below                                                                                                                                                                                                                                       |
| `to`    | The nodes it sends to: a list, such as `to: [lamp-on]`. A node that says true or false also sends on `true` and `false` alone: `to: {true: [lamp-on], false: [lamp-off]}`; a list sends both. A switch sends on each of its cases and `else`, by name |
| `label` | A name for people, beside its id                                                                                                                                                                                                                      |
| `pos`   | Where it is drawn, `[x, y]`                                                                                                                                                                                                                           |

and the settings of its kind. An id is letters, digits, `-` and `_`. A node has one input, and any
number of nodes may be wired into it. The wires may not go round in a circle.

A device's endpoint is written `<device>/<endpoint>`, as the device's **Info** tab and `device-show`
name it: `hall-sensor/temperature`, `hall-plug/switch-0`. A time is a number and `s`, `m`, `h` or
`d`: `30s`, `10m`, `1.5h`, `1d`.

### Messages, and true and false

What goes along a wire is a value: a reading, a word such as `single` for a press, `on` or `off`, a
number. A node that asks whether something is true reads `on`, `true`, `yes`, `open`, a number other
than 0 and any other word as true, and `off`, `false`, `no`, `closed`, `0` and nothing as false.

A node that says true or false (`online`, `compare`, `and`, `or`, `not`, `timer`, `held`,
`between`) sends only when what it says changes, so a stream of readings that keep it true does not
switch the lamp again and again. `every: true` on such a node sends each time. `and` and `or` read
the latest value of each node wired into them; one that has sent nothing yet counts as false.

### The nodes

**Inputs**, which nothing is wired into:

| Type       | Settings                                         | It sends                                                                                                                                                                         |
| ---------- | ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `device`   | `endpoint`; `is`                                 | Each reading of the endpoint, or each press of a button. With `is: single`, only that value or kind of press (a Shelly's are `single`, `double`, `triple` and `long`)            |
| `online`   | `device`                                         | True when the device comes online, false when it goes                                                                                                                            |
| `clock`    | `at: '07:30'` and `days`, or `every`; `location` | The time, once a day at `at` in the system's time zone (on `days`: `weekdays`, `weekends` or `[mon, wed, fri]`), or each time `every` (a minute or more) has passed on the clock |
| `between`  | `from`, `until`, `days`; `location`              | True from `from` until `until`, false outside it: `from: '22:00'`, `until: '06:30'` goes over midnight                                                                           |
| `button`   | `value`                                          | `true`, or its `value`, when it is pressed with `automation-trigger <name> <node>`                                                                                               |
| `link-in`  | `name`                                           | What a `link-out` of the same name sends, from any automation of the same owner                                                                                                  |
| `file`     | `folder`; `match`, `changes`                     | The path of each file that comes into `folder` ([A file in a folder](#a-file-in-a-folder))                                                                                       |
| `event-in` | `event`; `under`, `with`                         | The path of the node each event of that type is about ([EiN's events](#eins-events))                                                                                             |

A `clock`'s `at` and a `between`'s `from` and `until` may follow the sun: `sunrise`, `sunset`,
`dawn` or `dusk`, with an offset such as `sunset-30m` or `sunrise+1h`. Dawn and dusk are when the sun
is 6° below the horizon (civil twilight), the light a lamp is first or last needed by. The node then
takes `location`, its latitude and longitude, `location: '59.33, 18.07'`: each node says where its
sun is, so an automation for the summer house reckons with the summer house's. In the node's panel,
the button beside Location takes the position of the device you edit on, where the browser gives it
(over HTTPS). Where the sun does not set that day, as at midsummer far north, a clock at sunset does
not go off and a `between` from sunset until sunrise stays false; where it does not rise, the other
way round.

**Logic**:

| Type      | Settings                      | It sends                                                                                                                                 |
| --------- | ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `compare` | `is`, `not`, `above`, `below` | Whether the value meets all that are given: `below: 30`, `is: on`, `above: 18` with `below: 23`                                          |
| `and`     |                               | True while everything wired into it is true                                                                                              |
| `or`      |                               | True while anything wired into it is true                                                                                                |
| `not`     |                               | True when the value is false                                                                                                             |
| `switch`  | `cases`                       | The value, on the first case it meets, else on `else`: `cases: {cold: {below: 18}, warm: {above: 23}}` sends on `cold`, `warm` or `else` |

**Values**:

| Type        | Settings                                                        | It sends                                                                                                                             |
| ----------- | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `math`      | `expression`                                                    | A value worked out from the value and the nodes wired in ([Expressions](#expressions))                                               |
| `aggregate` | `fn`: `avg`, `min`, `max`, `sum`, `count`, `any`, `all`, `last` | The average, least, most or sum of the latest values of the nodes wired in, how many are true, whether any or all are, or the newest |
| `set`       | `value`                                                         | Its own value instead of the one that came: a word, a number, or text with `${value}` in it, as `'the hall is ${value} °C'`          |

**Time**:

| Type       | Settings    | It sends                                                                                                                                              |
| ---------- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `delay`    | `for`       | Each value on, `for` later                                                                                                                            |
| `timer`    | `off-after` | True at once when a true value comes, false `off-after` after the value went false, or after the last press. Another true value meanwhile holds it on |
| `held`     | `for`       | True once the value has been true for `for`, false as soon as it is not                                                                               |
| `debounce` | `for`       | The last value, once none has come for `for`                                                                                                          |
| `throttle` | `for`       | At most one value in `for`, and the newest at its end                                                                                                 |

**Actions**:

| Type        | Settings                       | It does                                                                                                                                                                                                                                                                              |
| ----------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `control`   | `endpoint`; `value`            | Writes the control, as `echo on > /dev/hall-lamp/switch-0` does: its `value` (`on`, `off`, `toggle`, a number), or else the value that came, true as `on` and false as `off`. A control that already has the value is not written again; `toggle` always is. Then sends the value on |
| `shell`     | `run`; `outputs`; `timeout`    | Runs the command line as the automation's owner ([Lines](#lines)) and sends what it printed on: each `name=value` line on the output of that name in `outputs`, the rest on `out`                                                                                                    |
| `script`    | `script`; `outputs`; `timeout` | Runs one of the automation's own scripts as its owner, as a shell node runs a line ([Scripts of its own](#scripts-of-its-own))                                                                                                                                                       |
| `link-out`  | `name`                         | Sends the value to every `link-in` of that name in the owner's automations                                                                                                                                                                                                           |
| `event-out` | `event`; `subject`             | Raises an event for pipelines, about the node at `subject`, or at the value that came ([EiN's events](#eins-events)); the administrator's automations only. Then sends the path on                                                                                                   |
| `debug`     |                                | Writes the value to the run log                                                                                                                                                                                                                                                      |

### Expressions

A `math` node works out a value: `value * 1.8 + 32`, `round(value, 1)`, `outdoor - indoor`,
`value > 25 ? 'warm' : 'cool'`.

- `value` is the value that came, `topic` where it came from (`hall-sensor/temperature`), and each
  node wired in is its latest value under its id, with `-` written `_`: a node `outdoor-temp` is
  `outdoor_temp`. The node waits until every one it reads has sent something.
- Numbers, `'text'`, `true`, `false`, `on`, `off`; `+ - * / %` (`+` also joins text); `== != < <= >
  > =`(`==`reads`on`as true, as a compare's`is`does);`and`,`or`,`not`(or`&& || !`);`a ? b : c`.
- `round(x)` or `round(x, digits)`, `floor`, `ceil`, `abs`, `min`, `max`, `avg`, `sum`, and
  `clamp(x, low, high)`.

### Lines

A `shell` node runs any command line you could type in EiN's terminal, as the automation's owner:
`todo-add` to put something on a list, a script on the PATH that several automations share,
`echo on > /dev/heater-plug/switch-0`. Commands print text, as in the terminal.

- The value that came is `$VALUE` and where it came from `$TOPIC`. Each node wired into it is
  there too, with its latest value under its id, `-` written `_`, as in [math](#expressions): a node
  `set-point` is `$set_point`, empty until it has sent something. None of them ever becomes part of
  the line itself, so a device can say anything without running anything. A node wired in must be
  named so that it can be a variable: beginning with a letter, and not all in capitals, which are the
  environment's (`PATH`).
- What the line prints is the value the node sends on `out`, a number when it prints one. Name
  outputs of its own under `outputs`, such as `outputs: [heat, note]`, and each line it prints as
  `heat=on` sends `on` on `heat`, which you wire like any other output; what else it printed still
  goes on `out` once it is done.
- A line that fails or runs longer than its `timeout` (30 s unless set) sends nothing, and its node
  and the run log say why.

### Scripts of its own

A script that belongs to one automation is kept under its file, as one of its children:
`/etc/automations/heating.yaml/scripts/check.sh`. Only that automation picks it, and it goes, moves
and is backed up with the file. Make and edit them on the automation's **Scripts** tab. A `script`
node runs one by its name, as the automation's owner, given what a shell node is given and answering
the same way:

```yaml
nodes:
  indoor: { type: device, endpoint: hall-sensor/temperature, to: [check] }
  away: { type: device, endpoint: house/away, to: [check] }
  check: { type: script, script: check.sh, outputs: [heat, note], to: { heat: [boiler], note: [why] } }
  boiler: { type: control, endpoint: boiler-plug/switch-0 }
  why: { type: debug }
```

```bash
# /etc/automations/heating.yaml/scripts/check.sh
if [ "$away" = on ]; then
  echo heat=off
  echo note=away
elif [ "${indoor%.*}" -lt 20 ]; then
  echo heat=on
  echo "note=indoors $indoor"
else
  echo heat=off
fi
```

The automation is not run while a script it names is missing, while its owner may not read and run
it, or while anyone else may change it or its folder: each must be the owner's, `chmod 755`, with no
one else on its access list who may write. The **Scripts** tab makes them so. A module's automation
has no scripts of its own; it runs the module's commands from shell nodes.

In the terminal, the same is ordinary commands on the file's children:

```bash
mkdir -p -m 755 /etc/automations/heating.yaml/scripts
mknode -t file --tier db -m 755 --as mimetype=text/x-shellscript /etc/automations/heating.yaml/scripts/check.sh
edit /etc/automations/heating.yaml/scripts/check.sh
```

An automation made before scripts could hang under it may need `chmod u+x` on its file first, so
its owner can reach the folder; **New script** does it.

An automation's actions run one after another, each when the one before has ended; another
automation's do not wait for them.

### EiN's events

Besides its devices, EiN says what happens to the things in it as **events**
([Changes and pipelines](../concepts/pipelines.md)): a photo's metadata was read
(`media.metadata.extracted`), its faces were found (`media.faces.completed`), and a pipeline's run
on a file started, ended or failed (`pipeline.instance.started`, `pipeline.instance.completed`,
`pipeline.instance.failed`). An `event-in` node hears them; an `event-out` node raises one of its
own, for a pipeline that waits for it.

```yaml
description: Note each photo in the Wrenfield album whose places pipeline failed
nodes:
  failed:
    type: event-in
    event: pipeline.instance.failed
    under: /archive/albums/Wrenfield_Summer_1987
    with: pipeline=place-upkeep
    to: [note]
  note: { type: shell, run: 'echo "$VALUE" >> ~/failed-places.txt' }
```

- **`event`** names the event. A word may be `*`, any one word, or `#`, any number of words:
  `pipeline.instance.*` is a run starting, ending or failing, and `media.#` every fact about
  media. **`under`** keeps only events about a node in that folder, and **`with`** only those
  whose data says so (`pipeline=place-upkeep`; several pairs separated by spaces); a pipeline's
  events carry its name as `pipeline`.
- It sends the path of the node the event is about, with the event's type as where it came from
  (`$TOPIC` to a line, `topic` to math).
- It hears only events about a node the automation's owner may read: someone else's photo is not
  yours to hear of.
- Events are many while a large import runs. They wait in a queue of their own, so readings and
  presses are not held up behind them, and only while an automation listens for them. As with
  readings, those said more than a minute before the engine starts again move its state and do
  nothing.

An `event-out` node raises its `event` (dotted words, such as `automation.porch.arrived`) about
the node at `subject`, a path, which may hold `${value}` and `${topic}`; without one it is the
value that came, which must be a path. A pipeline that waits for it (`on: automation.porch.arrived`)
runs on that node, and finds the value that came in `$EVENT_VALUE`, where it came from in
`$EVENT_TOPIC` and the automation's name in `$EVENT_AUTOMATION`. Since pipelines run as the
administrator, only the administrator raises events: another's automation with an `event-out` is
not run, and says so. An event an automation raises reaches pipelines, never another automation,
so two cannot set each other off for ever.

### Over a restart

Timers count from when a reading came, not from when the engine heard it, and what an automation
waits for is kept when the engine stops. So a lamp whose motion ended four minutes before EiN
restarted still goes off five minutes after the motion ended, when EiN is up again by then, and a
lamp someone switched on by hand an hour after the motion ended is left on.

A wait that runs out while the engine is stopped is carried out as the engine starts again, when it
came due no more than a minute before, and the automation's log says it is late. So a lamp whose five
minutes ran out while EiN restarted goes off a little late. One that came due longer ago is dropped,
and switches nothing: after a long stop that lamp stays on until the next motion has ended.

A `timer` or `held` goes by what the device said last. With motion again while the engine was
stopped, the lamp stays on; when that motion has ended too, its five minutes count from then. What was
said before the wait began does not shorten it: a lamp kept on by a press after the motion ended goes
off five minutes after the press.

A `held` waits from when what it is told first became true. A freezer that has been too warm since
before EiN restarted is warned of when its time is up, whatever temperatures it has reported since,
as long as each was too warm; once one was not, the wait starts anew.

A sensor that repeats itself starts nothing again. When what comes before a `delay`, `debounce` or
`timer` says no more than it had said before EiN restarted, what had been done is not done a second
time, and a wait that was going on ends when it would have. A restart does not make a node that
sends only changes, such as `compare`, forget what it last sent.

A `throttle` still knows when it last sent, so a restart makes it send neither sooner nor later. The
nodes after one that waits (`delay`, `debounce`, `throttle`, `timer`, `held`) still know what it last
sent: an `and` goes by that until something new comes.

Readings and presses that come while the engine is stopped wait in its queue. Those said within the
minute before it starts again do what they would have done: motion that began during a restart
switches the lamp on. Older ones bring the automations up to date but switch nothing: a press from an
hour ago does not toggle a lamp now. A time of day that passed meanwhile is not caught up, and a file
that came into a folder meanwhile is not sent.

### When you change one

A change takes effect as soon as it is saved, and what the automation waits for goes on: a lamp due to
go off in two minutes still does. A `held` that has sent does not send again because you changed the
lamp or the line after it, or its `for`: you are not warned twice of the same open door. Nor does a
`delay`, `debounce` or `timer` run again when what comes before it has nothing new to say. Given
another time to wait while they still do, these four count the new one from when the wait began, and
one that is over by then ends at once. A `throttle` counts from when it last sent, also when you give it
another sensor.

A `held` that is told something else after the change, because you picked another sensor, set another
limit or changed the wires before it, waits anew.

A `timer` that is told something else waits on for the time it had left, unless what you changed now
says true, a new sensor that sees motion say: then the wait ends, also one a press began, and the lamp
stays on until the timer is told false again and has waited its time. It is the same with a
`delay`, `debounce` or `throttle` between the sensor and the timer, once the sensor has said true for
long enough to be sent on.

The same goes for one that changed while the engine was stopped, as a module's can when the module is
updated: what it waited for and had sent is judged by the change as the engine starts again.

Turning an automation off forgets what it waited for and had sent, and so does removing it or
leaving it with something wrong, whether the engine runs then or not. Turned on again, it starts
anew from what its devices said last: a `held` on a freezer that is too warm waits from the latest
temperature, and warns again even if it had warned before.

## More examples

### A tour of every kind of node

**automation/tour**, under System → Automations, is the Automation module's own: nine small flows
with every kind of node among them, its YAML commented flow by flow (the YAML tab shows it). Its
devices are invented (`example-…`), so it switches nothing real, and it comes off. Simulate it with
the flask to see each flow work, or start one of your own from it: **+** beside the list, starting
point **Tour of every node**, or `automation-new <name> --from tour`, then set your own devices.

1. A motion light: device, compare, not, and, timer, control.
2. A button: a device's **Only when it is**, a button node, set, and a control that writes the value
   that came.
3. Temperature bands: debounce, math, debug, switch.
4. An average indoors, shared: aggregate, throttle, link out.
5. What the link brings: link in, held, or, shell.
6. The clock: clock, delay, between, online.
7. A file: file.
8. EiN's events: event in, event out. Only the administrator raises events, so take the event out
   from a copy of your own.
9. A script of its own: script, given the shared average and whether anyone is away, and sending
   on `heat` and `note`. The tour has no scripts, so make `heating.sh` on the Scripts tab of a copy
   of your own.

An and, or, math, aggregate, shell or script keeps the latest value from each node wired into it, so wire a
timer's or a compare's **out** into it (true and false both), as the motion light does, not its
true alone: otherwise it holds the last true for ever.

### The heater between two temperatures

```yaml
# automation-new heater --from heater
description: The heater keeps the hall between 19 and 21 °C while someone is home
nodes:
  temperature: { type: device, endpoint: hall-sensor/temperature, to: [cold, warm] }
  cold: { type: compare, below: 19, to: [cold-a-while] }
  cold-a-while: { type: held, for: 10m, to: [heat] }
  away: { type: device, endpoint: indoors/away, to: [home] }
  home: { type: not, to: [heat] }
  heat: { type: and, to: { true: [heater-on] } }
  warm: { type: compare, above: 21, to: [warm-a-while] }
  warm-a-while: { type: held, for: 5m, to: { true: [heater-off] } }
  heater-on: { type: control, endpoint: heater-plug/switch-0, value: on }
  heater-off: { type: control, endpoint: heater-plug/switch-0, value: off }
```

The heater goes on once the hall has been below 19 °C for ten minutes and nobody is away, and off
once it has been above 21 °C for five. `indoors/away` is a switch of a
[virtual device](virtual-devices.md), which whoever leaves last turns on.

### A button toggles a lamp

```yaml
# automation-new porch --from button-toggle
description: A press of the porch button switches the hall lamp on or off
nodes:
  press: { type: device, endpoint: porch-button/input-0, is: single, to: [toggle] }
  try-it: { type: button, label: Try it, to: [toggle] }
  toggle: { type: control, endpoint: hall-lamp/switch-0, value: toggle }
```

`automation-trigger porch try-it` presses the `button` node, to try the automation without the
real button.

### Half past six on weekdays

```yaml
# automation-new morning --from morning
description: The hall lamp on at half past six on weekdays
nodes:
  morning: { type: clock, at: '06:30', days: weekdays, to: [lamp-on, note] }
  lamp-on: { type: control, endpoint: hall-lamp/switch-0, value: on }
  note: { type: shell, run: 'echo "morning at $VALUE"', to: [shown] }
  shown: { type: debug }
```

Half past six is in the system's time zone (`TZ` in `~/ein/.env`,
[Installing in detail](../admin/install.md#env)). Write a time in quotes.

### A file in a folder

```yaml
# automation-new inbox --from inbox
description: Each PDF scanned into the inbox is moved to the documents folder
nodes:
  scan: { type: file, folder: /home/anna/inbox, match: '*.pdf', to: [file-it] }
  file-it: { type: shell, run: 'mv "$VALUE" /home/anna/documents/ && echo "filed $VALUE"', to: [shown] }
  shown: { type: debug }
```

Set your own folders: a scanner that saves to `/home/helen/inbox` over [SFTP](../shell/ssh-sftp.md),
say, and `/home/helen/documents`. A `file` node sends the whole path of each file that comes into
its `folder`, made there or moved in, as `$VALUE` to a line, and the folder as `$TOPIC`:

- once the file is written in full, two seconds after the last write to it, so a file written in
  pieces is sent once. A file that stays empty is not sent, nor one removed or renamed before then;
  a file written under a name of its own and then renamed, as some scanners do, is sent by its new
  name.
- only the files directly in the folder, not those in folders under it.
- only those whose names match `match` when it is set: `*` is any text and `?` one character, and
  upper and lower case are alike, so `*.pdf` takes `Scan.PDF` too.
- with `changes: true`, also each time a file already there is written again.

The automation's owner must be allowed to read the folder, and hears only of the files in it they
may read: one the administrator puts there that only the administrator may read is not sent.

### From sunset to sunrise

```yaml
# automation-new porch-light --from dusk-to-dawn
description: The porch lamp on from sunset until sunrise
nodes:
  dark: { type: between, from: sunset, until: sunrise, location: '59.33, 18.07', to: { true: [lamp-on], false: [lamp-off] } }
  lamp-on: { type: control, endpoint: porch-lamp/switch-0, value: on }
  lamp-off: { type: control, endpoint: porch-lamp/switch-0, value: off }
```

Set `location` to where the lamp is. `from: dusk`, `until: dawn` keeps it off through the twilight.

## See what automations did

```bash
# in EiN's terminal
automations                       # each, whose it is, whether it runs, and why not
automation-status hall-light      # what each node last sent, and what it waits for
log-read /var/logs/automations/hall-light --since 1d
```

An automation's run log, `/var/logs/automations/<name>`, keeps 30 days of its actions, the errors
of those that failed, what its `debug` nodes were sent, and its clock firings, one JSON line each:

```text
2026-11-09T06:30:00.512Z	{"node":"lamp-on","kind":"action","text":"on > hall-lamp/switch-0","at":"2026-11-09T06:30:00.510Z"}
```

Only its owner and the administrator read it. `automation-status` sums the engine up in a line,
`4 running, 41 actions`, with a `not run:` line under it for each automation the engine holds back,
and the `automation-engine` service's line on the Status page's **Services** tab says the same
([Check that the engine runs](index.md#check-that-the-engine-runs)).

## When an automation does not run

| What you see                                                              | What it means                                                                                                                     | What to do                                                          |
| ------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| `others than its owner may change it, so it is not run`                   | The file can be changed by the group, by anyone, or by someone on its access list                                                 | `chmod 755` the file, and take the others off its access list       |
| `it has no script check.sh`                                               | A script node names a script the automation does not have                                                                         | Make it on the Scripts tab, or pick another                         |
| `its owner may not run the script check.sh`                               | The script, its folder or the automation's file is not open to its owner                                                          | `chmod 755` the script and its folder, `chmod u+x` the file         |
| `others than its owner may change the script check.sh`                    | The script or its folder is someone else's, or others may write it                                                                | `chmod 755` both, `chown` them to the owner, take others off        |
| `<node>: AWAY is wired in, but $AWAY would be the environment's`          | A node wired into a shell or script has a name a variable cannot have                                                             | Rename that node with small letters, beginning with a letter        |
| `its owner may not read hall-sensor/motion, or there is no such endpoint` | The endpoint is misspelt, gone, or not the owner's to read                                                                        | Correct it with `device-show`, or ask whoever shares the device     |
| `its owner may not read the folder /home/helen/inbox, or there is none`   | The folder is misspelt, gone, or not the owner's to read                                                                          | Correct the path, or have its owner share it (`access-set`)         |
| `its owner may not write hall-lamp/switch-0, or there is no such control` | The control is misspelt, or narrowed to others ([Keep a switch to some people](../admin/devices.md#keep-a-switch-to-some-people)) | Correct it, or have someone who may switch it own the automation    |
| `<node>: endpoint is needed: endpoint`                                    | A setting the node's kind needs is missing                                                                                        | Add it; [The nodes](#the-nodes) lists each kind's                   |
| `<node>: above: a device node does not read this`                         | A setting is misspelt, or one another kind takes                                                                                  | Use the settings in [The nodes](#the-nodes)                         |
| `<node>: to names lamp, which is no node`                                 | A wire goes to an id that is not there                                                                                            | Correct the id                                                      |
| `its wires go round in a circle: a → b → a`                               | A node's messages would come back to it                                                                                           | Take a wire out                                                     |
| `<node>: at takes a time of day such as "07:30"`                          | The time is not in quotes, or not a time                                                                                          | Write `at: '06:30'`                                                 |
| `<node>: at follows the sun, so it needs a location`                      | A time is `sunrise`, `sunset`, `dawn` or `dusk`, and the node does not say where                                                  | Add `location: '<latitude>, <longitude>'` to the node               |
| `it is not YAML: …`                                                       | The file does not read as YAML, often a missing space after a `:` or an unclosed `{`                                              | Correct it where the message says                                   |
| A node's status says `waits for outdoor`                                  | A `math` node reads a node that has sent nothing yet                                                                              | Nothing: it works out its value once that node sends                |
| It runs, but nothing happens when the value changes                       | A node that says true or false sends only when that changes; the lamp may already be what it would be                             | `automation-check` and `automation-status` show what each node says |
| A line's error says `Access denied for operation …`                       | The owner may not do what the line does                                                                                           | Have someone who may write the automation, or ask the administrator |
| `automations` cannot read `/etc/automations`                              | You are not in the `automation` group, or were added since you signed in                                                          | Ask the administrator to add you, then sign in again                |
