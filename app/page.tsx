"use client";

import React, { useEffect, useState, useCallback } from "react";
import { Stat, PROJECTS, STACK, EXPERIENCES, TERMINAL_LINES } from "./data";


export default function DevOpsPortfolio() {
  const [visible, setVisible] = useState<Record<string, boolean>>({});
  const [showTerminal, setShowTerminal] = useState(false)
  const [activeNav, setActiveNav] = useState("hero");
  const [tLines, setTLines] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [countersRun, setCountersRun] = useState(false);
  const [counts, setCounts] = useState({ years: 0, projects: 0, enterprises: 0, uptime: 0 });

 
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting && e.target.id) setVisible((p) => ({ ...p, [e.target.id]: true })); }),
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  /* active nav */
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActiveNav(e.target.id); }),
      { threshold: 0.35 }
    );
    ["hero", "stack", "experience", "projects", "emerge", "contact"].forEach((id) => {
      const el = document.getElementById(id); if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);


  // terminal typing effect
  useEffect(() => {
    const t = setInterval(() => setTLines((p) => { if (p >= TERMINAL_LINES.length) { clearInterval(t); return p; } return p + 1; }), 175);
    return () => clearInterval(t);
  }, [showTerminal]);

  // stats counter animation
  const startCounters = useCallback(() => {
    if (countersRun) return;
    setCountersRun(true);
    const targets = { years: 10, projects: 20, enterprises: 12, uptime: 99 };
    const dur = 1800, t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3);
      setCounts({ years: Math.floor(e * targets.years), projects: Math.floor(e * targets.projects), enterprises: Math.floor(e * targets.enterprises), uptime: Math.floor(e * targets.uptime) });
      if (p < 1) requestAnimationFrame(tick); else setCounts(targets);
    };
    requestAnimationFrame(tick);
  }, [countersRun]);

  useEffect(() => {
    const el = document.getElementById("hero-stats");
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) startCounters(); }, { threshold: 0.5 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [startCounters]);

  const scrollTo = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }); setMenuOpen(false); };
  const rv = (id: string) => !!visible[id];

  const navItems = [
    { id: "stack", label: "Stack" }, { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" }, { id: "emerge", label: "Emerge" }, { id: "contact", label: "Contact" },
  ];
  const statItems: Stat[] = [
    { n: counts.years, s: "+", l: "Years XP" }, { n: counts.projects, s: "+", l: "Projects" },
    { n: counts.enterprises, s: "+", l: "Enterprises" }, { n: counts.uptime, s: "%", l: "SLA Standard" },
  ];

  /* shared tailwind snippets */
  const sectionLabel = "inline-flex items-center gap-2 font-jet text-[.67rem] text-[#ff6d2a] uppercase tracking-[.15em] mb-3";
  const sectionTitle = "text-[clamp(1.9rem,3.5vw,3rem)] font-extrabold text-[#f0f6fc] leading-tight tracking-tight mb-2";
  const sectionSub = "text-[.93rem] text-[#6e7681] leading-relaxed";
  const revealCls = (id: string, delay = 0) =>
    `transition-all duration-500 ${delay ? `delay-[${delay}ms]` : ""} ${rv(id) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`;

  return (
    <div className="min-h-screen bg-[#080c10] text-[#b8c2cc] overflow-x-hidden">

      {/* ── GLOBAL STYLES: only @keyframes + font import (cannot be Tailwind) ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;700&family=Syne:wght@400;600;700;800&display=swap');
        *, body { font-family: 'Syne', sans-serif; }
        .font-jet { font-family: 'JetBrains Mono', monospace !important; }
        @keyframes pulse-g   { 0%,100%{box-shadow:0 0 0 0 rgba(0,255,65,.45)} 50%{box-shadow:0 0 0 7px rgba(0,255,65,0)} }
        @keyframes blink-b   { 0%,100%{opacity:1} 50%{opacity:.4} }
        @keyframes cursor-b  { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes spin-s    { to{transform:rotate(360deg)} }
        .anim-pulse  { animation: pulse-g  2s infinite; }
        .anim-blink  { animation: blink-b  2s ease-in-out infinite; }
        .anim-cursor { animation: cursor-b 1s step-end infinite; }
        .anim-spin   { animation: spin-s   .7s linear infinite; }
      `}</style>

      {/* grid bg */}
      <div className="fixed inset-0 z-0 pointer-events-none"
        style={{ backgroundImage: "linear-gradient(rgba(0,255,65,.025) 1px,transparent 1px),linear-gradient(90deg,rgba(0,255,65,.025) 1px,transparent 1px)", backgroundSize: "40px 40px" }} />
      {/* scanlines */}
      <div className="fixed inset-0 z-9999 pointer-events-none"
        style={{ background: "repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,.025) 2px,rgba(0,0,0,.025) 4px)" }} />

      {/* ── NAV ── */}
      <nav className="fixed top-0 w-full z-200 flex items-center justify-between px-6 md:px-10 py-3 border-b border-[#87CEEB]/10 bg-[#080c10]/90 backdrop-blur-md">
        <button onClick={() => scrollTo("hero")} className="font-jet text-[1rem] text-[#87CEEB] tracking-wide bg-transparent border-none cursor-pointer">
          <span className="text-[#6e7681]">~/</span>babatunde_stephen
        </button>

        {/* desktop nav */}
        <ul className="hidden md:flex items-center gap-6 list-none">
          {navItems.map((l) => (
            <li key={l.id}>
              <button onClick={() => scrollTo(l.id)}
                className={`font-jet text-[.87rem] uppercase tracking-widest bg-transparent border-none cursor-pointer pb-0.5 transition-colors duration-200 ${activeNav === l.id ? "text-[#87CEEB] border-b border-[#87CEEB]" : "text-[#6e7681] hover:text-[#b8c2cc]"}`}>
                {l.label}
              </button>
            </li>
          ))}
          <li>
            <button onClick={() => scrollTo("contact")}
              className="font-jet text-[.67rem] font-bold uppercase tracking-widest bg-[#87CEEB] text-[#080c10] px-4 py-2 rounded-sm border-none cursor-pointer hover:bg-[#00cc33] hover:shadow-[0_0_20px_rgba(0,255,65,.3)] transition-all duration-200">
              Hire Me
            </button>
          </li>
        </ul>

        {/* hamburger */}
        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden flex flex-col gap-1.5 bg-transparent border-none cursor-pointer p-1">
          <span className={`block w-5 h-0.5 bg-[#6e7681] transition-all duration-300 ${menuOpen ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`block w-5 h-0.5 bg-[#6e7681] transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-5 h-0.5 bg-[#6e7681] transition-all duration-300 ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </nav>

      {/* mobile menu */}
      {menuOpen && (
        <div className="fixed top-13 left-0 right-0 z-190 bg-[#080c10]/97 border-b border-[#87CEEB]/10 flex flex-col px-6 py-5 gap-3 backdrop-blur-md">
          {navItems.map((l) => (
            <button key={l.id} onClick={() => scrollTo(l.id)}
              className="font-jet text-[.83rem] text-[#b8c2cc] uppercase tracking-widest bg-transparent border-none border-b border-[#87CEEB]/10 cursor-pointer text-left py-2.5">
              {l.label}
            </button>
          ))}
        </div>
      )}

      {/* ── HERO ── */}
      <section id="hero" className="relative z-10 min-h-screen flex items-center px-6 md:px-10 pt-28 pb-16">
        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

          <div>
            <div className="inline-flex items-center gap-2 font-jet text-[.67rem] text-[#87CEEB] border border-[#87CEEB]/30 px-3 py-1.5 rounded-sm mb-6 uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-[#87CEEB] anim-pulse" />
              Available for Projects
            </div>

            <h1 className="text-[clamp(2.0rem,3.0vw,3.0rem)] md:text-[clamp(2.9rem,3.5vw,3.0rem)] font-extrabold leading-[1.05] tracking-tight text-[#f0f6fc] mb-3">
              Infrastructure<br />That <span className="text-[#87CEEB]">Never</span><br className="md" />Sleeps.
            </h1>
            <p className="font-jet text-[.86rem] md:text-[1rem] font-bold text-[#ff6d2a] mb-5 tracking-wide">
             Senior DevOps · Backend Engineer · Cofounder
            </p>
            <p className="text-[1rem] text-[#b8c2cc] leading-[1.75] max-w-[55ch] mb-8">
              I design, build, and maintain the pipelines, platforms, and infrastructure that power mission-critical applications, from banking systems to fintech unicorns to government portals.
            </p>

            {/* stat counters */}
            <div id="hero-stats" className="grid grid-cols-4 gap-3 mb-9 p-4 bg-[#0d1117] border border-[#87CEEB]/10 rounded">
              {statItems.map((s, i) => (
                <div key={i} className="text-center">
                  <div className="font-jet text-[1.55rem] font-bold text-[#87CEEB] leading-none">{s.n}{s.s}</div>
                  <div className="font-jet text-[.58rem] text-[#6e7681] uppercase tracking-wider mt-1">{s.l}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <button onClick={() => scrollTo("projects")}
                className="inline-flex items-center gap-2 font-jet text-[.75rem] font-bold uppercase tracking-widest bg-[#87CEEB] text-[#080c10] px-6 py-3 rounded-sm border-none cursor-pointer hover:bg-[#00cc33] hover:shadow-[0_0_30px_rgba(0,255,65,.35)] hover:-translate-y-0.5 transition-all duration-200">
                View My Work
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </button>
              <button onClick={() => { setShowTerminal(!showTerminal); setTLines(0); }}
                className="font-jet text-[.75rem] font-bold uppercase tracking-widest bg-transparent text-[#b8c2cc] border border-white/15 px-6 py-3 rounded-sm cursor-pointer hover:border-[#87CEEB]/30 hover:text-[#f0f6fc] transition-all duration-200">
                {showTerminal ? "Hide Terminal" : "More about me"}
              </button>
            </div>
          </div>

          {/* terminal */}

          {showTerminal ? <div className="hidden lg:block bg-[#0d1117] border border-[#87CEEB]/30 rounded-md overflow-hidden shadow-[0_0_60px_rgba(0,255,65,.06),0_0_120px_rgba(0,255,65,.03)]">
            <div className="flex items-center gap-2 px-4 py-2.5 bg-[#161b22] border-b border-[#87CEEB]/10">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
              <span className="flex-1 text-center font-jet text-[.66rem] text-[#6e7681]">bash, devops@prod ~</span>
              <span className="font-jet text-[.58rem] text-[#87CEEB] bg-[#87CEEB]/10 border border-[#87CEEB]/20 px-1.5 py-0.5 rounded-sm anim-blink">● LIVE</span>
            </div>
            <div className="p-6 font-jet text-[.79rem] leading-[1.9] min-h-80">
              {TERMINAL_LINES.slice(0, tLines).map((line, i) => {
                if (line.type === "blank") return <div key={i} className="h-2" />;
                if (line.type === "cursor") return (
                  <div key={i} className="flex gap-2 items-center">
                    <span className="text-[#87CEEB]">$</span>
                    <span className="inline-block w-2 h-[1em] bg-[#87CEEB] anim-cursor align-text-bottom" />
                  </div>
                );
                if (line.type === "cmd") return <div key={i} className="flex gap-2"><span className="text-[#87CEEB]">$</span><span className="text-[#f0f6fc]">{line.text}</span></div>;
                if (line.type === "orange") return <div key={i} className="text-[#ff6d2a] pl-5">{line.text}</div>;
                if (line.type === "green") return <div key={i} className="text-[#87CEEB] pl-5">{line.text}</div>;
                return <div key={i} className="text-[#6e7681] pl-5">{line.text}</div>;
              })}
            </div>
          </div> :
            <div className="md:absolute z-50 top-0 flex flex-col items-center justify-center right-0 w-full md:w-1/2 h-full bg-linear-to-l md:from-[#646464] md:to-transparent opacity-90 pointer-events-none">
              <img src="/images/me.png" className="w-80 h-80 rounded-full object-cover" />
              <span className="inline-block font-bold mt-10 text-center text-sm text-[#87CEEB] uppercase tracking-[2px] mb-1 px-4 py-2 border border-[#87CEEB] rounded-sm animate-[fadeIn_1s_ease-out_0.3s_backwards]">
                Babatunde Stephen Ogundele
              </span>
            </div>
          }
        </div>
      </section>

      {/* ── STACK ── */}
      <section id="stack" className="relative z-10 py-24 px-6 md:px-10 bg-[#0d1117] border-t border-b border-[#87CEEB]/10">
        <div className="max-w-6xl mx-auto">
          <div id="stack-h" data-reveal className={`mb-12 ${revealCls("stack-h")}`}>
            <div className={sectionLabel}>
              <span className="w-4 h-px bg-[#ff6d2a]" />Tech Stack
            </div>
            <h2 className={sectionTitle}>Tools of the Trade</h2>
            <p className={sectionSub}>The infrastructure and engineering toolkit deployed to production every day.</p>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-9 gap-3">
            {STACK.map((s, i) => (
              <div key={i} id={`sk${i}`} data-reveal
                className={`bg-[#111820] border border-[#87CEEB]/10 rounded p-3 text-center cursor-default hover:border-[#87CEEB]/30 hover:-translate-y-1 hover:shadow-[0_8px_28px_rgba(0,255,65,.07)] transition-all duration-200 group ${revealCls(`sk${i}`)}`}
                style={{ transitionDelay: `${i * 35}ms` }}>
                {/* <div className="text-[1.6rem] mb-1.5">{s.icon}</div> */}
                <img src={s.image} alt={s.name} className="w-10 h-10 bg-white mx-auto mb-1.5" />
                <div className="font-jet text-[.59rem] text-[#6e7681] uppercase tracking-wide group-hover:text-[#87CEEB] transition-colors duration-200">{s.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE ── */}
      <section id="experience" className="relative z-10 py-24 px-6 md:px-10">
        <div className="max-w-6xl mx-auto">
          <div id="exp-h" data-reveal className={`mb-12 ${revealCls("exp-h")}`}>
            <div className={sectionLabel}><span className="w-4 h-px bg-[#ff6d2a]" />Experience</div>
            <h2 className={sectionTitle}>Where I&apos;ve Shipped</h2>
            <p className={sectionSub}>Enterprise infrastructure, critical banking systems, and fintech platforms across Africa.</p>
          </div>

          <div className="relative pl-8">
            {/* timeline bar */}
            <div className="absolute left-0 top-2 bottom-2 w-px" style={{ background: "linear-gradient(to bottom,#87CEEB,#ff6d2a,rgba(0,255,65,.08))" }} />

            {EXPERIENCES.map((exp, i) => (
              <div key={i} id={`ex${i}`} data-reveal
                className={`relative pb-8 transition-all duration-500 ${rv(`ex${i}`) ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}`}
                style={{ transitionDelay: `${i * 55}ms` }}>
                {/* dot */}
                <div className={`absolute -left-[2.05rem] top-1.5 w-2.5 h-2.5 rounded-full border-2 border-[#080c10] ${exp.dot === "green" ? "bg-[#87CEEB] shadow-[0_0_8px_rgba(0,255,65,.5)]" : "bg-[#ff6d2a] shadow-[0_0_8px_rgba(255,109,42,.5)]"}`} />
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="text-[1rem] font-bold text-[#f0f6fc]">{exp.role}</span>
                  <span className="font-jet text-[.85rem] text-[#87CEEB] bg-[#87CEEB]/8 border border-[#87CEEB]/18 px-2 py-0.5 rounded-sm">{exp.company}</span>
                  <span className={`font-jet text-[.85rem] px-2 py-0.5 rounded-sm ${exp.dot === "green" ? "text-[#87CEEB] bg-[#87CEEB]/6 border border-[#87CEEB]/14" : "text-[#ff6d2a] bg-[#ff6d2a]/7 border border-[#ff6d2a]/18"}`}>{exp.type}</span>
                </div>
                <p className="text-[.87rem] text-[#b8c2cc] leading-[1.65]">{exp.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" className="relative z-10 py-24 px-6 md:px-10 bg-[#0d1117] border-t border-[#87CEEB]/10">
        <div className="max-w-6xl mx-auto">
          <div id="proj-h" data-reveal className={`mb-12 ${revealCls("proj-h")}`}>
            <div className={sectionLabel}><span className="w-4 h-px bg-[#ff6d2a]" />Selected Projects</div>
            <h2 className={sectionTitle}>What I&apos;ve Built</h2>
            <p className={sectionSub}>Enterprise-grade solutions across banking, fintech, government, and legaltech.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROJECTS.map((p, i) => (
              <div key={p.id} id={`pr${p.id}`} data-reveal
                className={`bg-[#111820] border border-[#87CEEB]/10 rounded-md overflow-hidden hover:border-[#87CEEB]/30 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(0,255,65,.09)] transition-all duration-300 group ${revealCls(`pr${p.id}`)}`}
                style={{ transitionDelay: `${i * 70}ms` }}>
                {/* file bar */}
                <div className="flex items-center gap-1.5 px-3 py-2 bg-[#0d1117] border-b border-[#87CEEB]/10">
                  <span className="w-2 h-2 rounded-full bg-[#ff5f57]" />
                  <span className="w-2 h-2 rounded-full bg-[#febc2e]" />
                  <span className="w-2 h-2 rounded-full bg-[#28c840]" />
                  <span className="ml-auto font-jet text-[.62rem] text-[#6e7681]">{p.file}</span>
                </div>
                {/* icon */}
                <div className="relative h-32 flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0" style={{ background: i % 2 === 0 ? "radial-gradient(circle at center,rgba(0,255,65,.07),transparent 70%)" : "radial-gradient(circle at center,rgba(255,109,42,.07),transparent 70%)" }} />
                  {/* <span className="text-[3rem] z-10">{p.icon}</span> */}
                  {Array.isArray(p.image) ? (
                    <div className="flex items-center gap-3 z-10">
                      {p.image.map((img, ii) => (
                        <img key={ii} src={img} alt={`Project ${p.id} image ${ii + 1}`} className="w-20 h-20 object-contain" />
                      ))}
                     
                    </div>

                  ) : (
                    <img src={p.image} alt={`Project ${p.id}`} className="w-26 h-26 object-contain z-10" />
                  )}
                  <span className="absolute top-2 right-3 font-jet text-[2rem] font-bold text-[#87CEEB]/10">{String(p.id).padStart(2, "0")}</span>
                </div>
                {/* body */}
                <div className="p-5">
                  <h3 className="text-[.97rem] font-bold text-[#f0f6fc] mb-1 group-hover:text-[#87CEEB] transition-colors duration-200">{p.title}</h3>
                  <div className="font-jet text-[.67rem] text-[#87CEEB] mb-2.5">{p.company}</div>
                  <p className="text-[.82rem] text-[#989fa9] leading-[1.6] mb-4">{p.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {p.tags.map((t, ti) => (
                      <span key={ti} className="font-jet text-[.59rem] text-[#989fa9] bg-[#ff6d2a]/8 border border-[#ff6d2a]/20 px-2 py-0.5 rounded-sm uppercase tracking-wide">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EMERGE ── */}
      <section id="emerge" className="relative z-10 py-24 px-6 md:px-10 border-t border-[#87CEEB]/10" style={{ background: "linear-gradient(135deg,#080c10 0%,#0d1117 50%,#080c10 100%)" }}>
        <div className="max-w-6xl mx-auto">
          <div id="em-h" data-reveal className={`mb-12 text-center ${revealCls("em-h")}`}>
            <div className="inline-flex justify-center items-center font-jet text-[.67rem] text-[#ff6d2a] uppercase tracking-[.15em] mb-3">Founder Story</div>
            <h2 className={sectionTitle}>Not Just an Engineer.<br />A Builder.</h2>
          </div>
          <div id="em-c" data-reveal className={`border border-[#87CEEB]/30 rounded-xl overflow-hidden bg-[#0d1117] shadow-[0_0_80px_rgba(0,255,65,.05)] grid grid-cols-1 lg:grid-cols-2 ${revealCls("em-c")}`}>
            {/* left */}
            <div className="p-10 lg:border-r border-[#87CEEB]/10">
              <div className="inline-flex items-center gap-2 font-jet text-[.67rem] text-[#ff6d2a] border border-[#ff6d2a]/30 bg-[#ff6d2a]/6 px-3 py-1.5 rounded-sm uppercase tracking-widest mb-5">
                🚀 Co-Founder
              </div>
              <h3 className="text-[2.1rem] font-extrabold text-[#f0f6fc] leading-tight tracking-tight mb-4">
                Emerge<br /><span className="text-[#87CEEB]">Technologies</span>
              </h3>
              <p className="text-[.91rem] text-[#b8c2cc] leading-[1.75] mb-4">
                After a decade of building infrastructure for banks, fintechs, and enterprises, the logical next step was to build something of my own. Emerge Technologies brings enterprise-grade engineering to the next wave of African technology companies.
              </p>
              <p className="text-[.91rem] text-[#b8c2cc] leading-[1.75] mb-6">
                From architecture to team culture, every decision reflects lessons learned keeping mission-critical systems alive at scale. We don&apos;t just ship code, we ship confidence.
              </p>
              <div className="h-px bg-[#87CEEB]/10 mb-5" />
              <div className="flex flex-wrap gap-2">
                {["Cloud Infrastructure", "DevSecOps", "Backend Systems", "Team Leadership", "Product Strategy"].map((t) => (
                  <span key={t} className="font-jet text-[.6rem] text-[#87CEEB] bg-[#87CEEB]/8 border border-[#87CEEB]/18 px-2.5 py-1 rounded-sm">{t}</span>
                ))}
              </div>
            </div>
            {/* metrics */}
            <div className="p-10 grid grid-cols-2 gap-4 content-center">
              {[
                { n: "10+", l: "Years Engineering Experience" },
                { n: "20+", l: "Enterprise Projects Shipped" },
                { n: "12+", l: "Banks & Fintechs Served" },
                { n: "99.97%", l: "Average Uptime Delivered" },
              ].map((m, i) => (
                <div key={i} className="border border-[#87CEEB]/10 rounded p-5 bg-[#111820] hover:border-[#87CEEB]/25 transition-colors duration-200">
                  <div className="font-jet text-[1.7rem] font-bold text-[#87CEEB] leading-none">{m.n}</div>
                  <div className="font-jet text-[.61rem] text-[#6e7681] uppercase tracking-wide mt-2 leading-snug">{m.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="relative z-10 py-24 px-6 md:px-10 bg-[#080c10] border-t border-[#87CEEB]/10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* left */}
          <div id="ct-l" data-reveal className={revealCls("ct-l")}>
            <div className={sectionLabel}><span className="w-4 h-px bg-[#ff6d2a]" />Contact</div>
            <h2 className={sectionTitle}>Let&apos;s Ship<br />Something Great.</h2>
            <p className={`${sectionSub} max-w-[44ch] mb-8`}>Have an infrastructure challenge, a product to build, or just want to talk engineering? My terminal is always open.</p>
            <div className="flex flex-col gap-3">
              {[
                { label: "ogundele370@gmail.com", href: "mailto:ogundele370@gmail.com" },
                { label: "LinkedIn", href: "https://linkedin.com/in/steph-codes" },
                { label: "GitHub", href: "https://github.com/steph-codes" },
              ].map((c, i) => (
                <a key={i} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-3 px-4 py-3 bg-[#0d1117] border border-[#87CEEB]/10 rounded no-underline hover:border-[#87CEEB]/30 hover:translate-x-1.5 transition-all duration-200 group">
                  {/* <span className="text-[1.1rem] w-7 text-center">{c.icon}</span> */}
                  <span className="font-jet text-[.78rem] text-[#b8c2cc] flex-1 group-hover:text-[#87CEEB] transition-colors duration-200">{c.label}</span>
                  <svg className="text-[#6e7681] ml-auto" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                </a>
              ))}
            </div>
          </div>
          {/* form */}
          <div id="ct-r" data-reveal className={revealCls("ct-r")}>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="relative z-10 bg-[#0d1117] border-t border-[#87CEEB]/10 py-6 text-center">
        <p className="font-jet text-[.67rem] text-[#6e7681]">
          © {new Date().getFullYear()} · <span className="text-[#87CEEB]">Emerge Technologies</span> · Built with precision. Deployed with confidence.
        </p>
      </footer>
    </div>
  );
}

/* ─── CONTACT FORM ───────────────────────────────────────── */
function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setTimeout(() => setStatus("sent"), 1300);
  };

  const inputCls = "w-full bg-[#0d1117] border border-[#87CEEB]/11 rounded px-4 py-3 text-[.9rem] text-[#f0f6fc] outline-none focus:border-[#87CEEB]/32 transition-colors duration-200 placeholder:text-[#6e7681]/50";

  if (status === "sent") return (
    <div className="flex flex-col items-center justify-center min-h-70 text-center border border-[#87CEEB]/25 rounded-lg bg-[#87CEEB]/3 p-10">
      <div className="w-14 h-14 rounded-full bg-[#87CEEB]/12 border border-[#87CEEB]/30 flex items-center justify-center text-[1.4rem] text-[#87CEEB] mb-4">✓</div>
      <h3 className="font-jet text-[1.05rem] text-[#f0f6fc] mb-1">Message Received</h3>
      <p className="font-jet text-[.72rem] text-[#6e7681]">Response incoming within 24 hours.</p>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="font-jet text-[.62rem] text-[#6e7681] uppercase tracking-widest">Name</label>
          <input className={inputCls} type="text" required placeholder="Your full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="font-jet text-[.62rem] text-[#6e7681] uppercase tracking-widest">Email</label>
          <input className={inputCls} type="email" required placeholder="you@company.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="font-jet text-[.62rem] text-[#6e7681] uppercase tracking-widest">What are you building?</label>
        <textarea className={`${inputCls} resize-y min-h-32.5`} required rows={5}
          placeholder="Describe your infrastructure challenge, project, or idea..."
          value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
      </div>
      <button type="submit" disabled={status === "sending"}
        className="self-start inline-flex items-center gap-2 font-jet text-[.75rem] font-bold uppercase tracking-widest bg-[#87CEEB] text-[#080c10] px-6 py-3 rounded-sm border-none cursor-pointer hover:bg-[#00cc33] hover:shadow-[0_0_25px_rgba(0,255,65,.3)] hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed">
        {status === "sending" ? (
          <>
            <span className="w-3.5 h-3.5 rounded-full border-2 border-[#080c10]/30 border-t-[#080c10] anim-spin" />
            Sending...
          </>
        ) : (
          <>
            Send Message
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
          </>
        )}
      </button>
    </form>
  );
}