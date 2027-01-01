# Processing pictures

This page is for the administrator of an EiN with the [Archive](index.md) installed. It covers the
work the Archive does on every photo, video, recording and document that arrives: its pipelines,
the workers that run them and the commands that run the work again. How much runs at once is set on
the [Media](../media/index.md) module's page.

The pipelines run in core's engine. [Processing and pipelines](../admin/processing.md) covers the
engine itself: watching the work on the **Status** and in the terminal, failed work and how it
is run again, the bulk lane, and the engine's own settings.

## What runs after an upload

When a file arrives, the [Media](../media/index.md) module reads its metadata first
([Reading a file](../media/index.md#reading-a-file)). Then the Archive's `media-interpret` works out
from it when the file was taken and where, side by side with the thumbnails, picture vectors,
fingerprints, text and transcripts; faces and the camera that made the file wait for the date and
place.
[Changes and pipelines](../concepts/pipelines.md#one-upload-start-to-finish) follows one upload from
start to finish.

The Archive runs these services for its processing:

| Service          | What it does                                                                                                                         |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `archive-bridge` | Turns changes into the events the Archive's pipelines wait for                                                                       |
| `media-heal`     | Starts a pass of the `media-heal` pipeline when one is due (see [Close gaps the pipelines missed](#close-gaps-the-pipelines-missed)) |
| `geocoder`       | Looks up the street addresses of pictures and the names of the places tracks stayed at (see [The workers](#the-workers))             |

The steps themselves are run by the [Media](../media/index.md) module's workers, which take the
kinds of work the Archive names for them: `media-worker` the rest, such as dating and placing
files, matching faces, duplicates and staging; `models` the work
done by a model in the [media service](../ems/index.md), such as finding faces or transcribing
speech, and `models-second` the same beside it when it is on. [The workers](#the-workers) lists the
kinds.

Its other services, which keep albums, person covers, label suggestions and staging up to date,
are listed in [Services and logs](../admin/services-logs.md). Most of the model work and much of
the media work are calls into the media service: without it, those steps wait, and their kinds
show **waiting for EMS** on the **Status**.

## The Archive's pipelines

The Media module's own, which read a file and make its renditions, vectors, fingerprints, text and
transcripts, are listed on [its page](../media/index.md#its-pipelines).

| Pipeline                 | Starts on                                                            | What it does                                                                                                                                               | Kind of work                          |
| ------------------------ | -------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| `media-interpret`        | `media.metadata.extracted`                                           | When a photo, video or recording was taken and where, from its metadata, a sidecar and its name                                                            | `interpret`                           |
| `media-raw`              | `media.file.discovered`, for a camera RAW                            | Files a camera RAW as a version of the picture of the same shot                                                                                            | run by the engine                     |
| `media-faces`            | `media.metadata.interpreted`, for a picture                          | Finds the faces in a photo and crops each one                                                                                                              | `faces`, `face-crops`                 |
| `media-video-faces`      | `media.metadata.interpreted`, for a video                            | Finds the faces in a video and when each is on screen, and crops each one                                                                                  | `faces`, `face-crops`                 |
| `media-faces-stale`      | `media.faces.stale`                                                  | Finds the faces again when other face models found them, keeping who each one is                                                                           | `faces`, `face-crops`                 |
| `media-faces-profiles`   | `media.faces.profiles-owed`                                          | Looks through a photo again for the faces in profile an earlier version left out, and leaves every other face as it is                                     | `faces`, `face-crops`                 |
| `media-face-assign`      | `media.faces.completed`, with faces found, `media.faces.unhidden`    | Matches the faces found in a file to people                                                                                                                | `person-assign`                       |
| `media-voiceprint`       | `media.transcript.generated`, `media.speakers.missing`               | Who speaks when in a recording, with a voiceprint per voice                                                                                                | `diarize`                             |
| `media-voiceprint-stale` | `media.speakers.stale`                                               | Finds a recording's voices again when the media service runs other voice models, keeping the names given                                                   | `diarize`                             |
| `media-speaker-assign`   | `media.speakers.detected`, `media.speakers.face-changed`             | Decides which person each voice is                                                                                                                         | `person-assign`                       |
| `media-speaker-faces`    | `media.faces.completed`, for a video with voices                     | Ties a video's voices to the faces seen speaking them, once its faces are found                                                                            | `diarize`, `person-assign`            |
| `media-camera`           | `media.metadata.interpreted`, with a camera in it                    | Links a file to the camera or phone that took it                                                                                                           | run by the engine                     |
| `media-camera-cover`     | `media.renditions.made`, for a video                                 | Offers a video's poster frame to the camera that took it, once its renditions are made                                                                     | run by the engine                     |
| `media-damage`           | `media.metadata.interpreted`, for a scan, and `media.damage.missing` | How faded, dusty, scratched, blurred and shaken a scan is                                                                                                  | `damage`                              |
| `media-geocode`          | `media.position.available`                                           | Looks up the address of a file's GPS position                                                                                                              | `geocode-own`, `geocode`              |
| `media-weather`          | `location.point.changed`, `media.weather.owed`                       | Looks up the weather a photo was taken in, at its GPS position and its date                                                                                | run by the engine                     |
| `media-album`            | `media.album.members-changed`                                        | An album's stacks, time span, missing cover and profile, when its members change                                                                           | run by the engine                     |
| `media-duplicates`       | `media.duplicates.stale`                                             | Files a camera RAW under a picture of its shot that came later, and decides the duplicate findings of a staged file again, or once its fingerprints are in | `dedupe`                              |
| `location-link-point`    | `location.point.changed`                                             | Links a photo to the location that contains its GPS point                                                                                                  | run by the engine                     |
| `location-upkeep`        | `location.changed`                                                   | Redraws a location and relinks the photos inside it when it or its photos change                                                                           | run by the engine                     |
| `staging-unzip`          | a file `updated` in a staging category                               | Expands a zip that lands in a staging category, then removes the zip                                                                                       | `unzip`                               |
| `staging-sidecars`       | `staging.sidecars.arrived`                                           | Pairs Takeout and XMP sidecars with their files                                                                                                            | `sidecars`                            |
| `staging-organize`       | `staging.category.changed`                                           | Plans a staging category's suggested groups again                                                                                                          | `organize`                            |
| `track-stage`            | a file `updated` in staging                                          | Gives a GPX file dropped in staging to the device it was recorded on                                                                                       | run by the engine                     |
| `track-trips`            | `track.changed`                                                      | Finds a track's trips again after points arrive, names the places it stayed, and looks up their weather                                                    | `track-places`, and run by the engine |
| `gedcom-stage`           | a file `updated` in staging, a `.ged`                                | Moves a GEDCOM file dropped in staging to `genealogy/`, to be looked over and imported                                                                     | run by the engine                     |
| `media-heal`             | `media.heal.due`                                                     | Goes through the albums or a staging area and announces the files missing work the other pipelines should have done                                        | run by the engine                     |

## Which processing a folder gets

Each media pipeline belongs to a family of work, which it names with `wants`, so a folder can ask
for only some of it ([Which processing a folder wants](../concepts/pipelines.md#which-processing-a-folder-wants)):

| Family            | What it covers                                                                                                                           | Pipelines                                                                                                        |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `renditions`      | A picture's sizes, a video's poster frames, hover clip, playable copy, storyboard and chapters, a recording's playable copy and waveform | the Media module's `media-stills` and `media-transcode`                                                          |
| `picture-vectors` | Searching by what is in a picture                                                                                                        | the Media module's `media-embed-picture`                                                                         |
| `text`            | The text written in a picture, and a document's text                                                                                     | the Media module's `media-ocr`, `document-index` and `media-embed-text`                                          |
| `transcripts`     | What is said in a video or recording                                                                                                     | the Media module's `media-transcribe` and `media-embed-text`                                                     |
| `fingerprints`    | The fingerprints that find copies, look-alikes and photo stacks                                                                          | the Media module's `media-fingerprint`                                                                           |
| `archive`         | The date and the place, faces and voices and who they are, duplicates, the camera, the weather, a scan's damage                          | `media-interpret`, `media-damage`, and the face, voice, camera, geocoding, weather and duplicate pipelines above |

The Media module's `media-ingest` and `media-reindex` name no family, since every family needs what
they read, and nor do the pipelines that work on the Archive's own folders and on the devices'
tracks: albums, staging, tracks and places. A folder with `processing` set to `["renditions"]` gets its pictures read and their
sizes made, and no dates worked out, no faces, text, picture vectors or fingerprints. A staging
area wants every family but `text`: its files get everything else while they wait, and their text
is read once they are filed into a folder that wants it.

## The renditions

The thumbnails, display sizes and playable copies of the Archive's pictures, videos and recordings,
and the pipelines that make them, `media-stills` and `media-transcode`, are the Media module's:
[The renditions it makes](../media/index.md#the-renditions-it-makes). The Archive's own are a
picture's and a video's face crops, which `detect-faces` cuts, `file-set-orientation` cuts again
when a picture is turned, and `regenerate-face-crops --missing` cuts where one was left empty. The
face pipelines run it on each file after `detect-faces`, as a step of kind `face-crops`, so a crop the
media service could not cut during detection is cut once it can.

## The workers

Every kind of work above that is not run by the engine goes as a job into the pool
`/var/pools/media`, where the [Media](../media/index.md) module's workers take it: the Archive names
its kinds for them. `media-worker` takes the Archive's `unzip`, `interpret`, `face-crops`,
`person-assign`, `dedupe`, `organize` and `sidecars`, beside the Media module's own
`ingest`, `stills`, `transcode` and `fingerprint`; `models` takes the Archive's `faces`, `diarize`
and `damage`, beside the Media module's `shots`, `embed-picture`, `ocr`, `embed-text`, `transcribe`
and `restore`,
and `models-second` the same kinds in the reverse order. How much of it runs at once is set there,
in [How much runs at once](../media/index.md#how-much-runs-at-once).

The Archive's own `geocoder` takes `geocode-own`, four at a time, and beside it `geocode` and
`track-places`, four at a time. They wait for an answer from an address server rather than work on this
machine, and OpenStreetMap's public one is asked at its own slow pace
([Where the maps and addresses come from](places.md#where-the-maps-and-addresses-come-from)), so they
hold up none of the other work. `geocode-own` asks [a server of your own](places.md#look-addresses-up-on-a-server-of-your-own),
when you have one, and never the public one. Only a picture it has no address for goes on to `geocode`,
so pictures that wait for the public server do not hold up those yours can answer.

## Run work again on purpose

| You want to                                                    | Run                                                                                         |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Run one pipeline on one file                                   | `pipeline-start media-faces /archive/albums/Christmas_2019/IMG_2041.jpg`                    |
| Transcode a video again although it has renditions             | `pipeline-start --var FORCE=-f media-transcode /archive/albums/Christmas_2019/MVI_0412.mp4` |
| Announce files the Archive never saw, or that are missing work | `media-scan /archive/albums`                                                                |
| Embed the stored texts and transcripts again, as they are      | `media-reembed`                                                                             |
| Encode the face crops again without finding the faces again    | `regenerate-face-crops --limit 200`                                                         |
| Cut the face crops a crash left empty, or never cut            | `regenerate-face-crops --missing --limit 200`                                               |

`media-transcode`, `media-transcribe`, `media-embed-picture` and `media-ocr` declare `FORCE`, which
`-f` makes them redo work already done. [`pipeline-start`](../admin/processing.md#run-work-again-on-purpose)
is core's, `media-reembed` the [Media](../media/commands.md#media-reembed) module's, and the others
the Archive's, which [Archive commands](commands.md) lists with their options.

### Close gaps the pipelines missed

`media-scan` walks a folder and announces each file that was never taken in, or that lacks
something a pipeline should have given it: its date and place, faces or voices, its address, or
the weather it was taken in. Each pipeline then skips what is already done. It passes over EiN's
own folders, `/usr`, `/etc`, `/var`, `/dev` and `/tmp`, whose pictures are nobody's media, and over
work that failed on a file that has not changed since: that work is run again like any other
[failed work](../admin/processing.md), and the scan says how many it left to that.

What describes a file is the Media module's to keep current, in every folder:
[renditions](../media/index.md#renditions-kept-current), [picture vectors](../media/index.md#picture-vectors),
[fingerprints](../media/index.md#fingerprints) and [text, transcripts and their vectors](../media/index.md#text-and-transcripts-kept-current).

The `media-heal` pipeline runs `media-scan` for you over `/archive/albums` and over each user's
staged files, `/home/<user>/staging/files`, whose faces staging uses to suggest groups. Each pass is one instance, which
shows under **Ongoing** on the **Status** with how far through its folder it has come; it is
housekeeping, not work waiting, so `health` does not count it. A pass holds back a gap whose
pipeline already has work waiting, so it never repeats what is already on its way, and announces
the rest: a long queue of one kind of work, such as faces, does not keep voices or transcripts
from being found. It announces every gap as it finds it, so the work it starts shows on the
Status page and in `health` until it is done. It remembers where it is every thousand files, so a
restart of EiN does not send it back to the beginning. When a pass ends, the **Output** of its step
says how many files it went through, how many gaps it announced and which kinds it held back. A
pass that fails is a failed instance, run again like any other [failed work](../admin/processing.md).

The `media-heal` service says when a pass is due. It looks every `CFG_MEDIA_HEAL_INTERVAL` seconds
(900) and, unless a pass is running, starts one over the first folder, the albums before the staging
areas, whose pass is due: one runs at a time. A folder's pass is not due when its last one failed, or
when every kind of gap it would look for has work waiting. The kinds a folder's last pass held back
get a pass of their own once their pipelines have nothing waiting. After a pass that finds nothing
and holds nothing back, that folder rests for `CFG_MEDIA_HEAL_REST` seconds (21600, six hours). `media-heal -n` says whether a pass is due now,
and `media-heal --rest 0` starts one without waiting out the rest.

Faces are compared with the models the media service runs now, so a scan needs the service to
answer. While it does not, a pass ends
without going through the archive, and the service starts it again at its next look, rather than
going on without those checks. Run by hand, `media-scan`
goes on and names the kinds of gap it could not check; scan for those again with `--only` and
`--restart` once the service is back.

Run it by hand after installing the Archive on files that were already there, or to look at one
folder:

```bash
# in EiN's terminal
media-scan -n /archive/albums/Christmas_2019    # only report what it would announce
media-scan /archive/albums/Christmas_2019
```

A run examines up to 20000 files (`--scan-limit`) and announces up to 1000 (`--limit`), and
remembers where it stopped, so the next run goes on from there; `--restart` starts from the top. It
announces fewer as running `media-ingest` instances and waiting triggers add up, and nothing once they reach 500
(`--max-active`).

## Work in the bulk lane

Work that nobody waits on runs in core's [bulk lane](../admin/processing.md#the-bulk-lane), below
all other work, so what people upload in the meantime is processed first:

- a `media-heal` pass (see [Close gaps the pipelines missed](#close-gaps-the-pipelines-missed));
- finding a recording's voices again when other voice models found them;
- the work the Media module's hourly scans announce, such as `renditions-scan` and `pictures-scan`
  ([Media](../media/index.md)).

Staging categories put no work there: what people upload is read and grouped as soon as it can
be. To put the work on the files under a folder behind the rest, set its `lane` attribute to
`bulk`; see [The bulk lane](../media/index.md#the-bulk-lane) on the Media module's page.

## Related pages

- [Processing and pipelines](../admin/processing.md): the engine, failed work, and watching it all.
- [The media service](../ems/index.md): where the model work and much of the media work runs.
- [Supported files](file-types.md): what the Archive reads and makes of each kind of file.
- [Staging for administrators](staging-admin.md): categories and the staging work.
- [Troubleshooting](../admin/troubleshooting.md): when photos do not get thumbnails, faces or dates.
- [Archive commands](commands.md): every command the Archive adds.
