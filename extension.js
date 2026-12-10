/*
 * GandiVM — Gandi IDE custom extension
 * Opens the companion VM page in a separate browser tab/window.
 *
 * IMPORTANT: After hosting this folder, replace VM_PAGE_URL below with the
 * public URL to vm.html (for example, a GitHub Pages URL).
 */
(function (Scratch) {
  'use strict';

  // Set this to the hosted vm.html URL before loading the extension in Gandi.
  const VM_PAGE_URL = 'https://cubehub-studio.github.io/GandiVM/vm.html';

  class GandiVMExtension {
    getInfo() {
      return {
        id: 'gandiVM',
        name: 'GandiVM',
        color1: '#4256A6',
        color2: '#293B82',
        color3: '#1D2D68',
        blocks: [
          {
            blockType: Scratch.BlockType.BUTTON,
            text: 'Open Debian 13 VM',
            onClick: () => this.openVM()
          },
          {
            opcode: 'vmPage',
            blockType: Scratch.BlockType.REPORTER,
            text: 'GandiVM page URL'
          }
        ]
      };
    }

    openVM() {
      if (VM_PAGE_URL.includes('YOUR-USERNAME')) {
        if (typeof alert === 'function') {
          alert('GandiVM is not hosted yet. Follow the README: set VM_PAGE_URL in extension.js and host the GandiVM folder.');
        }
        return;
      }

      if (typeof Scratch.openWindow === 'function') {
        // Gandi/TurboWarp-compatible API for opening a new tab/window.
        const result = Scratch.openWindow(VM_PAGE_URL);
        if (result && typeof result.catch === 'function') {
          result.catch((error) => {
            if (typeof console !== 'undefined') console.error('[GandiVM] Could not open VM page:', error);
          });
        }
      } else if (typeof window !== 'undefined' && typeof window.open === 'function') {
        // Fallback for Gandi builds that do not provide Scratch.openWindow.
        window.open(VM_PAGE_URL, '_blank', 'noopener');
      } else if (typeof alert === 'function') {
        alert('This browser blocked opening a new window. Allow pop-ups for Gandi IDE, then try again.');
      }
    }

    vmPage() {
      return VM_PAGE_URL;
    }
  }

  Scratch.extensions.register(new GandiVMExtension());
})(Scratch);
