"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const bootCommands = [
  "booting creative environment",
  "loading selected work",
  "preparing interface",
];

export function SiteLoader() {
  const [visible, setVisible] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [progress, setProgress] = useState(0);
  const [commandIndex, setCommandIndex] = useState(0);
  const [typedCommand, setTypedCommand] = useState("");

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!visible) return;
    window.scrollTo(0, 0);
    const previousBodyOverflow = document.body.style.overflow;
    const previousBodyPosition = document.body.style.position;
    const previousBodyTop = document.body.style.top;
    const previousBodyLeft = document.body.style.left;
    const previousBodyRight = document.body.style.right;
    const previousBodyWidth = document.body.style.width;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.classList.add("site-is-loading");
    document.body.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.top = "0";
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.body.classList.remove("site-is-loading");
      document.body.style.overflow = previousBodyOverflow;
      document.body.style.position = previousBodyPosition;
      document.body.style.top = previousBodyTop;
      document.body.style.left = previousBodyLeft;
      document.body.style.right = previousBodyRight;
      document.body.style.width = previousBodyWidth;
      document.documentElement.style.overflow = previousHtmlOverflow;
      window.scrollTo(0, 0);
    };
  }, [visible]);

  useEffect(() => {
    const startedAt = performance.now();
    let frame = 0;
    const updateProgress = (now: number) => {
      const nextProgress = Math.min(100, ((now - startedAt) / 2500) * 100);
      setProgress(Math.round(nextProgress));
      if (nextProgress < 100) frame = window.requestAnimationFrame(updateProgress);
    };
    frame = window.requestAnimationFrame(updateProgress);
    const fadeTimer = window.setTimeout(() => setLeaving(true), 2500);
    const hideTimer = window.setTimeout(() => setVisible(false), 3550);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  useEffect(() => {
    const command = bootCommands[commandIndex];
    if (!command) return;

    if (typedCommand.length < command.length) {
      const typingTimer = window.setTimeout(() => {
        setTypedCommand(command.slice(0, typedCommand.length + 1));
        window.dispatchEvent(new CustomEvent("terminal-key"));
      }, 25);
      return () => window.clearTimeout(typingTimer);
    }

    const nextCommandTimer = window.setTimeout(() => {
      setCommandIndex((current) => current + 1);
      setTypedCommand("");
    }, 135);
    return () => window.clearTimeout(nextCommandTimer);
  }, [commandIndex, typedCommand]);

  if (!visible) return null;

  const loader = <div className={`site-loader${leaving ? " is-leaving" : ""}`} role="status" aria-label="กำลังเปิดพอร์ตโฟลิโอ"><div className="loader-grid" /><div className="loader-glow" /><div className="site-loader-core"><div className="loader-window-bar"><div><i /><i /><i /></div><span>itthirat@macbook — portfolio</span></div><div className="loader-terminal">{bootCommands.map((command, index) => {
    const isComplete = index < commandIndex;
    const isActive = index === commandIndex;
    return <p className={`${isComplete ? "is-complete" : ""}${isActive ? " is-active" : ""}`} key={command}><em>›</em> {isComplete ? command : isActive ? typedCommand : ""}{isComplete ? <span>... done</span> : isActive ? <b className="loader-cursor">_</b> : null}</p>;
  })}</div><div className="loader-title"><p><span /> ITTHIRAT.DEV</p><strong>READY<br /><i>TO BUILD.</i></strong></div><div className="site-loader-track"><b style={{ transform: `scaleX(${progress / 100})` }} /></div><small><span>EXPERIENCE READY</span><em>{progress}%</em></small></div></div>;

  return mounted ? createPortal(loader, document.body) : loader;
}
