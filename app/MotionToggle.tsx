"use client";

import { useEffect, useState } from "react";
import { FaGaugeHigh, FaLeaf } from "react-icons/fa6";
import { useToast } from "./ToastProvider";

export function MotionToggle() {
  const [calm, setCalm] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    const saved = window.localStorage.getItem("itthirat-motion") === "calm";
    setCalm(saved);
    if (saved) document.documentElement.dataset.motion = "calm";
  }, []);

  const toggleMotion = () => {
    const nextCalm = !calm;
    setCalm(nextCalm);
    if (nextCalm) document.documentElement.dataset.motion = "calm";
    else delete document.documentElement.dataset.motion;
    window.localStorage.setItem("itthirat-motion", nextCalm ? "calm" : "normal");
    showToast(nextCalm ? "เปิด Calm motion แล้ว" : "กลับสู่ Normal motion แล้ว", "info");
  };

  return <button className={`motion-toggle${calm ? " is-calm" : ""}`} type="button" onClick={toggleMotion} aria-pressed={calm} aria-label={calm ? "เปิด Normal motion" : "เปิด Calm motion"} title={calm ? "Normal motion" : "Calm motion"}>{calm ? <FaLeaf aria-hidden="true" /> : <FaGaugeHigh aria-hidden="true" />}<b>{calm ? "CALM" : "MOTION"}</b></button>;
}
