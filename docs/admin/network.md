# Ports, HTTPS and remote access

This page is for whoever runs EiN: which ports it listens on and how to change them, how to put it behind an HTTPS proxy, and how to reach it from outside your home safely. It assumes an installation made with the installer, in `~/ein`; [Installing in detail](install.md) explains that folder.

## What EiN listens on

EiN publishes two ports, and more with the Devices module's sidecar, on every address of the machine it runs on:

| Port   | What answers                                                                                                               | Protocol   |
| ------ | -------------------------------------------------------------------------------------------------------------------------- | ---------- |
| `8080` | the Web UI, its files and its WebSocket                                                                                    | plain HTTP |
| `2222` | the SSH and SFTP server                                                                                                    | SSH        |
| `1883` | with `--devices`, the MQTT broker that the [Devices](../devices/index.md) module's devices talk to                         | plain MQTT |
| `1984` | with `--devices`, the restreamer's API, which EiN gives the cameras to and watches them through, behind `STREAMS_PASSWORD` | plain HTTP |

These are the ports `setup.sh` picks; `MQTT_PORT` and `STREAMS_PORT` in `.env` are the sidecar's, which it listens on itself, on the machine's own network. When another program on the machine already listens on one, it takes the next free port instead, writes it to `.env` and says so ("Port 8080 is taken on this machine: EiN uses 8081 instead").

Nothing else is reachable from outside. The database, and the media service, the language model and the address lookup server when they are installed, answer only EiN, on the containers' own network: no port of theirs is published on the machine's network, unless `.env` sets `EIN_EMS_BIND` for callers of the media service on other machines ([Callers on other machines](../ems/index.md#callers-on-other-machines)), or `EIN_NOMINATIM_BIND` for an EiN on another machine that asks the address lookup server, at port 18280. That one answers anyone who reaches it, over plain HTTP, so set it only on a network you trust.

Under rootless podman, EiN does not sit on that network: there a published port would reach EiN from the network's own address, and EiN would see every visitor as that one address. EiN gets a network of its own, which keeps each visitor's address, and reaches the others on the machine's loopback address, where they are published for it alone:

| Line                 | Default | What answers on `127.0.0.1` |
| -------------------- | ------- | --------------------------- |
| `EIN_DB_PORT`        | `15432` | the database                |
| `EIN_EMS_PORT`       | `18181` | the media service           |
| `EIN_LLM_PORT`       | `18190` | the language model          |
| `EIN_NOMINATIM_PORT` | `18280` | the address lookup server   |

`setup.sh` moves one to the next free port when another program has it, and writes it to `.env`, as with EiN's own ports. Under Docker and rootful podman these lines do nothing. EiN reaches the sidecar at the machine's loopback too, on its own ports, and under Docker and rootful podman at the machine's address on the containers' network, which is why the sidecar needs `EIN_BIND` to be `0.0.0.0` there.

Which network of its own depends on the podman-compose that starts the containers. With podman-compose 1.1 or newer, as in the supervisor's image, it is pasta, which carries what the machine's network does. podman-compose 1.0, as Ubuntu 24.04 and Linux Mint 22 install it, knows no pasta, so EiN gets slirp4netns, which carries about a fifth of a gigabit network: a computer on your network then gets EiN's files at 20–25 MB/s rather than 110. `setup.sh` says so when pasta is installed but goes unused. Without the supervisor, install a newer podman-compose for your user, which `podman compose` then runs, and update EiN on it:

```bash
sudo apt install pipx
pipx install podman-compose     # in ~/.local/bin, ahead of the system's 1.0 in a new login shell
~/ein/setup.sh
```

EiN itself serves plain HTTP only. It has no certificate and no HTTPS port of its own. On your home network that is fine; for anything else, an HTTPS proxy goes in front of it, as described in [Put EiN behind HTTPS](#put-ein-behind-https).

## Change the ports or the address

Which ports the machine publishes, and on which address, are three lines in `~/ein/.env`, written at the install from your answers to the installer's questions, or from its options `--http-port`, `--ssh-port` and `--bind`:

```ini
# in ~/ein/.env
EIN_BIND=0.0.0.0
EIN_HTTP_PORT=8080
EIN_SSH_PORT=2222
```

| Line            | What it decides                                                                                                                      |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `EIN_BIND`      | The address of the machine the two ports are published on. `0.0.0.0` is every address; `127.0.0.1` keeps them to the machine itself. |
| `EIN_HTTP_PORT` | The port of the machine that reaches the Web UI.                                                                                     |
| `EIN_SSH_PORT`  | The port of the machine that reaches SSH and SFTP.                                                                                   |

To change one:

1. Open `~/ein/.env` in an editor and change the value.
2. Apply it:

   ```bash
   # on the machine EiN runs on, in ~/ein
   podman compose up -d   # or: docker compose up -d
   ```

   Running `./setup.sh` applies it too, and also updates EiN. `./setup.sh --http-port 8443`, `--ssh-port` or `--bind` changes the line and applies it in one go, with an update.
3. Open EiN at the new address, such as `http://ein.local:8443/` after `EIN_HTTP_PORT=8443`.

Inside its container EiN always listens on 8080 and 2222; these lines only change what the machine maps to them. The ports are not settings, so nothing on the Settings page can move EiN off them.

A few things to know:

- **Ports below 1024**, such as 80 or 443, cannot be published by rootless podman unless the machine allows it (the kernel setting `net.ipv4.ip_unprivileged_port_start`). Use a port above 1024, or let an HTTPS proxy take 443.
- **`EIN_BIND` takes one address.** With an address other than `0.0.0.0` or `127.0.0.1`, such as the machine's LAN address, EiN runs normally, but `setup.sh` waits for it at `127.0.0.1`, does not find it, and ends with "EiN did not answer" after ten minutes.
- **The documentation**, here and on EiN's **Docs** page, shows SSH commands with port 2222 whatever `EIN_SSH_PORT` maps. Tell your family the port you chose.

## Open the ports in the firewall

When another computer on the network cannot open EiN while the machine itself can, the machine's firewall is the usual cause. Open the two ports there:

```bash
# on the machine EiN runs on, with ufw (Ubuntu, Debian)
sudo ufw allow 8080/tcp
sudo ufw allow 2222/tcp
```

```bash
# on the machine EiN runs on, with firewalld (Fedora, RHEL)
sudo firewall-cmd --permanent --add-port=8080/tcp --add-port=2222/tcp
sudo firewall-cmd --reload
```

With the [Devices](../devices/index.md) module's broker, open 1883 too, to your home network only, such as `sudo ufw allow from 192.168.1.0/24 to any port 1883 proto tcp`. Use your own port numbers if you changed them. Behind an HTTPS proxy on the same machine, open the proxy's port (443) instead, and not 8080.

> [!NOTE]
> Docker opens the ports it publishes in the machine's packet filter itself, past rules set with ufw. A closed port in ufw does not keep EiN's ports off the network under Docker; `EIN_BIND=127.0.0.1` does.

## Put EiN behind HTTPS

An HTTPS proxy is a web server that holds the certificate, answers browsers over HTTPS, and passes each request on to EiN over plain HTTP. You need one when:

- EiN is reached from outside your home, so that passwords and pictures do not cross the internet unencrypted;
- a phone should add EiN to its home screen as an app, which needs an address beginning with `https://` (see [EiN on a phone](../guide/phone.md#put-ein-on-your-home-screen));
- a phone uses the EiN app for Android, which reaches EiN over HTTPS only (see [The EiN app](../guide/phone.md#the-ein-app));
- a phone should back up its photos by itself: backup apps send to EiN's [WebDAV](../guide/webdav.md) address only over HTTPS (see [Back up your phone automatically](../guide/phone.md#back-up-your-phone-automatically)), so SSH need not be open to the internet for it;
- you want the browser's clipboard to work everywhere: over plain HTTP, copying a share link falls back to selecting the text.

### What EiN needs from the proxy

Any proxy works, such as Caddy, nginx or Traefik, when it does the following:

| Requirement                                                    | Why                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Serves EiN at the root of its own host name                    | The interface asks for `/file/…`, `/s/…` and `/__shell` from the root. EiN cannot be served under a path such as `https://example.org/ein/`.                                                                                                                                                                                                                                                                                                                                                                                                   |
| Passes WebSocket connections                                   | The whole interface talks to EiN over a WebSocket at `/__shell`, not only the terminal. Without it, pages do not load their contents.                                                                                                                                                                                                                                                                                                                                                                                                          |
| Sends `X-Forwarded-Proto: https` (or `Forwarded: proto=https`) | EiN then marks its sign-in cookie `Secure` and names it `__Host-ein`, so the browser sends it only over HTTPS and takes it only from EiN's own address, not from another name under the same domain. A proxy that says `wss` for the WebSocket, as Traefik does, is understood the same way. Over plain HTTP the cookie is neither, so the same EiN keeps working on the home network.                                                                                                                                                         |
| Passes every method and header as the client sent it           | [WebDAV](../guide/webdav.md) at `/dav/` uses methods besides GET and POST, such as PROPFIND, PUT, MKCOL and MOVE, and the headers `Authorization`, `Depth`, `Destination` and `Overwrite`. [Uploads in pieces](../reference/routes.md#uploads-in-pieces) at `/upload/` use `PATCH` and `HEAD` and the `Upload-…` and `Tus-…` headers. [Nextcloud's apps](../guide/phone.md#with-the-nextcloud-app) use the same methods under `/remote.php/`, and also `/status.php`, `/ocs/` and `/index.php/`. A proxy passes them unless it is told not to. |
| Has no limit on the size of a request                          | The Web UI sends an upload in pieces of 8 MB, but a program over WebDAV sends a file in one request, whole: a long video is several gigabytes.                                                                                                                                                                                                                                                                                                                                                                                                 |
| Allows long requests and idle connections                      | Downloads of large files take time, and the WebSocket can be quiet for minutes. When the proxy closes it, the interface reconnects after two seconds. A phone's backup app sending a long video over WebDAV on a slow connection takes many minutes for one request. A piece of an upload from the Web UI that the proxy cuts is sent again from where it stopped.                                                                                                                                                                             |
| Sends a response on as it comes, unbuffered                    | A [screen near your phone](../dashboard/screens.md#on-a-tv-where-your-phone-is) plays a page as a live video that never ends; held back, it never starts.                                                                                                                                                                                                                                                                                                                                                                                      |

The proxy keeps the `Host` header as the browser sent it; EiN uses whatever address the browser shows. EiN also refuses the WebSocket and every upload or change from a page at another address than its own, such as another program on the same machine, so a page there cannot act as whoever is signed in. Over plain HTTP the browser names that address only by its host and port, which EiN compares with `Host`: a proxy that sets `Host` to EiN's own address (`127.0.0.1:8080`) breaks the interface, while over HTTPS the browser says outright whether a request comes from EiN's own pages.

EiN sends its own security headers, so the proxy needs to add none. Its pages load scripts only from EiN itself and from Google for casting to a TV, may compile WebAssembly (`'wasm-unsafe-eval'`, which a module such as Doom needs), and they show in a frame only on EiN's own pages: a dashboard of another program at another address cannot show EiN inside it. Links from EiN tell other sites only EiN's address, never the path or the query of the page they were on. A proxy that adds a `Content-Security-Policy` of its own must allow what EiN's allows, or pages stop loading.

### Caddy

Caddy gets a certificate from Let's Encrypt by itself and does everything in the table without further settings. For a host name that points at your home, such as `ein.wrenfield.example`:

```text
# /etc/caddy/Caddyfile, on the machine EiN runs on
ein.wrenfield.example {
	reverse_proxy 127.0.0.1:8080
}
```

Then reload Caddy (`sudo systemctl reload caddy`). For the certificate, Caddy must be reachable on ports 80 and 443 from the internet under that name.

For HTTPS on the home network only, such as for `ein.local`, Caddy can sign its own certificate with `tls internal`. Browsers warn about it until Caddy's root certificate is installed on each device:

```text
# /etc/caddy/Caddyfile, on the machine EiN runs on
ein.local {
	tls internal
	reverse_proxy 127.0.0.1:8080
}
```

### nginx

nginx needs the WebSocket, the size limit and the timeouts set explicitly. With a certificate you have already obtained, for example with certbot:

```text
# /etc/nginx/conf.d/ein.conf, on the machine EiN runs on
map $http_upgrade $connection_upgrade {
    default upgrade;
    ''      close;
}

server {
    listen 443 ssl;
    server_name ein.wrenfield.example;
    ssl_certificate     /etc/letsencrypt/live/ein.wrenfield.example/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/ein.wrenfield.example/privkey.pem;

    client_max_body_size 0;
    proxy_request_buffering off;
    proxy_buffering off;

    location / {
        proxy_pass http://127.0.0.1:8080;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection $connection_upgrade;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $remote_addr;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_read_timeout 1h;
        proxy_send_timeout 1h;
    }
}
```

Check it with `sudo nginx -t` and reload with `sudo systemctl reload nginx`.

### Traefik

Traefik passes the WebSocket, every method and requests of any size by itself, but since version
2.11.2 it ends a request whose body takes longer than a minute to arrive: an upload of a long video,
from the Web UI or from a phone's backup app, then fails part-way. Lift that limit on the entry point
that answers HTTPS, here `websecure`:

```yaml
# Traefik's static configuration, on the machine Traefik runs on
entryPoints:
  websecure:
    transport:
      respondingTimeouts:
        readTimeout: 0s
```

On the command line the same is `--entryPoints.websecure.transport.respondingTimeouts.readTimeout=0s`.
Traefik's other limits, such as on a connection that sends nothing, still apply. When Traefik runs on
another machine than EiN, or in a container network EiN sees as another address, name that address
in `TRUSTED_PROXIES`; see [How EiN slows down password guessing](#how-ein-slows-down-password-guessing).

### Keep EiN's own port to the machine

With the proxy on the same machine, nothing else needs to reach port 8080. Close it to the network:

1. In `~/ein/.env`, set `EIN_BIND=127.0.0.1`.
2. Apply it with `podman compose up -d` (or `docker compose up -d`) in `~/ein`.

   `./setup.sh --bind 127.0.0.1` does both, with an update. At the install, `n` to the installer's question `Can other machines reach EiN?` does the same from the start.
3. Open `https://ein.wrenfield.example/` and sign in.

This closes port 2222 to the network as well, since `EIN_BIND` applies to both, and the sidecar's ports, so the devices cannot reach the MQTT broker. To keep SSH and SFTP reachable from other machines, leave `EIN_BIND=0.0.0.0` and close 8080 in the firewall instead (under Docker, see the note in [Open the ports in the firewall](#open-the-ports-in-the-firewall)).

To check that the proxy passes everything, sign in, open a few pages, upload a file, and open the terminal with <kbd>Alt</kbd>+<kbd>T</kbd> (see [The terminal](../shell/terminal.md)): each of these uses a different part of the table above.

## Reach EiN from outside your home

There are three ways, from the least exposed to the most:

| Way                                   | What you set up                                                                                                                                                  | Who can reach EiN                                  |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| A VPN, such as WireGuard or Tailscale | The VPN on the machine and on each device. EiN needs no change: devices open its usual address over the VPN.                                                     | Only devices on the VPN.                           |
| An SSH tunnel through the machine     | The machine's own SSH server (not EiN's), reachable from outside. On the laptop: `ssh -L 8080:127.0.0.1:8080 you@your-home`, then open `http://localhost:8080/`. | Only people with an account on the machine.        |
| A public HTTPS proxy                  | A host name pointing at your home, ports 80 and 443 forwarded by your router to the proxy, and the proxy in front of EiN as above.                               | Anyone on the internet can reach the sign-in page. |

EiN's own SSH server does not forward ports, so the tunnel goes through the machine's SSH server, not through port 2222.

Only the public proxy makes [share links](../guide/access.md#share-an-album-with-a-link) work for people outside the family: a share link begins with the address the person who made it had open, so it reaches whoever can reach that address. Make links while EiN is open at its public address, not at `http://ein.local:8080`.

### Phones and trackers posting

A phone or a GPS tracker that reports its position to its device (see
[Report from a phone](../guide/devices.md#report-from-a-phone)) posts to EiN from wherever it is,
without signing in, so it needs the public HTTPS proxy: over a VPN it reports only while the VPN is
up, and an SSH tunnel does not reach it at all. It posts to its track, `/file/dev/<device>/position`, with the device's
key, in the address or as `Authorization: Bearer`, which the proxy passes on like any other request;
the key is all that lets it in, and it opens that device for writing and nothing else. A request
with a wrong key is refused with `Forbidden` and logged as "device write refused", with the client's
address. [Devices and their keys](devices.md#device-keys) says more.

### Before you open EiN to the internet

- **Change the admin password** if you have not: [Install EiN](../start/install.md#change-the-admin-password-straight-away) shows how. Give every account a password of its own; [Accounts and groups](accounts.md) covers them.
- **Leave visitors out.** The setting **Visitors may browse** (`CFG_GUEST_BROWSING`, under **Settings → System**) is off after an install. Keep it off: on, anyone who reaches EiN can browse what is shared with visitors without signing in.
- **Publish HTTPS only.** Forward only the proxy's ports, never 8080, which is plain HTTP.
- **Keep the sidecar in.** Never forward ports 1883 or 1984. The broker speaks plain MQTT without TLS, and whoever reaches it with the device password can switch the house's devices; whoever reaches the restreamer with its password watches the cameras. A phone away from home needs only the HTTPS proxy, which shows the cameras too.
- **Decide about SSH.** Port 2222 is not needed for the Web UI, nor for a phone backing up its photos, which goes through the HTTPS proxy ([WebDAV](../guide/webdav.md)). Leave it closed to the internet and use SSH and SFTP over the VPN, or forward it on your router and have people sign in with keys. Before you forward it, have everyone add their key ([SSH and SFTP](../shell/ssh-sftp.md#sign-in-with-a-key)), then turn off **Passwords over SSH and SFTP** (`CFG_SSH_PASSWORD_AUTH`, under **Settings → System**, in **Sessions**): the SSH server then offers and accepts keys alone, from the next sign-in on, while the Web UI and WebDAV still take passwords. Connections already signed in stay.

### How EiN slows down password guessing

EiN counts failed sign-ins, in the Web UI, over SSH and over WebDAV alike, per client address, per account and across all of them. An IPv6 address counts as its whole /64, which one household or one server holds, so changing addresses within it gains nothing:

- After five failures from one address, that address is refused without its password being checked, with "too many failed sign-ins; try again in" and the number of seconds. The wait starts at a second and doubles with each further failure, up to 15 minutes.
- After five failures at one account, each attempt at it begins only once the one before has waited its turn: a second at first, doubling up to 10 seconds. Attempts made at the same time queue one behind the other rather than waiting together.
- Across all accounts and addresses, a burst of 30 attempts goes straight through, and after it one a second, so guessing from many addresses at once is no faster either.
- An attempt that would wait more than a minute for its turn is refused with the same message.
- An address that has signed in to an account in the last 30 days skips that account's queue and the one across all accounts, so someone guessing a password cannot lock its owner out where the owner has signed in before; only failures from that address itself hold it back. EiN remembers those addresses until it restarts.
- A failed attempt is answered no sooner than a second after it was made.
- A successful sign-in is not counted: once an address's wait has passed, it may sign in with the right password as often as it likes, and its next failure waits as long as it would have without them.
- Failures are forgotten an hour after the last one.

Repeated failures are logged as "repeated failed sign-ins", with the address or account; [Services and logs](services-logs.md) shows where to read them.

EiN believes `X-Forwarded-For` and `Forwarded` only from a proxy whose connections reach it from the loopback address, or from an address named in `TRUSTED_PROXIES` in `~/ein/.env`. When the proxy's connections reach EiN from another address, as can happen with the container's network in between, EiN sees every visitor as the proxy: `who` in EiN's terminal then shows the proxy's address for every web connection, failures from one visitor hold back everyone who comes through the proxy, and everyone not signed in shares the 32 connections EiN keeps open for one address. Run `who` once after setting up the proxy to see which you have. If it shows the proxy's address, put that address in `.env` and run `~/ein/setup.sh` again:

```bash
# in ~/ein/.env on the machine that runs EiN; several addresses are separated by commas
TRUSTED_PROXIES=192.0.2.10
```

Of the addresses in `X-Forwarded-For` or `Forwarded`, EiN takes the last one that is not a proxy it believes: a proxy adds the address it was reached from after whatever the client sent, so what the client wrote before it counts for nothing. Name only your proxy's address: a client that reaches EiN from an address in the list can make `who`, the access log and the sign-in throttle show any address it likes. Under rootless podman with a `podman-compose` older than 1.1, as on Ubuntu 24.04, a proxy on the same machine reaches EiN from `10.0.2.2` rather than from the loopback address; `setup.sh` adds `10.0.2.2` to the list there itself, so such a proxy needs no line. Under pasta, with a newer `podman-compose`, such a proxy reaches EiN from loopback when it points at `127.0.0.1`, but from your router's address when it points at the machine's own network address: point it at `127.0.0.1`.

```bash
# in EiN's terminal, as an administrator
who
```

## SSH and SFTP from another network

For files alone, nothing more needs opening: [WebDAV](../guide/webdav.md), at `/dav/`, goes through the HTTPS proxy with the Web UI.

SSH does not go through an HTTPS proxy. To reach EiN's SSH server from outside, forward a TCP port on your router to the machine's `EIN_SSH_PORT`, or connect over a VPN. Then connect with the host name and the port:

```bash
# on your own computer
ssh -p 2222 helen@ein.wrenfield.example
sftp -P 2222 helen@ein.wrenfield.example
```

The server's host key is made at EiN's first start and kept in the tree as `/etc/ssh_host_key`, with its public half in `/etc/ssh_host_key.pub`, so it stays the same across updates and new containers. A client warns about a changed host key only when EiN was installed afresh. [SSH and SFTP](../shell/ssh-sftp.md) covers keys, clients and file managers.

## When something goes differently

| What you see                                                                              | What to do                                                                                                                                                                                                                                                  |
| ----------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| EiN opens on the machine itself but not from another computer                             | Open the ports in the machine's firewall, and check that `EIN_BIND` is `0.0.0.0`. Try the machine's IP address instead of a name ending in `.local`.                                                                                                        |
| `compose up` fails because the address or port is already in use                          | Another program has the port. Choose another `EIN_HTTP_PORT`, `EIN_SSH_PORT`, or under rootless podman `EIN_DB_PORT`, `EIN_EMS_PORT` or `EIN_LLM_PORT`, in `.env`, or stop that program.                                                                    |
| Behind the proxy, the page frame loads but stays empty, and the terminal does not connect | The proxy does not pass WebSocket connections. Add the `Upgrade` and `Connection` headers (nginx) or check the proxy's WebSocket support.                                                                                                                   |
| Uploads of large files fail behind the proxy, often with 413                              | The proxy limits the size of a request. In nginx, set `client_max_body_size 0;`.                                                                                                                                                                            |
| The terminal or the interface reconnects every minute behind the proxy                    | The proxy closes idle connections. Raise its read timeout, such as `proxy_read_timeout 1h;` in nginx.                                                                                                                                                       |
| A device on the network cannot reach the MQTT broker                                      | Open port 1883 in the machine's firewall, to your home network, and check that `EIN_BIND` is not `127.0.0.1`. `podman compose ps` in `~/ein` shows whether `devices` runs; [Devices](../devices/index.md#check-that-ein-hears-them) has more.               |
| Signing in works, but the next page asks you to sign in again                             | The browser uses plain `http://` while something in front of EiN sends `X-Forwarded-Proto: https`, so the cookie is marked `Secure` and the browser does not send it back. Open the `https://` address, or have the proxy send the scheme the browser used. |
| Signing in says "too many failed sign-ins"                                                | Wait the seconds it names. When it keeps happening to everyone behind your proxy, EiN sees all of them as one address: see [How EiN slows down password guessing](#how-ein-slows-down-password-guessing).                                                   |
| A share link does not open for the person you sent it to                                  | It begins with the address you had open. Open EiN at its public address and make the link again; see [Access](../guide/access.md).                                                                                                                          |
| `setup.sh` ends with "EiN did not answer at http://127.0.0.1:…"                           | When `EIN_BIND` is an address other than `0.0.0.0` or `127.0.0.1`, this is expected and EiN is running: open it at that address. Otherwise read `podman compose logs core`; see [Troubleshooting](troubleshooting.md).                                      |

## Related pages

- [Installing in detail](install.md): the `~/ein` folder, `.env` and `setup.sh`.
- [Configuration](configuration.md): settings, `.env` and where each is kept.
- [SSH and SFTP](../shell/ssh-sftp.md): signing in with keys, file managers and `scp`.
- [EiN on a phone](../guide/phone.md): what HTTPS gives a phone.
- [Access](../guide/access.md): share links and who can open them.
- [Environment variables](../reference/environment.md#set-by-the-system): `CFG_HTTP_PORT` and `CFG_SSH_PORT`, the ports EiN listens on inside its container.
- [Troubleshooting](troubleshooting.md): when EiN does not start or answer at all.
