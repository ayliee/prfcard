"use client";

import { useEffect } from "react";

export function BrowserGuard() {
  useEffect(() => {
    const developerKeys = new Set(["i", "j", "c", "k"]);
    const captureKeys = new Set(["3", "4", "5", "s"]);

    const isBlockedShortcut = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      const commandOrControl = event.ctrlKey || event.metaKey;

      if (key === "f12" || key === "printscreen") {
        return true;
      }

      if (commandOrControl && event.shiftKey && captureKeys.has(key)) {
        return true;
      }

      if (commandOrControl && event.shiftKey && developerKeys.has(key)) {
        return true;
      }

      if (commandOrControl && event.altKey && ["i", "j", "u"].includes(key)) {
        return true;
      }

      return commandOrControl && key === "u";
    };

    const preventShortcut = (event: KeyboardEvent) => {
      if (isBlockedShortcut(event)) {
        event.preventDefault();
        event.stopPropagation();
      }
    };

    const preventContextMenu = (event: MouseEvent) => event.preventDefault();
    const preventDragStart = (event: DragEvent) => event.preventDefault();

    window.addEventListener("keydown", preventShortcut, true);
    document.addEventListener("contextmenu", preventContextMenu);
    document.addEventListener("dragstart", preventDragStart);

    return () => {
      window.removeEventListener("keydown", preventShortcut, true);
      document.removeEventListener("contextmenu", preventContextMenu);
      document.removeEventListener("dragstart", preventDragStart);
    };
  }, []);

  return null;
}
