---
date: 2026-12-05
summary: "How EiN turns a photo or a video into something you can search and play: the Media module's pipelines and pools, and the media service that holds the models."
---

# The Archive: what EiN derives from each file

A photo is uploaded to the Archive, EiN's family archive. Soon it has thumbnails, a date, a place and names on its faces, and a search for "boat at sunset" can find it. This post is part of a series on the Archive, and it follows how that happens. It goes through the pipelines of the **Media module**, what they write, the workers that run them, and the **media service** that holds the models. An earlier part covers the Archive's [files, albums, people and places](https://einhq.eu/blog/the-archive/), and [the first post](../meet-ein/index.md) explains nodes, events and pipelines.

## Pipelines that start on facts

The [Media](../../docs/media/index.md) module owns the work that describes a file, and does that work for any module that wants it. The work starts with one pipeline, `media-ingest`. The first post stepped through this pipeline:

```yaml
trigger:
  on: media.file.discovered
  skipIfExists: $NODE_PATH/metadata/exif

steps:
  exif-extract:
    command: exif-extract $NODE_PATH
    pool: media
    kind: ingest
    priority: 100
    requires:
      cpu: 1
```

The pipeline has one step, which reads the file's metadata and writes it as `metadata/exif`. The step does not start the next pipeline itself. Instead, a service named `media-bridge` watches the changes and announces what they mean as **facts**. When `metadata/exif` is filled, the service announces `media.metadata.extracted`, and every pipeline that names that fact starts. A step only writes to the tree, so the facts can never disagree with what is stored.

After that, the work splits into several pipelines:

| Pipeline              | Starts when           | What it makes                                                |
| --------------------- | --------------------- | ------------------------------------------------------------ |
| `media-stills`        | the metadata is read  | Thumbnails and display sizes, posters, waveforms             |
| `media-transcode`     | the metadata is read  | A video or recording that the browser can play, and chapters |
| `media-embed-picture` | the metadata is read  | Vectors of a photo, or of a video's keyframes                |
| `media-fingerprint`   | the metadata is read  | Fingerprints that find copies                                |
| `media-ocr`           | the metadata is read  | Text written in a picture                                    |
| `media-transcribe`    | the metadata is read  | A transcript of what is said                                 |
| `document-index`      | a document is written | A document's text                                            |

The [Archive](../../docs/archive/index.md) adds the meaning of the results. Its pipeline `media-interpret` uses the metadata to decide when and where the file was taken. The work on faces and the camera starts only after that, on a second fact, `media.metadata.interpreted`. The work on a recording's voices waits for the recording's transcript.

Step through the pipelines that follow one photo or one video. Choose a box to see what starts it and what it writes:

<figure class="demo" id="graph"><p class="demo-fallback">For a photo, <code>media-ingest</code> runs first. Then <code>media-stills</code>, <code>media-embed-picture</code>, <code>media-fingerprint</code>, <code>media-ocr</code> and <code>media-interpret</code> run side by side. When the date and the position are known, <code>media-faces</code>, <code>media-camera</code>, <code>media-geocode</code>, <code>location-link-point</code> and <code>media-weather</code> run, and <code>media-face-assign</code> runs after the faces. A video also gets <code>media-transcode</code> and <code>media-transcribe</code>, and then <code>media-voiceprint</code> and <code>media-speaker-assign</code>.</p></figure>

A folder can turn off a family of pipelines. If a folder's `processing` setting is `["renditions"]`, its files get their sizes made, but no faces, text, vectors or fingerprints. The list is in [Which processing a folder wants](../../docs/concepts/pipelines.md).

## What is written, and where

Everything that EiN derives from a file is stored **beneath the file**, or in its attributes. Here are some attributes of a 20-second video from [the demo](https://demo.einhq.eu), filmed on a sailing trip:

```yaml
codec: hevc
duration: 19.6
faceCount: 1
facesBy: retinaface-r34+transface
pictureVectorsBy: ViT-SO400M-16-SigLIP2-384__webli
speakerCount: 1
takenAt: '2025-08-04T12:01:30'
takenAtSource: camera
textVectorsBy: bge-m3
transcriptWith: >-
  whisper-large-v3:vad=0.2+aed0.4/800/2000,nospeech=0.8,on=cuda:float16,lang=auto:3:sv,da@0.1,words=0
```

And these are the nodes beneath the video:

| Node                                         | What it is                                             |
| -------------------------------------------- | ------------------------------------------------------ |
| `thumbnails/320x320.avif` … `1600x1600.avif` | Four still pictures, in AVIF                           |
| `thumbnails/1920x1080.mp4`                   | The video in AV1, which the viewer plays               |
| `thumbnails/480x480.mp4`                     | A silent clip that plays under the pointer             |
| `thumbnails/storyboard-160.avif`             | Frames on one sheet, for the player's timeline         |
| `metadata/exif`                              | Everything the file's metadata says                    |
| `metadata/chapters`                          | The cuts in the video, as WebVTT                       |
| `metadata/transcript`                        | What is said, as WebVTT                                |
| `metadata/picture/k0` … `k7`                 | A picture vector for each of eight keyframes           |
| `metadata/sscd-video-keyframe-0` … `7`       | A fingerprint for each keyframe                        |
| `position`                                   | Where it was taken, with the address and the weather   |
| `regions/face-0`                             | A face: its box, when it is on screen, and whose it is |

The transcript begins like this. Search finds the video by these words, and opens it at the right second:

```text
WEBVTT

1
00:00:00.000 --> 00:00:04.220
right so this is us here at the north end of the island tomorrow we go out through this channel
```

EiN keeps bytes in three places, called **tiers**:

- **`disk`** holds your originals. Nothing writes over an uploaded photo.
- **`volatile`** holds the data that can be made again: renditions and face crops. It can sit on a faster or cheaper disk.
- **`db`** holds small text that belongs with the database, such as transcripts and the text read from pictures.

The vectors are rows in PostgreSQL, which searches them with pgvector.

The sizes of the renditions are not built in. They are listed in `/etc/renditions.yaml`, which you can edit:

```yaml
image:
  thumb: { width: 320, height: 320, fit: cover, quality: 55, kinds: [photo, video, audio, document] }
  grid: { width: 512, height: 512, fit: contain, quality: 58, kinds: [photo, video, audio, document] }
  small: { width: 800, height: 800, fit: contain, quality: 60, kinds: [photo, video, audio, document] }
```

### Keeping it current

Every file is **marked with what made each result**, as the attributes above show. Hourly services compare the marks with what is in use now. `renditions-heal` looks for files made with another size table. `pictures-heal` and `text-heal` look for results from another model or other settings. They announce those files again, and that work goes **behind all other work**. If you change the picture model, the whole archive is embedded again, but new uploads still go first.

The same scans are also commands. With `-n`, they only count:

```bash
renditions-scan -n -v
pictures-scan -n -v
text-scan -n -v
```

A new reading never replaces a text or a transcript that a person has corrected.

## Pools and workers

An import of ten thousand files must not start ten thousand jobs. So a slow step goes into a **pool**, `/var/pools/media`, as a job. The job waits there, and it has a **kind**, such as `ingest`, `faces` or `transcribe`. Two workers take jobs from the pool:

- **`media-worker`** runs the work that is not a model request: reading files, renditions, fingerprints, dates and places. It has a budget of processor slots, two by default, and a transcode takes both.
- **`models`** runs the steps that need a model. By default, it keeps two requests running at the same time.

The `models` worker stays on **one kind at a time**, for up to an hour. Loading a model takes a while. If the worker offered every kind at once, the media service would have to switch between them. Among jobs of the same kind, priority decides. Some of the processor slots are reserved for the work that comes after ingest, so a long import does not hold back thumbnails.

The pool is made of nodes, so a restart loses no work. The **Work** tab of the Status page shows the pool from left to right:

![The Work tab of the System status page, with the columns Not started, In line, Running in EiN, At the media service and On a model. Nothing is waiting, and two search models are loaded](../../assets/shots/system-work.webp "Where the work is. You can also get every number here from a command.")

## The media service

**EiN itself runs no media tool.** ffmpeg, ImageMagick, exiftool and the models are in a container of their own beside EiN. This container is the **media service**, or EMS. The part of it in EiN is the [`ems` module](https://github.com/einhq/module-ems), which has a client, the health checks and the settings.

A step such as `detect-faces` sends the media service an HTTP request that names the file. The service reads the file and does the work. Then it answers, or it writes the result where EiN asked. The service **keeps no data** and knows nothing about the tree.

The service does not mount EiN's folders either. While one request lasts, EiN serves the files of that request over SFTP, and the service mounts them with sshfs. Inputs are read-only and outputs are write-only, and nothing can be listed or removed.

The image contains these models and tools:

| For                        | Model or tool                                       |
| -------------------------- | --------------------------------------------------- |
| Faces                      | RetinaFace to find faces, TransFace to compare them |
| Picture vectors            | SigLIP 2                                            |
| Text vectors               | bge-m3                                              |
| Transcripts                | Whisper large-v3                                    |
| Who speaks when, and voice | Streaming Sortformer and TitaNet                    |
| Text in pictures           | PP-OCRv6, and two readers for handwriting           |
| Copies                     | SSCD for pictures, Chromaprint for sound            |
| Video, stills, metadata    | FFmpeg, ImageMagick, ExifTool                       |

The [documentation](../../docs/ems/index.md) lists every one of them with its licence.

Keeping the media service separate from EiN has practical effects:

- EiN's own image stays small, and it runs without the media service.
- The models have their own memory. When the process that holds them grows too large, it restarts itself, and the service stays up.
- The media service can run on **another machine**, such as one with a graphics card. A [second one](../../docs/ems/instances.md) can do part of the work.

None of this needs a hosted model. The media service generates no text, and no processing step calls the Assistant's language model. That model can be a hosted one. **No picture, recording or text leaves your machines to be processed.** There is one small exception to keeping everything at home. The Archive asks outside services for [addresses and weather](../../docs/archive/dates-places.md), using the position and the date.

Without the media service, EiN still takes in, keeps and shares files. The steps that need the service wait, and they run when it answers.

## With or without a graphics card

If the media service has an **NVIDIA card**, it uses the card. Otherwise it uses the processor. **Every output is made either way.** A card changes how long the work takes.

- A model that does not fit on the card runs on the processor, with the same weights.
- Video is encoded in AV1. The card does the encoding if it can, and otherwise the processor does it.
- Transcripts from the card and from the processor differ slightly, so a machine with a card always transcribes on the card.
- On the processor, the slow tasks are transcription, handwriting and video encoding.

When there is no indexing work, search gets the card. The models that read your query move onto the card, and they leave it again when work arrives.

![The Media service tab: it is healthy and shows its version and graphics card, how the card's memory is split between the search models and the chat model, and which models it holds](../../assets/shots/system-ems.webp "The Media service tab shows which model is where. Here the card is idle, so search runs on it.")

The image is about **30 GB**, since it carries every model. The installer adds it with `--ems`. With the media service, the installer asks for **16 GB of memory**, and 32 GB is recommended. A first import of a large archive takes a long time. It runs in the background, and what you upload meanwhile can go first. For that, put the import's folder in the **bulk lane** with `attrs -s lane=bulk <folder>`.

## When a step fails

A step uses its exit status to report how it failed. The pool handles the three cases differently:

| Exit status | Means                                                  | What EiN does                                                                      |
| ----------- | ------------------------------------------------------ | ---------------------------------------------------------------------------------- |
| `75`        | The service that the step needs cannot do the work now | The job waits, for 30 seconds at first and up to 10 minutes. It uses up no attempt |
| `65`        | The file is the problem                                | The step fails at once and is not tried again                                      |
| other       | The step failed                                        | It uses up one attempt, usually one of three                                       |

So if a media service is down for an hour, nothing fails. A damaged file is not retried in a loop.

When an instance has used up its attempts, EiN runs it again by itself: after an hour, then after six hours, then after a day. If it still fails, it is **marked as needing a person**, and the Status page says so. Commands give the same facts:

```bash
health                        # the verdict, and the checks behind it
pool-stat                     # each line: what is left, how fast
pipeline-instances -s failed  # what failed
pipeline-heal                 # what would be run again
ems-status --brief            # the media service, in one line
```

This is what the commands print on the demo when nothing is waiting:

```console
$ health
healthy: nothing waiting
$ pipeline-heal
would rerun 0, would mark 0 for a person; 0 waiting, 0 failed on their input
```

## Where to read more

[The demo](https://demo.einhq.eu) holds the archive of the invented Wrenfield family. The documentation covers the [Media module](../../docs/media/index.md), the [media service](../../docs/ems/index.md), the [graphics card](../../docs/ems/gpu.md) and [failed work](../../docs/admin/processing.md). The source of [the Media module](https://github.com/einhq/module-media) and [the media service](https://github.com/einhq/ems) is on GitHub.
