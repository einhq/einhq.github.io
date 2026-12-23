---
date: 2026-12-12
summary: 'How EiN’s bash is built: a parser, an executor and bash’s own test suite, which checks both. The executor leaves the outside world to its host.'
cover: ../../assets/shots/terminal-top@2x.webp
---

# EiN's bash in depth: the parser, the executor and bash's own test suite

The shell in [EiN](../meet-ein/index.md) is bash, but it is not the bash that you have on your machine. It is written in TypeScript, because it runs inside EiN's process and works on EiN's tree of nodes instead of a disk. The shell comes as two libraries. [bash-parser](https://github.com/einhq/bash-parser) turns source text into a syntax tree. [bash-executor](https://github.com/einhq/bash-executor) runs the tree. Both are MIT licensed, and you can use them without EiN. This post walks through the grammar, the expansions, the host interface, bash's test suite and what EiN adds. All three figures run the real parser and executor in your browser.

![EiN's terminal: ls, a pipeline, a command's output and a photo shown by cat](../../assets/shots/terminal.webp "The demo's archive in EiN's terminal")

## The parser: bash has no tokens without context

Most languages can be split into tokens first and parsed afterwards. Bash cannot. What a character means depends on where it stands:

- `if` is a reserved word at the start of a command and an ordinary word after `echo`.
- A `)` closes a subshell, except after a pattern in a `case`.
- `<` redirects input, except inside `(( ))` and `[[ ]]`, where it compares.
- `$((` starts arithmetic, unless the way it closes shows that it is something else.
- The body of a here-document comes on later lines than the operator that asks for it.

The parser works in three layers:

1. A **tokenizer** reads character by character. It keeps quotes, expansions and here-document bodies together.
2. A chain of **lexer phases** classifies the tokens by where they stand. There are 24: reserved words, `case` patterns, assignments, brace expansion, aliases and more.
3. An **LALR grammar** builds the tree.

Like bash, the parser looks ahead to settle the hard parts:

- **`$((` and `((`.** `$((ls); echo)` is a command substitution that starts with a subshell. The tokenizer scans for the closing `))` before it decides.
- **Where `$( )` ends.** Counting parentheses fails on `$(case a in a) echo ")";; esac)`. A small scanner steps over `case` patterns, comments, quotes and here-documents to find the real `)`. The parser then parses the body as a script of its own.
- **Here-documents.** The parser builds the redirect as soon as it reads the delimiter. This can be before it reaches the body, as in `cat <<EOF | wc -l`. The redirect holds an index, and the parser attaches the text when it has read the whole input.
- **Arithmetic** has a grammar of its own and gets its own tree, with operators and precedence.
- **`[[ ]]`** becomes a tree of unary, binary and logical tests. Its patterns keep their quotes, because a quoted `*` matches only a `*`.

You can try them here. When you change the text, the tree changes with it:

<figure class="demo" id="parse"><p class="demo-fallback">The parser turns <code>echo $((ls); echo)</code> into a command <code>echo</code> with one word. That word holds a command expansion, and the script of the expansion is a subshell and a second <code>echo</code>.</p></figure>

### The shape of the tree

A `Script` holds commands. A `Command` has a `name`, a `prefix` of assignments and redirections, and a `suffix` of words and redirections. Pipelines, lists, loops, `case` and functions are node types of their own.

The design shows in the way a word is stored. A `Word` keeps its `text` and a list of **expansions**, each with its position in that text:

```ts
parse('echo "Hi ${name:-there}"').commands[0].suffix[0];
// {
//   text: '"Hi ${name:-there}"',
//   type: 'Word',
//   expansion: [{ type: 'ParameterExpansion', parameter: 'name', op: 'useDefaultValue', loc: { start: 4, end: 17 }, … }],
// }
```

The parser expands only two things itself: **aliases** and **braces**. Both of them change which words there are. The parser leaves the rest to the shell, because the rest depends on variables, files and commands. A word with expansions keeps its quotes. The executor needs them to know what was quoted.

A syntax error is a `BashSyntaxError`. It says what bash would say: the unexpected token, an unexpected end of file, or the quote that never closed.

## The executor: walking the tree

The executor visits the tree node by node. An **execution context** holds what a shell holds: variables, functions, options, traps, the working directory and the file descriptors. A subshell is a copy of it. A variable is one record that holds its value and its attributes. So `local -r`, `declare -i` and `export` belong to the variable.

A script is read **one complete command at a time**, as bash reads it. So an `alias` applies from the next line, and the commands before a syntax error still run.

### Expansions, in bash's order

A simple command can have assignments in front of it. It first expands its words from left to right, and only then applies those assignments. So `x=new echo $x` prints the old `x`. Each word goes through these steps:

1. **Braces**, on the text alone.
2. **Tilde, parameters, arithmetic and command substitution**, left to right.
3. **Field splitting** of the results of unquoted expansions, at the characters of `IFS`.
4. **Pathname expansion**, where quoted characters match only themselves.
5. **Quote removal**, which removes the quotes that were written. Quotes that came out of a variable are data, so they stay.

For the third and fifth steps, the executor must know where each character came from. It records which ranges of the result an expansion produced, and field splitting reads these ranges. In the figure, you can step through a word or write your own:

<figure class="demo" id="expand"><p class="demo-fallback">With <code>list='one two'</code>, the word <code>$list"$list"</code> becomes two words, <code>one</code> and <code>twoone two</code>: the unquoted copy is split and the quoted one is not.</p></figure>

The executor also has arrays, `${a[@]}` with its operators, associative arrays and functions with `local` scopes. It has `trap` on signals and on `EXIT`, `ERR`, `DEBUG` and `RETURN`, and `set -e` with all its exemptions. It has `getopts`, `printf`, programmable completion and readline's line editing too.

### Pipelines and jobs

Every stage of a pipeline is a subshell, and **all stages run at once**. They are joined by pipes of a fixed size. A writer waits when the pipe is full. When a reader ends, the executor closes the pipe for reading. The next write to the pipe then ends the writer with status 141, as `SIGPIPE` does. That is why `yes | head -n 2` ends.

In the figure, the executor runs with pipes of only a few bytes, so that you can see the waiting:

<figure class="demo" id="pipeline"><p class="demo-fallback">In <code>seq 1 100 | head -n 3</code> with a small pipe, <code>seq</code> writes until the pipe is full and waits. <code>head</code> reads three lines and ends. The next write from <code>seq</code> finds no reader, and <code>PIPESTATUS</code> is <code>(141 0)</code>.</p></figure>

The executor is one JavaScript program, so "at once" means that the stages run cooperatively. A loop of builtins that does no I/O would hold the event loop forever. For this reason, the executor gives the event loop a turn every 50 ms, which lets timers, other shells and an abort signal get through.

The executor also cuts off unbounded growth. A variable holds at most 16 Mi characters, a word splits into at most a million fields, and one brace expansion makes at most 100,000 words.

## The host interface

The executor never touches a file or starts a process. Everything outside the shell goes through `ShellIf`. This is an interface that the host of the executor implements. Nine methods are required:

```ts
interface ShellIf {
  execute: (ctx: ExecContextIf, name: string, args: string[], opts: ExecCommandOptions) => Promise<number>;

  pipeOpen: () => Promise<string>;
  pipeClose: (name: string) => Promise<void>;
  pipeRemove: (name: string) => Promise<void>;
  pipeRead: (name: string, opts?: PipeReadOptions) => Promise<string>;
  pipeWrite: (name: string, data: string) => Promise<void>;
  isPipe: (name: string) => boolean;
  pipeFromFile: (ctx: ExecContextIf, path: string, pipe: string) => Promise<void>;
  pipeToFile: (ctx: ExecContextIf, pipe: string, path: string, append: boolean) => Promise<void>;
  // …
}
```

The other methods are optional, and each one that a host adds turns something on. `readDirectory` gives pathname expansion. `testPath` answers `[ -e … ]`. `jobs` gives job control: each `&` is a job, and `jobs`, `wait`, `kill` and `fg` know it.

So a small host is a small program. The figures above use a host of under 200 lines. It has a few folders in memory, and its `seq` and `head` are written by hand. This is how you run the executor with a host:

```ts
import { AstExecutor, createBuiltinRegistry, ExecContext } from '@ein/bash-executor';

const executor = new AstExecutor(new MyShell(), { builtins: createBuiltinRegistry() });
await executor.execute('for f in *.jpg; do echo "$f"; done', new ExecContext());
```

The repository has a [complete host on the real operating system](https://github.com/einhq/bash-executor/blob/master/conformance/host-shell.ts). In this host, external commands are processes, redirections are files and globs read directories.

## Conformance: bash's own tests

That host on the real system exists for one purpose: to run **GNU bash 5.2's test suite**. The suite has `run-*` scripts. Each of them runs a test with a shell that you choose, and compares the output with what bash prints. Here the shell is the executor.

| Measure                                    | Result    |
| ------------------------------------------ | --------- |
| Test files that parse                      | 462 / 471 |
| `run-*` scripts passing                    | 59 / 83   |
| …passing for real bash on the same machine | 74 / 83   |
| Mean share of the expected output produced | 95%       |

The third row matters. Some tests depend on the locale or on timing, and they fail for bash itself. Each run also gives every test a score for how much of the expected output came out. A committed baseline holds all the scores. A run fails when a file stops parsing, when a pass turns into a failure or when a score drops. The tests are GPL licensed, so a run downloads them and they are never committed.

The scripts for these features pass in full: arithmetic, associative arrays, brace expansion, `case`, `[[ ]]`, coprocesses, `set -e`, extended globs, functions, `getopts`, IFS splitting, quoting, redirections, tildes and traps.

What differs from bash:

- **Restricted mode** (`set -r`) and **`set -k`** are not implemented.
- **`$"…"`**, translation by locale, keeps its `$`.
- **A few constructs do not parse**, such as a here-document that begins inside `$( )` and has its body after the `)`.
- **Process substitution does not set `$!`.**
- **Some error messages** differ in wording or give a different line.
- **Debugger support** (`extdebug`) is partial.

Some failures come from the test host and not from the executor. The pipes of this host carry strings, so bytes that are not UTF-8 are replaced. The host also has no job control. The [report](https://github.com/einhq/bash-executor/blob/master/conformance/REPORT.md) lists every test.

## In EiN

EiN's core implements `ShellIf` on its [virtual file system](../meet-ein/index.md). Each of these runs its commands in such a shell: a terminal tab, an SSH login, the Web UI, a script and a pipeline step.

### Command lookup

EiN looks up a name without a `/` in this order:

1. An alias.
2. A function.
3. A builtin of the shell.
4. One of core's own commands, written in TypeScript. They run inside EiN's process.
5. `PATH`, which holds the `bin` directory of each module.

Core's commands come before `PATH`. In this they are unlike programs in `/usr/bin` on Unix. If you have a script of your own named `ls`, typing `ls` does not run your script. A command found on `PATH` is a node. You need execute permission on it, as on Unix. A text file is run as a bash script, in a context of its own. A file that starts with `#!ts` is a TypeScript command, and runs only from an installed module.

### Pipes and identity

EiN's pipes hold up to 64 KiB. A pipe starts empty and grows from 1 KiB only when its writer is ahead of its reader. The figure above uses this same class, with a tiny limit.

Every command is started **with the access of the shell that runs it**. The command uses that access in each call that it makes to the tree. A shell that you sign in to sees what you may see, whether you reach it over SSH or the Web UI. There is no separate permission model for the shell.

### JSON for the Web UI

The Web UI is a client of this shell. Each page holds a non-interactive shell over a WebSocket, with `JSON_OUTPUT=1` in its environment. Commands answer with JSON instead of text:

```bash
JSON_OUTPUT=1 ls -l /archive/albums | jq '.[].name'
```

Text tools such as `grep`, `sort`, `head` and `wc` keep writing text, so pipes work the same in the Web UI.

### What differs on a tree of nodes

- Any node can have children, so `[ -d "$path" ]` is true for every node that exists. Use `-e` and `-f`.
- `globstar`, `expand_aliases` and job control are on from the start.
- Process substitution is not streamed. `<(cmd)` writes the output to a node in `/tmp` first.

The documentation's [page on the shell language](../../docs/shell/bash.md) has the rest, including background jobs and scripts with options. The source is in [bash-parser](https://github.com/einhq/bash-parser) and [bash-executor](https://github.com/einhq/bash-executor), and in the [demo](https://demo.einhq.eu) you can look around an EiN.
