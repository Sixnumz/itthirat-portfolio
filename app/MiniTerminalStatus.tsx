"use client";

import { useEffect, useState } from "react";

const statuses = [
  "checking responsive layout... done",
  "optimizing UI details... done",
  "ready for new project...",
];

export function MiniTerminalStatus() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setActive((current) => (current + 1) % statuses.length), 2800);
    return () => window.clearInterval(timer);
  }, []);

  return <div className="mini-terminal-status" aria-live="polite"><span>LIVE STATUS</span><p key={statuses[active]}><i>●</i>{statuses[active]}<b>_</b></p></div>;
}
