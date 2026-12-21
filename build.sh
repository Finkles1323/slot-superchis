#!/usr/bin/env bash
# SPDX-License-Identifier: GPL-3.0-or-later
set -eu
cd "$(dirname "$0")"
for target in superfw slot-advance SD_CARD; do
  if test -e "$target"; then echo "Use a fresh directory. Found $target"; exit 1; fi
done
git clone https://github.com/davidgfnet/superfw.git superfw
git -C superfw checkout --detach 9790d9016c384472129005b3a07ed5e3117f71e3
git -C superfw apply ../shelves.patch
git clone https://github.com/FrankieT19/slot-advance.git slot-advance
git -C slot-advance checkout --detach ee9ab7ca2d017531ae572f2cd6b1bd63e5a81cf0
make -C superfw BOARD=chis
node shells.cjs
cp superfw/superfw.gba SD_CARD/SlotShelves.gba
