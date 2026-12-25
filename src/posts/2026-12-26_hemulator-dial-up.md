---
layout: post.njk
title: "Hearing the modem again: dial-up internet for Windows 3.11 and 95"
description: "Hemulator's emulated PC now has a modem that dials, screeches and gets Windows 95 and Windows 3.11 online, plus a VGA monitor filter and a 3dfx Voodoo card. With sound and video."
tags:
  - hemulator
  - emulation
  - retro
  - windows-95
  - modem
  - 3dfx
  - rust
priority: 1.0
metas:
  image: "https://hexagon.56k.guru/img/og_image.webp"
intro: "There is a sound that anyone who went online in the 1990s can hum. [Hemulator](https://hemulator.56k.guru) now makes it."
---

The PC in the emulator has a U.S. Robotics Sportster on COM2. Press **Connect** in Windows 95, and it takes the line, waits for the dial tone, dials, and does the whole handshake through your speakers. Then you are online. It is a real connection: the pages come from the internet of today.

<audio controls preload="none" src="/img/hemulator-dial-up/modem-28800.mp3" aria-label="A 28,800 modem call, 19 seconds"></audio>

*A 28,800 call, 19 seconds. Mind your volume.*

### There is no one to call

The last internet provider with a modem pool is not going to pick up, so the emulator plays that part too. Behind the emulated telephone line is a small provider, written in Rust, that lives inside the emulator:

- It answers, asks for a name and password, and speaks PPP, as Windows expects.
- It hands out an address and a name server.
- It passes the traffic on through ordinary sockets. No drivers, no administrator rights, nothing to install on your own computer.

| Setting | Value |
|---|---|
| Phone number | `555-0156` (any number works) |
| User name | `hemulator` |
| Password | `hemulator` |

<video controls playsinline preload="none" width="1280" height="960" poster="/img/hemulator-dial-up/windows-95-poster.webp" src="/img/hemulator-dial-up/windows-95-dialup.mp4" aria-label="Windows 95 dials up and opens The Old Net"></video>

*Windows 95 dials up and opens The Old Net. With sound, 1:25.*

### The web moved on, so the provider helps

Internet Explorer 3 cannot open the encrypted pages of today, and that is nearly all of them. The provider therefore fetches them on behalf of the browser and hands them over without encryption, with characters that Windows 95 knows. Simple pages work well. Pages built on modern scripts still look the way you would expect in a browser from 1996.

It also means that you should not log in to anything that matters from in there. The emulated PC can reach the internet, but not your own computer or home network, unless you turn that on.

### Windows for Workgroups 3.11, too

Windows 3.11 has no internet software of its own. Internet Explorer 5 for Windows 3.1 brings a dialer, finds the modem by itself, and gets online with the same login. Trumpet Winsock, which many of us used back then, dials and logs in with its standard script.

<video controls playsinline preload="none" width="1280" height="960" poster="/img/hemulator-dial-up/windows-311-poster.webp" src="/img/hemulator-dial-up/windows-311-dialup.mp4" aria-label="Windows for Workgroups 3.11 dials up and opens the first website"></video>

*Windows for Workgroups 3.11 dials up and opens the first website. With sound, 0:54.*

### On a proper monitor

The other half of the memory is the screen. The new **VGA Monitor** filter gives the picture the soft glow of a tube, without making small Windows text hard to read. The same screen without and with it:

![Windows 95 without a filter](/img/hemulator-dial-up/windows-95-plain.webp)

![Windows 95 with the VGA Monitor filter](/img/hemulator-dial-up/windows-95-vga-monitor.webp)

![Windows for Workgroups 3.11 without a filter](/img/hemulator-dial-up/windows-311-plain.webp)

![Windows for Workgroups 3.11 with the VGA Monitor filter](/img/hemulator-dial-up/windows-311-vga-monitor.webp)

### The making of a sound

The sound is not a recording. It is generated from what the modems say to each other: dial tone and DTMF digits, the 2100 Hz answer tone with its phase reversals, the exchange of capabilities, the probing tones that measure the line, and then the training noise. The 56K model has a sequence of its own.

One bug on the way was worth the whole exercise. After a while of browsing, the emulator crashed. The processor core keeps the code it has decoded in blocks, and when it had seen 131,072 of them it started over, but still followed a link from a block that was gone. No test had ever run that much different code. A web browser did.

### And a 3dfx card

The same Windows 95 machine can also have a 3D card. The emulated Voodoo Graphics and Voodoo2 run Direct3D and Glide programs with 3dfx's own drivers. It is early: on a slow test machine, 3D runs at 9 to 25 frames per second, and faster floating point is next on the list. Windows 98, 2000 and XP are untested.

![A Direct3D sample on an emulated Voodoo2 in Windows 95](/img/hemulator-dial-up/voodoo2-direct3d.webp)

### Try it

[Hemulator](https://hemulator.56k.guru) is free and open source, for Windows and Linux. You bring your own copy of Windows. The steps are in the guide [Run Windows 95 and Windows 3.1 in an Emulator](https://hemulator.56k.guru/guides/windows-95-3.1-emulator/).

*Microsoft Windows and Internet Explorer screenshots used with permission from Microsoft.*
