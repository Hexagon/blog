---
title: "Hemulator: from a NES to a PC that runs Windows 95"
title_short: "From a NES to Windows 95"
description: "Hemulator is a free, open source emulator in Rust that covers 20 systems in one program. What it runs, how it is built, and how its PC went from DOS to Windows 95 in two days."
part: 1
tags:
  - nes
  - ms-dos
  - windows-95
intro: "**[Hemulator](https://hemulator.56k.guru)** started on 17 December 2025 as an empty Rust workspace and a small part of a NES. A year later it is one program that emulates 20 systems, and one of them is a PC that installs Windows 95. This is the first post in a short series about it."
---

### How it started

My son is interested in old consoles, and had built a CHIP-8 emulator of his own. CHIP-8 is where many people begin: a tiny machine from the 1970s that never existed as hardware, small enough to understand all of. The natural next question was how the real consoles work.

Hemulator is our shared project for finding out. The goal was never to beat the emulators that already exist. It was to learn how they work, by building one.

How we build it has changed on the way. It began half by hand, with AI as a helper. Today the work is fully automated with AI agents: we decide what to build next, and they write the code, test it and write it down.

### One program, 20 systems

Hemulator is a free and open source emulator for Windows and Linux. [Oliodh](https://github.com/Oliodh) and I maintain it. Instead of one emulator for each machine, there is one program with one set of controls, filters and settings:

| Status | Systems |
|---|---|
| Fully working | NES, Game Boy, Atari 2600, Atari 5200, Master System, Game Gear, SG-1000 / SC-3000, CHIP-8 |
| Works, with known gaps | SNES, Game Boy Color, Game Boy Advance, ColecoVision, C64, MSX and MSX2, Mega Drive, N64, PlayStation, Game & Watch, PC |
| In development | Atari 7800, Nintendo DS, Saturn |

"Known gaps" is meant literally. The [list of systems](https://hemulator.56k.guru/user/systems/) says what is missing in each of them, and the status bar shows which parts of the running machine are emulated as hardware and which are shortcuts.

![The homebrew game Curse of the Lost Miner on the emulated Atari 5200](/img/hemulator/atari-5200.webp)

### Chips, not consoles

Old machines share parts. A Z80 sits in the Master System, the ColecoVision, the MSX and the Mega Drive, and relatives of the 6502 are in the NES, the C64 and the Atari consoles. So the processors and many of the other chips live in a shared core, and a system is mostly a description of how they are wired together.

That pays off twice. A bug that is fixed in a chip is fixed in every machine that has it, and a new system can start with parts that already work.

It is also why the AI agents, GitHub Copilot at first and now Claude, can do so much of the work. A chip has a data sheet, and often a test suite made by people who measured the real thing. "Does it pass?" is a much better question than "does it look right?".

### The PC that would not start Windows

The PC joined three days after the first commit, with an 8086 and a keyboard. It learned to boot FreeDOS from a floppy, and then it was mostly left alone for months, while the consoles got the attention.

This December it got a second chance, and this time from the bottom up: interrupt controller, clock, keyboard controller, and the protected mode of the 286 and 386. Then things moved quickly:

- **17 December**: MS-DOS 6.22 installs from its floppies and starts from the hard disk.
- **18 December, in the small hours**: Windows 3.1 starts in standard mode.
- **18 December, in the evening**: Windows 3.1 runs in 386 enhanced mode, and two hours later Windows 95 shows its desktop.

![Windows 3.1 in 386 enhanced mode in Hemulator](/img/hemulator/windows-31.webp)

### "Setup has detected a corrupt .CAB file"

Windows 95 did not give in without a fight. Its Setup claimed that the installation files were damaged. They were not: the same files worked fine in another emulator.

The files are compressed, and unpacking them is a long chain of small calculations. One wrong bit anywhere, and the result is garbage. The processor had such bits. Adding a 16-bit number could take its carry from the wrong half of a 32-bit register, and a few other instructions wrote to halves that they should have left alone.

What found them was a collection of 1.76 million [tests recorded from a real 386](https://github.com/SingleStepTests/80386). The number of failures in behaviour that Intel defines went from 37,500 to 7,400. Most of the ones left were about rare cases, and Setup could unpack its files.

The next stop was at 27%, in the hardware detection. Windows was looking for a graphics card, and to time that it read a counter in the timer chip. The emulated timer kept answering with the same number, so Windows waited for a moment that never came. The timer was written again, with everything that the real chip does.

And then, after a restart:

![The Windows 95 desktop in Hemulator](/img/hemulator/windows-95-desktop.webp)

### What the PC can do today

Since then it has become a better machine. You can choose a processor from the 8086 to the Pentium MMX, and add Super VGA graphics, a Sound Blaster 16, a CD-ROM drive and a joystick. The BIOS is built in, so there are no ROM files to look for.

It is still young. Few games have been tested, and if you mainly want to play games from that era, DOSBox-X, 86Box or PCem are better choices today.

### Try it

Download Hemulator from [hemulator.56k.guru](https://hemulator.56k.guru/download/). There is an installer for Windows, and packages for Linux, including the Raspberry Pi 5. It comes without games and without Windows, so you bring your own. For the PC, start with the guide [Run Windows 95 and Windows 3.1 in an Emulator](https://hemulator.56k.guru/guides/windows-95-3.1-emulator/).

The code is on [GitHub](https://github.com/Hexagon/hemulator) under the MIT license, and [bug reports](https://github.com/Hexagon/hemulator/issues) are welcome.

One thing was still missing from the PC of 1995: a way out of the house. That is part 2, which comes with the next version.

*Microsoft Windows screenshots used with permission from Microsoft.*

---

*This post was written with help from AI (Claude), and reviewed and edited by
me.*
