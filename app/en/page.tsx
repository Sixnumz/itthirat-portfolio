import type { Metadata } from "next";
import Image from "next/image";
import { FaDiscord, FaGithub } from "react-icons/fa";
import { HashlessScroll } from "../HashlessScroll";
import { LanguageToggle } from "../LanguageToggle";
import { MotionToggle } from "../MotionToggle";
import { TerminalBrand } from "../TerminalBrand";
import { TerminalSoundToggle } from "../TerminalSoundToggle";
import { TerminalSession } from "../TerminalSession";
import { ThemeToggle } from "../ThemeToggle";
import { ToastProvider } from "../ToastProvider";

export const metadata: Metadata = {
  title: "Itthirat Dev — Frontend Developer",
  description: "Frontend developer building polished, responsive digital experiences.",
  openGraph: { title: "Itthirat Dev — Frontend Developer", description: "Frontend developer building polished, responsive digital experiences." },
};

const skills = ["Next.js / React", "Cloud Architecture", "DevOps & CI/CD", "UI Engineering"];

export default function EnglishPortfolio() {
  return <main className="english-page"><HashlessScroll /><ToastProvider><div className="aurora aurora-one" /><div className="aurora aurora-two" /><div className="grain" />
    <nav className="nav shell"><TerminalBrand /><div className="english-links"><a href="#work">WORK</a><a href="#about">ABOUT</a><a href="#contact">CONTACT</a></div><div className="nav-actions"><MotionToggle /><TerminalSoundToggle /><ThemeToggle /><LanguageToggle href="/" label="TH" /></div></nav>
    <section className="hero shell" id="top"><div className="terminal-window"><div className="terminal-bar"><div className="traffic"><i /><i /><i /></div><span>itthirat@portfolio — zsh</span><b>⌘</b></div><div className="terminal-content"><p><em>itthirat@macbook</em><span>:</span><strong>~</strong> $ whoami</p><h1>Website<br /><span>Frontend</span> Developer.</h1><p className="terminal-answer">I turn ideas into polished, high-performing digital experiences that feel effortless on every screen.</p><TerminalSession /></div></div><div className="hero-bottom"><p>FRONTEND DEVELOPER<br />NEXT.JS · REACT · UI ENGINEERING</p><a className="scroll-link" href="#work">VIEW SELECTED WORK <span>↓</span></a></div></section>
    <section className="ticker" aria-label="Core skills"><div>{[...skills, ...skills, ...skills].map((skill, index) => <span key={index}>{skill}<b>✦</b></span>)}</div></section>
    <section className="work shell" id="work"><div className="section-head"><p className="eyebrow">// SELECTED WORK</p><h2>Built to feel<br /><i>just right.</i></h2><p className="section-note">A selection of work where visual clarity and thoughtful interaction come together.</p></div><article className="project-card featured cyan"><div className="project-grid" /><p className="project-type">01 / FEATURED WEBSITE</p><div className="project-core"><div className="project-orb" /><h3>All Glass Aluminium</h3><p>A complete company website designed for clarity, confidence, and seamless responsive experiences.</p></div><div className="project-foot"><div><span>Next.js</span><span>Responsive</span><span>UI Design</span></div><a href="https://allglassaluminium.com" target="_blank" rel="noreferrer" aria-label="Visit All Glass Aluminium">↗</a></div></article></section>
    <section className="case-study shell"><div className="case-head"><p className="eyebrow">// CASE STUDY / 01</p><p>Full Frontend Development</p></div><div className="case-grid"><div className="browser-preview"><div className="browser-tabs"><i /><i /><i /><span>allglassaluminium.com</span><b>LIVE PROJECT</b></div><Image className="project-screenshot" src="/allglassaluminium-home.png" width={1909} height={918} priority alt="All Glass Aluminium homepage" /></div><div className="case-copy"><p className="eyebrow">// ALL GLASS ALUMINIUM</p><h2>Frontend for<br /><i>the full site.</i></h2><p>Responsible for the full frontend experience — from page structure and content presentation to responsive detail across devices.</p><div className="case-points"><div><span>ROLE</span><b>Full Frontend Development</b></div><div><span>FOCUS</span><b>Responsive UI · UX Detail</b></div><div><span>DELIVERABLE</span><b>Company Website</b></div></div><a className="case-link" href="https://allglassaluminium.com" target="_blank" rel="noreferrer">VISIT LIVE WEBSITE <span>↗</span></a></div></div></section>
    <section className="services shell"><p className="eyebrow">// SERVICES</p><div className="services-grid">{[["01","Company Website","A focused website that communicates your business with confidence."],["02","Landing Page","A conversion-minded page with a clear, memorable visual story."],["03","Frontend UI","Thoughtful interfaces that stay fast and feel great to use."]].map(([number, title, copy]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></section>
    <section className="about shell" id="about"><p className="eyebrow">// ABOUT ME</p><div className="about-grid"><h2>Reduce noise.<br />Keep what <i>matters.</i></h2><div className="about-copy"><p>I&apos;m Itthirat Dev, a Website Frontend Developer combining technical precision and an eye for detail to create websites that are fast, expressive, and comfortable to use.</p><div className="skill-chips">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div></div></section>
    <section className="contact shell" id="contact"><div className="contact-panel"><p className="eyebrow">// LET&apos;S BUILD</p><h2>Have an idea worth<br /><i>bringing to life?</i></h2><div className="english-contact-links"><a href="https://discord.com/users/sixnumzalwaystxywithyou" target="_blank" rel="noreferrer"><FaDiscord aria-hidden="true" /> Discord: sixnumzalwaystxywithyou</a><a href="https://github.com/Sixnumz" target="_blank" rel="noreferrer"><FaGithub aria-hidden="true" /> GitHub: Sixnumz</a></div><p className="contact-note">Reach out on Discord to discuss your website, project, or next big idea.</p></div></section>
    <footer className="footer shell"><span>© 2026 Itthirat Dev</span><span>Designed and built with curiosity.</span><a href="/">ภาษาไทย ↗</a></footer>
  </ToastProvider></main>;
}
