"use client";

import { useEffect } from "react";

/**
 * Wires up the static page markup:
 *  - "Enlarge ..." buttons open the <dialog> that follows them (the 7-step guides).
 *  - "View ..." buttons in the gallery open the photo viewer dialog with that photo.
 *  - Close buttons and clicks on the dialog backdrop close any open dialog.
 */
export default function Interactions() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const target = e.target as HTMLElement;

      if (target instanceof HTMLDialogElement && target.open) {
        target.close();
        return;
      }

      const button = target.closest("button");
      if (!button) return;
      const label = button.getAttribute("aria-label") ?? "";

      if (label.startsWith("Close") && button.closest("dialog")) {
        button.closest("dialog")?.close();
        return;
      }

      if (label.startsWith("Enlarge ")) {
        const dialog = button.nextElementSibling;
        if (dialog instanceof HTMLDialogElement) dialog.showModal();
        return;
      }

      if (label.startsWith("View ")) {
        const viewer = document.querySelector<HTMLDialogElement>('dialog[data-photo-viewer]');
        const img = button.querySelector("img");
        if (!viewer || !img) return;
        viewer.querySelector("[data-photo-slot]")?.remove();
        const slot = document.createElement("div");
        slot.dataset.photoSlot = "";
        slot.className = "flex h-full items-center justify-center";
        const big = document.createElement("img");
        big.src = img.src;
        big.alt = img.alt;
        big.className = "max-h-[85dvh] max-w-full border-4 border-primary object-contain";
        slot.appendChild(big);
        viewer.appendChild(slot);
        viewer.setAttribute("aria-label", img.alt);
        viewer.showModal();
      }
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
