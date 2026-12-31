<p align="center"><img src="pictures/banner.png" alt="VIceLink" width="820"></p>

# VIceLink

A free social app for players: talk, share your screen and find people to play with. For Windows, or straight in a browser at [vimp.fr/visocial](https://vimp.fr/visocial).

## Download

**[VIceLink-Setup.exe](https://github.com/elaaabozak/VIceLink/releases/latest)** for Windows 10 and 11, 64-bit. It installs for your Windows account only and updates itself.

The setup is not signed: Windows may ask you to confirm. SHA-256 of version 1.5.2: `70e59ecf24a5d6539d7d9bcac7c22c82bd3ade9781a3fb07d317db4b59e568ef`

## What it does

- **Channels and communities**: join one, or open your own with its channels, roles and look.
- **Voice and screen sharing**, with the sound of the game, in rooms or in a call with a friend.
- **Private messages** encrypted on your device: the site cannot read them.
- **Remote help**: in a call, a friend can ask for your mouse and keyboard. You accept each time, and Escape stops it at once (Windows app).
- **Bots**: make your own in the developer portal, in any language.
- **Servers**: one list of multiplayer servers, with a link to the program each one needs.
- **Mods and tools** made by members, checked before they are published.
- **In-game overlay**, controller support, themes, six languages.

| | |
|---|---|
| ![Channels](pictures/channels.jpg) | ![Servers](pictures/servers.jpg) |
| ![Communities](pictures/communities.jpg) | |

The people and servers in these pictures are examples.

VIceLink is an independent project. It is not affiliated with or endorsed by Rockstar Games or Take-Two Interactive. It holds no game file and no part of a game.

## Host your own

This repository holds the source of the site and of the Windows app, without the data, the keys or the address of the original.

### Start

1. Install [Node.js](https://nodejs.org/) 22.13 or later. There is nothing else to install.
2. In this folder, run `node start.mjs`.
3. The first start makes the owner's account and **shows its password once**. Open http://localhost:8080 and sign in.
4. The ⚙ button opens the admin panel: channels, roles, members, maintenance.

There is no default password: each copy draws its own. Lost it? Stop the server, delete the `data` folder and start again (this erases everything).

### Settings

Copy `config.example.json` to `config.json`.

| Setting | What it does |
|---|---|
| `port` | The port on this computer, 8080 if empty |
| `owner` | The name of the owner's account, before the first start |
| `address` | The public address, for example `https://community.example` |
| `giphyKey` | Your own Giphy key, for GIFs |
| `turn`, `turnSecret` | Your own TURN server, for voice through strict networks |

The game map, the covers of the games and the lists of game servers are not part of this source.

### Put it online

The server only listens on `127.0.0.1`. Put a web server with HTTPS in front of it (Caddy, nginx) that sends everything to that port and adds `X-Forwarded-For`. Fill in `address`. Voice needs HTTPS.

**Keep a copy of the `data` folder.** `data/messages.key` opens the channel messages: without it, they are lost. Never share that folder.

Before you open it to the public, write your own rules and your legal notice (`site/legal.js`, `rules` in `site/visocial.js`), and put your own name and logo (`site/vl-wordmark*.png`, `site/vl-vicelink.png`).

### What is protected

- Passwords: scrypt, never kept in clear.
- E-mail addresses: only a SHA-256 mark is kept.
- Channel messages and pictures: AES-256-GCM in the database.
- Private messages: encrypted on the member's device, the server cannot read them.

This code has not been checked by an outside security company.

### The Windows app

`app` holds the source of the Windows app (C++, WebView2). Change `VL_SITE` in `app/site.h`, then see `app/build.sh`. A copy of the app must use your own address.

### License

GNU GPL v3 or later, see `LICENSE`. Parts by others are listed in `CREDITS.md`.
