---
title: Roadmap
headline: Where Lunar is heading
description: What goes into Lunar 2.0.0, what follows in 2.1.0, and how far along each feature is.
lastUpdated: 2026-12-26
---

The next release is Lunar 2.0.0, our first since 1.7.0 in 2014. Each feature below has a moon that fills up as the work moves along: a new moon is planned, a full moon is ready to fly.

## Lunar 2.0.0

We're aiming for early 2027. That's a target, not a promise: it's released when it's tested and ready.

<!-- status: planned, prototype, in-progress or ready. `to` is optional. Update `lastUpdated` above too. -->
::roadmap-items
---
items:
  - title: Cloud-init
    status: ready
    text: Set up the hostname, users, SSH keys and network on first boot, using the NoCloud data source.
    to: https://github.com/lunar-linux/lunar-cloud-init
  - title: Cloud images
    status: ready
    text: Ready-made disk images for QEMU and Proxmox, with no installer to run.
  - title: Merged /usr
    status: ready
    text: "`/bin`, `/sbin` and `/lib` move into `/usr`, so programs and libraries live in one place."
  - title: Full disk encryption
    status: in-progress
    text: Encrypt the whole system from the installer, instead of following a long list of manual steps.
    to: https://github.com/lunar-linux/lunar-iso/issues/8
  - title: LVM
    status: in-progress
    text: Create and use logical volumes in the installer.
    to: https://github.com/lunar-linux/lunar-iso/issues/5
  - title: SSH keys in the installer
    status: in-progress
    text: Type in a public key, or fetch it from a URL or your GitHub account, and log in remotely from the first boot.
---
::

## Lunar 2.1.0

These need more work and testing, so they get the next flight. There's no date yet.

::roadmap-items
---
items:
  - title: Network installer
    status: prototype
    text: A small ISO that downloads the packages during the install, and can be reused for every release.
    to: https://github.com/lunar-linux/lunar-iso/issues/9
  - title: Unattended installations
    status: planned
    text: Answer the installer's questions in advance and let it run on its own.
  - title: PXE install
    status: planned
    text: Boot and install a machine over the network, without a USB drive.
---
::

## Have your say

Plans change, and features can move between releases. If something is missing, or you'd like to help build or test it, tell us in [#lunar on Libera.Chat](https://web.libera.chat/#lunar) or see [how to contribute](/docs/contributing). Finished releases are announced in the [news](/news).
