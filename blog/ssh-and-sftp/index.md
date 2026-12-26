---
date: 2026-12-14
summary: 'EiN is an SSH server and client. It gives a shell and SFTP into its tree, and mounts folders of other machines there. The TypeScript library ssh2-ts speaks the protocol for both.'
cover: ../../assets/shots/terminal@2x.webp
---

# SSH and SFTP: the server, the mounts and the ssh2-ts library

EiN speaks SSH in both directions. As a **server** it gives each account a shell and SFTP over EiN's tree. As a **client** it logs in to other machines, and can mount a folder of one of them into the tree. Both ends use the same library, **ssh2-ts**. It is a port of the Node.js library ssh2 to Deno. This post covers the server, the client and the library, in that order. It builds on [the post about the core](../meet-ein/index.md), which explains nodes, the VFS, stores and the shell.

## The SSH server

The server is a core **service**, `ssh-server`. It runs inside the EiN process and listens on port 2222. It does not involve `sshd` or any account on the machine, because the users are EiN's own. At its first start, the server generates an Ed25519 host key and keeps it in the tree, as `/etc/ssh_host_key`. The key therefore survives updates and new containers.

An SSH connection can carry several **channels**. For each channel, the client asks for a shell, a command or a subsystem such as SFTP. EiN answers three kinds of request:

| You run                         | The client asks for  | EiN opens                                          |
| ------------------------------- | -------------------- | -------------------------------------------------- |
| `ssh -p 2222 helen@ein.example` | a terminal, `shell`  | An interactive shell                               |
| `ssh … helen@ein.example 'ls'`  | `exec`               | A non-interactive shell, for that one command line |
| `sftp`, `scp`, a file manager   | the `sftp` subsystem | An SFTP session on the VFS                         |

Port, X11 and agent forwarding are refused.

### The shell

A login opens **the same shell class** as a terminal in the Web UI. The prompt, the history, `~/.bashrc`, completion and the editor are the same. The only things missing are those that a browser draws, such as the picture that `cat` shows for a photo.

If a command follows the host, `ssh` runs only that command. The command's output and errors arrive on separate streams, and its exit status becomes the exit status of `ssh`. Input is passed on byte for byte. As a result, EiN's commands fit into scripts on another machine:

```bash
# on your own computer
ssh -p 2222 helen@ein.example 'ls /archive/albums'
ssh -p 2222 helen@ein.example 'JSON_OUTPUT=1 ls /archive/albums' | jq length
ssh -p 2222 helen@ein.example 'cat > ~/plans.pdf' < plans.pdf
```

Every shell and command gets a **session node** under `/var/sessions`, and the node names the account. The node is removed when the channel closes. When a client disconnects, EiN hangs up what the client was running.

One detail shows how closely OpenSSH's client looks at the server on the other end. In `ssh host cmd | head`, the client can tell the server that nobody reads the output any more. It does this with the message `eow@openssh.com`, but only to a server whose version string starts with `OpenSSH`. EiN's server therefore introduces itself as `OpenSSH_compatible EiN`. As a result, the message arrives, the command's next write fails, and the command ends as it would on a closed pipe.

### Signing in with a key

An account signs in with its EiN password or with a key. Keys are listed in `~/.ssh/authorized_keys` in OpenSSH's format. This file is in the account's home in EiN. `ssh-copy-id` can put a key there:

```bash
# on your own computer
ssh-copy-id -p 2222 helen@ein.example
```

EiN has its own version of `sshd`'s **StrictModes**. The home, `~/.ssh` and `authorized_keys` must each belong to the user or the administrator. None of the three may allow writing by the group, by others or through an access list entry for someone else. None of them may be a link either. This matters more in EiN than on most Unix machines, because a new node is **writable by its group** by default. Without the check, everyone in the group could add a key and sign in as the owner.

EiN skips a line that has options before the key, such as `command="…"`. If it accepted the key but ignored the option, it would grant more than the line says.

Wrong passwords over SSH are counted together with wrong passwords in the Web UI. After five from one address, that address has to wait. The first wait is one second, and each further failure makes the wait twice as long, up to 15 minutes. The administrator can turn off passwords over SSH altogether, and then only keys are left. When an account is disabled, its open connections end.

## The tree over SFTP

SFTP is a protocol of file operations: open, read, write, list, rename. EiN's handler turns each operation into a call to the VFS, and the call carries the identity of the account that signed in. There is no second set of rules. SFTP gets the **same permission check** as the browser and the shell, and a node that you may not read is not listed.

The tree itself needs translation. SFTP knows files, directories and symbolic links. EiN has more node types, and in EiN **any node can have children**, even a file.

- `file`, `log` and `stream` nodes are files. A softlink is a **symbolic link**. Other nodes, such as albums, are directories.
- A file with children cannot also be a directory. Instead, its children are in a **shadow directory**. The directory's name is the file's name with `_` added.
- A shadow directory is **not listed**, and it is read-only. So a recursive copy of an album copies the photos, but not the thumbnails and faces of each photo.
- The modification time shows when the **content** last changed. So when a face is found in a photo, a backup tool does not see the photo as new.

The figure shows a small tree and what `sftp` answers. Choose who signs in, and choose a node to list it:

<figure class="demo" id="tree"><p class="demo-fallback">Helen owns two albums. The group <code>family</code> can read <code>Cornwall_1968</code>, and Sam is in that group. Only Helen can read <code>Surprise_Party</code>. When Helen runs <code>ls</code> on <code>/archive/albums</code>, she sees both albums. Sam sees only the first. In the first album, <code>beach.jpg</code> and <code>harbour.jpg</code> are files and <code>cover</code> is a symbolic link. What belongs to the photo <code>beach.jpg</code> is in <code>beach.jpg_</code>. This directory can be found by its name, but it is never listed.</p></figure>

When Sam asks for the second album, the answer is **not found**, not forbidden. The answer does not reveal that the album exists.

A file manager, or an SFTP app on a phone, shows the same. You give it the host, the port and an account, and it sees folders, files and links. `sshfs` mounts the whole tree as a folder on another computer. Any program there can open it:

```bash
# on your own computer
sshfs -p 2222 -o transform_symlinks helen@ein.example:/ ~/ein
```

`transform_symlinks` makes a link such as `/archive/albums/…` point inside the mount.

### Many requests at once

SFTP clients do not wait for one answer before they send the next request. OpenSSH's `sftp` keeps 64 requests in flight, so that a transfer is not limited by the round trip. The handler deals with this in three ways:

- Requests on one open file run **in order**, because an open file has a position. Different files are served in parallel.
- Once 64 requests are waiting, the channel is **not read**. Its window then closes, and the client has to wait.
- If a client is not taking its file data, at most 4 MiB of it is held for the client.

So a slow or stubborn client costs only a limited amount of memory, whatever it asks for.

## The client: ssh, scp and mounts

In the other direction, EiN's shell has `ssh`, `scp`, `ssh-copy-id` and `ssh-keygen`. They follow OpenSSH's options and files. `~/.ssh/config` and `~/.ssh/known_hosts` are in the user's home **in EiN**. The first three are for the administrator and the members of the group `ssh`, because the connection starts from the machine that EiN runs on. It can therefore reach everything that this machine can reach.

The administrator can also **mount** a folder of another machine, such as a NAS. A mount logs in only with a key, because it reconnects when nobody is there to type a password:

```bash
# in EiN's terminal, as the administrator
ssh-keygen -f ~/.ssh/nas -N ''
ssh-copy-id -i ~/.ssh/nas.pub anna@nas.example
mount --save /mnt/nas sftp "host=nas.example,user=anna,path=/srv/photos,key=/home/admin/.ssh/nas"
```

`--save` adds a line to `/etc/fstab`. Each line in that file has a mount point, a store and the store's options:

```text
/mnt/nas sftp host=nas.example,user=anna,path=/srv/photos,key=/home/admin/.ssh/nas
```

From then on, `/mnt/nas` is part of the tree. It is there for every command and page, and also for a client of EiN's own SFTP server.

### The sftp store

Like every part of the tree, a mount is a **store** and a file registry. The `sftp` store keeps no nodes of its own. A node's id is its path within the mount in encoded form, and its attributes are what the other machine answers. Four things follow:

- **Owners come from the mount.** User number 1000 on the NAS is not user 1000 in EiN. Every node belongs to the `uid` and `gid` given in the options, or else to the administrator. The permission bits come from the other machine.
- **Answers are kept for two seconds.** This helps because one operation in the VFS asks about the same path several times. It is not longer than that, because a longer cache would hide changes made on the other side.
- **Nothing is derived.** The mount's events are not published, so no pipeline starts. The files have no thumbnails and no faces, because the mount has nowhere to keep them.
- **Reading and writing run ahead.** Up to 16 requests for one file are in flight at a time.

A machine that is switched off must not stop EiN. When EiN starts, it makes the saved mounts **without waiting** for the other side. Until the other side answers, a command on the mount fails and says why. The wait between attempts doubles, up to a minute:

```text
$ ls /mnt/nas
ls: cannot access '/mnt/nas': anna@nas.example:/srv/photos: connect to host nas.example port 22: Connection refused (next attempt in 1s)
```

The first interactive `mount` asks about an unknown host key, as `ssh` does. A mount that is made at start has nobody to ask. It accepts only a host that is in `known_hosts`, or the fingerprint given with `hostkey=SHA256:…`.

## The library: ssh2-ts

The protocol under all of this is handled by [ssh2-ts](https://github.com/einhq/ssh2). It is published on JSR as [`@ein/ssh2-ts`](https://jsr.io/@ein/ssh2-ts) under the MIT licence. It is a port of [mscdex/ssh2](https://github.com/mscdex/ssh2), the SSH client and server for Node.js. The original is written in JavaScript. The library knows nothing about EiN. It handles the handshake, encryption, authentication messages, channels and SFTP packets. The program that uses it decides who may enter and what a command does.

### What changed in the port

- **Promises instead of callbacks.** `await conn.exec('uptime')` gives a channel. Incoming requests and connections are still events.
- **Web streams.** A program reads a channel's data from its `readable`, not from `data` events. It writes data to a `writable`. Binary data is `Uint8Array`, not `Buffer`.
- **Web Crypto.** Key exchange, signatures, AES and hashes use the runtime's own implementation. There is no native addon to compile.
- **TypeScript**, with types for the whole interface.
- **Removed:** DSA keys, the Windows agents (Pageant and Cygwin), the HTTP agents, and old PEM keys that are encrypted.

One cipher did not fit this design. `chacha20-poly1305@openssh.com` is OpenSSH's first choice, and Web Crypto does not have it. The library therefore has its own implementation in **WebAssembly**. For larger packets, it uses `chacha20` from Deno's `node:crypto`. During a transfer, packets are encrypted in batches on up to four **worker** threads. The thread that runs everything else in EiN stays free.

### A client

This runs a command and prints its output:

```ts
import { Client } from 'jsr:@ein/ssh2-ts';

const conn = new Client();
await conn.connect({
  host: 'nas.example',
  username: 'anna',
  privateKey: await Deno.readTextFile('id_ed25519'),
  hostHash: 'sha256',
  hostVerifier: (hash) => hash === 'a60e1c37d9f4…',
});

const channel = await conn.exec('uptime');
for await (const chunk of channel.readable) await Deno.stdout.write(chunk);
conn.end();
```

A program checks the host key in `hostVerifier`. Without one, every key is accepted, and the library prints a warning that says so. In EiN, this function reads `known_hosts`, and it may ask the person at the terminal. The connection's timeout is paused during the wait for the answer.

On the same connection, `conn.shell()` opens a shell, `conn.forwardOut()` and `conn.forwardIn()` forward ports, and `conn.sftp()` starts SFTP:

```ts
const sftp = await conn.sftp();
for (const { filename } of await sftp.readdir('/srv/photos')) console.log(filename);
```

### A server

A server gets an event for each thing a client asks for, and accepts or rejects it. This one runs nothing and only repeats the command. `mayEnter` stands for your own check of the password or the key:

```ts
import { Server } from 'jsr:@ein/ssh2-ts';

const server = new Server({ hostKeys: [await Deno.readTextFile('host.key')] }, (client) => {
  client.on('authentication', async (ctx) => {
    if (await mayEnter(ctx)) ctx.accept();
    else ctx.reject(['publickey']);
  });
  client.on('session', (accept) => {
    accept()?.on('exec', async (accept, _reject, info) => {
      const channel = accept();
      if (!channel) return;
      await channel.write(`You asked for: ${info.command}\n`);
      channel.exit(0);
      channel.end();
    });
  });
});

await server.listen(2222, '127.0.0.1');
```

EiN's server has the same shape. Its `exec` handler opens a shell and connects the channel to it, and its `sftp` handler answers from the VFS.

`generateKeyPair` makes the host key, and it can make any other key too. EiN's `ssh-keygen` is built on it:

```ts
import { generateKeyPair } from 'jsr:@ein/ssh2-ts';

const keys = await generateKeyPair('ed25519', { comment: 'anna@laptop' });
await Deno.writeTextFile('id_ed25519', keys.private, { mode: 0o600 });
await Deno.writeTextFile('id_ed25519.pub', keys.public);
```

It makes Ed25519, ECDSA and RSA keys, with a passphrase if one is given.

### Algorithms, and testing against OpenSSH

The defaults are the modern ones:

- **Key exchange:** ML-KEM-768 with X25519 comes first. It is a hybrid that holds up against a quantum computer. The next choices are Curve25519, ECDH on the NIST curves, and Diffie-Hellman with SHA-2.
- **Ciphers:** ChaCha20-Poly1305, AES-GCM and AES-CTR.
- **Host keys:** Ed25519, ECDSA, and RSA with SHA-2. SHA-1 signatures work only if they are turned on.

EiN's server does not offer Diffie-Hellman, because it is computed in JavaScript on the main thread. A client that has not signed in could ask for it again and again.

A library that is both client and server can pass every test against itself and still be wrong at both ends. The library has more than 1,000 tests, and some of them therefore run **against OpenSSH's own programs**:

- `ssh` signs in to the library's server with each kind of host key and cipher, and exchanges new keys in the middle of a session.
- `sftp` uploads a file while the keys are being exchanged.
- The library's client signs in to a real `sshd`, runs commands, opens a terminal, and moves files larger than a channel's window.
- `ssh-agent` signs for the client.

The [README](https://github.com/einhq/ssh2#readme) has the whole interface and more examples. For using EiN over SSH, see [SSH and SFTP](../../docs/shell/ssh-sftp.md) and [Reaching other machines](../../docs/shell/remote.md).
