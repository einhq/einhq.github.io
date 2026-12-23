/**
 * A ShellIf in the page: what the figures' executor reaches the outside world through. Pipes are
 * EiN's own (bash.js), files are a small tree in memory, and the few external commands are written
 * here. It is what a host of its own has to give the executor, and no more.
 */
// What ShellIf asks for answers with promises, whether or not this host has anything to wait for
// deno-lint-ignore-file require-await
import { AstExecutor, createBuiltinRegistry, ExecContext, Pipe } from './bash.js';

const encoder = new TextEncoder();
const decoder = new TextDecoder();

/** The tree the figures expand patterns against: each folder's entries, folders ending in `/`. */
export const TREE = {
  '/': ['home/'],
  '/home': ['maja/'],
  '/home/maja': ['photos/', 'scans/', 'notes.txt'],
  '/home/maja/photos': ['2025/', '2026/'],
  '/home/maja/photos/2025': ['beach.jpg', 'cake.jpg'],
  '/home/maja/photos/2026': ['cabin.jpg', 'boat.png'],
  '/home/maja/scans': ['lease 2026.pdf', 'receipt.pdf'],
};

/**
 * A shell on pipes of `capacity` bytes. `commands` are its external commands, `(io, args)`, and
 * `trace` hears what happens to its pipes.
 */
export function createShell({ capacity = 65536, commands = {}, trace = () => {} } = {}) {
  const pipes = new Map();
  /** The bytes in each pipe, as text, for a figure to draw. */
  const held = new Map();
  let next = 0;

  const open = (name, size) => {
    pipes.set(name, new Pipe(size));
    held.set(name, '');
    return name;
  };
  // The shell's own stdin, which has ended, and its stdout and stderr
  open('0', 1024);
  pipes.get('0').close();
  open('1', 1 << 20);
  open('2', 1 << 20);
  next = 3;

  /** Write text, a pipeful at a time, waiting while the pipe is full. */
  async function write(name, text) {
    const pipe = pipes.get(name);
    let bytes = encoder.encode(text);
    while (bytes.length) {
      const room = pipe.capacity - pipe.size;
      if (!room) trace({ type: 'full', pipe: name, waiting: decoder.decode(bytes) });
      // With no room, one byte waits for the reader; with some, what fits goes in at once
      const part = bytes.subarray(0, room || 1);
      await pipe.write(part);
      held.set(name, held.get(name) + decoder.decode(part));
      trace({ type: 'write', pipe: name, text: decoder.decode(part) });
      bytes = bytes.subarray(part.length);
    }
  }

  /** At most `size` bytes, waiting for some; '' at the end of the input. */
  async function read(name, size = 65536) {
    const bytes = await pipes.get(name).read(size);
    const text = decoder.decode(bytes);
    if (text) {
      held.set(name, held.get(name).slice(text.length));
      trace({ type: 'read', pipe: name, text });
    }
    return text;
  }

  async function readRecord(name, delimiter = '\n') {
    let text = '';
    for (;;) {
      const c = await read(name, 1);
      if (!c) return text ? { text, delimited: false } : null;
      if (c === delimiter) return { text, delimited: true };
      text += c;
    }
  }

  const path = (ctx, name) => {
    const parts = [];
    for (const part of (name.startsWith('/') ? name : `${ctx.getCwd()}/${name}`).split('/')) {
      if (part === '..') parts.pop();
      else if (part && part !== '.') parts.push(part);
    }
    return '/' + parts.join('/');
  };
  const entry = (full) => {
    if (TREE[full]) return { directory: true };
    const slash = full.lastIndexOf('/');
    return TREE[full.slice(0, slash) || '/']?.includes(full.slice(slash + 1)) ? { directory: false } : null;
  };

  const host = {
    async execute(ctx, name, args) {
      const command = commands[name];
      const io = {
        args,
        ctx,
        write: (text) => write(ctx.getStdout(), text),
        read: (size) => read(ctx.getStdin(), size),
        readLine: async () => (await readRecord(ctx.getStdin()))?.text,
      };
      if (command) return (await command(io, args)) ?? 0;
      await write(ctx.getStderr(), `${name}: command not found\n`);
      return 127;
    },
    isPipe: (name) => pipes.has(name),
    async pipeOpen() {
      const name = open(String(next++), capacity);
      trace({ type: 'open', pipe: name });
      return name;
    },
    async pipeClose(name) {
      pipes.get(name)?.close();
      trace({ type: 'close', pipe: name });
    },
    async pipeCloseRead(name) {
      pipes.get(name)?.closeRead();
      held.set(name, '');
      trace({ type: 'closeRead', pipe: name });
    },
    async pipeRemove(name) {
      pipes.delete(name);
    },
    async pipeRead(name) {
      let all = '';
      for (let part; (part = await read(name));) all += part;
      return all;
    },
    pipeWrite: write,
    pipeReadRecord: readRecord,
    async pipeReadLine(name, delimiter) {
      return (await readRecord(name, delimiter))?.text ?? null;
    },
    // The figures redirect nothing to files
    async pipeFromFile() {},
    async pipeToFile() {},
    async readDirectory(ctx, name) {
      return TREE[path(ctx, name)]?.map((e) => ({ name: e.replace(/\/$/, ''), directory: e.endsWith('/') })) ?? null;
    },
    async testPath(ctx, name, op) {
      const found = entry(path(ctx, name));
      if (op === 'DIRECTORY') return Boolean(found?.directory);
      if (op === 'REGULAR_FILE') return found?.directory === false;
      return Boolean(found);
    },
    async resolveHomeUser(_ctx, user) {
      return user === null || user === 'maja' ? '/home/maja' : `~${user}`;
    },
  };

  const executor = new AstExecutor(host, { builtins: createBuiltinRegistry() });
  const ctx = new ExecContext();
  ctx.setCwd('/home/maja');
  ctx.setParams({ HOME: '/home/maja' });

  return {
    held,
    /** Run a script, stopped after half a second should it not end. */
    async run(script) {
      ctx.setAbortSignal(AbortSignal.timeout(500));
      return await executor.execute(script, ctx);
    },
    /** What the shell has written to its stdout or stderr since this was last asked. */
    async output(name = '1') {
      return pipes.get(name).size ? await read(name) : '';
    },
  };
}
