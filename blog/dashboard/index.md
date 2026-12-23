---
date: 2026-12-23
summary: 'A dashboard is a YAML file of cards, and a card is a route that a module offers. How cards are laid out, how a module offers one, and how a wall screen shows them without signing in.'
cover: wall@2x.webp
---

# Dashboard: cards from modules, for a screen on the wall

The [Dashboards](../../docs/dashboard/index.md) module puts **cards** together on a page: the time, a camera, a sensor's reading, a todo list, the next birthdays. A **dashboard** is made to be read from across a room, on a screen where nobody signs in. The module draws some of the cards itself. The others come from whichever modules are installed, and Dashboards does not know any of those modules by name. This post first covers the file that holds a dashboard, and how its cards are laid out. Then it covers what a module writes to offer a card, and how a screen on the wall shows a dashboard.

It is the last of three posts on devices. The first covers [device nodes, drivers and the sidecar](https://einhq.eu/blog/devices/), and the second [automation](https://einhq.eu/blog/automation/). Nodes, routes and modules are explained in [the post about the core](../meet-ein/index.md).

![A dashboard in full screen: a clock, a camera's picture of a porch, a shopping list, a greenhouse's temperature with a line for its last day, birthdays with faces, a picture of a forest path, and two round buttons: Coffee, which is lit, and Porch.](wall.webp "Eight cards from four modules, as a screen on the wall shows them. The devices are stand-ins and the family is the demo archive's.")

## A dashboard is a file

A dashboard is **one YAML file** in `/archive/dashboards`, named by its title. This is the start of the one above, `Kitchen.yaml`:

```yaml
columns: 12
cards:
  - id: ko9n
    card: dashboard.clock
    size: [4, 3]
  - id: 1irq
    card: devices.camera
    size: [5, 5]
    with: { device: porch }
  - id: g2bh
    card: todo.list
    size: [3, 5]
    title: Shopping
    with: { list: /groups/wrenfield/todos/Shopping }
```

Each entry has the card's name as `<module>.<name>`, its size in cells and, in `with`, what it shows. The colour and the description are attributes of the node. Dashboards have no node type and no table of their own. A dashboard is an ordinary file, so it has an owner, a group, mode bits and an access list, and it is shared like any other node.

The dashboard pages change the file with commands, as every page in EiN does. The same commands work in the terminal:

```bash
dashboard-create Kitchen --color device --description 'By the fridge'
dashboard-card-add Kitchen dashboard.clock --size 4x3
dashboard-card-add Kitchen devices.camera --size 5x5 --with device=porch
dashboard-show Kitchen                       # its cards and their ids
```

If someone edits the file by hand, the module reads **what is well-formed in it**. It leaves out a card that it cannot read and reports it, and it shows the rest. An open dashboard listens for changes to its file, so an edit from anywhere shows at once, on the wall too.

## Layout: the first place it fits

The file holds sizes but **no positions**. A card's place in the list decides where it goes. The cards are placed in order, and each one takes the first place where it fits, counting from the top left:

```ts
for (let y = 0;; y++) {
  for (let x = 0; x + w <= columns; x++) {
    if (!free(x, y, w, h)) continue;
    const placement = { x, y, w, h };
    take(placement);
    return placement;
  }
}
```

So a small card fills a gap that an earlier, larger card left. Two cards never overlap, whatever the file says, and nothing needs to be stored when one is removed. This one function does the layout for the page, the full-screen view, the small drawing on the list of dashboards and the commands, so they all agree.

The figure lays out the dashboard above with the same rules. Choose a card and move or resize it:

<figure class="demo" id="layout"><p class="demo-fallback">Eight cards on 12 columns. The clock (4 × 3) takes the top left corner. The camera (5 × 5) goes beside it, and the todo list (3 × 5) goes beside the camera. The reading (4 × 3) no longer fits on the first row, so it goes below the clock.</p></figure>

A dashboard is 6, 8 or 12 columns wide. On a phone it has two. A card takes one of them if it is up to a quarter of the dashboard's width, and both if it is wider. Each card keeps its proportions.

On the page, **Arrange** puts tools on every card: a grip for dragging it, sizes to choose from, its settings and a button that removes it. Dragging the corner makes the card larger or smaller, a cell at a time. Dragging a card changes **its place in the list**. The other cards make room as it passes.

![The Kitchen dashboard while it is being arranged: each card has a dashed outline, a row of four small buttons and a bracket in its corner. An Add card tile comes after the last card.](arrange.webp "Arranging the same dashboard. The corner bracket resizes a card a cell at a time.")

The cards also have two **looks**. Normally they stand apart, with rounded corners. The other look cuts them as **pieces of the hat tiling**, the pattern behind the page's title:

```bash
dashboard-set Kitchen --look hats
```

Each card is then the piece of the tiling that covers its cells. Two cards that meet share one jagged line, and the outer cards run to the edges of the page or the wall. The layout is the same, because only the outline of the cards changes. While the dashboard is being arranged, its cards stand apart again, so that the buttons and corners are easy to reach.

![The Kitchen dashboard in full screen with its cards cut as pieces of the hat tiling. The clock, the camera, the shopping list, the greenhouse's temperature, the birthdays, a family picture and the two buttons meet along jagged lines, with no gaps between them.](hats.webp "The same cards in the same places, as pieces of the hat tiling.")

## A card is a route

A module's pages are routes: paths that each have a React component behind them. A card is **one more route**, drawn inside a tile. The query says what the card shows. On the dashboard above, the greenhouse's temperature comes from this route:

```text
/cards/dashboard/reading?device=greenhouse&endpoint=temperature&label=Greenhouse&hours=24
```

These are the cards of EiN's own modules:

| Module     | Cards                                                                                           |
| ---------- | ----------------------------------------------------------------------------------------------- |
| Dashboards | **Clock**, **Coming up**, **On this day**, **News**, **Device**, **Reading**, **Note**, **Map** |
| Archive    | **Picture of the day**, **Birthdays**, **Weather**                                              |
| Devices    | **Camera**, **Button**                                                                          |
| Todo       | **Todo list**                                                                                   |
| Documents  | **Documents**, a saved view such as the bills due this month                                    |

Two of the Dashboards module's own cards also take content from other modules. **Coming up** lists events from every module that has some, such as birthdays and todos that are falling due. **Map** draws the map layers that the installed modules offer, such as the archive's photos.

A card reads its own data by running commands **as whoever is looking**. The dashboard gives the card only its settings. Two people looking at the same dashboard can see different things. When a card shows something that a person may not read, the card says so instead.

Nobody can scroll a tile on a wall. So when a list is longer than its tile, it shows its rows **in turn**. Every few seconds, the next row glides in at the bottom and the top row fades out.

## Offering a card from a module

A module offers cards in a file, `etc/dashboard.d/cards.json`. This is the Devices module's button, shortened:

```json
{
  "name": "button",
  "label": "Button",
  "icon": "hand-finger",
  "color": "orange",
  "route": "/cards/devices/button",
  "frame": "plain",
  "size": [2, 2],
  "min": [1, 1],
  "params": {
    "type": "object",
    "required": ["device", "endpoint"],
    "properties": {
      "device": {
        "type": "string",
        "title": "Device",
        "x-choices": { "command": "devices", "value": "name", "label": "label" }
      },
      "endpoint": {
        "type": "string",
        "title": "Control",
        "x-choices": {
          "command": "device-show {device}",
          "items": "endpointList",
          "where": { "type": "control" },
          "value": "name",
          "label": "label"
        }
      }
    }
  }
}
```

It works like a drop-in folder under `/etc` on a Linux machine. Setting up the module links its folder as `/etc/dashboard.d/devices`, and the dashboard reads every folder there. The Devices module does not depend on Dashboards, and works the same without it.

`params` is a **JSON Schema** of the route's query. It does three jobs:

- **The settings form** is drawn from it, with a live preview of the card beside it.
- **Commands check values** against it. `dashboard-card-add` refuses a setting that the card does not have, and says which settings it takes.
- **Choices** come from commands. `x-choices` names a read command, and the form runs it as the person who is editing. `{device}` stands for what that person chose in the field above, so the second list holds only that device's controls.

The module then only needs a component. This is the whole of the **Note** card, which shows a few words in Markdown:

```tsx
export default function NoteCard() {
  const [params] = useSearchParams();
  return (
    <Box h='100%' style={{ overflow: 'auto', fontSize: 'clamp(0.9rem, 5.5cqmin, 2rem)', lineHeight: 1.45 }}>
      <Markdown content={params.get('text') ?? ''} />
    </Box>
  );
}
```

The tile is a CSS size container, so `cqmin` makes the text size follow the tile. The same card is readable in a corner and across a room. A card that reads something runs a command:

```tsx
const info = usePolledCommand<DeviceInfo>(`device-show ${shq(device)}`, device !== '');
```

`usePolledCommand` runs the command again every ten seconds. A card about files uses `useNodeEvents` instead, and reads again when a node changes. [Offer cards to dashboards](../../docs/develop/modules.md#offer-cards-to-dashboards) lists every field.

## Switches and cameras

Three cards tie a dashboard to [devices](https://einhq.eu/blog/devices/):

- **Reading** shows one endpoint's latest value in large text, over a line of its last hours. Both the value and the line come from the endpoint's log.
- **Button** is one large button for a control. When you press it, it writes to the control's node, as `echo on > /dev/coffee-plug/relay` does. It says **Waiting for the device…** until the device has answered, and then shows the state that the device reported. With **Ask first**, the first press only asks you to press again. This option suits a gate.
- **Camera** shows a new picture every ten seconds. A tap plays the camera live for five minutes. **Always live** keeps it playing.

A button can also work with an [automation](https://einhq.eu/blog/automation/). The Automation module's **virtual devices** have controls with no hardware behind them, such as `away`. A button sets such a control, and the rules that read the control do the rest. The dashboard does not need to know anything about them.

## On the wall

**Full screen** opens the dashboard as its **wall**. The wall has no sidebar and no header, and its rows are stretched so that every card fits the screen. Its address is `/dashboard-wall/Kitchen`, and it can be a browser's start page. The wall is made to be left on:

- It holds a **wake lock**, so the screen does not sleep. Browsers allow that only over HTTPS. Over plain HTTP, turn off sleep on the screen itself.
- The cards **drift** by up to three pixels every ten minutes, so nothing stands still on the panel for months.
- It **reloads itself** each night at about half past three, to pick up a new version of EiN.
- If the dashboard says so, it **dims** between two times: `dashboard-set Kitchen --dim 22:30-06:30@0.3`.

## Signed in as whom

A screen in the hall should not be signed in as a person. It gets a **display link** instead: a share link to the dashboard that shows things **as one account sees them**.

```bash
# as the administrator
user-create --title 'Kitchen display' --groups devices,wrenfield display
share-link create /archive/dashboards/Kitchen.yaml --as display --never
```

The account is made for screens. Its groups decide what the cards may show: `devices` for the camera and the readings, the family's group for the shopping list. It is left out of `users`, the group that every account is otherwise in, so the screen does not see all that is shared with everyone who has an account.

Anyone who opens the link can read what that account can read, and can **write nothing**. The VFS does this check, not the page. It refuses every write from a visitor who came through a link, whatever the mode bits say. On the wall the two buttons show whether the coffee machine and the porch lamp are on, and pressing them does nothing. To press them, sign in on the tablet as an account that is allowed to.

A link never shows things as one of these accounts: the administrator, a disabled account, and members of `admin`, `sudo` and `ssh`. Anyone may make a link that shows things as themselves. Only the administrator may make one that shows them as another account:

```text
helen$ share-link create /archive/dashboards/Kitchen.yaml --as display --never
share-link: --as display: only an administrator makes a link that shows things as another account
```

Deleting the link turns the screen off. The screen then shows that the link no longer works.

A television without a browser can show a dashboard too. With the [media service](../../docs/ems/index.md), EiN opens the wall in a browser of its own and sends it as **live video**. The TV is a device, so this is one more write to a control:

```bash
echo /dashboard-wall/Kitchen > /dev/living-room-tv/show
```

## Read more

- [Dashboards](../../docs/dashboard/index.md): making one, every card, arranging and full screen.
- [Show a dashboard on a screen](../../docs/dashboard/screens.md): the account, the link, the screen and TVs.
- [Dashboards commands](../../docs/dashboard/commands.md).
- [Offer cards to dashboards](../../docs/develop/modules.md#offer-cards-to-dashboards), for a module of your own.
- [module-dashboard](https://github.com/einhq/module-dashboard) on GitHub.
