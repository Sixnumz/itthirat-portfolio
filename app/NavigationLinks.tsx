"use client";

import { useEffect, useState } from "react";

const links = [
  ["work", "ผลงาน"],
  ["about", "เกี่ยวกับ"],
  ["quote", "ใบเสนอราคา"],
  ["contact", "ติดต่อ"],
] as const;

export function NavigationLinks() {
  const [active, setActive] = useState("work");

  useEffect(() => {
    const sections = links.map(([id]) => document.getElementById(id)).filter((section): section is HTMLElement => Boolean(section));
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: "-22% 0px -58% 0px", threshold: [0.05, 0.3, 0.6] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return <div className="nav-links">{links.map(([id, label]) => <a href={`#${id}`} className={active === id ? "is-active" : ""} onClick={() => setActive(id)} key={id}>{label}</a>)}</div>;
}
