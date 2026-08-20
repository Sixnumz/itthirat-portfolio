"use client";

import { useEffect } from "react";

function scrollToSection(id: string, behavior: ScrollBehavior) {
  document.getElementById(id)?.scrollIntoView({ behavior, block: "start" });
}

export function HashlessScroll() {
  useEffect(() => {
    const clearHash = () => window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
    const initialId = window.location.hash.slice(1);

    if (initialId) {
      requestAnimationFrame(() => {
        scrollToSection(initialId, "auto");
        clearHash();
      });
    }

    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      const href = link?.getAttribute("href");
      if (!link || !href || href.length < 2 || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const id = href.slice(1);
      if (!document.getElementById(id)) return;

      event.preventDefault();
      scrollToSection(id, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth");
      clearHash();
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
