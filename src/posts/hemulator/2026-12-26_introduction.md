---
title: "Hemulator: learning how consoles work by building them"
title_short: "Learning by building consoles"
description: "Hemulator is a free, open source emulator in Rust that covers 23 systems in one program. How it began as a family project, how it is built, and how we know that a chip is right."
part: 1
tags:
  - nes
  - chip-8
  - ai
updated: "2026-12-27T12:00:00Z"
intro: "**[Hemulator](https://hemulator.56k.guru)** started on 17 December 2025 as an empty Rust workspace and a small part of a NES. A year later it is one program that emulates 23 systems. This is the first post in a short series about it."
---

### How it started

My son is interested in old consoles, and had built a CHIP-8 emulator of his own. CHIP-8 is where many people begin: a tiny machine from the 1970s that never existed as hardware, small enough to understand all of. The natural next question was how the real consoles work.

Hemulator is our shared project for finding out. The goal was never to beat the emulators that already exist. It was to learn how they work, by building one.

How we build it has changed on the way. It began half by hand, with AI as a helper. Today the work is fully automated with AI agents: we decide what to build next, and they write the code, test it and write it down.

### One program, 23 systems

Hemulator is a free and open source emulator for Windows and Linux. [Oliodh](https://github.com/Oliodh) and I maintain it. Instead of one emulator for each machine, there is one program with one set of controls, filters and settings:

| Status | Systems |
|---|---|
| Fully working | NES, Game Boy, Atari 2600, Atari 5200, Master System, Game Gear, SG-1000 / SC-3000, CHIP-8 |
| Works, with known gaps | SNES, Game Boy Color, Game Boy Advance, ColecoVision, C64, MSX and MSX2, Mega Drive, N64, PlayStation, Saturn, Game & Watch, PC |
| In development | Atari 400/800, XL and XE, Atari 7800, PC Engine / TurboGrafx-16, Nintendo DS |

"Known gaps" is meant literally. The [list of systems](https://hemulator.56k.guru/user/systems/) says what is missing in each of them, and the status bar shows which parts of the running machine are emulated as hardware and which are shortcuts.

![The homebrew game Curse of the Lost Miner on the emulated Atari 5200](/img/hemulator/atari-5200.webp)

### Chips, not consoles

Old machines share parts. A Z80 sits in the Master System, the ColecoVision, the MSX and the Mega Drive, and relatives of the 6502 are in the NES, the C64 and the Atari consoles. So the processors and many of the other chips live in a shared core, and a system is mostly a description of how they are wired together.

That pays off twice. A bug that is fixed in a chip is fixed in every machine that has it, and a new system can start with parts that already work.

![A BASIC program loaded from tape on the emulated Sega SC-3000](/img/hemulator/sc-3000.webp)

### How do you know that it is right?

A game that starts proves very little. It can run for an hour on a processor that gets a flag wrong, and then fall through the floor on level three.

Fortunately, people have spent decades measuring the real machines and writing programs that check every corner of them. They are the closest thing there is to an answer sheet:

| System | Test programs | Result |
|---|---|---|
| NES | Accuracy tests that report as text | 84 of 92 |
| Game Boy | Mooneye and blargg | Pass |
| Atari 5200 | Acid5200 | 47 of 47 |
| N64 | n64-systemtest | 3,721 of 3,721 |

This is also why the AI agents, GitHub Copilot at first and now Claude, can do so much of the work. A chip has a data sheet, and often a test suite. "Does it pass?" is a question that an agent can answer by itself, over and over. "Does it look right?" is not.

### Try it

Download Hemulator from [hemulator.56k.guru](https://hemulator.56k.guru/download/). There is an installer for Windows, and packages for Linux, including the Raspberry Pi 5. It comes without games, so use dumps of games that you own, or homebrew.

The code is on [GitHub](https://github.com/Hexagon/hemulator) under the MIT license, and [bug reports](https://github.com/Hexagon/hemulator/issues) are welcome.

Test programs only get us so far, so we would also like to know how real games run. If you try one, please fill in a [game report](https://github.com/Hexagon/hemulator/issues/new?template=game_report.yml), also when everything works. Games that work are added to the [compatibility list](https://hemulator.56k.guru/user/compatibility/) on the documentation site, and a report about a problem stays open as an issue until it is solved. A report takes a minute or two, and needs a GitHub account.

One of the 23 systems is not like the others. It has no cartridges, hundreds of parts, and an operating system that asks for a printer. The PC is the subject of [part 2](/posts/hemulator/dial-up/).

---

*This post was written with help from AI (Claude), and reviewed and edited by
me.*
