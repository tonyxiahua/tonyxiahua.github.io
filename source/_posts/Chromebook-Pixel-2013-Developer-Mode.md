---
title: "Developer Mode on the 2013 Chromebook Pixel"
date: 2016-12-04 09:49:04
tags:
  - Chromebook
  - Chrome
  - Pixel
categories:
  - 技术
design: keys
read_next: "Chromebook-Pixel-2013-Lightbar-Switch"
original_title: "Chromebook Pixel 2013 Developer Mode"
description: "Two screens, one keyboard shortcut. What Ctrl + D meant at recovery, what it meant at the next boot, and why the distinction mattered."
updated: 2026-12-20 12:00:00
lang: "en"
---

The first time you reach the recovery screen on the original Chromebook Pixel, the shortcut you’re looking for is missing. There’s no little line at the bottom telling you to press Ctrl + D. You have to know it’s there.

The second time you use the very same shortcut, it does something different.

## Before touching the keyboard

These notes belong to the 2013 Pixel, on a personal machine. Switching modes clears local user data and changes the protection provided by verified boot. Save anything you need elsewhere and check that the backup opens. If all you need is a browser extension or a web developer console, leave the machine in its normal mode.

## The first Ctrl + D

Starting with the Pixel off, hold Esc and Refresh and press Power to reach Recovery. On this model Ctrl + D asks to switch to Developer Mode. Read the confirmation carefully. This is the point where the machine will clear local data if you proceed.

After confirmation the Pixel takes some time to prepare itself. Leave it plugged in and let it finish. The warning on the next startup is easy to mistake for another trip back into Recovery.

## The next Ctrl + D

Now the screen says OS verification is off. Ctrl + D continues the boot in the mode you already selected. On this Pixel, waiting about thirty seconds also lets it continue.

Once signed in, Ctrl + Alt + T opens Crosh. The extra step I cared about was being able to type `shell` and get to a command prompt where I could work with the hardware. One particularly small example sits on the other side of the lid, [the lightbar](/2017/01/06/Chromebook-Pixel-2013-Lightbar-Switch/).

I’d keep [the Chromium team’s notes for this exact Pixel](https://chromium.googlesource.com/playground/chromium-org-site/%2B/master/chromium-os/developer-information-for-chrome-os-devices/chromebook-pixel/index.md) open on a second device. A bookmark on the computer you’re about to reset is a remarkably inconvenient reference.
