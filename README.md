# GandiVM

GandiVM is a Gandi IDE custom extension plus a companion browser page. It boots a **real x86-64 Debian ISO** in a browser-based PC emulator. It is not a fake desktop simulation.

## What's included

- `extension.js` — adds a GandiVM category with an **Open Debian 13 VM** button.
- `vm.html` — separate VM interface with ISO upload, RAM/video-memory controls, virtual display, pause/resume/reset/power-off and fullscreen controls.

## Emulator choice

GandiVM uses [v86_64](https://github.com/portlandhodl/v86_64), a 64-bit fork of v86. Standard upstream v86 does not support 64-bit Linux kernels; v86_64 documents x86-64 support and Debian live-ISO boot support. This is an evolving third-party emulator, so Debian 13 ISO compatibility is not guaranteed on every browser/build.

The page loads the emulator JavaScript, WebAssembly binary and BIOS files from the v86_64 GitHub Pages deployment. The ISO itself is selected locally and is not uploaded by GandiVM.

## Setup

1. Host the entire `GandiVM` folder on a static HTTPS host. GitHub Pages is free for public repositories.
2. In `extension.js`, change `VM_PAGE_URL` to the full HTTPS URL of your hosted `vm.html`, for example:
   `https://YOUR-USERNAME.github.io/GandiVM/vm.html`
3. Load `extension.js` in Gandi IDE using **Extensions → Custom** and the hosted raw extension URL.
4. Click **Open Debian 13 VM** in the GandiVM extension category.
5. In the separate VM tab/window, choose a Debian 13 **amd64** ISO and click **Boot ISO**.

## Important limitations

- This first build is an ISO boot frontend. It does not yet provide a persistent virtual hard disk, so it is not yet a complete Debian installation workflow. A Debian installer may start, but a persistent install target needs to be added separately.
- The emulator is software emulation and will be substantially slower than native virtualization.
- The current v86_64 project documents a maximum of 4 GiB guest physical memory, one emulated CPU, and no 3D acceleration. The UI defaults to 1.5 GiB RAM to leave room for the browser.
- The emulator runtime and BIOS are loaded from a third-party host, so an internet connection is required when starting the VM. The ISO is read locally by the page.
- Large ISO files consume browser memory. Use a modest Debian amd64 ISO and close other heavy tabs if the browser runs out of memory.
- The Gandi IDE build must expose `Scratch.openWindow` for the extension's button to open the companion page. If it does not, open the hosted `vm.html` directly.

## Debian image

Choose a Debian 13 amd64 ISO from the official Debian download site. GandiVM does not bundle Debian installation media.
