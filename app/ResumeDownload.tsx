"use client";

import { useRef, useState } from "react";
import { FaFileArrowDown, FaGithub } from "react-icons/fa6";
import { useToast } from "./ToastProvider";

export function ResumeDownload() {
  const [working, setWorking] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);
  const { showToast } = useToast();

  const downloadResume = async () => {
    if (!previewRef.current || working) return;
    setWorking(true);
    try {
      await document.fonts.ready;
      const [{ default: html2canvas }, { jsPDF }] = await Promise.all([import("html2canvas"), import("jspdf")]);
      const canvas = await html2canvas(previewRef.current, { backgroundColor: "#071226", scale: 2, useCORS: true, logging: false });
      const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4", compress: true });
      const width = 210;
      const height = (canvas.height * width) / canvas.width;
      pdf.addImage(canvas.toDataURL("image/png"), "PNG", 0, 0, width, height, "itthirat-resume", "FAST");
      pdf.save("itthirat-dev-resume.pdf");
      showToast("ดาวน์โหลด Resume PDF แล้ว");
    } catch {
      showToast("สร้าง Resume PDF ไม่สำเร็จ กรุณาลองอีกครั้ง", "error");
    } finally {
      setWorking(false);
    }
  };

  return <section className="resume-section shell reveal" aria-labelledby="resume-title"><div><p className="eyebrow">// ONE-PAGE RESUME</p><h2 id="resume-title">เก็บโปรไฟล์ไว้<br /><i>คุยงานต่อ.</i></h2><p>Resume หน้าเดียวที่สรุปบทบาท ทักษะ ผลงานเด่น และช่องทางติดต่อของ Itthirat Dev</p></div><button className="resume-download" type="button" onClick={downloadResume} disabled={working}><span><FaFileArrowDown aria-hidden="true" /> {working ? "กำลังสร้าง Resume..." : "DOWNLOAD RESUME"}</span><b>PDF ↗</b></button><div className="resume-pdf-preview" ref={previewRef} aria-hidden="true"><header><div><span>ITTHIRAT.DEV</span><b>WEBSITE FRONTEND DEVELOPER</b></div><strong>01</strong></header><div className="resume-rule" /><section className="resume-pdf-intro"><div><p>PROFILE</p><h1>ITTHIRAT<br /><i>DEV.</i></h1></div><p>Frontend developer building polished, responsive digital experiences with a focus on visual clarity, thoughtful interaction, and performance.</p></section><section className="resume-pdf-grid"><div><p>CORE STACK</p><ul><li>Next.js / React</li><li>TypeScript</li><li>UI Engineering</li><li>Responsive Design</li><li>DevOps & CI/CD</li></ul></div><div><p>SELECTED WORK</p><h2>All Glass Aluminium</h2><b>FULL FRONTEND DEVELOPMENT</b><span>Company website delivered with responsive UI, structured content, and polished interactions across devices.</span></div></section><section className="resume-pdf-process"><p>WHAT I BUILD</p><div><span>Company Website</span><span>Landing Page</span><span>Frontend UI</span></div></section><footer><div><p>GITHUB</p><b><FaGithub aria-hidden="true" /> github.com/Sixnumz</b></div><div><p>DISCORD</p><b>sixnumzalwaystxywithyou</b></div><em>AVAILABLE FOR NEW PROJECTS</em></footer></div></section>;
}
