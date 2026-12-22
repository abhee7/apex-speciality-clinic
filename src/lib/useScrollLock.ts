import { useEffect } from "react";

/** Stops the page behind an open dialog from scrolling. */
export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [locked]);
}
