import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nattakit — IT Portfolio",
  description: "Portfolio of an IT specialist focused on scalable, human-centered digital systems.",
};

const skills = ["React / Next.js", "Cloud Architecture", "DevOps & CI/CD", "UI Engineering"];
const projects = [
  { type: "01 / SYSTEM", name: "Northstar Cloud", text: "A real-time operations dashboard built for decisive teams.", tags: ["React", "Cloudflare", "Analytics"], tone: "cyan" },
  { type: "02 / PRODUCT", name: "Atlas Design OS", text: "A modular design system that keeps large products coherent.", tags: ["TypeScript", "Tokens", "A11y"], tone: "blue" },
  { type: "03 / AUTOMATION", name: "Flow Runner", text: "A lightweight automation engine for work that should run itself.", tags: ["Node.js", "Queues", "API"], tone: "violet" },
];

export default function Home() {
  return <main>
    <div className="aurora aurora-one" /><div className="aurora aurora-two" /><div className="grain" />
    <nav className="nav shell"><a className="brand" href="#top" aria-label="Nattakit home"><span className="brand-dot" /> NK.DEV</a><div className="nav-links"><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a></div><a className="status" href="#contact"><span /> Available for work</a></nav>
    <section className="hero shell" id="top"><div className="terminal-window reveal"><div className="terminal-bar"><div className="traffic"><i /><i /><i /></div><span>nattakit@portfolio — zsh</span><b>⌘</b></div><div className="terminal-content"><p><em>nattakit@macbook</em><span>:</span><strong>~</strong> $ whoami</p><h1>IT specialist.<br /><span>Creative</span> builder.</h1><p className="terminal-answer">I craft thoughtful digital systems that turn complex problems into clear, useful experiences.</p><p className="command"><em>nattakit@macbook</em><span>:</span><strong>~</strong> $ <b className="cursor">_</b></p></div></div><div className="hero-bottom reveal delay-1"><p>BASED IN BANGKOK, THAILAND<br />OPEN TO REMOTE COLLABORATION</p><a className="scroll-link" href="#work">Explore selected work <span>↓</span></a></div></section>
    <section className="ticker" aria-label="Core disciplines"><div>{[...skills, ...skills, ...skills].map((skill, i) => <span key={i}>{skill}<b>✦</b></span>)}</div></section>
    <section className="work shell" id="work"><div className="section-head reveal"><p className="eyebrow">// SELECTED WORK</p><h2>Built to feel<br /><i>inevitable.</i></h2><p className="section-note">A selection of interfaces and systems where visual clarity meets reliable engineering.</p></div><div className="project-list">{projects.map((project, index) => <article className={`project-card ${project.tone} reveal`} style={{ animationDelay: `${index * 110}ms` }} key={project.name}><div className="project-grid" /><p className="project-type">{project.type}</p><div className="project-core"><div className="project-orb" /><h3>{project.name}</h3><p>{project.text}</p></div><div className="project-foot"><div>{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><a href="#contact" aria-label={`Discuss ${project.name}`}>↗</a></div></article>)}</div></section>
    <section className="about shell" id="about"><p className="eyebrow reveal">// HOW I WORK</p><div className="about-grid"><h2 className="reveal">Less noise.<br />More <i>signal.</i></h2><div className="about-copy reveal delay-1"><p>I blend technical rigor with a sharp eye for product detail. From the first sketch to a dependable launch, I make technology feel calm, fast, and unmistakably human.</p><div className="skill-chips">{skills.map(skill => <span key={skill}>{skill}</span>)}</div></div></div></section>
    <section className="contact shell" id="contact"><div className="contact-panel reveal"><p className="eyebrow">// LET&apos;S BUILD</p><h2>Have an idea<br />worth <i>shipping?</i></h2><a className="email" href="mailto:hello@nattakit.dev">hello@nattakit.dev <span>↗</span></a><p className="contact-note">Available for freelance, product teams, and interesting technical problems.</p></div></section>
    <footer className="footer shell"><span>© 2026 Nattakit</span><span>DESIGNED &amp; BUILT WITH CURIOSITY</span><div><a href="#top">TOP ↑</a></div></footer>
  </main>;
}
