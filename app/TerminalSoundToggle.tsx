"use client";

import { useEffect, useRef, useState } from "react";
import { FaVolumeHigh, FaVolumeXmark } from "react-icons/fa6";
import { useToast } from "./ToastProvider";

export function TerminalSoundToggle() {
  const [enabled, setEnabled] = useState(false);
  const contextRef = useRef<AudioContext | null>(null);
  const { showToast } = useToast();

  const tick = () => {
    const AudioContextClass = window.AudioContext || (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    const context = contextRef.current ?? new AudioContextClass();
    contextRef.current = context;
    if (context.state === "suspended") void context.resume();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "square";
    oscillator.frequency.setValueAtTime(740, context.currentTime);
    gain.gain.setValueAtTime(0.002, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.00015, context.currentTime + 0.025);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.028);
  };

  useEffect(() => {
    setEnabled(window.localStorage.getItem("itthirat-terminal-sound") === "on");
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const playTypingSound = () => tick();
    window.addEventListener("terminal-key", playTypingSound);
    return () => window.removeEventListener("terminal-key", playTypingSound);
  }, [enabled]);

  const toggleSound = () => {
    const nextEnabled = !enabled;
    setEnabled(nextEnabled);
    window.localStorage.setItem("itthirat-terminal-sound", nextEnabled ? "on" : "off");
    if (nextEnabled) tick();
    showToast(nextEnabled ? "เปิดเสียง Terminal แล้ว" : "ปิดเสียง Terminal แล้ว", "info");
  };

  return <button className={`sound-toggle${enabled ? " is-on" : ""}`} type="button" onClick={toggleSound} aria-label={enabled ? "ปิดเสียง Terminal" : "เปิดเสียง Terminal"} aria-pressed={enabled} title={enabled ? "ปิดเสียง Terminal" : "เปิดเสียง Terminal"}>{enabled ? <FaVolumeHigh aria-hidden="true" /> : <FaVolumeXmark aria-hidden="true" />}<b>{enabled ? "SOUND ON" : "SOUND OFF"}</b></button>;
}
