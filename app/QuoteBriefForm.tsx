"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FaDiscord, FaFileArrowDown, FaGithub, FaPaperPlane } from "react-icons/fa6";
import { useToast } from "./ToastProvider";

type Brief = {
  name: string;
  company: string;
  contact: string;
  projectType: string;
  budget: string;
  timeline: string;
  branding: string;
  contentReady: string;
  inspiration: string;
  details: string;
};

const initialBrief: Brief = {
  name: "",
  company: "",
  contact: "",
  projectType: "Company Website",
  budget: "ยังไม่กำหนด",
  timeline: "ภายใน 1 เดือน",
  branding: "มีแล้ว",
  contentReady: "กำลังเตรียม",
  inspiration: "",
  details: "",
};

const briefStorageKey = "itthirat-project-brief";

const createBriefReference = () => {
  const timestamp = new Date();
  const date = [timestamp.getFullYear(), String(timestamp.getMonth() + 1).padStart(2, "0"), String(timestamp.getDate()).padStart(2, "0")].join("");
  const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `ITD-${date}-${suffix}`;
};

export function QuoteBriefForm() {
  const [brief, setBrief] = useState<Brief>(initialBrief);
  const [status, setStatus] = useState<"idle" | "working" | "done" | "error">("idle");
  const [deliveryStatus, setDeliveryStatus] = useState<"idle" | "sent" | "error">("idle");
  const [isRetryingDelivery, setIsRetryingDelivery] = useState(false);
  const [briefReference, setBriefReference] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [githubQr, setGithubQr] = useState("");
  const [isBriefReady, setIsBriefReady] = useState(false);
  const { showToast } = useToast();
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(briefStorageKey);
      if (stored) setBrief({ ...initialBrief, ...JSON.parse(stored) });
    } catch {
      // Ignore malformed or unavailable browser storage.
    } finally {
      setIsBriefReady(true);
    }
  }, []);

  useEffect(() => {
    if (!isBriefReady) return;
    try { window.localStorage.setItem(briefStorageKey, JSON.stringify(brief)); } catch { /* Storage can be unavailable. */ }
  }, [brief, isBriefReady]);

  useEffect(() => {
    let active = true;
    import("qrcode").then(({ toDataURL }) => toDataURL("https://github.com/Sixnumz", { width: 180, margin: 1, color: { dark: "#071b40", light: "#eff6ff" } })).then((dataUrl) => {
      if (active) setGithubQr(dataUrl);
    }).catch(() => undefined);
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const openQuote = (event: Event) => {
      const projectType = (event as CustomEvent<{ projectType?: string }>).detail?.projectType;
      if (projectType) setBrief((current) => ({ ...current, projectType }));
      setStatus("idle");
      setDeliveryStatus("idle");
      setBriefReference(createBriefReference());
      setIsOpen(true);
    };
    window.addEventListener("open-quote", openQuote);
    return () => window.removeEventListener("open-quote", openQuote);
  }, []);

  const update = (field: keyof Brief, value: string) => setBrief((current) => ({ ...current, [field]: value }));
  const clearBrief = () => {
    setBrief(initialBrief);
    setStatus("idle");
    setDeliveryStatus("idle");
    setBriefReference(createBriefReference());
    try { window.localStorage.removeItem(briefStorageKey); } catch { /* Storage can be unavailable. */ }
    showToast("ล้างข้อมูลบรีฟเรียบร้อยแล้ว", "info");
  };

  const copyDiscord = async () => {
    try {
      await navigator.clipboard.writeText("sixnumzalwaystxywithyou");
      showToast("คัดลอก Discord Username แล้ว");
    } catch {
      showToast("ไม่สามารถคัดลอกได้ กรุณาคัดลอก Username ด้วยตนเอง", "error");
    }
  };

  const copyReference = async () => {
    if (!briefReference) return;
    try {
      await navigator.clipboard.writeText(briefReference);
      showToast("คัดลอกรหัสอ้างอิงบรีฟแล้ว");
    } catch {
      showToast("ไม่สามารถคัดลอกรหัสได้ กรุณาคัดลอกด้วยตนเอง", "error");
    }
  };

  const sendBriefToDiscord = async (reference: string) => {
    let latestError: Error | undefined;

    for (let attempt = 0; attempt < 2; attempt += 1) {
      try {
        const response = await fetch("/api/project-brief", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...brief, reference }),
          cache: "no-store",
        });
        if (response.ok) return;
        latestError = new Error("Project brief delivery failed");
      } catch (error) {
        latestError = error instanceof Error ? error : new Error("Project brief delivery failed");
      }

      if (attempt === 0) await new Promise<void>((resolve) => window.setTimeout(resolve, 650));
    }

    throw latestError ?? new Error("Project brief delivery failed");
  };

  const retryDelivery = async () => {
    setIsRetryingDelivery(true);
    try {
      await sendBriefToDiscord(briefReference);
      setDeliveryStatus("sent");
      showToast("ส่ง Project Brief เข้า Discord เรียบร้อยแล้ว");
    } catch {
      setDeliveryStatus("error");
      showToast("ยังส่งเข้า Discord ไม่สำเร็จ กรุณาลองอีกครั้ง", "error");
    } finally {
      setIsRetryingDelivery(false);
    }
  };

  const createPdf = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!previewRef.current) return;

    setStatus("working");
    try {
      const reference = briefReference || createBriefReference();
      if (!briefReference) setBriefReference(reference);
      await document.fonts.ready;
      const [{ default: html2canvas }, { jsPDF }] = await Promise.all([import("html2canvas"), import("jspdf")]);
      const canvas = await html2canvas(previewRef.current, {
        backgroundColor: "#071226",
        scale: 2,
        useCORS: true,
        logging: false,
      });
      const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4", compress: true });
      const width = 210;
      const height = (canvas.height * width) / canvas.width;
      pdf.addImage(canvas.toDataURL("image/png"), "PNG", 0, 0, width, height, "project-brief", "FAST");
      let delivered = false;
      try {
        await sendBriefToDiscord(reference);
        delivered = true;
        setDeliveryStatus("sent");
      } catch {
        setDeliveryStatus("error");
      }
      pdf.save(`itthirat-project-brief-${Date.now()}.pdf`);
      setStatus("done");
      if (delivered) {
        showToast("ดาวน์โหลด PDF และส่ง Project Brief เข้า Discord แล้ว");
      } else {
        showToast("ดาวน์โหลด PDF แล้ว แต่ส่งเข้า Discord ไม่สำเร็จ", "error");
      }
    } catch {
      setStatus("error");
      showToast("สร้างไฟล์ PDF ไม่สำเร็จ กรุณาลองอีกครั้ง", "error");
    }
  };

  return <section className="quote-section shell" id="quote">
    <div className="quote-heading reveal">
      <p className="eyebrow">// PROJECT BRIEF GENERATOR</p>
      <h2>เริ่มต้นงานด้วย<br /><i>บรีฟที่ชัดเจน.</i></h2>
      <p>กรอกรายละเอียดเบื้องต้น แล้วดาวน์โหลด PDF สรุปบรีฟในสไตล์ของ Itthirat Dev เพื่อนำไปคุยต่อได้ทันที</p>
      <div className="quote-hints"><span><FaDiscord aria-hidden="true" /> คุยต่อบน Discord</span><span><FaGithub aria-hidden="true" /> แนบลิงก์ GitHub ได้</span></div>
    </div>
    <div className="quote-action-card reveal delay-1"><span>PDF / PROJECT BRIEF</span><b>บรีฟงานของคุณ<br />ในรูปแบบที่พร้อมส่งต่อ.</b><p>กรอกเพียงไม่กี่ขั้นตอน แล้วรับ PDF ดีไซน์เฉพาะตัวทันที</p><button className="quote-open" type="button" onClick={() => { setStatus("idle"); setDeliveryStatus("idle"); setBriefReference(createBriefReference()); setIsOpen(true); }}><span className="quote-button-label"><FaPaperPlane aria-hidden="true" /> เปิดแบบฟอร์มรับใบเสนอราคา</span><b className="quote-button-arrow">↗</b></button></div>
    <div className="brief-journey reveal"><div className="brief-journey-intro"><p className="eyebrow">// AFTER YOU SEND THE BRIEF</p><b>ขั้นตอนถัดไป<br />ที่ <i>ชัดเจน.</i></b></div><div className="brief-journey-steps">{[["01","ส่งบรีฟ","ดาวน์โหลด PDF ของคุณ"],["02","คุยรายละเอียด","นัดคุยผ่าน Discord"],["03","สรุปขอบเขต","ยืนยันงานและราคา"],["04","เริ่มสร้าง","ออกแบบและพัฒนาเว็บ"],["05","ส่งมอบ","ตรวจงานก่อนใช้งานจริง"]].map(([number, title, text]) => <div key={number}><span>{number}</span><b>{title}</b><small>{text}</small></div>)}</div></div>
    {isOpen && typeof document !== "undefined" && createPortal(<div className="quote-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) { setIsOpen(false); setStatus("idle"); } }}>
      <div className="quote-modal" role="dialog" aria-modal="true" aria-labelledby="quote-modal-title">
        <div className="quote-modal-top"><div><span>{status === "done" ? "// BRIEF GENERATED" : "// NEW PROJECT"}</span><h3 id="quote-modal-title">{status === "done" ? "สร้างไฟล์สำเร็จ" : "สร้าง Project Brief"}</h3></div><button className="quote-close" type="button" onClick={() => { setIsOpen(false); setStatus("idle"); }} aria-label="ปิดแบบฟอร์ม">×</button></div>
        {status === "done" ? <div className="quote-success"><div className="quote-success-mark">✓</div><p><em>itthirat@macbook</em><span>:</span><strong>~</strong> $ generate project-brief.pdf</p><b>quote.pdf generated<br /><i>successfully.</i></b><small>{deliveryStatus === "sent" ? "ไฟล์บรีฟถูกดาวน์โหลดและส่งรายละเอียดเข้า Discord แล้ว" : "ไฟล์บรีฟถูกดาวน์โหลดแล้ว ขั้นตอนต่อไปคือส่งไฟล์นี้มาเริ่มพูดคุยรายละเอียดงาน"}</small><div className="brief-reference"><span>BRIEF REFERENCE</span><b>{briefReference}</b><button type="button" onClick={copyReference}>คัดลอกรหัส</button><small>แจ้งรหัสนี้เมื่อทัก Discord เพื่อเช็กสถานะและคุยรายละเอียดงาน</small></div>{deliveryStatus === "sent" && <p className="quote-delivery"><span /> DISCORD NOTIFICATION SENT</p>}{deliveryStatus === "error" && <><p className="quote-delivery is-error">PDF READY / DISCORD DELIVERY NEEDS RETRY</p><button className="quote-retry" type="button" onClick={retryDelivery} disabled={isRetryingDelivery}><FaPaperPlane aria-hidden="true" /> {isRetryingDelivery ? "กำลังส่งเข้า Discord..." : "ส่งเข้า Discord อีกครั้ง"}</button></>}<div className="quote-success-next"><span>NEXT → CONTACT VIA DISCORD</span><button type="button" onClick={copyDiscord}><FaDiscord aria-hidden="true" /> Copy Discord</button><a href="https://github.com/Sixnumz" target="_blank" rel="noreferrer"><FaGithub aria-hidden="true" /> Open GitHub ↗</a></div><button className="quote-success-close" type="button" onClick={() => { setIsOpen(false); setStatus("idle"); setDeliveryStatus("idle"); }}>เสร็จสิ้น <span>↗</span></button></div> : <form className="quote-form" onSubmit={createPdf}>
          <div className="quote-form-head"><span>CLIENT DETAILS</span><div><b>01 / 01</b><button type="button" onClick={clearBrief}>ล้างข้อมูล</button></div></div>
          <div className="quote-fields two-columns">
            <label>ชื่อผู้ติดต่อ<input value={brief.name} onChange={(event) => update("name", event.target.value)} placeholder="ชื่อของคุณ" required /></label>
            <label>บริษัท / แบรนด์<input value={brief.company} onChange={(event) => update("company", event.target.value)} placeholder="ถ้าไม่มี ให้ใส่ -" required /></label>
          </div>
          <label>ช่องทางติดต่อ<input value={brief.contact} onChange={(event) => update("contact", event.target.value)} placeholder="Discord, Line, Email หรือเบอร์โทร" required /></label>
          <div className="quote-fields three-columns">
            <label>ประเภทงาน<select value={brief.projectType} onChange={(event) => update("projectType", event.target.value)}><option>Company Website</option><option>Landing Page</option><option>Frontend UI</option><option>Website Redesign</option><option>อื่น ๆ</option></select></label>
            <label>งบประมาณ<select value={brief.budget} onChange={(event) => update("budget", event.target.value)}><option>ยังไม่กำหนด</option><option>ต่ำกว่า 10,000 บาท</option><option>10,000 - 25,000 บาท</option><option>25,000 - 50,000 บาท</option><option>มากกว่า 50,000 บาท</option></select></label>
            <label>ระยะเวลาที่ต้องการ<select value={brief.timeline} onChange={(event) => update("timeline", event.target.value)}><option>ภายใน 1 เดือน</option><option>ภายใน 2 สัปดาห์</option><option>ภายใน 2 - 3 เดือน</option><option>ยืดหยุ่นได้</option></select></label>
          </div>
          <div className="quote-prep-title"><span>// BEFORE WE START</span><b>ข้อมูลที่ช่วยให้เริ่มงานได้เร็วขึ้น</b></div>
          <div className="quote-fields two-columns">
            <label>มีโลโก้และสีแบรนด์แล้วหรือยัง?<select value={brief.branding} onChange={(event) => update("branding", event.target.value)}><option>มีแล้ว</option><option>มีบางส่วน</option><option>ยังไม่มี / ขอคำแนะนำ</option></select></label>
            <label>เนื้อหาและรูปภาพพร้อมหรือไม่?<select value={brief.contentReady} onChange={(event) => update("contentReady", event.target.value)}><option>พร้อมแล้ว</option><option>กำลังเตรียม</option><option>ต้องการคำแนะนำ</option></select></label>
          </div>
          <label>เว็บไซต์ตัวอย่างที่ชอบ (ถ้ามี)<input value={brief.inspiration} onChange={(event) => update("inspiration", event.target.value)} placeholder="วางลิงก์เว็บไซต์หรือบอกสไตล์ที่ชอบ" /></label>
          <label>เล่าไอเดียหรือรายละเอียดงาน<textarea value={brief.details} onChange={(event) => update("details", event.target.value)} placeholder="เป้าหมายของเว็บไซต์, กลุ่มลูกค้า, ฟีเจอร์ที่ต้องการ หรือตัวอย่างเว็บที่ชอบ" maxLength={700} required /></label>
          <button className="quote-submit" type="submit" disabled={status === "working"}><span className="quote-button-label"><FaFileArrowDown aria-hidden="true" /> {status === "working" ? "กำลังสร้าง PDF..." : "สร้างและดาวน์โหลด PDF"}</span><b className="quote-button-arrow">↗</b></button>
          <p className={`quote-status ${status}`} aria-live="polite">{status === "error" ? "สร้างไฟล์ไม่สำเร็จ กรุณาลองอีกครั้ง" : "บันทึกข้อมูลอัตโนมัติในอุปกรณ์นี้ - ข้อมูลไม่ได้ถูกส่งไปที่อื่น"}</p>
        </form>}
      </div>
    </div>, document.body)}
    <div className="quote-pdf-preview" ref={previewRef} aria-hidden="true">
      <div className="pdf-topline"><span>ITTHIRAT.DEV / PROJECT BRIEF</span><span>REF // {briefReference || "PENDING"}</span></div>
      <div className="pdf-brand"><p>FRONTEND<br />DEVELOPER</p><strong>01</strong></div>
      <p className="pdf-kicker">REQUEST FOR QUOTATION</p>
      <h1>PROJECT<br /><i>BRIEF.</i></h1>
      <div className="pdf-rule" />
      <div className="pdf-client"><span>PREPARED FOR</span><b>{brief.name || "-"}</b><p>{brief.company || "-"}</p><small>{brief.contact || "-"}</small></div>
      <div className="pdf-summary"><div><span>PROJECT TYPE</span><b>{brief.projectType}</b></div><div><span>BUDGET RANGE</span><b>{brief.budget}</b></div><div><span>TIMELINE</span><b>{brief.timeline}</b></div></div>
      <div className="pdf-prep"><div><span>BRAND ASSETS</span><b>{brief.branding}</b></div><div><span>CONTENT STATUS</span><b>{brief.contentReady}</b></div><div><span>INSPIRATION</span><b>{brief.inspiration || "-"}</b></div></div>
      <div className="pdf-details"><span>PROJECT NOTES</span><p>{brief.details || "-"}</p></div>
      <div className="pdf-qr">{githubQr && <img src={githubQr} alt="" />}<div><span>SCAN TO VIEW</span><b>github.com/Sixnumz</b><small>ดูผลงานและโค้ดเพิ่มเติม</small></div></div>
      <div className="pdf-footer"><span>ITTHIRAT DEV / WEBSITE FRONTEND DEVELOPER</span><span>DISCORD: sixnumzalwaystxywithyou</span></div>
    </div>
  </section>;
}
