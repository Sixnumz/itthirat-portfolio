"use client";

import { useEffect, useState } from "react";

const brand = "ITTHIRAT.DEV";

export function TerminalBrand() {
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const complete = text.length === brand.length;
    const empty = text.length === 0;
    const delay = complete && !deleting ? 1350 : empty && deleting ? 420 : deleting ? 48 : 92;
    const timer = window.setTimeout(() => {
      if (complete && !deleting) {
        setDeleting(true);
      } else if (empty && deleting) {
        setDeleting(false);
      } else {
        setText(brand.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);
    return () => window.clearTimeout(timer);
  }, [text, deleting]);

  return <a className="brand" href="#top" aria-label="กลับหน้าแรก">
    <span className="brand-dot" />
    <span className="brand-typed">{text}<b aria-hidden="true">_</b></span>
  </a>;
}
