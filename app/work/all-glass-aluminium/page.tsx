import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "All Glass Aluminium Case Study | Itthirat Dev",
  description: "Case Study การพัฒนา Frontend เว็บไซต์ All Glass Aluminium โดย Itthirat Dev",
  openGraph: { title: "All Glass Aluminium Case Study | Itthirat Dev", description: "การพัฒนา Frontend เว็บไซต์บริษัท All Glass Aluminium", images: [] },
  twitter: { title: "All Glass Aluminium Case Study | Itthirat Dev", description: "การพัฒนา Frontend เว็บไซต์บริษัท All Glass Aluminium", images: [] },
};

const scopes = [
  ["01", "Information Architecture", "จัดลำดับเนื้อหาให้ลูกค้าเข้าใจบริการและเลือกเส้นทางที่ต้องการได้ง่าย"],
  ["02", "Responsive UI", "วางรายละเอียดการแสดงผลตั้งแต่มือถือ แท็บเล็ต ไปจนถึงจอเดสก์ท็อป"],
  ["03", "Component System", "สร้างองค์ประกอบ UI ที่เป็นระบบ เพื่อให้หน้าต่าง ๆ มีภาพรวมที่สอดคล้องกัน"],
  ["04", "Interaction Detail", "ดูแลจังหวะการเปลี่ยนผ่าน สถานะของปุ่ม และรายละเอียดที่ช่วยให้เว็บใช้งานลื่นไหล"],
];

export default function AllGlassAluminiumCaseStudy() {
  return <main className="project-detail-page">
    <div className="aurora aurora-one" /><div className="aurora aurora-two" /><div className="grain" />
    <nav className="project-detail-nav shell"><Link href="/" className="detail-back">← กลับหน้า Portfolio</Link><span>ITTHIRAT.DEV / CASE STUDY 01</span></nav>
    <section className="detail-hero shell">
      <p className="eyebrow">// FEATURED PROJECT / 2026</p>
      <div className="detail-title-row"><h1>All Glass<br /><i>Aluminium.</i></h1><p>Frontend development for a company website that presents glass and aluminium services with clarity and confidence.</p></div>
      <div className="detail-meta"><div><span>CLIENT</span><b>All Glass Aluminium</b></div><div><span>ROLE</span><b>Full Frontend Development</b></div><div><span>DELIVERABLE</span><b>Company Website</b></div><a href="https://allglassaluminium.com" target="_blank" rel="noreferrer">เยี่ยมชมเว็บไซต์จริง <b>↗</b></a></div>
    </section>
    <section className="detail-showcase shell"><div className="detail-browser"><div className="browser-tabs"><i /><i /><i /><span>allglassaluminium.com</span><b>LIVE PROJECT</b></div><Image src="/allglassaluminium-home.png" width={1909} height={918} priority alt="หน้าแรกเว็บไซต์ All Glass Aluminium" /></div></section>
    <section className="detail-story shell"><div><p className="eyebrow">// THE BRIEF</p><h2>เปลี่ยนข้อมูลธุรกิจ<br />ให้ <i>ชัดเจนขึ้น.</i></h2></div><div className="detail-copy"><p>All Glass Aluminium ต้องการเว็บไซต์บริษัทที่ช่วยนำเสนอสินค้า บริการ และผลงานอย่างน่าเชื่อถือ พร้อมทำให้ผู้เข้าชมค้นหาข้อมูลและเริ่มต้นติดต่อได้สะดวกบนทุกอุปกรณ์</p><p>งานนี้ผมรับผิดชอบด้าน Frontend ตลอดประสบการณ์หน้าเว็บไซต์ โดยให้ความสำคัญกับโครงสร้างเนื้อหา การจัดวาง responsive และรายละเอียด UI ที่ทำให้แบรนด์ดูเป็นมืออาชีพตั้งแต่การเข้าชมครั้งแรก</p></div></section>
    <section className="detail-scope shell"><div className="detail-section-head"><p className="eyebrow">// BUILDING THE EXPERIENCE</p><h2>คิดเป็นระบบ<br /><i>ลงมืออย่างละเอียด.</i></h2></div><div className="detail-scope-grid">{scopes.map(([number, title, copy]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></section>
    <section className="detail-outcome shell"><div className="detail-outcome-terminal"><p><em>itthirat@macbook</em>:<strong>~</strong> $ project.status</p><b>delivery<br /><i>complete.</i></b><span>✓ Company website frontend</span><span>✓ Responsive interface</span><span>✓ Clear service presentation</span></div><div><p className="eyebrow">// DELIVERED</p><h2>เว็บไซต์ที่พร้อม<br /><i>ให้ธุรกิจเติบโต.</i></h2><p>ผลลัพธ์คือเว็บไซต์บริษัทที่มีโครงสร้างชัด อ่านง่าย และรองรับการใช้งานในหลายขนาดหน้าจอ เพื่อให้ All Glass Aluminium สื่อสารบริการและผลงานกับลูกค้าได้อย่างมั่นใจ</p><a className="detail-cta" href="https://allglassaluminium.com" target="_blank" rel="noreferrer">เปิดเว็บไซต์ All Glass Aluminium <span>↗</span></a></div></section>
    <section className="detail-next shell"><p className="eyebrow">// NEXT PROJECT</p><h2>มีเว็บไซต์ที่อยาก<br /><i>ทำให้ชัดขึ้น?</i></h2><Link href="/#quote">เริ่มสร้าง Project Brief <span>↗</span></Link></section>
    <footer className="project-detail-footer shell"><span>© 2026 Itthirat Dev</span><Link href="/">กลับหน้า Portfolio ↑</Link></footer>
  </main>;
}
