"use client";

import { FaArrowRight } from "react-icons/fa6";

const services = [
  ["01", "Company Website", "เว็บไซต์บริษัทที่สื่อสารตัวตนและบริการได้ชัดเจน"],
  ["02", "Landing Page", "หน้าแคมเปญที่เน้นความน่าสนใจและการตัดสินใจ"],
  ["03", "Frontend UI", "อินเทอร์เฟซที่ลงตัวในทุกขนาดหน้าจอ"],
];

export function ServiceActions() {
  const openQuote = (projectType: string) => {
    window.dispatchEvent(new CustomEvent("open-quote", { detail: { projectType } }));
  };

  return <section className="services shell"><p className="eyebrow reveal">// WHAT I CAN BUILD</p><div className="services-grid">{services.map(([number, title, text], index) => <article className="reveal" style={{ transitionDelay: `${index * 90}ms` }} key={title}><span>{number}</span><h3>{title.split(" ").map((part) => <span key={part}>{part}<br /></span>)}</h3><p>{text}</p><button type="button" onClick={() => openQuote(title)}>เริ่มงานประเภทนี้ <FaArrowRight aria-hidden="true" /></button></article>)}</div></section>;
}
