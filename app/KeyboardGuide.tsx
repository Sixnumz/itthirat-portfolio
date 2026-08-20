"use client";

import { useEffect, useState } from "react";
import { FaKeyboard } from "react-icons/fa6";

export function KeyboardGuide() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const showTimer = window.setTimeout(() => setOpen(true), 3650);
    const hideTimer = window.setTimeout(() => setOpen(false), 11650);
    const handleShortcuts = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.matches("input, textarea, select") || event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key.toLowerCase() === "t") window.dispatchEvent(new CustomEvent("toggle-theme"));
      if (event.key.toLowerCase() === "g") document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" });
      if (event.key === "?") { event.preventDefault(); setOpen(true); }
    };
    window.addEventListener("keydown", handleShortcuts);
    return () => { window.clearTimeout(showTimer); window.clearTimeout(hideTimer); window.removeEventListener("keydown", handleShortcuts); };
  }, []);

  return <div className="keyboard-guide-wrap">{open && <aside className="keyboard-guide" aria-label="คีย์ลัดของเว็บไซต์"><button type="button" onClick={() => setOpen(false)} aria-label="ปิดคำแนะนำ">×</button><p>// QUICK KEYS</p><h2>ลองใช้<br /><i>คีย์ลัด.</i></h2><div><span><kbd>⌘ K</kbd><b>หรือ <kbd>/</kbd></b><small>เปิด Command Palette</small></span><span><kbd>T</kbd><small>สลับธีม</small></span><span><kbd>G</kbd><small>ไปส่วนผลงาน</small></span><span><kbd>ESC</kbd><small>ปิดหน้าต่าง</small></span></div><em>กด ? เพื่อดูอีกครั้ง</em></aside>}<button className="keyboard-help" type="button" onClick={() => setOpen((current) => !current)} aria-label="แสดงคีย์ลัด"><FaKeyboard aria-hidden="true" /><span>?</span></button></div>;
}
