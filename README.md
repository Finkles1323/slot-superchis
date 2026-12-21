# SlotShelves for SuperChis

An unofficial cartridge shelf for the Kaico SuperChis GBA flashcart. Browse GBA, GB and GBC games by cartridge, then launch them through SuperFW.

**Experimental, chain-load only. Never flash this build or rename it to .fw.** Its startup code assumes the program is already in SDRAM.

## Credits

This project builds directly on [SuperFW by David Guillen Fandos (davidgfnet)](https://github.com/davidgfnet/superfw). SuperFW provides the firmware, hardware drivers, file browser, game loading, patching and save handling.

[FrankieT19’s slot. advance](https://github.com/FrankieT19/slot-advance) brought the shelf concept to GBA and provides the fallback cartridge images and artwork format used here. The original [slot.](https://github.com/slot-cfw/slot) was created by Brandon Kowalski and contributors. Credit for the realistic cartridge artwork goes to Markus (MarkusMaribu). See the [original artwork and component notices](https://github.com/FrankieT19/slot-advance/blob/ee9ab7ca2d017531ae572f2cd6b1bd63e5a81cf0/NOTICE.md).

SlotShelves adds its own SuperFW shelf renderer, controls, BMP reader, system filters and SDRAM startup changes. This is an independent community experiment. Please report issues with this port here.

## Build from source

This repository contains a patch and a shell conversion script. It downloads the exact upstream revisions during the build. Use a fresh checkout on Linux with Bash, Git, Make, g++, Python 3, Node.js, ARM GNU bare-metal GCC, binutils and newlib installed.

Run `bash build.sh` from the repository root. The script creates an SD_CARD folder and keeps both upstream checkouts for inspection. It stops if any of those directories already exist.

## Try it

1. Back up your card and saves. Merge the contents of SD_CARD into your microSD root. Keep your installed SuperFW.
2. Put uncompressed games directly into `Games/GBA`, `Games/GB` or `Games/GBC`. Use the matching extension for each folder.
3. Open `SlotShelves.gba` from SuperFW as a GBA game and release A.

Left and Right browse. Up and Down jump five places. L and R switch systems. A opens the selected game. B opens the file browser. Start switches between the shelf and settings or returns from the browser.

For optional artwork, use [Cart Studio](https://studio.slot-cfw.fyi/) and the [slot. advance Label Converter](https://github.com/FrankieT19/slot-advance/releases). A game named `Games/GBA/Example.gba` uses `SYSTEM/SLOT/CARTS/GBA/Example.bmp`. Use converted RGB555 cartridge BMPs, 120×71 for GBA or 104×112 for GB and GBC. Missing artwork uses the supplied blank shells.

## Test status and license

The development builds booted on a Kaico SuperChis. A GBA game launched and saved on the first shelf prototype. The expanded shelf also ran on hardware. GB/GBC saves, individual labels and broader compatibility still need testing.

Changes dated 2026-12-20 cover Makefile, rom_boot.S and src/menu.c. The patch and scripts are licensed under [GPL-3.0-or-later](LICENSE). Original notices and third-party terms remain in effect. See [SuperFW’s emulator sources and downloads](https://github.com/davidgfnet/superfw/blob/9790d9016c384472129005b3a07ed5e3117f71e3/emu/README.md). This repository distributes no compiled firmware, game ROMs, scraped labels or saves.
