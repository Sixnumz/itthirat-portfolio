"use client";

import { useEffect } from "react";

export function ClickRipple() {
  useEffect(() => {
    const createRipple = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const ripple = document.createElement("span");
      ripple.className = "click-ripple";
      ripple.style.left = `${event.clientX}px`;
      ripple.style.top = `${event.clientY}px`;
      document.body.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
    };
    window.addEventListener("pointerdown", createRipple, { passive: true });
    return () => window.removeEventListener("pointerdown", createRipple);
  }, []);

  return null;
}
