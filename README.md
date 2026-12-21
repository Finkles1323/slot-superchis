# SlotShelves for SuperChis

[![Download Latest Beta — v0.1.0 ZIP](https://img.shields.io/badge/Download_Latest_Beta-v0.1.0_ZIP-16803c?style=for-the-badge&logo=github)](https://github.com/Finkles1323/slot-superchis/releases/download/v0.1.0-beta/SlotShelves-v0.1.0-beta.zip)

![Beta](https://img.shields.io/badge/status-beta-orange) ![SuperChis](https://img.shields.io/badge/Kaico-SuperChis-166477) ![License](https://img.shields.io/badge/license-GPL--3.0--or--later-blue)

Browse your games as a shelf of cartridges on a Game Boy Advance. SlotShelves launches from the installed SuperFW browser on Kaico SuperChis and uses SuperFW for game loading and saves.

> **Run SlotShelves.gba as a game. Never flash it or rename it to .fw.** This build starts from SDRAM.

| SlotShelves on Game Boy Advance | Kaico Ultimate GBA-Cart |
| :---: | :---: |
| ![Advance Wars selected on the GBA shelf, showing game 4 of 113](docs/gba-shelf.jpg) | ![Translucent Kaico Ultimate GBA-Cart with the SuperFW label](docs/kaico-cart.jpg) |

## Credits

[Finkles1323](https://github.com/Finkles1323) led the SuperChis port and tested it on real hardware. OpenAI Codex contributed to the shelf code, debugging, build scripts and documentation.

This project builds directly on [SuperFW by David Guillen Fandos (davidgfnet)](https://github.com/davidgfnet/superfw). SuperFW provides the firmware, hardware drivers, file browser, game loading, patching and save handling.

[FrankieT19’s slot. advance](https://github.com/FrankieT19/slot-advance) brought the shelf concept to GBA and provides the fallback cartridge images and artwork format used here. The original [slot.](https://github.com/slot-cfw/slot) was created by Brandon Kowalski and contributors. Credit for the realistic cartridge artwork goes to Markus (MarkusMaribu). See the [original artwork and component notices](https://github.com/FrankieT19/slot-advance/blob/ee9ab7ca2d017531ae572f2cd6b1bd63e5a81cf0/NOTICE.md).

SlotShelves adds its own SuperFW shelf renderer, controls, BMP reader, system filters and SDRAM startup changes. This is an independent community experiment. Please report issues with this port here.

## Getting started

Check [Releases](https://github.com/Finkles1323/slot-superchis/releases) for an install ZIP containing SD_CARD. GitHub's automatic source archive contains the project files only. If no install ZIP is available, follow the build instructions below.

**GB and GBC require an external emulator in the unbundled beta.** Before launching either system, place a compatible [Jagoomba Color](https://github.com/EvilJagaGenius/jagoombacolor/releases/tag/v0.5) GBA executable at `/.superfw/emulators/gbc-emu.gba`. GBA games need no emulator.

1. Back up your card and saves. Merge the contents of SD_CARD into your microSD root. Keep your installed SuperFW.
2. Put uncompressed games directly into `Games/GBA`, `Games/GB` or `Games/GBC`. Use the matching extension for each folder.
3. Open `SlotShelves.gba` from SuperFW as a GBA game and release A.

| Control | Action |
| --- | --- |
| Left / Right | Previous or next game |
| Up / Down | Jump five places |
| L / R | Change shelf |
| A | Open game |
| B | Open file browser |
| Start | Open settings or return to shelves |

### Artwork

For optional artwork, use [Cart Studio](https://studio.slot-cfw.fyi/) and the [slot. advance Label Converter](https://github.com/FrankieT19/slot-advance/releases). A game named `Games/GBA/Example.gba` uses `SYSTEM/SLOT/CARTS/GBA/Example.bmp`. Use converted RGB555 cartridge BMPs, 120×71 for GBA or 104×112 for GB and GBC. Missing artwork uses the supplied blank shells.

## Known issues and roadmap

- Each shelf scans one folder. Subfolders and paths of 248 bytes or more are skipped.
- The shelf can appear empty when a folder cannot be read. Check the path and file extension first.
- Next steps include testing external GB/GBC loading and saves, checking label colours on hardware and improving empty-folder messages.

[Report a problem](https://github.com/Finkles1323/slot-superchis/issues) with your console, firmware version, system and steps to reproduce it. Keep ROMs and save files private.

## Build from source

This repository contains a patch and a shell conversion script. It downloads the exact upstream revisions during the build. Use a fresh checkout on Linux with Bash, Git, Make, g++, Python 3, Node.js, ARM GNU bare-metal GCC, binutils and newlib installed.

For the unbundled beta run `BUNDLE_GBC_EMULATOR=0 BUNDLE_OTHER_EMULATORS=0 bash build.sh`. The default build includes upstream emulators. Run either command from the repository root. The script creates an SD_CARD folder and keeps both upstream checkouts for inspection. It stops if any of those directories already exist.

## Test status and license

The unbundled beta compiled successfully and awaits hardware testing. The development builds booted on a Kaico SuperChis. A GBA game launched and saved on the first shelf prototype. The expanded shelf also ran on hardware. GB/GBC saves, individual labels and broader compatibility still need testing.

Changes dated 2026-12-20 cover Makefile, rom_boot.S and src/menu.c. The patch and scripts are licensed under [GPL-3.0-or-later](LICENSE). Original notices and third-party terms remain in effect. See [SuperFW’s emulator sources and downloads](https://github.com/davidgfnet/superfw/blob/9790d9016c384472129005b3a07ed5e3117f71e3/emu/README.md). This repository distributes no compiled firmware, game ROMs, scraped labels or saves.
