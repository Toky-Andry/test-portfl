"use client";

import { useEffect, type FormEvent, type ReactNode } from "react";

const experience = [
  {
    year: "2025",
    role: "Fullstack JavaScript Developer",
    company: "Freelance · Remote",
    date: "December 2025 — Present",
    description: "Design and deployment of performant and responsive e-commerce sites. Complete web application development (front-end & back-end) for various clients.",
    tech: ["React", "Next.js", "Node.js", "PostgreSQL", "Tailwind"],
  },
  {
    year: "2025",
    role: "Web Developer Intern",
    company: "ARATO · Fianarantsoa",
    date: "June 2025 — September 2025",
    description: "",
    tech: [],
  },
  {
    year: "2024",
    role: "Web Developer",
    company: "Time Tracker Project · Remote",
    date: "September 2024 — December 2024",
    description: "",
    tech: [],
  },
  {
    year: "2024",
    role: "Web Developer Intern",
    company: "Sidina (Manao Group) · Fianarantsoa",
    date: "July 2024 — September 2024",
    description: "",
    tech: [],
  },
];

const projects = [
  {
    number: "01", category: "Fullstack", title: "Madagascar Job Board",
    description: "Job posting platform for Madagascar. Node.js/TypeScript backend, PostgreSQL, React.js frontend with modern interface and advanced filtering system.",
    tech: ["Node.js", "TypeScript", "React", "PostgreSQL", "Tailwind", "REST API"], shots: 5,
  },
  {
    number: "02", category: "Fullstack", title: "Income Expense Tracker",
    description: "Personal expense management web app with dashboards and charts. Node.js/Express backend, React.js frontend with data visualization.",
    tech: ["Node.js", "Express", "React", "PostgreSQL", "Chart.js"], shots: 8,
  },
  {
    number: "03", category: "Frontend", title: "GitLab Chat Interface",
    description: "Internal chat interface with GitLab integration and task tracking. Built with React.js and TypeScript during my internship at ARATO.",
    tech: ["React.js", "TypeScript", "Tailwind", "GitLab API", "GitLab"], shots: 5,
  },
  {
    number: "04", category: "Frontend", title: "Network Attack Simulator",
    description: "Frontend network attack simulator with real-time visualization. Collaboration project with tech companies specialized in network infrastructure.",
    tech: ["React", "D3.js", "WebSockets", "CSS Animations", "GitHub"], shots: 4,
  },
];

const stack = [
  { name: "Frontend", icon: "◈", count: "5 technologies", items: ["React.js / Next.js", "TypeScript", "Vue.js", "Tailwind CSS", "Bootstrap"] },
  { name: "Backend", icon: "◉", count: "5 technologies", items: ["Node.js", "Express", "PostgreSQL", "REST API", "WebSockets"] },
  { name: "DevOps & Tools", icon: "◎", count: "5 technologies", items: ["Docker", "Vercel", "Postman", "GitHub", "GitLab"] },
];
const otherTools = ["Flutter", "Docker", "Figma", "Stripe", "Vercel", "Postman"];
const frontendLevels = [
  ["React.js / Next.js", 92], ["TypeScript", 88], ["Vue.js", 80], ["Tailwind CSS", 95], ["Bootstrap", 90],
] as const;

function OutlineButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="cta dk" href={href} target="_blank" rel="noreferrer">
      <svg viewBox="0 0 220 50" preserveAspectRatio="none" aria-hidden="true">
        <path className="bd" d="M220 42L212.932 50H0V0H220V42Z" fill="#0E0F14" />
        <path className="fl" d="M220 42L212.932 50H0V0H220V42Z" fill="#02d2e3" />
        <path d="M220 42L212.932 50H0V0H220V42Z" fill="none" stroke="#02d2e3" strokeOpacity=".25" />
        <path d="M205 49.5H213L219.5 42V36M212 0.5H219.5V7M8 0.5H0.5V7M7.5 49.5H0.5V42.5" fill="none" stroke="#02d2e3" />
      </svg>
      <span>{children}</span><em aria-hidden="true">→</em>
    </a>
  );
}

export default function Home() {
  useEffect(() => {
    document.documentElement.classList.add("js");
    const veil = document.getElementById("veil");
    const revealTimer = window.setTimeout(() => veil?.classList.add("loaded"), 500);
    const items = document.querySelectorAll<HTMLElement>("[data-in], .cp, [data-reveal]");
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach((item) => revealObserver.observe(item));

    const pins = Array.from(document.querySelectorAll<HTMLElement>(".pin"));
    const updatePins = () => {
      const height = window.innerHeight || 1;
      pins.forEach((pin, index) => {
        const inner = pin.firstElementChild as HTMLElement | null;
        const shade = pin.querySelector<HTMLElement>(".shade");
        const next = pins[index + 1] ?? document.getElementById("tl");
        if (!inner || !shade || !next || window.innerWidth < 640) return;
        const progress = Math.min(1, Math.max(0, 1 - next.getBoundingClientRect().top / height));
        inner.style.transform = `scale(${1 - 0.08 * progress})`;
        shade.style.opacity = String(0.55 * progress);
        inner.style.visibility = progress >= 1 ? "hidden" : "visible";
      });
      const rail = document.querySelector<SVGRectElement>(".rail-fill");
      const timeline = document.getElementById("tl");
      if (rail && timeline) {
        const rect = timeline.getBoundingClientRect();
        const progress = Math.min(1, Math.max(0, (height * 0.55 - rect.top) / Math.max(1, rect.height - height * 0.45)));
        rail.setAttribute("height", String(progress * 100));
      }
    };
    window.addEventListener("scroll", updatePins, { passive: true });
    window.addEventListener("resize", updatePins);
    updatePins();
    return () => {
      window.clearTimeout(revealTimer);
      revealObserver.disconnect();
      window.removeEventListener("scroll", updatePins);
      window.removeEventListener("resize", updatePins);
    };
  }, []);

  function sendContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio contact — ${String(values.get("name") || "New project")}`);
    const body = encodeURIComponent(`Name: ${values.get("name")}\nEmail: ${values.get("email")}\n\n${values.get("message")}`);
    window.location.href = `mailto:itclickmantoky@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <>
      <svg className="svg-defs" aria-hidden="true"><defs><clipPath id="pc" clipPathUnits="objectBoundingBox"><path d="M .02 .001H .98C .99 .001 1 .01 1 .02V .89C 1 .9 .99 .91 .98 .91H .65C .63 .91 .61 .92 .6 .94L .56 .98C .55 .99 .53 1 .52 1H .02C .01 1 0 .99 0 .98V .02C 0 .01 .01 .001 .02 .001Z" /></clipPath></defs></svg>
      <div id="veil" role="status" aria-label="Loading portfolio"><div className="h"><i /></div><p className="up">TOKINIAIN03</p><div className="m"><i /></div></div>

      <div id="stack">
        <div className="pin"><div>
          <section data-hero id="top">
            <div className="scene"><img src="/images/tokiniaina-portrait.png" alt="Portrait of Tokiniaina" id="portrait" /></div>
            <div className="col">
              <header data-in="0">
                <a className="wordmark" href="#top" aria-label="Tokiniaina, home">T<span>.</span></a>
                <nav aria-label="Main navigation"><ul><li><a className="hl" href="#experience">experience</a></li><li><a className="hl" href="#projects">projects</a></li><li><a className="hl" href="#stack-section">stack</a></li><li><a className="hl" href="#contact">contact</a></li></ul></nav>
                <a className="up hl header-link" href="https://github.com/Toky-Andry/portal" target="_blank" rel="noreferrer">[ GitHub → ]</a>
              </header>
              <div className="mid">
                <div className="id">
                  <span className="n up" data-fade="180">fullstack_001</span>
                  <h1 className="disp"><span className="sr">Tokiniaina</span><span className="rv" aria-hidden="true">TOKINIAINA</span></h1>
                  <ul className="meta"><li className="up" data-in="300">Fullstack JavaScript Developer</li><li className="up" data-in="430">Freelance · Remote</li><li className="up" data-in="560">December 2025 — Present</li></ul>
                </div>
                <div className="panels" data-in="700">
                  <div className="br"><b /><b /><b /><b /><p className="eb up">Current role</p><dl className="up"><dt>Fullstack JavaScript</dt><dd>Freelance · Remote</dd><dd>December 2025 — Present</dd></dl></div>
                  <div className="br"><b /><b /><b /><b /><p className="eb up">Core stack</p><dl className="up"><dd>React · Next.js</dd><dd>Node.js · PostgreSQL</dd><dd>Tailwind</dd></dl></div>
                </div>
              </div>
              <div className="act" data-in="900">
                <a className="trail up" href="#projects"><span className="play-icon">↓</span><span><b className="hl">What I’ve built</b><small>scroll to explore</small></span></a>
                <OutlineButton href="https://github.com/Toky-Andry/portal">view GitHub</OutlineButton>
                <div className="soc up"><a className="hl" href="https://github.com/Toky-Andry/portal" target="_blank" rel="noreferrer">github</a><a className="hl" href="https://toky-andry.vercel.app/" target="_blank" rel="noreferrer">portfolio</a></div>
              </div>
            </div>
          </section>
        </div><div className="shade" /></div>

        <div className="pin"><div>
          <section data-season id="experience">
            <div className="map" aria-hidden="true"><img className="map-svg" src="/map.svg" alt="" /></div>
            <div className="scol"><div>
              <h2 className="s disp reveal" data-reveal><span className="sr">02 Experience</span><span>02 — EXPERIENCE</span><br /><span>MY JOURNEY<span style={{color:"#fff"}}>.</span></span></h2>
              <div className="rule" data-rule />
              <p className="intro reveal" data-reveal>Fullstack JavaScript Developer. Freelance · Remote. Designing and building performant, responsive web experiences.</p>
            </div>
            <div className="plate reveal" data-reveal><svg viewBox="0 0 277 78" preserveAspectRatio="none" aria-hidden="true"><path d="M.5 .5H276.5V69L268 77.5H.5Z" fill="#090a0b" stroke="#02d2e3" vectorEffect="non-scaling-stroke"/><path d="M83 0V78" stroke="#02d2e3" vectorEffect="non-scaling-stroke"/></svg>
              <div className="bg"><span className="monogram">02</span><span>EXPERIENCE</span></div>
              <div className="st"><dl><dt>2025</dt><dd>Freelance</dd></dl><dl><dt>2024</dt><dd>Web development</dd></dl><dl><dt>↗</dt><dd>See my journey</dd></dl></div>
            </div></div>
          </section>
        </div><div className="shade" /></div>

        <section className="tl" id="tl">
          <div className="tlw"><h2 className="t disp reveal" data-reveal><span className="sr">My journey</span><span>MY</span><br /><span>JOURNEY<span style={{color:"#fff"}}>.</span></span></h2>
            <div className="rail"><svg viewBox="0 0 16 100" preserveAspectRatio="none" aria-hidden="true"><line x1="8" x2="8" y1="0" y2="100" stroke="var(--rail)" strokeWidth="1" vectorEffect="non-scaling-stroke"/><rect className="rail-fill" x="7.5" width="1" height="100" /></svg><div className="mk" /></div>
            <div id="rows">{experience.map((item, index) => <article className={`row c experience-row experience-${index + 1}`} key={`${item.role}-${item.date}`}>
              <div className="pl">
                <div className="in"><div className="project-art experience-art"><span className="art-tag">EXPERIENCE · {item.year}</span><b>{item.role}</b><small>{item.company}</small><span className="art-mark">{item.year}</span></div></div>
                <svg viewBox="0 0 710.995 462.995" preserveAspectRatio="none" aria-hidden="true"><path d="M13.6168 .497469H697.378C700.858 .497469 704.195 1.38786 706.655 2.97277C709.115 4.55769 710.498 6.70729 710.498 8.94869V411.208C710.498 413.449 709.115 415.599 706.655 417.183C704.195 418.768 700.858 419.659 697.378 419.659H460.249C454.073 419.659 447.976 420.555 442.411 422.281C436.847 424.008 431.958 426.519 428.107 429.63L399.246 452.95C395.559 455.928 390.878 458.333 385.55 459.986C380.223 461.639 374.385 462.497 368.472 462.497H13.6168C10.1373 462.497 6.80038 461.607 4.34003 460.022C1.87968 458.437 .497469 456.288 .497469 454.046V8.94869C.497469 6.70729 1.87968 4.55769 4.34003 2.97277C6.80038 1.38786 10.1373 .497469 13.6168 .497469Z" /></svg>
                <span className="yr disp">{item.year}</span>
              </div>
              <div className="cp"><p className="micro cyan">{item.date}</p><b>{item.role}</b><span className="experience-company">{item.company}</span>{item.description && <p className="experience-description">{item.description}</p>}{item.tech.length > 0 && <div className="experience-tags">{item.tech.map((tag) => <span key={tag}>{tag}</span>)}</div>}</div>
            </article>)}</div>
          </div>
        </section>
      </div>

      <section className="pd projects-section" id="projects">
        <div className="band" />
        <h2 className="p disp"><span className="sr">03 Projects — What I’ve built</span><span>03 — PROJECTS</span><br /><span>WHAT I’VE BUILT<span style={{color:"var(--accent)"}}>.</span></span></h2>
        <div className="projects-showcase">
          {projects.map((project) => <article className={`project-entry project-${project.number}`} key={project.number}>
            <div className="project-visual"><div className="project-visual-inner"><span className="micro">{project.number} / {project.category}</span><b>{project.title}</b><span className="project-visual-mark">↗</span><small>PROJECT · TOKINIAINA</small></div></div>
            <div className="project-copy"><p className="micro cyan">{project.number} — {project.category}</p><h3>{project.title}</h3><p>{project.description}</p><div className="project-tags">{project.tech.map((tag) => <span key={tag}>{tag}</span>)}</div><a className="screenshot-link" href="https://toky-andry.vercel.app/" target="_blank" rel="noreferrer">View screenshots ({project.shots}) <span>↗</span></a></div>
          </article>)}
        </div>
        <div className="projects-more"><span className="micro">04 PROJECTS · MORE WORK ON MY PORTFOLIO</span><OutlineButton href="https://toky-andry.vercel.app/">see more projects (4)</OutlineButton></div>
      </section>

      <section className="stack-section" id="stack-section">
        <div className="section-top"><p className="micro"><span className="cyan">04 /</span> STACK</p><span className="micro section-side">MY ECOSYSTEM</span></div>
        <h2 className="display stack-title">MY<br /><span>ECOSYSTEM.</span></h2>
        <div className="stack-categories">{stack.map((group) => <article className="stack-category" key={group.name}><div className="stack-category-icon">{group.icon}</div><div><h3>{group.name}</h3><p>{group.count}</p><div className="stack-items">{group.items.map((item) => <span key={item}>{item}</span>)}</div></div><span className="stack-arrow">→</span></article>)}</div>
        <div className="stack-lower"><div className="stack-other"><p className="micro cyan">OTHER TOOLS</p><div className="project-tags">{otherTools.map((tool) => <span key={tool}>{tool}</span>)}</div></div><div className="skill-levels"><p className="micro cyan">FRONTEND</p>{frontendLevels.map(([name, level]) => <div className="skill-level" key={name}><div><span>{name}</span><b>{level}%</b></div><div className="skill-track"><i style={{width:`${level}%`}} /></div></div>)}</div></div>
      </section>

      <footer className="ft" id="contact">
        <div className="pn"><div className="footer-grid" /></div>
        <div className="footer-contact-heading"><p className="micro">05 — CONTACT</p><h2 className="disp">LET’S BUILD<br /><span>TOGETHER.</span></h2><p>A project, an idea, a collaboration? My organism is ready to connect with yours.</p></div>
        <div className="contact-content">
          <form className="contact-form" onSubmit={sendContact}>
            <label>Name<input name="name" placeholder="Your name" required /></label>
            <label>Email<input name="email" type="email" placeholder="your@email.com" required /></label>
            <label>Message<textarea name="message" placeholder="Describe your project..." rows={4} required /></label>
            <button className="contact-submit" type="submit">Send message <span>→</span></button>
          </form>
          <div className="contact-details">
            <div className="contact-detail"><p className="micro cyan">DIRECT CONTACT</p><a href="mailto:itclickmantoky@gmail.com">itclickmantoky@gmail.com</a></div>
            <div className="contact-detail"><p className="micro cyan">WHATSAPP</p><a href="https://wa.me/261329320985" target="_blank" rel="noreferrer">+261 32 93 209 85 <span>↗</span></a></div>
            <div className="contact-detail"><p className="micro cyan">SOCIALS</p><div className="social-list"><a href="https://github.com/Toky-Andry/portal" target="_blank" rel="noreferrer">GitHub <span>↗</span></a><span>LinkedIn <i>↗</i></span><span>GitLab <i>↗</i></span><a href="https://wa.me/261329320985" target="_blank" rel="noreferrer">WhatsApp <span>↗</span></a><a href="mailto:itclickmantoky@gmail.com">Email <span>↗</span></a></div></div>
            <div className="availability"><p className="micro cyan">AVAILABILITY</p><p>Open to freelance projects and fullstack opportunities.</p><small>Response time: within 48h.</small></div>
          </div>
        </div>
        <div className="footer-bottom"><a className="brand" href="#top">T<span>.</span></a><p>BUILT WITH CURIOSITY<br />2025 · TOKINIAIN03</p><a className="back-top" href="#top">BACK TO TOP ↑</a><small>© 2025 TOKINIAIN03 — PROJECTS</small></div>
      </footer>
    </>
  );
}
