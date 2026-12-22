"use client";

const projects = [
  {
    number: "01",
    category: "EXCEL · VBA",
    title: "Enterprise Excel VBA Automation Framework",
    description:
      "A batch-processing framework for 365 daily stock-dump files, combining Dictionary-based lookups, ERP-code validation and master-data mapping to produce consistent, ready-to-use outputs.",
    tags: ["Excel VBA", "Data validation", "Master data", "Batch processing"],
    href: "/365-files-automation.pdf",
    linkLabel: "View project brief",
  },
  {
    number: "02",
    category: "SQL · BUSINESS ANALYTICS",
    title: "Petroleum Sales & Logistics Dashboard",
    description:
      "An end-to-end analytics project built around relational sales and logistics data, with business KPIs for revenue, target achievement, dealer performance, invoices and delivery SLAs.",
    tags: ["SQL", "Excel", "KPI reporting", "Sales analytics"],
    href: "https://github.com/AmitKodshetti/petroleum-sales-dashboard",
    linkLabel: "Explore on GitHub",
  },
  {
    number: "03",
    category: "PRICING · MARKET ANALYSIS",
    title: "Marketplace Pricing Intelligence",
    description:
      "Pricing analysis across 5,000+ marketplace SKUs, using competitor benchmarks, demand signals and market trends to support pricing and margin decisions.",
    tags: ["Pricing analysis", "Excel", "Competitor research", "MIS"],
    href: "https://www.linkedin.com/in/amit-k-b661831b3/",
    linkLabel: "Connect to discuss",
  },
];

const skillGroups = [
  {
    title: "Reporting & analytics",
    skills: ["MIS reporting", "KPI tracking", "Dashboarding", "Business analysis", "Trend analysis"],
  },
  {
    title: "Data tools",
    skills: ["Microsoft Excel", "Excel VBA", "SQL", "Power BI", "Data validation"],
  },
  {
    title: "Business operations",
    skills: ["Performance monitoring", "Pricing analysis", "Master data", "Process improvement", "SLA reporting"],
  },
];

const experience = [
  {
    role: "Deputy Manager – MIS",
    company: "Confidence Petroleum India Ltd.",
    period: "Jan 2026 – Present",
    detail:
      "Driving management reporting, KPI visibility and business-performance analysis. Progressed into the Deputy Manager role from Assistant Manager – MIS.",
    current: true,
  },
  {
    role: "Pricing Analyst",
    company: "Altius Customer Service Pvt. Ltd.",
    period: "Mar 2025 – Sep 2025",
    detail:
      "Supported pricing decisions for 5,000+ Amazon marketplace SKUs through competitor benchmarking, pricing reviews and demand-trend analysis.",
  },
  {
    role: "MIS Executive",
    company: "Haldirams Foods International Pvt. Ltd.",
    period: "Oct 2023 – Mar 2025",
    detail:
      "Prepared operational MIS reports and Excel-based reporting solutions to improve the consistency and usefulness of business information.",
  },
  {
    role: "MIS Executive",
    company: "Age Old Spirits",
    period: "Mar 2022 – Oct 2023",
    detail:
      "Managed operational reporting and distributor-level data analysis to support day-to-day business reviews.",
  },
];

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function Portfolio() {
  return (
    <main id="top">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Amit Kodshettiwar home">
          <span className="brand-mark">AK</span>
          <span>AMIT KODSHETTIWAR</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="header-cta" href="mailto:amitkodshettiwar@gmail.com">
          Let’s talk <Arrow />
        </a>
      </header>

      <section className="hero section-wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> MIS · DATA ANALYTICS · BUSINESS INTELLIGENCE</div>
          <h1>I turn business data into <span>decisions that move businesses forward.</span></h1>
          <p className="hero-subtitle">
            Deputy Manager – MIS | Business Intelligence | Data Analytics. I bring business operations, reporting and analytics together to deliver clarity, performance visibility and actionable insights.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <Arrow /></a>
            <a className="button button-quiet" href="/resume.pdf" target="_blank" rel="noreferrer">View resume <span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero-meta">
            <span><span className="meta-line" /> Based in Nagpur, India</span>
            <span>Open to meaningful opportunities</span>
          </div>
        </div>

        <div className="hero-visual" aria-label="Business intelligence dashboard inspired graphic">
          <div className="visual-topline"><span>BUSINESS INTELLIGENCE</span><span>OVERVIEW / 01</span></div>
          <div className="visual-heading">Clarity from<br />complexity<span>.</span></div>
          <div className="chart-card">
            <div className="chart-label"><span>PERFORMANCE SNAPSHOT</span><span className="chart-period">ANALYTICS</span></div>
            <div className="chart-bars" aria-hidden="true">
              <i style={{height:"34%"}} /><i style={{height:"48%"}} /><i style={{height:"42%"}} /><i style={{height:"66%"}} /><i style={{height:"58%"}} /><i style={{height:"82%"}} /><i style={{height:"72%"}} /><i style={{height:"96%"}} />
            </div>
            <div className="chart-footer"><span>DATA</span><span>INSIGHTS</span><span>ACTION</span></div>
          </div>
          <div className="visual-caption"><span className="caption-mark">✳</span> Turning reporting into better decisions.</div>
          <div className="visual-index">AK / 2026</div>
        </div>
        <div className="hero-scroll"><span /> SCROLL TO EXPLORE</div>
      </section>

      <section className="intro-strip" id="about">
        <div className="section-wrap intro-grid">
          <p className="section-kicker">01 / ABOUT</p>
          <div>
            <h2>Beyond Reports.<br /><span>Into Business Impact.</span></h2>
            <p className="body-copy">
              I work at the intersection of MIS, reporting and business analysis.
              My focus is turning operational data into clear reports, useful dashboards
              and insights that help teams monitor performance and make informed decisions.
              I bring hands-on experience across reporting, pricing analysis, Excel-based
              solutions and business operations.
            </p>
          </div>
          <div className="intro-aside">
            <div className="aside-rule" />
            <p>MY APPROACH</p>
            <strong>Understand the business.<br />Structure the data.<br />Communicate the insight.</strong>
          </div>
        </div>
      </section>

      <section className="section-wrap content-section" id="expertise">
        <div className="section-heading">
          <div><p className="section-kicker">02 / EXPERTISE</p><h2>The Right Data.<br /><span>The Right Perspective.</span></h2></div>
          <p className="heading-note">A practical mix of reporting discipline, analytical thinking and business understanding.</p>
        </div>
        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <article className="skill-card" key={group.title}>
              <span className="card-number">0{index + 1}</span>
              <h3>{group.title}</h3>
              <div className="skill-list">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="experience-section" id="experience">
        <div className="section-wrap content-section">
          <div className="section-heading">
            <div><p className="section-kicker">03 / EXPERIENCE</p><h2>From Managing Data<br /><span>to Driving Decisions.</span></h2></div>
            <p className="heading-note">Growing through roles that connect data, operations and decision-making.</p>
          </div>
          <div className="timeline">
            {experience.map((job, index) => (
              <article className="timeline-item" key={job.company}>
                <div className="timeline-marker">{String(index + 1).padStart(2, "0")}</div>
                <div className="timeline-main">
                  <div className="timeline-title-row"><h3>{job.role}</h3>{job.current && <span className="current-pill">CURRENT ROLE</span>}</div>
                  <p className="company-name">{job.company}</p>
                  {job.current && <div className="promotion-highlight"><span className="promotion-pill">PROMOTED</span><span className="promotion-path">Assistant Manager – MIS <span aria-hidden="true">→</span> Deputy Manager – MIS</span></div>}
                  <p className="job-detail">{job.detail}</p>
                </div>
                <p className="job-period">{job.period}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-wrap content-section" id="projects">
        <div className="section-heading">
          <div><p className="section-kicker">04 / SELECTED WORK</p><h2>Built to Solve<br /><span>Real Business Problems.</span></h2></div>
          <p className="heading-note">A selection of reporting, automation and analysis work.</p>
        </div>
        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-top"><span>{project.number} / 03</span><span className="project-category">{project.category}</span></div>
              <div className="project-art" aria-hidden="true">
                <div className="art-grid"><span /><span /><span /><span /><span /><span /><span /><span /><span /></div>
                <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
                <span className="art-core">{project.number}</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              <a className="project-link" href={project.href} target={project.href.startsWith("/") ? undefined : "_blank"} rel="noreferrer">{project.linkLabel} <Arrow /></a>
            </article>
          ))}
        </div>
      </section>

      <section className="education-section">
        <div className="section-wrap education-row">
          <div><p className="section-kicker">05 / EDUCATION</p><h2>Learning is <span>part of the work.</span></h2></div>
          <div className="education-detail"><span className="education-icon">B.Tech</span><div><h3>Electrical Engineering</h3><p>Dr. Babasaheb Ambedkar Technological University</p><span>CGPA: 8.5 / 10</span></div></div>
        </div>
      </section>

      <section className="contact-section section-wrap" id="contact">
        <p className="section-kicker">06 / CONTACT</p>
        <p className="contact-overline">HAVE A ROLE, PROJECT OR IDEA IN MIND?</p>
        <h2>Let’s Build<br /><span>Something That Matters.</span></h2>
        <a className="contact-email" href="mailto:amitkodshettiwar@gmail.com">amitkodshettiwar@gmail.com <Arrow /></a>
        <div className="contact-links">
          <a href="https://www.linkedin.com/in/amit-k-b661831b3/" target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>
          <a href="https://github.com/AmitKodshetti" target="_blank" rel="noreferrer">GitHub <Arrow /></a>
          <a href="/resume.pdf" target="_blank" rel="noreferrer">Resume <Arrow /></a>
        </div>
      </section>

      <footer className="site-footer section-wrap">
        <a className="brand" href="#top"><span className="brand-mark">AK</span><span>AMIT KODSHETTIWAR</span></a>
        <span>© {new Date().getFullYear()} · Built with purpose.</span>
        <a href="#top">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}
