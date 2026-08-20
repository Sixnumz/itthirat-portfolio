import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaDiscord, FaGithub } from "react-icons/fa";
import { FaArrowRight, FaArrowUpRightFromSquare, FaBriefcase, FaClock, FaCode, FaCompass, FaLaptopCode, FaMobileScreenButton, FaPaperPlane, FaPenRuler, FaRocket } from "react-icons/fa6";
import { SiCloudflare, SiCss, SiFigma, SiGithubactions, SiHtml5, SiJavascript, SiLua, SiNextdotjs, SiPython, SiReact } from "react-icons/si";
import { AmbientParticles } from "./AmbientParticles";
import { BackToTop } from "./BackToTop";
import { ClickRipple } from "./ClickRipple";
import { CommandPalette } from "./CommandPalette";
import { DiscordContact } from "./DiscordContact";
import { DemoTour } from "./DemoTour";
import { GithubActivity } from "./GithubActivity";
import { LanguageToggle } from "./LanguageToggle";
import { MotionToggle } from "./MotionToggle";
import { PointerGlow } from "./PointerGlow";
import { MiniTerminalStatus } from "./MiniTerminalStatus";
import { KeyboardGuide } from "./KeyboardGuide";
import { NavigationLinks } from "./NavigationLinks";
import { HashlessScroll } from "./HashlessScroll";
import { QuoteBriefForm } from "./QuoteBriefForm";
import { ResumeDownload } from "./ResumeDownload";
import { ScrollProgress } from "./ScrollProgress";
import { ScrollReveal } from "./ScrollReveal";
import { ServiceActions } from "./ServiceActions";
import { SiteLoader } from "./SiteLoader";
import { TerminalBrand } from "./TerminalBrand";
import { TerminalSession } from "./TerminalSession";
import { TerminalSoundToggle } from "./TerminalSoundToggle";
import { ThemeToggle } from "./ThemeToggle";
import { ToastProvider } from "./ToastProvider";

export const metadata: Metadata = {
  title: "Itthirat Dev — Frontend Developer",
  description: "พอร์ตโฟลิโอของ Itthirat Dev ผู้พัฒนาเว็บไซต์สาย Frontend ที่สร้างประสบการณ์ใช้งานลื่นไหลและน่าจดจำ",
};

const skills = [
  { label: "Next.js / React", Icon: SiNextdotjs },
  { label: "Cloud Architecture", Icon: SiCloudflare },
  { label: "DevOps & CI/CD", Icon: SiGithubactions },
  { label: "UI Engineering", Icon: SiFigma },
];
const skillList = [
  { label: "Python", type: "LANGUAGE", Icon: SiPython },
  { label: "JavaScript", type: "LANGUAGE", Icon: SiJavascript },
  { label: "HTML", type: "MARKUP", Icon: SiHtml5 },
  { label: "CSS", type: "STYLING", Icon: SiCss },
  { label: "Lua", type: "LANGUAGE", Icon: SiLua },
  { label: "Next.js", type: "FRAMEWORK", Icon: SiNextdotjs },
  { label: "React.js", type: "LIBRARY", Icon: SiReact },
  { label: "Figma", type: "DESIGN", Icon: SiFigma },
  { label: "Canva", type: "DESIGN", Icon: FaPenRuler },
];
const projects = [
  { type: "01 / FEATURED WEBSITE", name: "All Glass Aluminium", text: "เว็บไซต์สำหรับธุรกิจกระจกและอะลูมิเนียม ออกแบบประสบการณ์ที่ดูมืออาชีพ ใช้งานง่าย และรองรับทุกอุปกรณ์", tags: [{ label: "Next.js", Icon: SiNextdotjs }, { label: "Responsive", Icon: FaMobileScreenButton }, { label: "UI Design", Icon: SiFigma }], tone: "cyan", url: "https://allglassaluminium.com" },
];
const projectTech = [
  { number: "01", title: "Next.js", text: "โครงสร้าง Frontend ที่เป็นระเบียบและต่อยอดได้", Icon: FaCode },
  { number: "02", title: "Responsive UI", text: "จัดวางองค์ประกอบให้ใช้งานได้ทั้งมือถือ แท็บเล็ต และเดสก์ท็อป", Icon: FaMobileScreenButton },
  { number: "03", title: "UI Engineering", text: "ใส่ใจลำดับเนื้อหา รายละเอียดการโต้ตอบ และภาพรวมของแบรนด์", Icon: FaPenRuler },
  { number: "04", title: "Performance Mindset", text: "เลือกโครงสร้างและองค์ประกอบที่คำนึงถึงประสบการณ์ใช้งาน", Icon: FaRocket },
];

export default function Home() {
  return <main><HashlessScroll /><ToastProvider>
    <SiteLoader /><KeyboardGuide /><DemoTour /><ScrollProgress /><ScrollReveal /><ClickRipple /><BackToTop /><PointerGlow /><AmbientParticles /><div className="aurora aurora-one" /><div className="aurora aurora-two" /><div className="grain" />
    <nav className="nav shell"><TerminalBrand /><NavigationLinks /><div className="nav-actions"><CommandPalette /><MotionToggle /><TerminalSoundToggle /><ThemeToggle /><LanguageToggle /><a className="status" href="#quote"><span /> พร้อมร่วมงาน</a></div></nav>
    <section className="hero shell" id="top"><div className="terminal-window reveal"><div className="terminal-bar"><div className="traffic"><i /><i /><i /></div><span>itthirat@portfolio — zsh</span><b>⌘</b></div><div className="terminal-content"><p><em>itthirat@macbook</em><span>:</span><strong>~</strong> $ whoami</p><h1>Website<br /><span>Frontend</span> Developer.</h1><p className="terminal-answer">ผมพัฒนาเว็บไซต์ Frontend ที่เปลี่ยนไอเดียให้เป็นประสบการณ์ดิจิทัลที่สวยงาม ลื่นไหล และใช้งานได้จริงบนทุกอุปกรณ์</p><TerminalSession /></div></div><div className="hero-bottom reveal delay-1"><p>FRONTEND DEVELOPER<br />NEXT.JS · REACT · UI ENGINEERING</p><MiniTerminalStatus /><a className="scroll-link" href="#work">ดูผลงานที่คัดสรร <span>↓</span></a></div></section>
    <section className="skill-list shell" id="skills"><div className="skill-list-head reveal"><div><p className="eyebrow">// TECHNICAL TOOLKIT</p><h2>เครื่องมือที่<br /><i>ใช้สร้างงาน.</i></h2></div><p>เลือกใช้เทคโนโลยีให้เหมาะกับโจทย์ เพื่อให้ทั้งหน้าตา ความเร็ว และประสบการณ์ใช้งานทำงานร่วมกันได้อย่างลงตัว</p></div><div className="skill-list-grid">{skillList.map(({ label, type, Icon }, index) => <article className="skill-card reveal" style={{ transitionDelay: `${index * 55}ms` }} key={label}><span className="skill-card-number">{String(index + 1).padStart(2, "0")}</span><div className="skill-card-icon"><Icon aria-hidden="true" /></div><div><small>{type}</small><h3>{label}</h3></div><i className="skill-card-spark">✦</i></article>)}</div></section>
    <section className="ticker" aria-label="ทักษะหลัก"><div>{[...skills, ...skills, ...skills].map(({ label, Icon }, i) => <span key={`${label}-${i}`}><Icon aria-hidden="true" />{label}<b>✦</b></span>)}</div></section>
    <section className="work shell" id="work"><div className="section-head reveal"><p className="eyebrow">// SELECTED WORK</p><h2>สร้างให้รู้สึก<br /><i>ลงตัวเสมอ.</i></h2><p className="section-note">ผลงานเว็บไซต์ที่ผสานความชัดเจนของงานออกแบบเข้ากับประสบการณ์ใช้งานที่ลื่นไหล</p></div><div className="project-list">{projects.map((project, index) => <article className={`project-card featured ${project.tone} reveal`} style={{ animationDelay: `${index * 110}ms` }} key={project.name}><div className="project-grid" /><p className="project-type">{project.type}</p><div className="project-core"><div className="project-orb" /><h3>{project.name}</h3><p>{project.text}</p></div><div className="project-foot"><div>{project.tags.map(({ label, Icon }) => <span key={label}><Icon aria-hidden="true" />{label}</span>)}</div><a href={project.url} target="_blank" rel="noreferrer" aria-label={`เปิดเว็บไซต์ ${project.name}`}><FaArrowUpRightFromSquare aria-hidden="true" /></a></div></article>)}</div></section>
    <section className="case-study shell" id="case-study"><div className="case-head reveal"><p className="eyebrow">// CASE STUDY / 01</p><p>Full Frontend Development</p></div><div className="case-grid"><div className="browser-preview reveal"><div className="browser-tabs"><i /><i /><i /><span>allglassaluminium.com</span><b>LIVE PROJECT</b></div><Image className="project-screenshot" src="/allglassaluminium-home.png" width={1909} height={918} priority alt="หน้าแรกเว็บไซต์ All Glass Aluminium" /></div><div className="case-copy reveal delay-1"><p className="eyebrow">// ALL GLASS ALUMINIUM</p><h2>สร้าง Frontend<br />ให้ <i>ทั้งเว็บไซต์.</i></h2><p>รับผิดชอบการพัฒนา Frontend ทั้งหมดของเว็บไซต์บริษัท AllGlass Aluminium ตั้งแต่โครงสร้างหน้าเว็บและการแสดงผลของเนื้อหา ไปจนถึงการจัดวาง responsive เพื่อให้ใช้งานได้ดีในทุกอุปกรณ์</p><div className="case-points"><div><span>ROLE</span><b>Full Frontend Development</b></div><div><span>FOCUS</span><b>Responsive UI · UX Detail</b></div><div><span>DELIVERABLE</span><b>Company Website</b></div></div><div className="case-actions"><Link className="case-link" href="/work/all-glass-aluminium"><FaCompass aria-hidden="true" /> ดู Case Study <span>→</span></Link><a className="case-link" href="https://allglassaluminium.com" target="_blank" rel="noreferrer"><FaArrowUpRightFromSquare aria-hidden="true" /> เยี่ยมชมเว็บไซต์จริง</a></div></div></div></section>
    <section className="project-tech shell" aria-labelledby="project-tech-title"><div className="project-tech-head reveal"><p className="eyebrow">// PROJECT TECH STACK</p><h2 id="project-tech-title">สร้างบนพื้นฐาน<br /><i>ที่พร้อมใช้งาน.</i></h2><p>องค์ประกอบที่ใช้พัฒนาเว็บไซต์ All Glass Aluminium เพื่อให้ประสบการณ์ใช้งานมีความเป็นระบบและลงตัวในทุกหน้าจอ</p></div><div className="project-tech-grid">{projectTech.map(({ number, title, text, Icon }, index) => <article className="reveal" style={{ transitionDelay: `${index * 90}ms` }} key={number}><span>{number}</span><div className="tech-pulse"><Icon aria-hidden="true" /></div><h3>{title}</h3><p>{text}</p></article>)}</div></section>
    <ServiceActions />
    <section className="github-spotlight shell reveal" id="github"><div><p className="eyebrow">// CODE &amp; EXPERIMENTS</p><h2>ดูผลงานโค้ด<br />เพิ่มเติมบน <i>GitHub.</i></h2><p>ติดตามโปรเจกต์ งานทดลอง และการพัฒนาเว็บอื่น ๆ ของ Itthirat Dev ได้จาก GitHub Profile</p></div><a href="https://github.com/Sixnumz" target="_blank" rel="noreferrer" aria-label="เปิด GitHub ของ Sixnumz"><span><FaGithub aria-hidden="true" /> github.com/Sixnumz</span><b>↗</b></a></section>
    <GithubActivity />
    <ResumeDownload />
    <section className="client-feedback shell" aria-labelledby="client-feedback-title"><div className="client-feedback-head reveal"><div><p className="eyebrow">// CLIENT / DELIVERY NOTES</p><h2 id="client-feedback-title">ทุกโปรเจกต์<br /><i>มีเป้าหมายชัดเจน.</i></h2></div><p>เน้นการทำงานที่สื่อสารง่าย เห็นขั้นตอน และส่งมอบ Frontend ที่พร้อมใช้งานจริงในทุกหน้าจอ</p></div><div className="client-feedback-grid">{[["01","All Glass Aluminium","COMPANY WEBSITE / DELIVERED","พัฒนา Frontend ครอบคลุมโครงสร้างเนื้อหา การนำเสนอสินค้าและบริการ รวมถึง Responsive UI สำหรับเว็บไซต์บริษัท"],["02","Responsive First","UX / UI DELIVERY","ออกแบบการจัดวางให้ทุกองค์ประกอบอ่านง่ายและใช้งานได้ต่อเนื่อง ตั้งแต่มือถือจนถึงจอเดสก์ท็อป"],["03","Next Collaboration","OPEN FOR PROJECTS","เริ่มงานด้วย Project Brief ที่ชัดเจน เพื่อสรุปเป้าหมาย ขอบเขต และแนวทางการทำงานร่วมกัน" ]].map(([number,title,label,text], index) => <article className="reveal" style={{ transitionDelay: `${index * 100}ms` }} key={number}><div><span>{number}</span><b>DELIVERED ✓</b></div><h3>{title}</h3><p className="client-feedback-label">{label}</p><p>{text}</p><i>“</i></article>)}</div></section>
    <section className="workflow shell"><div className="workflow-intro reveal"><p className="eyebrow">// WORKFLOW</p><h2>จากไอเดียสู่<br /><i>หน้าเว็บจริง.</i></h2></div><div className="workflow-steps">{[["01","Discover","คุยโจทย์และวางเป้าหมายให้ชัด"],["02","Design","ออกแบบโครงสร้างและประสบการณ์ใช้งาน"],["03","Build","พัฒนา UI ที่เร็วและตอบสนองทุกอุปกรณ์"],["04","Deliver","ตรวจรายละเอียดและส่งมอบอย่างพร้อมใช้"]].map(([number,title,text],index) => <article className="reveal" style={{ transitionDelay: `${index * 90}ms` }} key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div></section>
    <section className="availability shell reveal"><div className="availability-title"><span><i className="availability-dot" /> OPEN FOR PROJECTS</span><p>พร้อมรับ <b>1 โปรเจกต์ใหม่</b><small>เริ่มต้นจากบรีฟที่ชัดเจน แล้วค่อยวางแผนงานร่วมกัน</small></p></div><div className="availability-info"><div><FaBriefcase aria-hidden="true" /><span>CURRENT QUEUE</span><b>เปิดรับ 1 โปรเจกต์</b></div><div><FaClock aria-hidden="true" /><span>STARTING WINDOW</span><b>เริ่มคุยงานได้ทันที</b></div><div><FaLaptopCode aria-hidden="true" /><span>BEST FOR</span><b>Company Site · Landing Page · Frontend UI</b></div></div><a href="#quote"><span><FaPaperPlane aria-hidden="true" /> ส่ง Project Brief</span><b>↗</b></a></section>
    <section className="about shell" id="about"><p className="eyebrow reveal">// ABOUT ME</p><div className="about-grid"><h2 className="reveal">ลดสิ่งรบกวน.<br />เพิ่ม <i>แก่นสำคัญ.</i></h2><div className="about-copy reveal delay-1"><p>ผมคือ Itthirat Dev, Website Frontend Developer ที่ผสานความแม่นยำทางเทคนิคเข้ากับความใส่ใจในรายละเอียด เพื่อให้ทุกหน้าเว็บเร็ว สวย และเป็นมิตรกับผู้ใช้</p><div className="skill-chips">{skills.map(({ label, Icon }) => <span key={label}><Icon aria-hidden="true" />{label}</span>)}</div></div></div></section>
    <section className="faq shell" id="faq"><div className="faq-intro reveal"><p className="eyebrow">// QUICK ANSWERS</p><h2>คำถามที่<br /><i>พบบ่อย.</i></h2></div><div className="faq-list reveal delay-1"><details open><summary>รับทำเว็บไซต์ประเภทไหนบ้าง?<span>+</span></summary><p>รับทำ Company Website, Landing Page และงาน Frontend UI ที่เน้นความสวยงาม ใช้งานง่าย และสื่อสารเป้าหมายของธุรกิจได้ชัดเจน</p></details><details><summary>เว็บไซต์รองรับมือถือและแท็บเล็ตไหม?<span>+</span></summary><p>ทุกงานออกแบบโดยคำนึงถึง responsive ตั้งแต่ต้น เพื่อให้ใช้งานได้ดีบนมือถือ แท็บเล็ต โน้ตบุ๊ก และจอขนาดใหญ่</p></details><details><summary>เริ่มต้นคุยงานอย่างไร?<span>+</span></summary><p>ติดต่อผ่าน Discord พร้อมเล่าไอเดีย เป้าหมาย และตัวอย่างเว็บไซต์ที่ชอบ แล้วจะช่วยวางแนวทางเริ่มต้นให้</p></details></div></section>
    <QuoteBriefForm />
    <section className="contact shell" id="contact"><div className="contact-panel reveal"><p className="eyebrow">// LET&apos;S BUILD</p><h2>มีไอเดียที่ควร<br /><i>ลงมือสร้าง?</i></h2><DiscordContact /><p className="contact-note">ติดต่อผ่าน Discord เพื่อพูดคุยเรื่องงาน เว็บไซต์ และไอเดียใหม่ ๆ</p></div></section>
    <footer className="footer shell"><span>© 2026 Itthirat Dev</span><span>ออกแบบและพัฒนาด้วยความอยากรู้อยากเห็น</span><div><a className="footer-social" href="https://github.com/Sixnumz" target="_blank" rel="noreferrer"><FaGithub aria-hidden="true" /> GITHUB ↗</a><a className="footer-social" href="#contact"><FaDiscord aria-hidden="true" /> DISCORD</a><a href="#top">ขึ้นด้านบน ↑</a></div></footer>
  </ToastProvider></main>;
}
