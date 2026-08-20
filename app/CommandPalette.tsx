"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FaArrowRight, FaBarsStaggered, FaDiscord, FaGithub, FaMoon, FaRegFileLines } from "react-icons/fa6";

const commands = [
  { label: "ดูผลงานที่คัดสรร", hint: "#work", icon: FaBarsStaggered, run: () => document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" }) },
  { label: "เปิดฟอร์มรับใบเสนอราคา", hint: "brief", icon: FaRegFileLines, run: () => window.dispatchEvent(new CustomEvent("open-quote")) },
  { label: "ติดต่อผ่าน Discord", hint: "discord", icon: FaDiscord, run: () => window.open("https://discord.com/app", "_blank", "noopener,noreferrer") },
  { label: "เปิด GitHub / Sixnumz", hint: "github", icon: FaGithub, run: () => window.open("https://github.com/Sixnumz", "_blank", "noopener,noreferrer") },
  { label: "สลับ Dark / Light mode", hint: "theme", icon: FaMoon, run: () => window.dispatchEvent(new CustomEvent("toggle-theme")) },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const filtered = useMemo(() => commands.filter((command) => `${command.label} ${command.hint}`.toLowerCase().includes(query.toLowerCase())), [query]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTyping = target?.matches("input, textarea, select");
      if (event.key === "Escape") { setOpen(false); return; }
      if (!isTyping && ((event.key === "k" && (event.metaKey || event.ctrlKey)) || event.key === "/")) { event.preventDefault(); setOpen(true); }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => { if (open) window.setTimeout(() => inputRef.current?.focus(), 0); }, [open]);
  const execute = (run: () => void) => { setOpen(false); setQuery(""); window.setTimeout(run, 80); };

  return <><button className="command-trigger" type="button" onClick={() => setOpen(true)} aria-label="เปิด Command Palette"><span>⌘</span><b>K</b></button>{open && typeof document !== "undefined" && createPortal(<div className="command-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false); }}><section className="command-palette" role="dialog" aria-modal="true" aria-label="Command Palette"><div className="command-input"><span>›</span><input ref={inputRef} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="พิมพ์คำสั่งหรือเลือกเมนู..." /><kbd>ESC</kbd></div><p>// COMMAND PALETTE</p><div className="command-list">{filtered.map((command) => { const Icon = command.icon; return <button type="button" onClick={() => execute(command.run)} key={command.hint}><Icon aria-hidden="true" /><span>{command.label}</span><small>{command.hint}</small><FaArrowRight aria-hidden="true" /></button>; })}{filtered.length === 0 && <div className="command-empty">ไม่พบคำสั่งที่ค้นหา</div>}</div><footer><span>⌘ K หรือ / เพื่อเปิด</span><span>ENTER เพื่อเลือก</span></footer></section></div>, document.body)}</>;
}
