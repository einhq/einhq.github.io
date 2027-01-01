<!-- Written by tools/reference.ts from `config list` on a running EiN: make reference, never by hand. -->

# Settings

Every setting of an EiN with all its modules: 131 of them, in the groups the Settings page shows. [Configuration](../admin/configuration.md) says where each value comes from and how to change it.

- **Who it is for**: _everyone_ is a system setting, which only an administrator changes, on Settings → System or with `config set`; _each person_ is a preference everyone sets for themselves, on Profile → Preferences.
- **Default**: the value until someone changes it. A deployment can set another in `.env`, and a module can choose one.
- **Restarts**: the services a change restarts by itself. Work already running is picked up again when they are back.

## Access

### `CFG_USER_DEFAULT_ACCESS`

**Who has access to what you create**. Where anything you create as shared starts out: private, shared with its group, or with everyone who has an account. "Default" follows the system setting.

| | |
| --- | --- |
| Who it is for | Each person (Profile → Preferences) |
| Default | `default` |
| Choices | `default`, `private`, `shared`, `everyone` |
| Kind | select |

## Access log

### `CFG_ACCESS_LOG_RETENTION_DAYS`

**Days the access log keeps sign-ins and downloads**. How long the access log keeps its records: who signed in or out, opened a share link or downloaded what, and from where. 0 keeps them for good.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `365` |
| Kind | number |
| Restarts | `access-log-purger` |

## Album folders

### `CFG_ALBUM_FOLDERS_INTERVAL`

**Album folders full check (seconds)**. How often every album folder is compared with its album, beside following each change as it happens. This catches what a change notice missed.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `3600` |
| Kind | number |
| Restarts | `album-folders` |
| From the module | Album folders |

### `CFG_ALBUM_FOLDERS_PATH`

**Album folders location**. Where the albums are kept as folders of files, as the EiN server sees it. Empty means the folder albums beside the stored files. It must be on the same mount as the stored files, since each file there is a hard link to one of them.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | empty |
| Kind | string |
| Restarts | `album-folders` |
| From the module | Album folders |

## Albums

### `CFG_ALBUM_STACK_THRESHOLD`

**Stack similarity**. How alike two neighbouring photos in an album must look to be stacked as one burst. Higher stacks only near-identical shots.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `0.75` |
| Kind | number |
| Restarts | `album-metadata` |
| From the module | Archive |

### `CFG_ALBUM_STACK_MAX_GAP_SECONDS`

**Stack time gap (seconds)**. How far apart in capture time two neighbouring photos may be and still be stacked together.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `10` |
| Kind | number |
| Restarts | `album-metadata` |
| From the module | Archive |

## Appearance

### `CFG_USER_HEADER_ENTRANCE`

**Header entrance**. How the tiles of a page's header arrive when the page opens: drawn as if by pen and filled from the left, falling into place, sliding in from the right, swept in from left to right, growing from the bottom edge, rippling out from the title, snapping in like puzzle pieces, or a wave of light across them. A device set to reduce motion never animates it.

| | |
| --- | --- |
| Who it is for | Each person (Profile → Preferences) |
| Default | `drawn` |
| Choices | `drawn`, `falling`, `sliding`, `sweep`, `growing`, `ripple`, `puzzle`, `wave` |
| Kind | select |

### `CFG_USER_HEADER_ENTRANCE_TIME`

**Header entrance time**. How many milliseconds the header's entrance takes, from the first tile starting to the last one in place. 0 shows the header as it is, without an entrance.

| | |
| --- | --- |
| Who it is for | Each person (Profile → Preferences) |
| Default | `450` |
| Kind | number |

### `CFG_USER_HEADER_COVER`

**Header over a cover**. How the tiles of a page's header meet its cover photo: split gives the left of the header to the tiles, dissolving hat by hat into the photo along a slanted edge, the photo starting where they begin to fade, with their outlines running on over it; lines lays only their outlines over the photo, fading out from the left.

| | |
| --- | --- |
| Who it is for | Each person (Profile → Preferences) |
| Default | `split` |
| Choices | `split`, `lines` |
| Kind | select |

## Assistant

### `CFG_LLM_MAX_TOKENS`

**Answer length (tokens)**. How many tokens the model may write in one call when thinking is not asked for. A thinking model writes its thought inside the same budget, so it may need more.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `2048` |
| Kind | number |
| From the module | Assistant |

### `CFG_LLM_MODEL`

**Language model**. The model name sent with each request. A llama.cpp server answers with whichever model it loaded, whatever this says.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `qwen3.5-4b` |
| Kind | string |
| Restarts | `llm-link` |
| From the module | Assistant |

### `CFG_LLM_URL`

**Language model address**. The base of an OpenAI-compatible chat API, without /v1: ours (a llama.cpp server) or a provider's, which is then named under Language model provider.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `http://127.0.0.1:8190` |
| Kind | string |
| Restarts | `llm-link` |
| From the module | Assistant |

### `CFG_LLM_KEY`

**Language model key**. The bearer key the language model expects, sent only to the language model address above: this machine's model takes the one its installation made, a provider its own. Unset when the server needs none. No shell sees it, and nothing shows it once it is set.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | none: a key is set by you, and never shown again |
| Kind | a key: never readable, in no shell |
| Restarts | `llm-link` |
| From the module | Assistant |

### `CFG_LLM_PROVIDER`

**Language model provider**. The provider's name when the language model is a service elsewhere (OpenAI, say). The chat names it and says that questions, and what the assistant reads in the archive to answer them, are sent there. Set by the host profile.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | empty, which means ours, run on this host |
| Kind | string |
| Restarts | `llm-link` |
| From the module | Assistant |

### `CFG_LLM_THINKING`

**Think before answering**. 1 asks the model to think before it answers in the chat, 0 asks it not to; llm-chat, and the search box through it, thinks only when given --think. Sent as llama.cpp's chat_template_kwargs, so only a server that reads them honours it. Empty sends nothing and the server decides.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | empty, which means the server decides |
| Choices | `1`, `0` |
| Kind | select |
| From the module | Assistant |

### `CFG_LLM_WAIT`

**Wait for the language model (seconds)**. How long a question to the assistant waits for a language model that is not there, restarting or still loading its model, before the chat says the assistant is unavailable. The chat says it is waiting meanwhile. 0 gives up at once. The search box never waits; it reads the words without the model.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `180` |
| Kind | number |
| From the module | Assistant |

### `CFG_LLM_CARD`

**Where our language model runs**. card: on the graphics card, beside the share it leaves. cpu: on the processor. Set by the host profile; unused when a provider runs the model.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | empty, which means the host does not say |
| Choices | `card`, `cpu` |
| Kind | select |
| Restarts | `llm-link` |
| From the module | Assistant |

## Automation

### `CFG_USER_AUTOMATION_NODE_DOCS`

**Node docs in the editor**. Whether the panel of a node in the automation editor shows, at its foot, what the node does and what each of its settings means. Folding or opening them there sets this.

| | |
| --- | --- |
| Who it is for | Each person (Profile → Preferences) |
| Default | `true` |
| Kind | boolean |
| From the module | Automation |

## Devices

### `CFG_DEVICES_DEVICE_BROKER`

**Broker for devices**. The broker's address as the devices on the network reach it, host:port, which a device added from the network is given. setup.sh --devices runs a listener beside the broker that says it.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | empty, which means the address the network listener says |
| Kind | string |
| From the module | Devices |

### `CFG_DEVICES_DEVICE_KEY`

**Device MQTT password**. The password of the device user, given only to a device added from the network.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | none: a key is set by you, and never shown again |
| Kind | a key: never readable, in no shell |
| From the module | Devices |

### `CFG_DEVICES_DEVICE_USER`

**Device MQTT user**. The account a device added from the network signs in to the broker with. setup.sh --devices sets it to device.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | empty, which means devices sign in without an account |
| Kind | string |
| From the module | Devices |

### `CFG_DEVICES_SOURCES`

**Device sources**. Which kinds of device the bridge listens for, and drives, separated by spaces: ha-discovery (anything that announces itself the way Home Assistant reads, such as ESPHome), shelly (Shelly's second generation and later) and shelly-gen1 (Shelly's first generation: Plug S, 1, 1PM, 2.5, i3).

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `ha-discovery shelly shelly-gen1` |
| Kind | string |
| Restarts | `devices-bridge` |
| From the module | Devices |

### `CFG_DEVICES_DISCOVERY_PREFIX`

**Discovery prefix**. The topic devices announce themselves under, for ha-discovery.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `homeassistant` |
| Kind | string |
| Restarts | `devices-bridge` |
| From the module | Devices |

### `CFG_DEVICES_MEDIA_URL`

**EiN's address for speakers and screens**. EiN's web address as the speakers and screens on the network reach it, http://host:port, which a Cast device fetches what is written to it from. It must be plain HTTP on the network they are on.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | empty, which means this machine's address the network listener says, on EiN's port (CFG_HTTP_PORT) |
| Kind | string |
| From the module | Devices |

### `CFG_FILE_STREAMER`

**File streamer**. The command that makes a recording or video into what a screen near the browser fetches from EiN's address, run with start \<path>, renew \<id> and stop \<id>. Empty offers a screen near the browser for pages only. The devices module sets itself here when it is installed.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | empty, which means no recording or video goes to a screen near the browser |
| Kind | string |

### `CFG_DEVICES_NETWORKS`

**Local networks devices are on**. Addresses or ranges off the public internet, such as 192.168.1.0/24 or 192.168.1.20, separated by commas, where the http driver and the cameras (rtsp, onvif) may ask a device. Anyone in the devices group chooses where those devices are, and EiN and its restreamer connect there, so a host on this machine, a local network, the containers beside EiN or a cloud's metadata service is refused unless it is in one of these.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | empty, which means the http driver and the cameras ask hosts on the public internet only |
| Kind | string |
| Restarts | `devices-bridge` |
| From the module | Devices |

### `CFG_DEVICES_MQTT_URL`

**MQTT broker**. The broker devices talk to, as mqtt://host:1883 or mqtts://host:8883. setup.sh --devices runs one beside EiN, in the devices sidecar, and sets this.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | empty, which means no device is heard on a broker; those EiN asks over the network are still read |
| Kind | string |
| Restarts | `devices-bridge` |
| From the module | Devices |

### `CFG_DEVICES_MQTT_KEY`

**MQTT password**. The password of the MQTT user, sent only to the broker above. No shell sees it, and nothing shows it once it is set.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | none: a key is set by you, and never shown again |
| Kind | a key: never readable, in no shell |
| Restarts | `devices-bridge` |
| From the module | Devices |

### `CFG_DEVICES_MQTT_USER`

**MQTT user**. The account EiN signs in to the broker with.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | empty, which means EiN signs in without an account |
| Kind | string |
| Restarts | `devices-bridge` |
| From the module | Devices |

### `CFG_PAGE_CONTROL`

**Page control**. The command that controls a page the page streamer renders: `press <id> <key>...` presses keys in it, `state <id>` says what it shows, `message <id> <json>` hands it a message. A screen's controls step through a slideshow with it, say what it shows and move in its video. Empty gives a page on a screen near the browser no controls. The media service sets itself here when it is installed.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | empty, which means no controls for a page on a screen |
| Kind | string |

### `CFG_PAGE_STREAMER`

**Page streamer**. The command that renders a page of EiN as live video, which a screen near the browser — on the network of a phone that reaches EiN over the internet — plays from EiN's address. Empty offers no screen near the browser for a page. The media service sets itself here when it is installed.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | empty, which means no screen near the browser |
| Kind | string |

### `CFG_DEVICES_HISTORY`

**Reading history**. How long an endpoint's values are kept. Applies to endpoints found from now on; one found before keeps its own (change it with attrs on the endpoint).

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `365 day` |
| Choices | `30 day`, `90 day`, `365 day`, `forever` |
| Kind | select |
| Restarts | `devices-bridge` |
| From the module | Devices |

### `CFG_DEVICES_STREAMS_URL`

**Restreamer**. The restreamer cameras are given to and their streams read from, go2rtc's API as http://host:1984: their live view, their pictures, and the video EiN writes into their stream nodes for the media service to watch. setup.sh --devices runs one beside EiN, in the devices sidecar, and sets this.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | empty, which means a camera has no live view and no video in its stream nodes, and its picture is asked of the camera itself |
| Kind | string |
| Restarts | `devices-bridge` |
| From the module | Devices |

### `CFG_DEVICES_STREAMS_KEY`

**Restreamer password**. The password of the restreamer's account ein, sent only to the restreamer above.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | none: a key is set by you, and never shown again |
| Kind | a key: never readable, in no shell |
| Restarts | `devices-bridge` |
| From the module | Devices |

### `CFG_DEVICES_MIN_INTERVAL`

**Seconds between readings**. The shortest time between two numbers of one endpoint that are kept and published: a number that comes sooner waits, and only the newest of those is kept. On and off, words and presses are kept as they come. Given to endpoints found from now on, as their minInterval attr, which may be changed on each.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `10` |
| Kind | number |
| Restarts | `devices-bridge` |
| From the module | Devices |

### `CFG_DEVICES_SNMP_COMMUNITY`

**SNMP community**. The read-only community EiN asks a device found on the network with when it adds it, and its snmp driver goes on asking it with: public unless the device was set to another.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `public` |
| Kind | string |
| From the module | Devices |

## Documents

### `CFG_DOCUMENTS_SUGGESTIONS`

**Documents suggestions**. What is done with what a new document's text suggests: its correspondent, type, date and fields' values. suggest fills them in on the inbox's form, to file as they are or change; apply also sets the sure ones as the document's own as soon as its text is read: a rule or a name in the text, a filed document very like it, a date the text labels as its own, and a field's value read beside one of its labels.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `suggest` |
| Kind | string |
| From the module | Documents |

### `CFG_DOCUMENTS_SEPARATOR_BARCODE`

**Separator barcode**. The text of the barcode on a separator sheet, PATCHT as Paperless-ngx prints its sheets. Any barcode a scanner reads will do: QR, Code 128 and the like.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `PATCHT` |
| Kind | string |
| From the module | Documents |

### `CFG_DOCUMENTS_SEPARATOR`

**Separator sheets**. What parts a batch scan, a document scanner's run of several letters, into the documents it holds when it lands in the inbox: barcode, a sheet with the Separator barcode on it; blank, a blank page; both; or off, to leave every scan whole. Blank pages are left out of the documents either way. Blank as a separator suits a scanner that scans one side: scanning both, each one-sided sheet's back is blank too.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `barcode` |
| Kind | string |
| From the module | Documents |

### `CFG_DOCUMENTS_PATH`

**Where documents are filed**. The folders under /archive/documents a document is filed into, made of {year}, {month}, {correspondent} and {type}, each the document's own; a part the document lacks is left out. A document filed already moves when it is filed again.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `{year}/{correspondent}` |
| Kind | string |
| From the module | Documents |

## Faces

### `CFG_FACE_MIN_CREATE_CONFIDENCE`

**Confidence to start a new person from a face**. How sure the detector must be of a face that matches nobody before it starts a new, unnamed person. Less certain faces stay unknown.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `0.95` |
| Kind | number |
| From the module | Archive |

### `CFG_FACE_ATTACH_THRESHOLD`

**Face match threshold**. How similar two faces must be before one is attached to a known person. Higher is stricter and produces fewer wrong matches but more unknown faces.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `0.56` |
| Kind | number |
| From the module | Archive |

### `CFG_FACE_VOTE_THRESHOLD`

**Face neighbour similarity**. How similar a known face must be to count as a vote for its person. Faces less alike than this are ignored when deciding who an unknown face is; in photos taken at most two years apart, a face may be 0.06 less alike.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `0.51` |
| Kind | number |
| From the module | Archive |

### `CFG_FACE_K`

**Face neighbours compared**. How many of the most similar known faces are compared with each unknown one.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `24` |
| Kind | number |
| From the module | Archive |

### `CFG_FACE_MARGIN`

**Face winner margin**. How far the leading person's votes must outweigh the runner-up's before a face is attached. 1.2 means 20% more; higher leaves close calls unknown.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `1.2` |
| Kind | number |
| From the module | Archive |

### `CFG_FACE_MAX_YAW`

**Maximum head turn (degrees)**. How far a head may be turned away from the camera, estimated from the eyes, nose and mouth, and still help decide who other faces are. A profile beyond this is found and can be named like any other face, but is not compared with others, since it looks like the wrong person far more often.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `80` |
| Kind | number |
| From the module | Archive |

### `CFG_FACE_MIN_CONFIDENCE`

**Minimum face confidence**. How sure the detector must be before a box is kept as a face that takes part in recognition. Below 0.7 most detections are backs of heads, blur or things that are not faces, and they pull strangers toward the wrong person. Applies to new detections; a box below it is not stored unless someone tags it by hand.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `0.7` |
| Kind | number |
| From the module | Archive |

### `CFG_FACE_MIN_SIZE`

**Minimum face size (px)**. The shorter side a face box must have, in pixels of the displayed photo, to be kept as a face.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `24` |
| Kind | number |
| From the module | Archive |

### `CFG_FACE_MIN_CREATE_SIZE`

**Size to start a new person from a face (px)**. The shorter side, in pixels, a face that matches nobody must have before it starts a new, unnamed person. Small faces stay unknown rather than seeding people from blur.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `48` |
| Kind | number |
| From the module | Archive |

## Language

### `CFG_LANGUAGE`

**Archive language**. The language the archive is kept in: the order names are sorted in, the words it offers as labels, and how it describes how two people are related.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `en` |
| Choices | `en`, `sv` |
| Kind | select |

### `CFG_TIME_LOCALE`

**Date and time format**. How dates and times are written in the browser, as a locale: sv-SE writes 2026-11-09 13:26 and 9 nov. 2026, en-SE 2026-11-09, 13:26 and 9 Nov 2026, en-GB 09/11/2026, 13:26, en-US 11/9/2026, 1:26 PM. Each person may choose their own.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `sv-SE` |
| Kind | locale |

### `CFG_USER_TIME_LOCALE`

**Date and time format**. How dates and times are written for you, as a locale: sv-SE writes 2026-11-09 13:26 and 9 nov. 2026, en-SE 2026-11-09, 13:26 and 9 Nov 2026, en-GB 09/11/2026, 13:26, en-US 11/9/2026, 1:26 PM. Empty follows the system setting.

| | |
| --- | --- |
| Who it is for | Each person (Profile → Preferences) |
| Default | empty, which means the system's date and time format |
| Kind | locale |

## Maps

### `CFG_USER_MAP_LAYERS`

**Map layers**. What the Map page draws for you when its address names nothing, by the layers' ids separated by commas (archive.media, archive.tracks), or none. The Map page sets it when you turn a layer on or off there.

| | |
| --- | --- |
| Who it is for | Each person (Profile → Preferences) |
| Default | empty, which means the layers that start on |
| Kind | string |

### `CFG_USER_MAP_STYLE`

**Map style**. The style every map shows you when it names none of its own, by its id (ui.map, ui.satellite). The Map page sets it when you pick a style there.

| | |
| --- | --- |
| Who it is for | Each person (Profile → Preferences) |
| Default | empty, which means the first map style |
| Kind | string |

### `CFG_MAP_CENTER`

**Where maps open**. The place a map opens on when it has nothing of its own to show, such as the Map page without a place in its address, and how close it looks: a latitude, a longitude and a zoom from 2 (the world) to 18 (a house). Each person may choose their own.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `51.5074, -0.1278, 11` |
| Kind | position |

### `CFG_USER_MAP_CENTER`

**Where maps open**. The place a map opens on for you when it has nothing of its own to show, and how close it looks: a latitude, a longitude and a zoom from 2 (the world) to 18 (a house). Empty follows the system setting.

| | |
| --- | --- |
| Who it is for | Each person (Profile → Preferences) |
| Default | empty, which means where the system opens maps |
| Kind | position |

## Media service

### `CFG_EMS_URL`

**Media service address**. Where EMS answers. Every model and media-tool request goes there; the models themselves are configured on the EMS side.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `http://127.0.0.1:8181` |
| Kind | string |
| Restarts | `models`, `models-second`, `media-worker`, `ems-link`, `metrics-sampler`, `ems-files` |
| From the module | Media service |

### `CFG_EMS_LINK_INTERVAL_SECONDS`

**Media service check interval (seconds)**. How often the ems-link service asks whether EMS answers, and logs when that changes.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `60` |
| Kind | number |
| Restarts | `ems-link` |
| From the module | Media service |

### `CFG_EMS_FILES_ADDRESS`

**Media service file address**. Where the media service reaches EiN's files, as host:port: the ems-files service's port as EMS sees it. Each request to EMS that names a file names it, and EMS reads that request's inputs and writes its outputs there, nothing else and only while the request runs.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | empty, which means EMS reaches no files: every request that names one waits |
| Kind | string |
| Restarts | `ems-files` |
| From the module | Media service |

### `CFG_EMS_FILES_PORT`

**Media service file port**. The port the ems-files service listens on.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `2224` |
| Kind | number |
| Restarts | `ems-files` |
| From the module | Media service |

### `CFG_EMS_FILES_TLS`

**Media service files over TLS**. Encrypt the media service's file connections with TLS, each side pinning the other's certificate. Off, a connection proves it is the media service's with a secret and is not encrypted, which costs half the CPU and suits EMS on the same machine or network. Turn it on when EMS reaches EiN over a network you do not trust.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `false` |
| Kind | boolean |
| Restarts | `ems-files` |
| From the module | Media service |

### `CFG_EMS_KEY`

**Media service key**. The bearer key EMS expects (the first word of a line in its keys file, which names this system as a caller), sent only to the media service address above. Unset when EMS runs without keys. No shell sees it, and nothing shows it once it is set.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | none: a key is set by you, and never shown again |
| Kind | a key: never readable, in no shell |
| Restarts | `ems-link` |
| From the module | Media service |

### `CFG_EMS_PAGE_ADDRESS`

**Media service page address**. Where the media service reaches EiN's web pages, as host:port, to render a page into live video for a screen (page-stream). It opens the page in a browser of its own, signed in once as whoever asked, read-only.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | empty, which means the host of the media service file address, at EiN's HTTP port |
| Kind | string |
| From the module | Media service |

### `CFG_EMS_CONNECT_RETRY`

**Media service restart patience (seconds)**. How long a batch request keeps retrying a refused connection before the step fails. EMS restarts refuse connections for tens of seconds; this is what keeps the steps in flight across one from failing for good. Interactive requests never wait.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `90` |
| Kind | number |
| Restarts | `models`, `models-second`, `media-worker` |
| From the module | Media service |

### `CFG_EMS_CARD_SHARE_MB`

**Media service's share of the graphics card (MB)**. The most of the graphics card the media service's models hold, in MB; a model that needs more than is left runs on the processor instead, slower. 0 keeps every model on the processor. Leave room for a language model on the same card by lowering it. Settings → Media service sets it, and so does the slider under the card on the media service's status page.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | empty, which means the media service's own share (EMS_CARD_SHARE_MB), by default the whole card |
| Kind | number |
| Restarts | `ems-link` |
| From the module | Media service |

## Modules

### `CFG_MODULE_SOURCES_INSECURE`

**Hosts reached over plain http**. Hosts whose module sources and repositories may be addressed with http:// rather than https://, as host or host:port separated by spaces, such as forge.lan:3000. Anyone on the network between EiN and such a host can read its token and change the modules' code on the way, so name one only on a network you trust. This machine (localhost, 127.0.0.1) needs no entry.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | empty, which means every source over https, but on this machine |
| Kind | string |

### `CFG_MODULE_PRERELEASES`

**Install prereleases**. Whether installing and updating a module takes its prereleases too, such as v0.6.0-dev.3, and not only its releases. A prerelease counts as the release it leads to when a module's dependency is checked: 0.6.0-dev.3 meets ^0.6.0. Off for an archive; on for an installation that follows a module's development.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `false` |
| Kind | boolean |

### `CFG_MODULE_SOURCES`

**Module sources**. Where published modules are looked for: organisations on GitHub, Forgejo or Gitea, as their addresses separated by spaces, such as https://github.com/einhq. Each repository named module-\<name> in them is a module. A module installed by name comes from the first source that has it, and a module's dependencies from its own organisation first.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `https://github.com/einhq` |
| Kind | string |

### `CFG_SUPERVISOR_URL`

**Supervisor**. The address of the supervisor beside EiN, which installs the services modules talk to — the media service, the language model, the devices sidecar, the address lookup server — when the administrator asks, and updates them and EiN itself. setup.sh sets it in an installation from GitHub's einhq.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | empty, which means none: the services are installed and updated on the machine, with setup.sh |
| Kind | string |

### `CFG_SUPERVISOR_KEY`

**Supervisor key**. The key EiN asks the supervisor with, which setup.sh makes.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | none: a key is set by you, and never shown again |
| Kind | a key: never readable, in no shell |

### `CFG_MODULE_SOURCES_KEY`

**Tokens for module sources**. Access tokens for module sources that are not public, as host=token separated by spaces, such as forge.example:3000=… github.com=…. Each token is sent to its own host only, over https; one for a host in Hosts reached over plain http is given as http://host=….

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | none: a key is set by you, and never shown again |
| Kind | a key: never readable, in no shell |

## Places

### `CFG_NOMINATIM_URL`

**Address lookup servers**. The Nominatim servers EiN asks for addresses and places, separated by spaces, from the one that covers least to the one that covers most. A picture's position, or an address in a country, is asked of each in turn until one knows it; a place name that can be anywhere is asked of the last. OpenStreetMap's own server is shared by everyone and blocks an installation that asks too much, so after a few hundred questions EiN asks it four a minute: for a large archive, put a server of your own first.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `https://nominatim.openstreetmap.org` |
| Kind | string |
| Restarts | `geocoder`, `pipeline-engine` |
| From the module | Archive |

### `CFG_WEATHER`

**Look up the weather**. Let EiN ask SMHI and Open-Meteo what the weather was at a place and time, for photos and for the days of a track's trips, and Open-Meteo for the forecast a dashboard's weather card shows. Each lookup sends the coordinates and the date to them; turn it off to keep them from being sent.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `true` |
| Kind | boolean |
| From the module | Archive |

### `CFG_WEATHER_SMHI_KM`

**SMHI station distance (km)**. How far from a place the nearest SMHI weather station may be and still give its weather. Farther away, and outside Sweden, the weather comes from Open-Meteo's reanalysis instead. 0 leaves SMHI out.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `30` |
| Kind | number |
| From the module | Archive |

## Playback

### `CFG_USER_KEN_BURNS`

**Ken Burns effect**. Slowly pan and zoom each photo during a slideshow.

| | |
| --- | --- |
| Who it is for | Each person (Profile → Preferences) |
| Default | `true` |
| Kind | boolean |
| From the module | Archive |

### `CFG_USER_SLIDESHOW_SECONDS`

**Seconds per slide**. How long each photo is shown in a slideshow.

| | |
| --- | --- |
| Who it is for | Each person (Profile → Preferences) |
| Default | `3` |
| Kind | number |
| From the module | Archive |

## Processing

### `CFG_PIPELINE_ENTRY_ADMISSION_PERCENT`

**Entry pipeline reservation (%)**. Share of trigger claims that first try pipelines declaring options.entryPoint. Empty reserved claims fall back to the ordinary fair rotation.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `0` |
| Kind | number |
| Restarts | `pipeline-engine` |

### `CFG_MEDIA_HEAL_INTERVAL`

**Gap check interval (seconds)**. How often the background check looks for media missing something a pipeline should have given it, when nothing else is waiting to be processed.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `900` |
| Kind | number |
| Restarts | `media-heal` |
| From the module | Archive |

### `CFG_MEDIA_TRANSCRIPTS_CURRENT`

**Keep transcripts current**. Videos and recordings transcribed with other speech-recognition settings than the media service runs now are transcribed again in the background, behind new media. Set to "off" to leave existing transcripts alone. On a large library a change of settings means hours of background work.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | empty |
| Kind | string |
| From the module | Media |

### `CFG_CPU_SLOTS`

**Media worker budget**. How much media work the media-worker service runs at once: thumbnails, renditions, fingerprints, face matching, duplicates and staging. Each job declares what it costs, so one video transcode can exclude a face assignment on a small box.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `2` |
| Kind | number |
| Restarts | `media-worker` |
| From the module | Media |

### `CFG_CPU_WORKERS`

**Media worker jobs in flight**. Upper bound on the media worker's concurrent jobs. The budget above is the real limit; this only caps how many can be in flight.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `4` |
| Kind | number |
| Restarts | `media-worker` |
| From the module | Media |

### `CFG_CPU_NON_ENTRY_SLOTS`

**Media worker slots for downstream work**. Soft reservation in the media worker's budget for work after ingest. Ingest borrows unused slots, but ready downstream jobs get them first so a continuous ingest backlog cannot starve the rest of the pipeline.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `1` |
| Kind | number |
| Restarts | `media-worker` |
| From the module | Media |

### `CFG_MODEL_KIND_QUANTUM_MS`

**Model backlog rotation (ms)**. How long the models worker stays on one backlog (faces, picture vectors, text in pictures, text vectors, transcripts, voices) before rotating to the next when work remains on more than one. Faces outrank the other backlogs and a crawl finds new ones continuously, so without this they would starve the rest outright. Each rotation costs the media service a minute or two of loading models and of slots waiting for the last long step of the old backlog, so an hour puts throughput before the wait of the other backlogs; a backlog with no work hands its turn on at once either way.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `3600000` |
| Kind | number |
| Restarts | `models` |
| From the module | Media |

### `CFG_MODEL_SLOTS`

**Model requests in flight**. How many model-bound media steps (faces, picture vectors, text in pictures, text vectors, transcripts, voices) EiN keeps in flight against the media service at once. Whether each runs on the GPU or the CPU is the media service's decision; size this against its own model limit, since more slots than it runs at once only move the wait into its queue.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `2` |
| Kind | number |
| Restarts | `models` |
| From the module | Media |

### `CFG_PIPELINE_PRUNE_INTERVAL`

**Pipeline cleanup interval (seconds)**. How often finished pipeline instances are pruned.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `3600` |
| Kind | number |
| Restarts | `pipeline-pruner` |

### `CFG_PIPELINE_MAX_OPEN_INSTANCES`

**Pipeline instances held open**. How many pipeline instances the engine holds open at once, including those waiting on a worker pool. Every stuck sweep re-advances each open instance, so raise it together with the sweep interval.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `5000` |
| Kind | number |
| Restarts | `pipeline-engine` |

### `CFG_PIPELINE_MAX_CONCURRENT`

**Pipeline steps in parallel**. How many inline pipeline steps the engine runs at once. Steps that are GPU- or CPU-heavy go to a worker pool instead and are bounded separately.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `4` |
| Kind | number |
| Restarts | `pipeline-engine` |

### `CFG_PIPELINE_CONSUME_CONCURRENCY`

**Queue consume concurrency**. How many queue entries the engine consumes in parallel.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `4` |
| Kind | number |
| Restarts | `pipeline-engine` |

### `CFG_PIPELINE_STEP_QUIET_MS`

**Quiet step warning (ms)**. How long a running pipeline step may go without writing any output before the pipeline overview flags it. A flagged step keeps running: no step is ever stopped for taking long.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `1800000` |
| Kind | number |

### `CFG_MEDIA_HEAL_REST`

**Rest after a full gap check (seconds)**. How long the background gap check waits after a pass through the whole archive that found nothing before it starts another.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `21600` |
| Kind | number |
| Restarts | `media-heal` |
| From the module | Archive |

### `CFG_MODEL_SECOND_SLOTS`

**Second models worker's slots**. Slots of a second worker for the model-bound media steps, which goes through the same backlogs in the reverse order, so the media service runs a second model family beside the first worker's. 0 leaves it off. Size both workers' slots together against the media service's model limit, and mind its card: two families' models must fit there, or one runs on the CPU.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `0` |
| Kind | number |
| Restarts | `models-second` |
| From the module | Media |

### `CFG_PIPELINE_MAX_ADMITTED_STEPS`

**Steps held in flight**. How many dispatched steps the engine holds in memory before it stops claiming triggers. Work beyond it waits in the pool, where it costs nothing. Empty means 25 times the pipeline steps in parallel.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | empty, which means 25 × pipeline steps in parallel |
| Kind | number |
| Restarts | `pipeline-engine` |

### `CFG_PIPELINE_STUCK_SWEEP_MS`

**Stuck sweep interval (ms)**. How often, at most, the engine re-advances its open instances to repair any that stopped without finishing, and how long it backs off while admission is full.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `60000` |
| Kind | number |
| Restarts | `pipeline-engine` |

### `CFG_PIPELINE_TRIGGER_CONCURRENCY`

**Trigger concurrency**. How many pipeline triggers the engine evaluates at once against incoming VFS events.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `4` |
| Kind | number |
| Restarts | `pipeline-engine` |

### `CFG_PIPELINE_KIND_QUANTUM_MS`

**Worker backlog rotation (ms)**. How long a pipeline worker that serves several kinds of job stays on one before rotating to the next when work remains on both. 0 always takes the highest-priority kind. Applies to workers whose service does not set its own rotation.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `0` |
| Kind | number |
| Takes effect | Read by each pipeline worker when it starts: restart the services that run one. |

## Search

### `CFG_COMMAND_FINDER`

**Command finder**. The command that finds shell commands by what they are for, in the documentation's command search. Empty matches the words against command names and descriptions. The assistant sets itself here when it is installed.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | empty, which means a match on names and descriptions |
| Kind | string |

### `CFG_LANGUAGE_MODEL`

**Language model command**. The command that asks a language model, for reading what a person writes as they write it — the search box's parser reads people, locations and words with it. Empty asks no model. The assistant sets itself here when it is installed.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | empty, which means no model |
| Kind | string |

### `CFG_SEARCH_PARSER`

**Search parser**. The command that reads what is typed into the search box as filters — people, locations, years, kinds. Empty searches the words as they are. Archive sets its parser here when it is installed.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | empty, which means the words as they are |
| Kind | string |

### `CFG_TEXT_EMBEDDER`

**Text embedder**. The command that turns texts into vectors, for finding by meaning — the command finder ranks commands with it. Empty finds by words alone. The media service sets itself here when it is installed.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | empty, which means by words alone |
| Kind | string |

## Sessions

### `CFG_SSH_PASSWORD_AUTH`

**Passwords over SSH and SFTP**. Whether the SSH and SFTP server accepts an account's password, or only a key from its ~/.ssh/authorized_keys. Off, it does not offer passwords and refuses them; connections already signed in stay. Turn it off before port 2222 is reachable from the internet.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `true` |
| Kind | boolean |

### `CFG_SESSION_REAP_INTERVAL`

**Session cleanup interval (seconds)**. How often expired sessions and stranded terminals are collected, and share links turned off that expired or whose node was deleted for good.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `3600` |
| Kind | number |
| Restarts | `session-reaper` |

### `CFG_SESSION_MAX_AGE_SEC`

**Session cookie lifetime**. How long a browser keeps its session cookie. Refreshed on every navigation, so this bounds idleness rather than total session age.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `86400` |
| Kind | number |

### `CFG_SESSION_EXPIRES_SEC`

**Session expiry**. How long after its last activity a session is collected by the reaper. A session keeps the value it was created with; one holding an open terminal is never collected, whatever this says.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `43200` |
| Kind | number |

### `CFG_LINK_SESSION_EXPIRES_SEC`

**Share link session expiry**. How long a browser that opened a share link keeps it while unused: its cookie, and its session after its last activity. Never past the link's own end. A screen showing a dashboard is rarely reloaded, so this is longer than a sign-in's.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `2592000` |
| Kind | number |

### `CFG_TERMINAL_RECONNECT_GRACE_SEC`

**Terminal reconnect grace**. How long an interactive terminal survives without a browser connection, allowing reloads and short network interruptions to reattach. A change applies from the next disconnect.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `300` |
| Kind | number |

## Shell

### `HISTSIZE`

**Shell history length**. How many commands the terminal remembers between sessions.

| | |
| --- | --- |
| Who it is for | Each person (Profile → Preferences) |
| Default | `1000` |
| Kind | number |

## Storage

### `CFG_UPLOAD_EXPIRES_HOURS`

**Hours an upload waits for its next piece**. How long an upload sent in pieces is kept after its last piece arrived. Past it the pieces are removed, and the upload starts again from its first byte.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `24` |
| Kind | number |
| Restarts | `upload-reaper` |

### `CFG_TMP_RETENTION_HOURS`

**Hours in /tmp**. How long a file left in /tmp, such as a picture sent to search with, is kept before it is removed.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `24` |
| Kind | number |
| Restarts | `tmp-sweeper` |

### `CFG_UPLOAD_RESERVE_GB`

**Room uploads leave on the fast disk (GB)**. The pieces of an upload collect on the disk of the renditions, and the whole file is then written to that of the originals, which rests until then. An upload that would leave less than this free there, with the others under way, collects on the disk of the originals instead.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `20` |
| Kind | number |

### `CFG_UPLOAD_SPOOL_GB`

**Unfinished uploads per account (GB)**. How much an account may have on its way in pieces at once: the sizes of its uploads that have begun and not yet arrived whole. An upload that would go past it waits for the ones before it, and a file larger than this cannot be uploaded.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `20` |
| Kind | number |

## Todo

### `CFG_USER_TODO_WIDGET`

**Todo widget**. A button floating over every page, which you can drag anywhere: it counts the todos about what is on screen — the picture in the lightbox, an album, a person — and lists them, or adds one about it.

| | |
| --- | --- |
| Who it is for | Each person (Profile → Preferences) |
| Default | `false` |
| Kind | boolean |
| From the module | Todo |

## Transcription

### `CFG_WHISPER_VAD_MIN_SILENCE_MS`

**Silence that splits speech (ms)**. How long a pause must be before transcription treats it as the end of a stretch of speech. Empty uses the media service's own setting.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | empty, which means the media service decides |
| Kind | number |
| From the module | Media service |

### `CFG_WHISPER_LANGUAGE`

**Transcription language**. The language spoken in recordings, as a code such as sv or en, sent with every transcription. Empty lets the media service detect it, or use its own default.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | empty, which means the media service decides |
| Kind | string |
| From the module | Media service |

### `CFG_WHISPER_WORD_TIMESTAMPS`

**Word timings**. 1 asks transcription for the time of every word, 0 for timings per segment only. Empty uses the media service's own setting.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | empty, which means the media service decides |
| Choices | `1`, `0` |
| Kind | select |
| From the module | Media service |

## Trash

### `CFG_TRASH_RETENTION_DAYS`

**Days in the trash**. How long a trashed file stays restorable before it is removed for good.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `30` |
| Kind | number |
| Restarts | `trash-purger` |

## Users and access

### `CFG_DEFAULT_ACCESS_GROUP`

**Default group**. The group anything created as shared belongs to. Empty, it is the creator’s own group and nobody else sees it until it is shared; name a group, such as users, to let that group see it.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | empty, which means the creator's primary group |
| Kind | group |

### `CFG_DEFAULT_USER_GROUPS`

**Default groups for new users**. The groups a new account joins besides its own, as a comma-separated list of names. The New user form starts with them ticked, and user-create takes them unless --groups names others.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `users` |
| Kind | string |

### `CFG_DEFAULT_ACCESS_OWNER`

**Default owner**. Who owns anything created as shared; a private album stays its creator's. Leave empty to let whoever creates it own it.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | empty, which means the person who creates it |
| Kind | user |

### `CFG_DEFAULT_ACCESS_MODE`

**Default permissions**. Who may see and who may change anything created as shared: its owner, its group and everyone else, each with no access, view or edit. Everyone else is visitors who are not signed in, where they may browse, and anyone with an account outside the group. Kept as an octal mode, as in 0750.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `0750` |
| Kind | mode |

### `CFG_PHONE_UPLOADS`

**Phones' upload folder**. The command that answers where the photos of a phone signing in with Nextcloud's app go, called with what the phone is called. Empty leaves them in a folder of the app's own in the account's home. Archive sets its staging categories here when it is installed.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | empty, which means the app's own folder in the home |
| Kind | string |

### `CFG_PUBLIC_URL`

**Public address**. The address people outside reach EiN at, such as https://ein.example.org: a share link is made with it, so one copied on the home network still opens elsewhere.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | empty, which means the address EiN is opened at |
| Kind | string |

### `CFG_GUEST_BROWSING`

**Visitors may browse**. Whether someone who has not signed in may browse the archive as the guest, seeing what is shared with visitors, rather than being asked to sign in. Off, the guest can only sign in or open a share link, in the Web UI and through the API alike. Only on does the assistant's language model answer them. Off for a family's own archive; on for a public demo.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `false` |
| Kind | boolean |

## Voices

### `CFG_VOICE_ASD_VOTE_WEIGHT`

**Lip-sync vote weight**. How much it counts, as a similarity, that a person's face is seen speaking in step with the voice. Only voices someone named or locked are weighed against it.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `0.9` |
| Kind | number |
| From the module | Archive |

### `CFG_VOICE_ASD_MIN_SCORE`

**Minimum lip-sync score**. How clearly a face must be seen speaking in step with a voice before that counts as a vote at all.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `0.6` |
| Kind | number |
| From the module | Archive |

### `CFG_VOICE_MIN_CREATE_SECONDS`

**Speech to start a new person (seconds)**. How long a voice that matches nobody must have spoken in a recording, in all, before it starts a new, unnamed person. Voices heard for less stay unknown.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `10` |
| Kind | number |
| From the module | Archive |

### `CFG_VOICE_PERSON_THRESHOLD`

**Voice likeness to the person**. How similar a voice must be to the average of a person's voices before it joins them. Stops a person drifting from one speaker to the next through a chain of loosely similar voices.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `0.7` |
| Kind | number |
| From the module | Archive |

### `CFG_VOICE_ASD_PERSON_THRESHOLD`

**Voice likeness to the person seen speaking**. How similar a voice must be to the average of a person's voices before a face seen speaking with it may join them. Lower than the plain likeness bar, since the face is evidence too; it stops the camera operator's voice going to whoever is in frame.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `0.5` |
| Kind | number |
| From the module | Archive |

### `CFG_VOICE_ATTACH_THRESHOLD`

**Voice match threshold**. How similar a voice in a recording must be to a known voice before it is attached to that person. Higher is stricter and produces fewer wrong matches but more unknown speakers.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `0.55` |
| Kind | number |
| From the module | Archive |

### `CFG_VOICE_VOTE_THRESHOLD`

**Voice neighbour similarity**. How similar a known voice must be to count as a vote for its person. Voices less alike than this are ignored when deciding who is speaking.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `0.5` |
| Kind | number |
| From the module | Archive |

### `CFG_VOICE_K`

**Voice neighbours compared**. How many of the most similar known voices are compared with each unknown one.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `24` |
| Kind | number |
| From the module | Archive |

### `CFG_VOICE_MARGIN`

**Voice winner margin**. How far the leading person's votes must outweigh the runner-up's before a voice is attached. 1.2 means 20% more; higher leaves close calls unknown.

| | |
| --- | --- |
| Who it is for | Everyone (an administrator sets it) |
| Default | `1.2` |
| Kind | number |
| From the module | Archive |
