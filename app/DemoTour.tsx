"use client";

import { useEffect, useState } from "react";
import { FaArrowRight, FaPlay, FaXmark } from "react-icons/fa6";

const steps = [
  { target: "#work", eyebrow: "01 / SELECTED WORK", title: "ผลงานที่คัดสรร", text: "เริ่มจากผลงาน Featured เพื่อดูแนวคิดงานออกแบบและเทคโนโลยีที่ใช้" },
  { target: "#github", eyebrow: "02 / CODE & EXPERIMENTS", title: "โค้ดและการทดลอง", text: "ดูโปรไฟล์ GitHub และความเคลื่อนไหวล่าสุดของโปรเจกต์ได้ที่นี่" },
  { target: "#quote", eyebrow: "03 / PROJECT BRIEF", title: "สร้างบรีฟของคุณ", text: "กรอกรายละเอียด แล้วดาวน์โหลด Project Brief PDF ที่พร้อมส่งมาคุยงานได้ทันที" },
  { target: "#contact", eyebrow: "04 / LET'S BUILD", title: "เริ่มพูดคุยงาน", text: "ติดต่อผ่าน Discord เพื่อเล่าไอเดีย เป้าหมาย และเริ่มวางแผนโปรเจกต์ร่วมกัน" },
];

export function DemoTour() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);

  const closeTour = () => {
    document.querySelector(steps[step].target)?.classList.remove("tour-focus");
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;
    const activeTarget = document.querySelector(steps[step].target);
    activeTarget?.classList.add("tour-focus");
    activeTarget?.scrollIntoView({ behavior: "smooth", block: "center" });
    return () => activeTarget?.classList.remove("tour-focus");
  }, [open, step]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!open || event.key !== "Escape") return;
      closeTour();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, step]);

  const current = steps[step];
  return <><button className="demo-tour-trigger" type="button" onClick={() => { setStep(0); setOpen(true); }} aria-label="เริ่ม Demo Tour"><FaPlay aria-hidden="true" /><span>DEMO TOUR</span></button>{open && <><div className="demo-tour-dim" aria-hidden="true" /><aside className="demo-tour-panel" aria-live="polite" aria-label="แนะนำเว็บไซต์"><button className="demo-tour-close" type="button" onClick={closeTour} aria-label="ปิด Demo Tour"><FaXmark aria-hidden="true" /></button><p>// PORTFOLIO TOUR</p><div className="demo-tour-progress"><span style={{ transform: `scaleX(${(step + 1) / steps.length})` }} /></div><small>{current.eyebrow}</small><h2>{current.title}</h2><p className="demo-tour-copy">{current.text}</p><div className="demo-tour-actions"><button type="button" onClick={closeTour}>ข้าม</button><button className="demo-tour-next" type="button" onClick={() => step === steps.length - 1 ? closeTour() : setStep((currentStep) => currentStep + 1)}>{step === steps.length - 1 ? "เริ่มดูเว็บ" : "ถัดไป"} <FaArrowRight aria-hidden="true" /></button></div></aside></>}</>;
}
