"use client";

import { useEffect } from "react";

/* iOS Low Power Mode (and some data-saver modes) block muted-video autoplay
   until a user gesture. Any touch/click re-arms every paused autoplay video
   on the page — restoring the bento serpent videos the moment the visitor
   interacts. Listener stays on: pulse-mounted videos appear after load. */
export function AutoplayRescue() {
  useEffect(() => {
    const rescue = () => {
      document
        .querySelectorAll<HTMLVideoElement>("video[autoplay]")
        .forEach((v) => {
          if (v.paused && !v.ended) v.play().catch(() => {});
        });
    };
    window.addEventListener("touchstart", rescue, { passive: true });
    window.addEventListener("click", rescue, { passive: true });
    return () => {
      window.removeEventListener("touchstart", rescue);
      window.removeEventListener("click", rescue);
    };
  }, []);
  return null;
}
