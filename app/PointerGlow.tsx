"use client";

import { useEffect, useRef } from "react";

export function PointerGlow() {
  const glow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = (event: PointerEvent) => {
      glow.current?.style.setProperty("--pointer-x", `${event.clientX}px`);
      glow.current?.style.setProperty("--pointer-y", `${event.clientY}px`);
      glow.current?.classList.add("is-visible");
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return <div className="pointer-glow" ref={glow} aria-hidden="true" />;
}
