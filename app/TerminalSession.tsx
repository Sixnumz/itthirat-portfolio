"use client";

import { useEffect, useState } from "react";

const steps = [
  { command: "whoami", result: "Itthirat Dev — Website Frontend Developer" },
  { command: "stack --current", result: "Next.js · React · TypeScript · Tailwind CSS" },
  { command: "status", result: "● Available for new projects" },
];

export function TerminalSession() {
  const [step, setStep] = useState(0);
  const [typed, setTyped] = useState("");
  const [history, setHistory] = useState<typeof steps>([]);

  useEffect(() => {
    const active = steps[step];
    if (typed.length < active.command.length) {
      const timer = window.setTimeout(() => {
        setTyped(active.command.slice(0, typed.length + 1));
        window.dispatchEvent(new CustomEvent("terminal-key"));
      }, 58);
      return () => window.clearTimeout(timer);
    }

    let nextTimer: number | undefined;
    const finishTimer = window.setTimeout(() => {
      setHistory((current) => [...current, active]);
      nextTimer = window.setTimeout(() => {
        if (step === steps.length - 1) {
          setHistory([]);
          setStep(0);
        } else {
          setStep((current) => current + 1);
        }
        setTyped("");
      }, 1050);
    }, 520);
    return () => {
      window.clearTimeout(finishTimer);
      if (nextTimer) window.clearTimeout(nextTimer);
    };
  }, [step, typed]);

  return <div className="terminal-live" aria-label="Terminal commands animation">
    {history.map((entry, index) => <div className="terminal-entry" key={`${entry.command}-${index}`}>
      <p><em>itthirat@macbook</em><span>:</span><strong>~</strong> $ {entry.command}</p>
      <p className="terminal-result">{entry.result}</p>
    </div>)}
    <p className="terminal-active"><em>itthirat@macbook</em><span>:</span><strong>~</strong> $ {typed}<b className="cursor">_</b></p>
  </div>;
}
