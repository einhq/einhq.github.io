# The language model

The assistant's chat, and the search box when you type a sentence, read people's words with a language model. This page is for the administrator who sets that model up: on the machine EiN runs on, on its graphics card or processor, or at a hosted provider, and how to check that it answers. It applies once the [Assistant](index.md) module is installed.

## What the language model is for

EiN asks the language model in three places:

- **The chat.** Every answer in the chat comes from the model, which runs EiN's commands to look things up. [Chatting with the assistant](chat.md) shows it from the user's side.
- **The search box.** With the [Archive](../archive/index.md) installed, when someone types a sentence, such as `photos of Ruby Wrenfield from 1987`, the Archive's search parser asks the model which words are people, places, years and kinds of media. When the model does not answer within 20 seconds, the parser reads the sentence with its own rules instead, so search keeps working without it.
- **Plain picture requests in the chat**, such as "Show photos of Peggy Wrenfield from 1990", which go through the same search parser and are answered with one search.

All three belong to the **assistant** module. Without it installed, EiN asks no language model at all; [The Assistant](index.md#install-it) shows how to install it.

The language model does no media processing. Faces, picture descriptions, transcripts and the vectors that find things by meaning come from the [media service](../ems/index.md), which runs models of its own.

## Choose where the model runs

| Where                                 | How you set it up                                       | What it costs                                                                                                      |
| ------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| On this machine, on the graphics card | `setup.sh --llm` on a machine with an NVIDIA card       | Part of the card's memory, shared with the media service. Answers in seconds.                                      |
| On this machine, on the processor     | `setup.sh --llm` on a machine without a card            | Memory and processor time. The answers are the same, only slower.                                                  |
| At a hosted provider                  | **Settings → System → Language model**, or `~/ein/.env` | The provider's charges. Questions, and what the assistant reads in the archive to answer them, leave your machine. |

The model EiN runs itself is Qwen3.5-4B in llama.cpp's server. The prompts, the chat's shortcuts and the assistant's test questions are tuned for that model, and it is the only one EiN calls tried. Any service that speaks the OpenAI chat API can stand in for it: a hosted provider such as OpenAI, OpenRouter, Mistral or Groq, or a server of your own such as vLLM, Ollama or LM Studio.

## Run the model on your machine

1. Add the model on the machine EiN runs on:

   ```bash
   # on the machine EiN runs on
   ~/ein/setup.sh --llm
   ```

   `setup.sh` keeps `EIN_LLM=1` in `~/ein/.env`, adds an `llm` container, and restarts EiN. When the first install found an NVIDIA card (`EIN_GPU=1` in `.env`), the container gets the card. The installer takes the same option: `curl -fsSL https://einhq.eu/install.sh | bash -s -- --llm`.

2. Wait for the model to download. On its first start the container fetches the model file from Hugging Face into the `llm` folder of your data folder (`~/ein/data/llm` unless you chose another), a download of several gigabytes. Follow it with:

   ```bash
   # on the machine EiN runs on, in ~/ein
   podman compose logs -f llm
   ```

   The model is ready when the log says the server is listening on port 8190. A later start reads the file from disk and takes a minute or two.

3. Check that EiN reaches it. In EiN's terminal:

   ```bash
   # in EiN's terminal
   llm-status --checks
   ```

   ```text
   ok    llm  ours, qwen3.5-4b at http://llm:8190, on the card
   ```

   `on the CPU` instead of `on the card` means the model runs on the processor. [Check that the model answers](#check-that-the-model-answers) explains the other lines you may see.

4. Open the chat and ask something. The first answer after a start can take longer, while the model reads the assistant's instructions for the first time.

The commands on this page are written for podman. With Docker, write `docker compose` where they say `podman compose`.

### What the container runs

| What     | Value                                                                                           |
| -------- | ----------------------------------------------------------------------------------------------- |
| Model    | `Qwen3.5-4B-Q8_0.gguf` from `unsloth/Qwen3.5-4B-GGUF`, named `qwen3.5-4b`                       |
| Server   | llama.cpp's server, a ready-made image pinned to one build                                      |
| Address  | `http://llm:8190`, on the compose network only; nothing outside the containers reaches it       |
| Key      | `LLM_KEY` in `.env`, which `setup.sh` makes and gives EiN; the model answers nothing without it |
| Context  | 32768 tokens: the most of a conversation the model reads at once, cached at 8 bits              |
| Requests | One at a time; a second question waits until the first is answered                              |
| Memory   | At most 10 GB (`LLM_MEMORY`)                                                                    |
| Thinking | Off, unless a question asks for it (the chat's **Think harder**)                                |

The server keeps what it last read in a cache, so a follow-up question in the same chat reads only the new message. It stays loaded between questions.

### Share the graphics card with the media service

With the media service on the same card, the two divide its memory. The model leaves the media service `LLM_CARD_RESERVE_MB` of the card, 8800 MB unless you change it, loads as many of its layers as fit in the rest, and runs the others on the processor. It works its part out each time it starts, from what the media service holds then, so it gets the same part whichever of the two started first. On a 16 GB card every layer fits; on a smaller one some run on the processor, and the answers come more slowly.

To change the division, set the media service's share 400 MB below the model's reserve, with the slider on the **Media service** tab or in EiN's terminal, and the reserve in `~/ein/.env`, then start the model again:

```bash
# in EiN's terminal
config set CFG_EMS_CARD_SHARE_MB 8400
```

```ini
# in ~/ein/.env
LLM_CARD_RESERVE_MB=8800   # what the model leaves the media service of the card
```

```bash
# on the machine EiN runs on, in ~/ein
podman compose up -d llm
```

[The graphics card](../ems/gpu.md) covers the card itself, and [Performance and sizing](../admin/performance.md) how much card and memory each part needs.

### Settings for the container

These go in `~/ein/.env` and take effect at the next `podman compose up -d`.

| Variable              | Default                   | What it sets                                                     |
| --------------------- | ------------------------- | ---------------------------------------------------------------- |
| `LLM_GGUF_REPO`       | `unsloth/Qwen3.5-4B-GGUF` | The Hugging Face repository the model file comes from            |
| `LLM_GGUF_FILE`       | `Qwen3.5-4B-Q8_0.gguf`    | The model file                                                   |
| `LLM_CARD_RESERVE_MB` | `8800`                    | How much of the card the model leaves free for the media service |
| `LLM_MEMORY`          | `10g`                     | The most memory the container may use                            |
| `LLM_IMAGE`           | a pinned llama.cpp build  | The server's image                                               |

> [!WARNING]
> The container's chat template is written for Qwen3.5, and the server names whatever it loaded `qwen3.5-4b`. A model of another family needs its own template, which `.env` cannot choose, and the health check cannot tell that it is not the tried model. Change `LLM_GGUF_FILE` only to another quantisation of Qwen3.5-4B, or use a server of your own and point EiN at it as described below.

## Use a hosted provider instead

### On the Settings page

1. Sign in as an administrator, choose **Settings** in the sidebar, and **Language model** under **Set up**.

   ![The Language model page under Set up on Settings → System: Who answers the chat, with This machine chosen, "The model setup.sh --llm runs beside EiN. Nothing leaves the machine.", and the choices Anthropic, OpenAI, Mistral AI and Another service, each with a line on what it takes](../../assets/shots/settings-model.webp "The model on this machine, or a provider's with your key: one choice, and the page asks for what it needs.")

2. Under **Who answers the chat**, choose the provider: **Anthropic**, **OpenAI** or **Mistral AI**. For any other service that speaks the OpenAI chat API, such as OpenRouter, Groq or an Ollama of your own, choose **Another service** and give its **Name**, which the chat shows, and its **Address**, without `/v1`.
3. Paste the key the provider gave you in **Key**. The field's description links to the page in your provider account where keys are made. A server of your own may need none.
4. **Model** suggests a few of the provider's models and starts with the first; keep it or type another, as the provider writes it.
5. Choose **Save**. The four settings are saved together and `llm-link` restarts once ("Restarted llm-link."). Under **Now**, the page asks the model whether it answers, as `llm-status --checks` does.
6. Once the key is saved, **Model** lists every model the provider offers: pick another and **Save** again to change it.

The page says, above **Save**, that questions and what the assistant reads to answer them leave the machine; tell the people who use your EiN before you switch. To go back to the model on your machine, choose **This machine** and **Save**: the four settings are cleared, so what `.env` says is in force again.

A key belongs to its provider. Switching to another service without giving a key removes the one saved here, so it is never sent to the new address. A key that comes from `.env` stays there, and EiN sends it only to the address `.env` names, so another service chosen here is sent the key given for it on the page, or none; a provider from the list asks for its key before it saves.

### In `.env`

1. Open `~/ein/.env` on the machine EiN runs on. The file has the lines ready, commented out. Remove the `#` and fill them in:

   ```ini
   # in ~/ein/.env
   CFG_LLM_URL=https://api.openai.com
   CFG_LLM_KEY=<the key the provider gave you>
   CFG_LLM_PROVIDER=OpenAI
   CFG_LLM_MODEL=<the model's name, as the provider writes it>
   ```

   - `CFG_LLM_URL` is the address of the API without `/v1`.
   - `CFG_LLM_PROVIDER` is the name the chat shows. Always set it for a hosted model: while it is empty, EiN treats the model as running on your machine and tells no one that their questions leave it.
   - `CFG_LLM_MODEL` must be a model the provider offers. Left out, EiN asks for `qwen3.5-4b`, which a provider does not have.

2. Apply it. If the model was running on your machine, take it out at the same time:

   ```bash
   # on the machine EiN runs on, in ~/ein
   ./setup.sh --no-llm      # removes the llm container and restarts EiN; the model file stays
   ```

   Otherwise `podman compose up -d` is enough.

3. Check it with `llm-status --checks` in EiN's terminal:

   ```text
   ok    llm  OpenAI's <model> at https://api.openai.com: questions, and what the assistant reads to answer them, leave this host
   warn  llm model  <model> is untried: the prompts, the fast path and the eval set are tuned for qwen3.5-4b; run agent-eval against it before trusting it
   ```

   The second line is expected for every model but Qwen3.5-4B. It is a warning only: the chat answers, but nobody has measured how well. [Try a model before you rely on it](#try-a-model-before-you-rely-on-it) shows how to measure it.

The same settings are also, one by one, in the **Assistant** category of **Settings → System**: **Language model address**, **Language model key**, **Language model provider** and **Language model**. A value saved on the page wins over `.env` and shows the badge **Set here**; a value from `.env` shows **From deployment**. **Restore inherited value** goes back to the one from `.env`. In the terminal, `config set` saves the four together, as the page does ([reference](../reference/commands-core.md#config-set)):

```bash
# in EiN's terminal; the leading space keeps the key out of your history
 config set CFG_LLM_PROVIDER=Anthropic CFG_LLM_URL=https://api.anthropic.com CFG_LLM_MODEL=claude-opus-5 CFG_LLM_KEY=<your key>
```

### What a provider receives

Once `CFG_LLM_PROVIDER` is set, the chat shows a line above the question box, with a globe icon:

```text
Answered by OpenAI: your questions, and what is read to answer them, names, places, search results and the text of documents, leave this server.
```

What goes to the provider is each question, the page the person is on, their name, and everything the commands print while the assistant looks things up: names, dates, places, captions, and the text of files it reads. With [Documents](../documents/index.md) installed, that is also the text of the household's papers it opens to answer a question: an insurance policy, a payslip, a tax decision. A paper only you may read is opened only for your own questions, but its text goes to the provider then. Sentences typed into the search box go there too, since the search parser asks the same model. Pictures, videos and recordings are never sent. Tell the people who use your EiN before you switch.

### How the key is kept

The key is a secret. No shell in EiN sees it, `config-get CFG_LLM_KEY` says only whether it is set, and the settings page shows **Set — type a new one to replace it** rather than the key. A key saved on the settings page is kept in `/etc/keys`, which only an administrator can read; one in `.env` stays in EiN's own process. EiN sends the key only to the address in `CFG_LLM_URL` as the system has it, never to an address someone puts in front of a command. A key in `.env` goes only to the address `.env` names: the installer's key for the model on this machine is never sent to a service chosen on the settings page, which gets the key given there, or none.

The model on this machine wants a key too. `setup.sh` makes it, `LLM_KEY` in `.env`, and gives it to the model and to EiN, which has it as `CFG_LLM_KEY` **From deployment**; a `.env` that has none gets one at the next `./setup.sh`. Choosing **This machine** on the **Language model** page brings it back after a provider.

## Check that the model answers

| Where                                  | What it tells you                                                                                                 |
| -------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `llm-status`                           | Whose the model is and where it runs, from the settings alone, without asking the model                           |
| `llm-status --checks`                  | Whether the model answers, whose it is, where it runs, and whether it is the tried model. `health` reads the same |
| `llm-status --models`                  | The models the service offers, one per line, as **Model** on the **Language model** page lists them               |
| **Settings → System → Language model** | Under **Now**, the same checks as `llm-status --checks`                                                           |
| **Status → Services**, row `llm-link`  | The same checks in one line                                                                                       |
| **About EiN**, in the account menu     | A **Language model** tile with the model's name, and "on this host" or the provider's name under it               |
| `podman compose logs llm`              | The server's own log, for a model on your machine                                                                 |

![The Services tab of the System status page, listing EiN's services from access-log-purger to ems-sampler, each with its description or its own status line, such as ems-link's "card quiet · loaded siglip-text:cpu text-query:cpu"; llm-link is further down the list](../../assets/shots/system-services.webp "Each service's row carries its status line, such as ems-link's here; llm-link's, further down, says whether the chat's model answers and where it runs.")

`llm-link` is not the model itself but a service of the assistant module that watches it. Once a minute it asks the model whether it answers, and writes a line to its log each time the answer changes, so `/var/logs/services/llm-link/stdout.log` shows when the model went away or came back:

```text
llm-link: watching ours at http://llm:8190
llm-link: ours, qwen3.5-4b at http://llm:8190, on the card
llm-link: http://llm:8190 is not answering; the chat cannot answer until it does
```

The log starts over each time the service starts. A model that does not answer is a warning in `health`, never a failure: the archive's work goes on without it. [Health and status](../admin/monitoring.md) and [Services and logs](../admin/services-logs.md) cover both in general.

## Settings

All of these are system settings, on **Settings → System → Assistant** (**Language model command** is under **Search**), in `~/ein/.env`, or with `config-set`. The first four are also the **Language model** page under **Set up**. [Configuration](../admin/configuration.md) explains where a value comes from and which one wins.

| Setting                                                             | Label on the settings page                | Default                 | What it does                                                                                                                                                                                                                                          |
| ------------------------------------------------------------------- | ----------------------------------------- | ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`CFG_LLM_URL`](../reference/settings.md#cfg_llm_url)               | **Language model address**                | `http://127.0.0.1:8190` | The API's address, without `/v1`. The compose install sets `http://llm:8190`.                                                                                                                                                                         |
| [`CFG_LLM_MODEL`](../reference/settings.md#cfg_llm_model)           | **Language model**                        | `qwen3.5-4b`            | The model name sent with each request. llama.cpp answers with the model it loaded, whatever this says.                                                                                                                                                |
| [`CFG_LLM_KEY`](../reference/settings.md#cfg_llm_key)               | **Language model key**                    | not set                 | The bearer key the model expects: `LLM_KEY` from `.env` for the model on this machine, the provider's own for a hosted one.                                                                                                                           |
| [`CFG_LLM_PROVIDER`](../reference/settings.md#cfg_llm_provider)     | **Language model provider**               | empty                   | The provider's name. Empty means the model runs on this host.                                                                                                                                                                                         |
| [`CFG_LLM_CARD`](../reference/settings.md#cfg_llm_card)             | **Where our language model runs**         | empty                   | `card` or `cpu`, for the status lines. `setup.sh --llm` sets it from `EIN_GPU`.                                                                                                                                                                       |
| [`CFG_LLM_THINKING`](../reference/settings.md#cfg_llm_thinking)     | **Think before answering**                | empty                   | `1` or `0` turns the model's thinking on or off for every question in the chat that does not ask otherwise. `llm-chat`, and the search box through it, thinks only when asked with `--think`. Only llama.cpp reads it; empty leaves it to the server. |
| [`CFG_LLM_MAX_TOKENS`](../reference/settings.md#cfg_llm_max_tokens) | **Answer length (tokens)**                | `2048`                  | How much the model may write in one step of an answer. A model that thinks needs more.                                                                                                                                                                |
| [`CFG_LLM_WAIT`](../reference/settings.md#cfg_llm_wait)             | **Wait for the language model (seconds)** | `180`                   | How long a chat question waits for a model that is restarting or loading before it gives up. `0` gives up at once.                                                                                                                                    |
| [`CFG_LANGUAGE_MODEL`](../reference/settings.md#cfg_language_model) | **Language model command**                | empty                   | The command the search parser asks. The assistant module sets it to `llm-chat`; empty, the search box reads sentences by its rules.                                                                                                                   |

A change on the settings page takes effect at the next question; EiN itself does not restart. A change to the address, model, key, provider or **Where our language model runs** also restarts `llm-link`. A change in `.env` takes effect at the next `podman compose up -d`, unless the same setting has been saved on the settings page.

## Ask the model directly

`llm-chat` sends one question to the model, with nothing from the archive, and prints the answer. It is the quickest way to see that the model answers and how fast:

```bash
# in EiN's terminal
llm-chat 'Answer in one word: what colour is the sky?'
llm-chat --system 'Answer in one word.' 'The colour of grass?'
```

It gives up after 180 seconds (`--timeout`) and does not wait for a model that is restarting. With `--think` the model thinks first, and the thought counts toward `--max-tokens`: a thought that uses them all up leaves no answer, and `llm-chat` fails with `the answer was cut off before it began`. [`llm-chat`](commands.md#llm-chat) lists its options.

### Try a model before you rely on it

`agent-eval` asks the chat the test questions every module ships, against your real archive, and scores whether the model reached the right commands and answered. Run it after switching to another model, and compare it with a run on the default one:

```bash
# in EiN's terminal
agent-eval --limit 5 --verbose
nohup agent-eval --out /tmp/agent-eval.json
```

A full run asks many questions and can take a long time; `--out` writes the results after every question, so a closed terminal loses nothing. [`agent-eval`](commands.md#agent-eval) lists its options.

## Who may use the model

Everyone who has signed in can use the chat and the model. People who have not signed in, such as visitors through a share link, may use it only where the archive is open to visitors; otherwise the model refuses them with `sign in to use the language model`. [Permissions in depth](../admin/permissions.md) covers opening the archive to visitors.

## Take the model away

```bash
# on the machine EiN runs on, in ~/ein
./setup.sh --no-llm
```

With the [supervisor](../admin/supervisor.md#the-services-on-settings--modules), **Remove…** in its menu in EiN does the same. This removes the `llm` container and restarts EiN. The model file stays in the `llm` folder of your data folder, so `--llm` later starts without downloading it again; delete the folder to free the space. With no model, the chat waits for `CFG_LLM_WAIT` seconds and then answers **Assistant unavailable**, and the search box reads sentences by its rules. To remove the chat altogether, remove the assistant module ([Modules](../admin/modules.md)).

## When something goes differently

| What you see                                                                          | What to do                                                                                                                                                                                                                                                                                                                                                     |
| ------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Every chat question waits three minutes, then shows **Assistant unavailable**         | No model answers. Run `llm-status --checks`. Without `--llm` and without a provider in `.env`, there is no model: add one as above.                                                                                                                                                                                                                            |
| `http://llm:8190 is not answering; the chat cannot answer until it does`              | The container is not running or still loading. Look at `podman compose ps` and `podman compose logs llm`. On the first start it may still be downloading the model.                                                                                                                                                                                            |
| The chat says "The language model is restarting; waiting for it…" after a restart     | The model is loading. The chat waits up to `CFG_LLM_WAIT` seconds and goes on when it answers.                                                                                                                                                                                                                                                                 |
| `llm-status --checks` says `on the CPU`, or answers are slow on a machine with a card | `on the CPU` means `EIN_GPU=0` in `.env`. Slow answers with a card can also mean the media service left too little of it; `podman compose logs llm` says how many of its layers fit on the card when it started. See [Share the graphics card with the media service](#share-the-graphics-card-with-the-media-service) and [The graphics card](../ems/gpu.md). |
| The `llm` container restarts again and again                                          | It is out of memory, or the card filled while it loaded. Look at `podman compose logs llm`; give it more with `LLM_MEMORY`, or leave more of the card free for it.                                                                                                                                                                                             |
| `OpenAI does not offer qwen3.5-4b; the chat's questions to it fail`                   | `CFG_LLM_MODEL` is not set, or names a model the provider does not have. Set it to one of the provider's models.                                                                                                                                                                                                                                               |
| A hosted model answers `HTTP 401` in the error card's small type                      | The key is wrong or missing. Set `CFG_LLM_KEY` again. A key saved on the settings page wins over the one in `.env`.                                                                                                                                                                                                                                            |
| The model on this machine answers `HTTP 401` in the error card's small type           | EiN's key is not the one the model takes. A **Language model key** saved on the settings page wins over `LLM_KEY` from `.env`: choose **This machine** on the **Language model** page and **Save**. An installation whose `.env` has no `LLM_KEY` gets one, for both, at the next `./setup.sh`.                                                                |
| You changed `CFG_LLM_URL` in `.env` and nothing changed                               | The setting is saved on **Settings → System**, which wins. Click **Restore inherited value** there, or change it there instead.                                                                                                                                                                                                                                |
| **Answer too long** in the chat                                                       | The answer reached **Answer length (tokens)**. Asking for less usually helps; a higher `CFG_LLM_MAX_TOKENS` lets the model write more.                                                                                                                                                                                                                         |
| The chat has no provider line, but the model is hosted                                | `CFG_LLM_PROVIDER` is empty. Set it, so the people using EiN know where their questions go.                                                                                                                                                                                                                                                                    |

[Troubleshooting](../admin/troubleshooting.md) has more, and [Chatting with the assistant](chat.md#when-the-assistant-cannot-answer) explains the chat's error cards from the user's side.
