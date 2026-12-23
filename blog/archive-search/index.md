---
date: 2026-12-08
summary: "How EiN searches a family archive by words, pictures, people and dates, and how the Assistant answers questions by running EiN's commands as the person who asks."
cover: postcard.webp
---

# The Archive: search and the Assistant

This post is about finding things in [the Archive](https://einhq.eu/blog/the-archive/), EiN's module for a family's photos, videos, recordings and documents. Earlier parts of this series cover its [files, albums, people and places](https://einhq.eu/blog/the-archive/) and [what EiN derives from each file](https://einhq.eu/blog/what-ein-derives/). Search reads that derived information. There are two ways to find things. **Search** takes words, people, places and dates, and ranks what matches. The **Assistant** is a chat that answers a question by running EiN's commands. The post walks through what a query turns into and where the language model runs. It also explains why neither Search nor the Assistant shows you what you may not read.

## One command behind the search box

The search pages in the web UI and the `search` command in the terminal are the same thing:

```bash
search 'Christmas tree' --kind photo
search boat --subject person:Freya_Wrenfield
search --occasion midsummer --from 1995 --to 2000
```

A query has a few kinds of parts: words, a time window, an area on the map, a kind, labels, people and places, an album. **Every part works on its own.** One of them produces the candidates, and the others filter them. With no words and no filter at all, the timeline produces the candidates, newest first.

`search` itself knows nothing about photos. It asks each command on the path whose name starts with `search-` what kinds of things it can find. The Archive brings `search-media`, `search-people`, `search-album`, `search-location` and more. Your own module adds a provider in the same way.

## What the words are compared with

For media, `search-media` looks in several places at once. Each of these places is a **channel** of its own:

- **What a picture shows.** The [media service](../../docs/ems/index.md) has a vector for every photo, and for keyframes of every video. It uses the SigLIP2 model to turn your words into a vector in the same space. Nothing needs to be labelled first.
- **Text in pictures and documents**, such as a postcard or a letter. It is searched by meaning and by its exact words.
- **Speech** in videos and recordings. It is searched a minute at a time, by meaning and by its exact words. A match opens the file at that moment.
- **Descriptions** that someone wrote.
- **File names.**

The scores of different channels cannot be compared, because a picture's similarity and a match on a file name are on different scales. So EiN compares only **ranks**. For each channel that found a file, EiN divides the channel's weight by 60 plus the file's rank in that channel. The file's score is the sum of these values. The weights are in the source:

```ts
const CHANNEL_WEIGHTS: Record<SearchRankChannel, number> = {
  picture: 1,
  content: 0.3,
  document: 1.5,
  authored: 0.9,
  name: 1.6,
  description: 0.3,
  transcript: 0.3,
  members: 0.5,
  subject: 0.7,
};
```

This is **reciprocal rank fusion**. A match on a name weighs most, because when you search for a person by name, you usually mean that person. `--fields channels` shows which channel found each result. In this example, two channels find the words of a postcard: the text in the picture, and what the picture shows.

```console
$ search 'the cottage is ours' -l 3 --fields channels
100.0%  1968-08-21  photo     /archive/albums/cornwall-1968/img20120303_133900582.jpg
         content #1, picture #1
 83.7%              document  /archive/albums/papers/Letter 1994.pdf
         document #1, content #8
 75.7%  2025-04-22  photo     /archive/albums/erik-archipelago/IMG_0592.HEIC
         picture #2
```

The percentage compares each result with the best one. It does not measure how sure EiN is. A picture that is too unlike the words is left out completely. This also applies inside one person's photos.

## From a sentence to filters

In the web UI you can write a sentence. Type `Freya on a boat` and press <kbd>Enter</kbd>, and the sentence becomes a person and a description:

![The Media page with a search for Freya on a boat. It shows a chip for Freya Wrenfield, the word boat still in the box, the Interpreted filter that lists both, and four pictures of Freya with match percentages](chips.webp "The chip is a filter. The word left in the box is searched by meaning.")

EiN reads the sentence in two passes:

1. **Rules** read years and kinds, in English and Swedish. `before 1980` and `videos` need no model.
2. A **language model** proposes which words are people, places and descriptions.

The model only proposes. **The code resolves every name** against the archive. A name that several people share means all of them. A place that is not one of your saved locations becomes an area on the map. To work out who `me` and `my mother` are, EiN uses the person that your account is linked to, and the family tree. A name that matches nobody is searched as words, and the page says so.

The chips show how EiN understood the sentence, and you can remove each of them. Without a language model, only the first pass runs.

## Permissions: what you may not read is not found

As [the first post](../meet-ein/index.md) describes, every node has an owner, a group, mode bits and an access list. Search does not add its own permission system. It also keeps no index of its own that gets around the existing permissions:

- A query to PostgreSQL carries **the reader's permissions in its SQL**. A row that the reader may not read is never returned. Counts are made from the same rows.
- The vector index cannot see permissions. So EiN asks it for twice as many matches as it needs, and drops the ones that the reader may not read:

```ts
// Over-fetch: the registry cannot see access, and filtering drops rows.
const own = await this.regs.embedding.findSimilar(embeddingType, data, bypassesAccess(access) ? limit : limit * 2, threshold, within);
matches.push(...await this.onlyVisible(access, own, (match) => [match.id]));
```

A vector is also a node, and it is a child of its file. `onlyVisible` checks that the reader can reach it through the folders above as well. A private album is listed, counted and found only for its owner and the administrator. Files still in [staging](../../docs/archive/staging.md) are left out of the library's searches until they are filed.

## The Assistant: commands, run as you

The [Assistant](../../docs/assistant/index.md) is a module of its own. It adds a chat, which you can open on its own page or in a drawer beside any page. Each question goes through a short loop:

- A language model is given a system message and a list of **tools**.
- It calls one tool, which is an EiN command.
- The command runs **as the person asking**, and the model reads what it printed.
- When the model has enough information, it answers. It gets 12 tool calls. If its answer is sent back to it so that it can read more, it gets a few more calls.

So the Assistant sees exactly what you see. It has no access of its own and no copy of the archive.

Here is one exchange with the demo archive of the invented Wrenfield family. Step through it, or choose a step:

<figure class="demo" id="chat"><p class="demo-fallback">The question was <em>What did Peggy write on the postcard from Cornwall? How old was Helen when it was sent?</em> The Assistant first ran <code>search --limit=20 'postcard Cornwall Peggy'</code>. Then it ran <code>media-details</code> on the first hit, which holds the text read from the card. Last, it ran <code>person-info</code> on Helen Okafor, born 3 May 1958. It answered with the text of the postcard and said that Helen was 10.</p></figure>

The answer is right about the card and about Helen's age. It also says that the card was sent on 30 August. It was not. The card is dated 21 August, and says "Back on the 30th". The model is small, and it can misread a result and still sound sure. That is why **every command and its output can be opened** under the answer.

![The Chat page. It shows the question about the postcard, the line Ran 3 commands, an answer that quotes the card and gives Helen's age, a grid of pictures and the button Show in search](chat.webp "The grid shows what the last search found, with the postcard first. The Show in search button opens the same search on the Media page.")

Links in an answer are checked before you get it. A link is left as plain words if it points to something that does not exist, or that you may not see.

A simple request for pictures, such as `Show photos of Peggy Wrenfield in Falmouth`, can skip the loop. EiN reads the sentence in the same way as the search box does, searches once and answers.

## Changes are proposals

The model can suggest commands that change things, but it is not allowed to run them. Every command says in its own `--help` spec whether it reads or writes. A line that only reads runs at once. A line that writes ends the turn with a **proposal card**, which holds the exact commands. In this example, the Assistant was asked to add to Ruby Wrenfield's timeline that she graduated in December 2021. The card reads:

```bash
set -e

# Add an event (blob) to a person, album, location or camera
person-add-event --type=graduation --date=2021-12 /archive/people/Ruby_Wrenfield
```

You can run it, edit it or decline it. It runs as you, as if you had typed it. EiN, not the model, decides what counts as a change. You can ask EiN from the terminal:

```console
$ assistant-commands judge 'person-add-event --type=graduation --date=2021-12 /archive/people/Ruby_Wrenfield'
write
  person-add-event changes something
```

## How a module teaches it

The Assistant does not know any module by name. Each module has a folder, `etc/assistant.d/`:

| File         | What it gives the Assistant                             |
| ------------ | ------------------------------------------------------- |
| `tools`      | Commands the model may call directly, one per line      |
| `prompt.md`  | Where the module keeps things, and which command to use |
| `cards.json` | Pages drawn under an answer, such as a map or a tree    |
| `examples`   | Questions an empty chat suggests                        |
| `eval.json`  | Questions, each with commands that are known to be good |

The command's own `--help` describes each tool, so nothing is written twice. The rest of EiN, such as services, pipelines and settings, is not listed. The model finds it with `find_commands`. The model says what a command should do, and `find_commands` searches every command for that. `agent-eval` asks the modules' questions through the same loop, and scores the commands that the model reached. [Teaching the assistant](../../docs/assistant/teaching.md) covers all of it.

## The language model: in the house or hosted

The module does not include a model. It uses the OpenAI chat API, and you choose who answers:

- **On your machine.** `setup.sh --llm` adds a container with llama.cpp and the model Qwen3.5-4B. The model runs on the graphics card or the processor. Nothing you ask leaves the machine. The prompts are tuned for this model.
- **A hosted provider**, such as Anthropic, OpenAI or Mistral AI, or any service with an OpenAI-compatible API. You set it on the **Settings** page, with your own key.

If you use a provider, this information leaves the house:

- your question, your name and what page you are on;
- everything the commands print while answering: names, dates, places, captions and the text of files it reads;
- sentences typed into the search box, because the same model reads them.

**Pictures, videos and recordings are never sent.** Above the question box, the chat shows a line that names the provider. Whichever model you choose, your own media service processes the pictures.

With either choice, one thing is sent out. If a search names a place that is not one of your saved locations, EiN looks it up with OpenStreetMap's Nominatim service, to find its area.

## Where to read more

[The demo](https://demo.einhq.eu) has the Wrenfield archive, and you can browse it without signing in. The Assistant is not installed there. The documentation covers [searching](../../docs/archive/search.md), [the chat](../../docs/assistant/chat.md) and [the language model](../../docs/assistant/language-model.md). The source of the Assistant is on [GitHub](https://github.com/einhq/module-assistant).
