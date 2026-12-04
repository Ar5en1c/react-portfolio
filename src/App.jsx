import React, { useEffect, useState } from 'react';
import { FiArrowUpRight, FiArrowDown, FiGithub, FiLinkedin, FiPlus, FiMinus, FiMenu, FiX } from 'react-icons/fi';
import { links, receipts, youxai, gpuWork, tooling, explainers, workbench, experience, education, contacts } from './data/portfolio';
import OrbitalScene from './components/scene/OrbitalScene';
import ProjectVisual from './components/scene/ProjectVisual';
import portrait from './assets/me-about.jpg';
import owr from './assets/explainers/owr_hero.jpg';
import nn from './assets/explainers/nn_card.jpg';
import bias from './assets/explainers/bias_card.jpg';

const sections = [['work', 'Work'], ['receipts', 'AI Receipts'], ['explainers', 'Explainers'], ['about', 'About'], ['contact', 'Contact']];
const explainerImages = [owr, nn, bias];

const External = ({ href, children, ...props }) => <a href={href} target="_blank" rel="noreferrer" {...props}>{children}</a>;

const LinkRow = ({ items }) => <div className="link-row">{items.map(item =>
  <External key={item.href} href={item.href} className={item.primary ? 'pill primary' : 'pill'}>{item.label} <FiArrowUpRight/></External>)}
</div>;

function GroupHead({ number, title, lead, tag }) {
  return <div className="group-head">
    <div className="group-label"><span>{number}</span><span>{tag}</span></div>
    <h3>{title}</h3>
    <p>{lead}</p>
  </div>;
}

function YouxAI() {
  return <article className="project project-youxai">
    <div className="project-visual" aria-hidden="true"><ProjectVisual id="youxai"/></div>
    <div className="project-body">
      <div className="project-meta"><span>{youxai.kicker}</span><span>2025 to now</span></div>
      <h3>{youxai.name}</h3>
      <p className="project-lead">{youxai.lead}</p>
      <p>{youxai.description}</p>
      <div className="tags">{youxai.tags.map(t => <span key={t}>{t}</span>)}</div>
      <div className="project-result"><strong>{youxai.metric}</strong><span>{youxai.unit}</span></div>
      <p className="project-note">{youxai.note}</p>
      <LinkRow items={youxai.links}/>
    </div>
  </article>;
}

function GpuCard({ project, index }) {
  return <article className={`project project-${project.id}`}>
    <div className="project-visual" aria-hidden="true"><ProjectVisual id={project.id}/></div>
    <div className="project-body">
      <div className="project-meta"><span>0{index + 1} / {project.kicker}</span></div>
      <h4>{project.name}</h4>
      <p>{project.description}</p>
      <div className="project-result"><strong>{project.metric}</strong><span>{project.unit}</span></div>
      <p className="project-note">{project.note}</p>
      <details>
        <summary>Behind the build <FiPlus className="plus"/><FiMinus className="minus"/></summary>
        <p>{project.details}</p>
        <div className="tags">{project.tags.map(t => <span key={t}>{t}</span>)}</div>
      </details>
      <LinkRow items={project.links}/>
    </div>
  </article>;
}

function ToolRow({ tool }) {
  return <li className="tool-row">
    <div className="tool-name">
      <h4>{tool.name}</h4>
      <span>{tool.meta}</span>
    </div>
    <p className="tool-summary">{tool.summary}</p>
    <div className="tool-receipt">
      <strong>{tool.receipt}</strong>
      <span>{tool.receiptText}</span>
    </div>
    <div className="tool-links">{tool.links.map(l => <External key={l.href} href={l.href} className="text-link">{l.label} <FiArrowUpRight/></External>)}</div>
  </li>;
}

export default function App() {
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState('');
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id === 'home' ? '' : entry.target.id); }), { rootMargin: '-15% 0px -50% 0px' });
    ['home', ...sections.map(([id]) => id)].forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const close = event => { if (event.key === 'Escape') setMenu(false); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header">
      <a className="wordmark" href="#home" aria-label="Kuldeep Singh home">k<span className="logo-star">✳</span>
        <span className="wordmark-name">KULDEEP<br/>SINGH</span>
      </a>
      <nav id="navigation" className={menu ? 'nav open' : 'nav'} aria-label="Main navigation">{sections.map(([id, label], i) =>
        <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => setMenu(false)}><span>0{i + 1}</span>{label}</a>)}
      </nav>
      <External href="./resume/Kuldeep-Singh-2026-12.pdf" className="resume-link" aria-label="Resume, PDF, opens in a new tab">Resume <FiArrowUpRight/></External>
      <button className="menu-button" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} aria-controls="navigation" onClick={() => setMenu(!menu)}>{menu ? <FiX/> : <FiMenu/>}</button>
    </header>
    <main id="main">
      <section className="hero wrap" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot"/>SENIOR IOS PLATFORM, WALMART. FOUNDER, YOUXAI. LOCAL AND BROWSER AI.</p>
          <h1>AI that runs<br/>on your machine.<br/><em>With receipts.</em></h1>
          <p className="hero-description">I’m Kuldeep Singh, a systems engineer and the founder of YouxAI. I write WebGPU inference engines, trace GPU driver bugs to their root cause and ship MCP tools, then publish the measurements, including the runs that went badly.</p>
          <div className="hero-actions">
            <a className="button" href="#work">See the work <FiArrowDown/></a>
            <External className="text-link" href={links.receiptsHub}>AI Receipts Hub <FiArrowUpRight/></External>
          </div>
          <ul className="hero-links" aria-label="Find me elsewhere">
            <li><External href={links.github}>GitHub</External></li>
            <li><External href={links.youtube}>YouTube</External></li>
            <li><External href={links.x}>X @kuldeep_youxai</External></li>
            <li><External href={links.linkedin}>LinkedIn</External></li>
            <li><External href={links.huggingface}>Hugging Face</External></li>
          </ul>
        </div>
        <OrbitalScene/>
        <div className="hero-footer">
          <span>CHICAGO, IL</span>
          <span>PUBLIC REPOS. PUBLIC MEASUREMENTS.</span>
          <span>DEC 2026</span>
        </div>
      </section>

      <section className="receipts-strip wrap" aria-labelledby="receipts-h">
        <h2 id="receipts-h" className="sr-only">Receipts from public sources</h2>
        {receipts.map(r => <div className="receipt" key={r.value}>
          <strong>{r.value}<small>{r.unit}</small></strong>
          <p>{r.text}</p>
          <External href={r.href} className="text-link">{r.label} <FiArrowUpRight/></External>
        </div>)}
      </section>

      <section id="work" className="section wrap">
        <div className="section-top"><p className="eyebrow">01 / FLAGSHIP WORK</p><span className="small-note">EVERY NUMBER COMES FROM A LINKED README</span></div>
        <div className="section-intro">
          <h2>Flagship work.<br/><em>Limits included.</em></h2>
          <p>Where a result has limits, the limit sits right next to it. YouxAI’s code is private. The rest is open source.</p>
        </div>

        <GroupHead number="01" tag="LIVE PRODUCT" title="A private job search" lead="YouxAI came first. The open-source work below came out of making its on-device AI hold up."/>
        <YouxAI/>

        <GroupHead number="02" tag="OPEN SOURCE" title="Browser WebGPU and GPU debugging" lead="I wrote a WebGPU engine for Gemma 4, then used it to find a driver bug."/>
        <div className="gpu-grid">{gpuWork.map((p, i) => <GpuCard key={p.id} project={p} index={i}/>)}</div>

        <GroupHead number="03" tag="OPEN SOURCE" title="MCP and agent tooling" lead="Tools that give coding agents less to read and fewer ways to go wrong."/>
        <ul className="tool-list">{tooling.map(t => <ToolRow key={t.name} tool={t}/>)}</ul>
        <External href={links.github} className="all-code text-link"><FiGithub/> More repos on GitHub <FiArrowUpRight/></External>
      </section>

      <section id="receipts" className="section wrap">
        <div className="section-top"><p className="eyebrow">02 / YOUTUBE</p><span className="small-note">RTX 5070 / 12 GB / 32 GB RAM</span></div>
        <div className="channel">
          <div className="channel-copy">
            <h2>AI Receipts.<br/><em>Real builds, real settings.</em></h2>
            <p className="channel-lead">Real tests on a normal PC, not marketing slides.</p>
            <p>A channel where I run AI on an RTX 5070 with 12 GB of memory and 32 GB of RAM. Tiny local models and big ones, plus the newest cloud models the week they launch, side by side on real builds like 3D games and websites. You see the settings I used, how long it took, and the slow and broken parts. If a claim doesn’t hold up when I run it, I say so.</p>
            <External className="button" href={links.youtube}>Watch @AIReceiptsShow <FiArrowUpRight/></External>
          </div>
          <div className="ticket" aria-hidden="true">
            <div className="ticket-head"><b>AI RECEIPTS</b><span>NO. 001</span></div>
            <dl>
              <div><dt>HARDWARE</dt><dd>RTX 5070, 12 GB</dd></div>
              <div><dt>SYSTEM RAM</dt><dd>32 GB</dd></div>
              <div><dt>TASK</dt><dd>A real build</dd></div>
              <div><dt>SETTINGS</dt><dd>Shown on screen</dd></div>
              <div><dt>TIME TAKEN</dt><dd>Shown on screen</dd></div>
              <div><dt>WHAT BROKE</dt><dd>Also shown</dd></div>
            </dl>
            <div className="ticket-foot">IF IT DOESN’T HOLD UP, I SAY SO.</div>
          </div>
        </div>
      </section>

      <section id="explainers" className="section wrap">
        <div className="section-top"><p className="eyebrow">03 / INTERACTIVE EXPLAINERS</p><span className="small-note">WRITING YOU CAN POKE AT</span></div>
        <div className="section-intro">
          <h2>Try the idea<br/><em>before you read it.</em></h2>
          <p>Three pages that let you play with the concept first. They began as coursework for AIML-500 at Indiana Wesleyan University, and the Open-Weight Race was a group project that its page credits.</p>
        </div>
        <div className="cards">{explainers.map((e, i) => <External key={e.href} href={e.href} className="card">
          <img src={explainerImages[i]} width="960" height="600" loading="lazy" alt={e.alt}/>
          <div><em>{e.kicker}</em><h3>{e.name}</h3><p>{e.text}</p><span className="go">{e.cta} <FiArrowUpRight/></span></div>
        </External>)}</div>
        <External href="https://ar5en1c.github.io/" className="all-code text-link">All explainers on ar5en1c.github.io <FiArrowUpRight/></External>
      </section>

      <section id="about" className="section wrap about">
        <div>
          <p className="eyebrow">04 / BACKGROUND</p>
          <h2>Started in mobile.<br/><em>Ended up in GPUs.</em></h2>
          <p className="about-lead">I’m a systems engineer in Chicago and the founder of YouxAI.</p>
          <p>At Walmart I’m an iOS engineer on the US shopping app, which has more than 100 million downloads. I first worked on it from May 2024 to Aug 2025 and rejoined in November 2026. YouxAI needed private, on-device AI, so I started writing my own WebGPU engine. The engine led me into GPU driver bugs, benchmarking and agent tooling.</p>
          <p>I write up what I learn, including the bugs, benchmarks and tradeoffs.</p>
          <External className="text-link" href={links.notes}>Read my engineering notes <FiArrowUpRight/></External>
          <div className="education">
            <span className="eyebrow">EDUCATION</span>
            {education.map(([degree, school]) => <p key={degree}>{degree}<span>{school}</span></p>)}
          </div>
        </div>
        <div className="about-right">
          <figure className="portrait">
            <img src={portrait} alt="Kuldeep Singh beside a towering robot sculpture at night" loading="lazy" width="768" height="768"/>
            <figcaption><span>KULDEEP, OFF THE CLOCK.</span><span>STILL INTO ROBOTS.</span></figcaption>
          </figure>
          <div className="toolbox">{workbench.map(([n, title, body]) => <div className="tool-group" key={n}>
            <span>{n}</span><h3>{title}</h3><p>{body}</p>
          </div>)}</div>
        </div>
      </section>

      <section className="section wrap experience" aria-labelledby="experience-h">
        <div className="section-top"><p className="eyebrow">05 / EXPERIENCE</p><span className="small-note">FROM ENTERPRISE SCALE TO FOUNDER</span></div>
        <div className="section-intro">
          <h2 id="experience-h">Where I’ve<br/><em>shipped.</em></h2>
          <p>Current roles first, then the native mobile years before them.</p>
        </div>
        <div className="experience-list">{experience.map((job, i) => <details key={job.company} className="job" open={i === 0 ? true : undefined}>
          <summary>
            <span className="job-date">{job.date}</span>
            <span className="job-title"><h3>{job.company}</h3><span>{job.role}</span></span>
            <span className="job-toggle"><FiPlus className="plus"/><FiMinus className="minus"/></span>
          </summary>
          <div className="job-detail"><ul>{job.points.map(point => <li key={point}>{point}</li>)}</ul></div>
        </details>)}</div>
      </section>

      <section id="contact" className="contact-section">
        <div className="wrap">
          <p className="eyebrow">06 / NEXT CHAPTER</p>
          <h2>Have a good<br/><em>problem?</em>
            <a href={links.email} className="contact-orb" aria-label="Email Kuldeep"><FiArrowUpRight/></a>
          </h2>
          <p className="contact-lead">Email or X is the quickest way to reach me.</p>
          <ul className="contact-grid">{contacts.map(([label, text, href]) => <li key={label}>
            <span>{label}</span>
            <a href={href} {...(href.startsWith('mailto') ? {} : { target: '_blank', rel: 'noreferrer' })}>{text} <FiArrowUpRight/></a>
          </li>)}</ul>
        </div>
      </section>
    </main>
    <footer className="wrap footer">
      <a href="#home" className="wordmark" aria-label="Back to top">ks<span>✳</span></a>
      <span>© {new Date().getFullYear()} Kuldeep Singh. No trackers, and no fonts or scripts loaded from other sites.</span>
      <div>
        <External href={links.github}><FiGithub/> GitHub</External>
        <External href={links.linkedin}><FiLinkedin/> LinkedIn</External>
        <External href={links.x}>X</External>
        <External href={links.youtube}>YouTube</External>
        <External href={links.huggingface}>Hugging Face</External>
      </div>
    </footer>
  </>;
}
