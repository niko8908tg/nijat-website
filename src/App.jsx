import { useEffect, useState } from "react";
import { books, goals, literatureCategories, posters, profile, projects, quests, researchDetailThesis, reviews, updates } from "./content";
import GlobeCard from "./GlobeCard";
import TravelMap from "./TravelMap";
import TrainingPage from "./TrainingPage";
import BooksPage from "./BooksPage";
import CurlyCursor from "./CurlyCursor";
import PageInspector from "./PageInspector";
import AsciiBackdrop from "./AsciiBackdrop";
import brandLogo from "./assets/nm-logo.png";

const pages = [
  ["home", "Home"],
  ["now", "Now"],
  ["research", "Research"],
  ["projects", "Projects"],
  ["reviews", "Literature Review"],
  ["cv", "CV"],
  ["map", "Map"],
  ["tools", "Tools"],
  ["training", "Training"],
  ["stuff", "Stuff"],
];

const pageIds = new Set([...pages.map(([id]) => id), "posters", "books", "goals"]);

function getPageFromHash() {
  const page = window.location.hash.replace("#/", "");
  return pageIds.has(page) ? page : "home";
}

function Icon({ name }) {
  if (name === "x") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4l14 16M19 4 5 20" /></svg>;
  }
  if (name === "instagram") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="4" />
        <circle cx="12" cy="12" r="3.5" />
        <circle className="icon-fill" cx="17.5" cy="6.8" r="1" />
      </svg>
    );
  }
  if (name === "bookmark") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path className="icon-fill" d="M5 3h14v19l-7-4-7 4V3Z" /></svg>;
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 17a2 2 0 0 1 2 2M5 11a8 8 0 0 1 8 8M5 5a14 14 0 0 1 14 14" />
    </svg>
  );
}

function HomePage({ navigate }) {
  return (
    <section className="home-page page">
      <div className="home-content">
        <div className="home-intro">
          <div className="home-intro-text">
            <h1>{profile.name}</h1>
            <div className="intro-copy">
              <p>
                I’m an electrical engineer interested in power electronics and datacenters. I studied Electrical Engineering at Istanbul Technical University, and along the way I designed PCBs and embedded hardware at Turkish Aerospace, Baykar and the ITU Microelectronics Lab, and worked on FPGA design at Analog Devices.
              </p>
              <p>
                Right now, I&apos;m doing my M.Sc. in Electrical Systems and Data Analytics at University College London on a full-ride merit scholarship. From April 2027, I&apos;ll be a visiting researcher with the Shin Group at the MIT Energy Initiative, working on GPU computing modeling and datacenters for my M.Sc. thesis. Since October 2026, I&apos;ve also been working with Prof. Yukun Hu at the UCL Dynamic Systems Lab on EMC for AI data centres.
              </p>
              <p>
                When I’m not debugging a board or reading about datacenter power, you’ll probably find me swimming, running, playing football, or climbing the trophy road in Clash Royale.
              </p>
            </div>

            <div id="social" className="contact-row">
              <a className="contact-plain-link" href="#social"><Icon name="instagram" /><span>Instagram</span></a>
              <span className="separator">·</span>
              <a className="contact-plain-link" href={`mailto:${profile.email}`}>{profile.email}</a>
              <a href={`mailto:${profile.email}`}>Send a message</a>
            </div>
          </div>
          <AsciiBackdrop />
        </div>

        <section className="home-block updates">
          <p className="section-label">Recently updated</p>
          {updates.map((item) => (
            <button className="update-row" onClick={() => navigate(item.targetPage || "projects")} key={item.title}>
              <strong>{item.title}</strong>
              <span className="dot-line" />
              <time>{item.date}</time>
            </button>
          ))}
          <button className="text-link" onClick={() => navigate("projects")}>All projects &amp; posts →</button>
        </section>

        <div className="home-columns home-block">
          <section className="training" onClick={() => navigate("training")} style={{ cursor: "pointer" }}>
            <p className="section-label">Latest training</p>
            <div className="activity-card">
              <span className="activity-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13.49 5.48c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm-3.6 13.9l1-4.4 2.1 2v6h2v-7.5l-2.1-2 .6-3c1.3 1.5 3.3 2.5 5.5 2.5v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1l-5.2 2.2v4.7h2v-3.4l1.8-.7-1.6 8.1-4.9-1-.4 2 7 1.4z" />
                </svg>
              </span>
              <div>
                <strong>Zone 3 Run <em style={{ fontStyle: "normal", color: "#eab308", fontWeight: 700 }}>Z3</em></strong>
                <p>Mon, Jul 27 · Run · 38m · 6.1km · 472 cal</p>
              </div>
              <span className="activity-arrow" onClick={(e) => { e.stopPropagation(); navigate("training"); }}>→</span>
            </div>
          </section>

          <section className="reading">
            <p className="section-label">2026 reading</p>
            <div className="book-strip">
              {books.map((book) => (
                <article className="book" key={book.title} onClick={() => navigate("books")} style={{ cursor: "pointer" }}>
                  <img src={book.cover} alt="" />
                  <p>{book.title}</p>
                </article>
              ))}
            </div>
            <button className="text-link" onClick={() => navigate("books")}>All books →</button>
          </section>
        </div>

        <section className="home-block goals">
          <p className="section-label">2026 goals</p>
          <div className="goal-list">
            {goals.map((goal) => (
              <span key={goal} onClick={() => navigate("goals")} style={{ cursor: "pointer" }}>
                {goal}
              </span>
            ))}
          </div>
          <button className="muted-link" onClick={() => navigate("goals")}>View all goals →</button>
        </section>

        <section className="home-block quests">
          <p className="section-label">Completed side quests</p>
          <div className="quest-list">
            {quests.map((quest) => (
              <div className="quest" key={quest.title}>
                <span className="check">✓</span>
                <span>{quest.title}</span>
                <time>{quest.date}</time>
              </div>
            ))}
          </div>
        </section>

        <div className="home-block home-globe">
          <p className="globe-current-label">Current Location</p>
          <GlobeCard />
        </div>
      </div>
    </section>
  );
}

function ResearchDetailPage({ detail, onBack }) {
  if (!detail || !detail.sections) return null;
  const { sections } = detail;

  return (
    <section className="page content-section research-detail-page">
      <div style={{ width: "100%", maxWidth: "896px", margin: "0 auto" }}>
        <button
          onClick={onBack}
          style={{
            background: "none",
            border: "none",
            color: "var(--muted)",
            fontSize: "14px",
            cursor: "pointer",
            marginBottom: "32px",
            padding: 0,
            display: "inline-flex",
            alignItems: "center",
            gap: "6px"
          }}
        >
          ← Back to Research
        </button>

        <header className="research-detail-header" style={{ marginBottom: "40px" }}>
          <span className="paper-badge" style={{ color: "#707070", fontSize: "13px", letterSpacing: ".05em", textTransform: "uppercase" }}>
            {detail.type} · {detail.year}
          </span>
          <h1 style={{ fontSize: "32px", fontWeight: "600", color: "#f0f0f0", margin: "12px 0 8px", lineHeight: "1.25" }}>
            {detail.title}
          </h1>
          <h2 style={{ fontSize: "18px", fontWeight: "500", color: "#a0a0a0", margin: "0 0 20px", lineHeight: "1.4" }}>
            {detail.subtitle}
          </h2>
          <div style={{ color: "#a0a0a0", fontSize: "14px", lineHeight: "1.6", display: "flex", flexWrap: "wrap", gap: "24px", borderTop: "1px solid #2a2a2a", borderBottom: "1px solid #2a2a2a", padding: "14px 0" }}>
            <div><strong style={{ color: "#d0d0d0" }}>Location:</strong> {detail.location}</div>
            <div><strong style={{ color: "#d0d0d0" }}>Tools:</strong> {detail.tools}</div>
          </div>
        </header>

        <div className="research-detail-content" style={{ display: "flex", flexDirection: "column", gap: "36px", color: "#b0b0b0", fontSize: "15px", lineHeight: "1.65" }}>
          {sections.problem && (
            <div className="research-detail-section">
              <h3 style={{ fontSize: "20px", fontWeight: "600", color: "#e0e0e0", margin: "0 0 12px", borderBottom: "1px solid #303030", paddingBottom: "8px" }}>
                {sections.problem.title}
              </h3>
              {sections.problem.paragraphs.map((p, i) => (
                <p key={i} style={{ margin: i === 0 ? 0 : "12px 0 0" }}>{p}</p>
              ))}
            </div>
          )}

          {sections.hypothesis && (
            <div className="research-detail-section">
              <h3 style={{ fontSize: "20px", fontWeight: "600", color: "#e0e0e0", margin: "0 0 12px", borderBottom: "1px solid #303030", paddingBottom: "8px" }}>
                {sections.hypothesis.title}
              </h3>
              {sections.hypothesis.paragraphs.map((p, i) => (
                <p key={i} style={{ margin: i === 0 ? 0 : "12px 0 0" }}>{p}</p>
              ))}
              {sections.hypothesis.bulletPoints && (
                <ul style={{ listStyle: "none", padding: 0, margin: "16px 0 0", display: "flex", flexDirection: "column", gap: "10px" }}>
                  {sections.hypothesis.bulletPoints.map((bp, idx) => (
                    <li key={idx} style={{ paddingLeft: "16px", borderLeft: "2px solid #404040", color: "#d0d0d0" }}>
                      {bp}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {sections.architecture && (
            <div className="research-detail-section">
              <h3 style={{ fontSize: "20px", fontWeight: "600", color: "#e0e0e0", margin: "0 0 12px", borderBottom: "1px solid #303030", paddingBottom: "8px" }}>
                {sections.architecture.title}
              </h3>
              <p style={{ margin: "0 0 16px" }}>{sections.architecture.intro}</p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "16px" }}>
                {sections.architecture.items.map((item, idx) => (
                  <li key={idx} style={{ paddingLeft: "16px", borderLeft: "2px solid #404040" }}>
                    <strong style={{ color: "#e0e0e0", display: "block", marginBottom: "4px" }}>
                      {item.heading}
                    </strong>
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {sections.findings && (
            <div className="research-detail-section">
              <h3 style={{ fontSize: "20px", fontWeight: "600", color: "#e0e0e0", margin: "0 0 12px", borderBottom: "1px solid #303030", paddingBottom: "8px" }}>
                {sections.findings.title}
              </h3>
              <p style={{ margin: "0 0 16px" }}>{sections.findings.intro}</p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "16px" }}>
                {sections.findings.items.map((item, idx) => (
                  <li key={idx} style={{ paddingLeft: "16px", borderLeft: "2px solid #404040" }}>
                    <strong style={{ color: "#e0e0e0", display: "block", marginBottom: "4px" }}>
                      {item.heading}
                    </strong>
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {sections.abstract && (
            <div className="research-detail-section">
              <h3 style={{ fontSize: "20px", fontWeight: "600", color: "#e0e0e0", margin: "0 0 12px", borderBottom: "1px solid #303030", paddingBottom: "8px" }}>
                {sections.abstract.title}
              </h3>
              {sections.abstract.paragraphs.map((p, i) => (
                <p key={i} style={{ margin: i === 0 ? 0 : "12px 0 0", fontStyle: "italic", color: "#b0b0b0" }}>{p}</p>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function ResearchPage() {
  const [selectedResearch, setSelectedResearch] = useState(null);

  if (selectedResearch) {
    return <ResearchDetailPage detail={selectedResearch} onBack={() => setSelectedResearch(null)} />;
  }

  return (
    <section className="page content-section research-page">
      <header className="section-heading">
        <h2>Research</h2>
      </header>

      <div className="research-intro-copy">
        <p>
          My research interests sit where power electronics meets computing: datacenters, the GPUs inside them, and the electrical grid they draw from. Every new wave of compute ends up as a power problem, and that is the part I want to understand.
        </p>
        <p>
          During my undergraduate studies at Istanbul Technical University, I focused on power electronics and electronic systems. My thesis was on dynamic equivalent modelling of complex electrical distribution networks, and alongside it I worked with the ITU Microelectronics Lab on high-speed PCB design.
        </p>
        <p>
          Now I&apos;m doing my M.Sc. in Electrical Systems and Data Analytics at University College London, where my main interests are datacenters and power electronics, and I&apos;m working with Prof. Yukun Hu at the UCL Dynamic Systems Lab on electromagnetic compatibility (EMC) for AI data centres, motivated by NVIDIA&apos;s 800 VDC power architecture. I&apos;m also supporting the group&apos;s load prediction and power management project on the modelling side.
        </p>
        <p>
          From April 2027, I&apos;ll join the Shin Group at the MIT Energy Initiative as a visiting researcher for my M.Sc. thesis. I&apos;ll be working with Prof. Sungho Shin on GPU computing and datacenter systems, and with Deep Deka on datacenter power demand and grid impact modeling, with the goal of submitting a research paper. My thesis is titled <em>Assessment of Data Centre Power Transients: From Rack-Level Dynamics to Grid-Level Impacts</em>, with a comparative assessment of UK and US grid requirements.
        </p>
      </div>

      <div className="research-posters-section">
        <header className="section-heading">
          <h2>My Posters</h2>
        </header>

        <div className="poster-grid">
          <article
            className="poster-card"
            onClick={() => setSelectedResearch(researchDetailThesis)}
            style={{ cursor: "pointer" }}
          >
            <div className="poster-art" style={{ "--poster": "#bf4d31", "--arrow-hover": "#606060" }}>
              <span className="poster-num">01</span>
              <strong>Dynamic Equivalent Modelling of Distribution Networks</strong>
              <p className="poster-art-desc">
                Dynamic equivalent models for complex electrical distribution networks, built in MATLAB/Simulink and DIgSILENT PowerFactory.
              </p>
              <span className="poster-card-arrow">↗</span>
            </div>
            <div className="card-meta">
              <span>Undergraduate Thesis</span>
              <time>2026</time>
            </div>
          </article>

          <article className="poster-card">
            <div className="poster-art" style={{ "--poster": "#2d5a43", "--arrow-hover": "#606060" }}>
              <span className="poster-num">02</span>
              <strong>GPU Computing &amp; Datacenters at MIT</strong>
              <p className="poster-art-desc">
                Assessment of data centre power transients, from rack-level dynamics to grid-level impacts. My M.Sc. thesis with the Shin Group at the MIT Energy Initiative.
              </p>
              <span className="poster-card-arrow">↗</span>
            </div>
            <div className="card-meta">
              <span>M.Sc. Thesis (Upcoming)</span>
              <time>2027</time>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function ProjectsPage() {
  return (
    <section className="page content-section projects-section">
      <header className="section-heading">
        <h2>Projects</h2>
        <p style={{ color: "#999999", fontWeight: "300", fontSize: "15px", lineHeight: "1.65", maxWidth: "680px", margin: "14px 0 0" }}>
          A collection of projects I&apos;ve built over the last few years.
        </p>
      </header>
      <div className="project-list">
        {projects.map((project) => (
          <article className="project-row" key={project.title}>
            <span className="project-number">{project.number}</span>
            <div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>
            <div className="project-meta">
              <span>{project.kind}</span>
              <span className="project-year-arrow">
                <time>{project.year}</time>
                <span className="project-arrow">↗</span>
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function PaperDetailPage({ paper, onBack }) {
  if (!paper || !paper.details) return null;
  const { details } = paper;

  return (
    <section className="page content-section paper-detail-page">
      <div style={{ width: "100%", maxWidth: "896px", margin: "0 auto" }}>
        <button
          onClick={onBack}
          style={{
            background: "none",
            border: "none",
            color: "var(--muted)",
            fontSize: "14px",
            cursor: "pointer",
            marginBottom: "32px",
            padding: 0,
            display: "inline-flex",
            alignItems: "center",
            gap: "6px"
          }}
        >
          ← Back to Literature Review
        </button>

        <header className="paper-detail-header" style={{ marginBottom: "40px" }}>
          <span className="paper-badge" style={{ color: "#707070", fontSize: "13px", letterSpacing: ".05em", textTransform: "uppercase" }}>
            {paper.kind} · {paper.year}
          </span>
          <h1 style={{ fontSize: "32px", fontWeight: "600", color: "#f0f0f0", margin: "12px 0 16px", lineHeight: "1.25" }}>
            {paper.title}
          </h1>
          <div style={{ color: "#a0a0a0", fontSize: "14px", lineHeight: "1.6", marginBottom: "20px" }}>
            <p style={{ margin: "0 0 4px" }}><strong>Authors:</strong> {paper.authors}</p>
            <p style={{ margin: 0 }}><strong>Publication:</strong> {paper.publication}</p>
          </div>
          <a
            href={paper.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-inline-link"
            style={{ fontSize: "14px", display: "inline-flex", alignItems: "center", gap: "6px" }}
          >
            Open Source Page ↗
          </a>
        </header>

        <div className="paper-detail-content" style={{ display: "flex", flexDirection: "column", gap: "36px", color: "#b0b0b0", fontSize: "15px", lineHeight: "1.65" }}>
          {details.whyReading && (
            <div className="paper-detail-section">
              <h2 style={{ fontSize: "20px", fontWeight: "600", color: "#e0e0e0", margin: "0 0 12px", borderBottom: "1px solid #303030", paddingBottom: "8px" }}>
                Why am I reading this?
              </h2>
              <p style={{ margin: 0 }}>{details.whyReading}</p>
            </div>
          )}

          {details.concepts && details.concepts.length > 0 && (
            <div className="paper-detail-section">
              <h2 style={{ fontSize: "20px", fontWeight: "600", color: "#e0e0e0", margin: "0 0 16px", borderBottom: "1px solid #303030", paddingBottom: "8px" }}>
                Main Concepts &amp; Takeaways
              </h2>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "16px" }}>
                {details.concepts.map((concept, idx) => (
                  <li key={idx} style={{ paddingLeft: "16px", borderLeft: "2px solid #404040" }}>
                    <strong style={{ color: "#e0e0e0", display: "block", marginBottom: "4px" }}>
                      {concept.heading}
                    </strong>
                    <span>{concept.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {details.connection && (
            <div className="paper-detail-section">
              <h2 style={{ fontSize: "20px", fontWeight: "600", color: "#e0e0e0", margin: "0 0 12px", borderBottom: "1px solid #303030", paddingBottom: "8px" }}>
                Connection to My Work
              </h2>
              <p style={{ margin: 0 }}>{details.connection}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function ReviewsPage() {
  const [selectedPaper, setSelectedPaper] = useState(null);

  if (selectedPaper) {
    return <PaperDetailPage paper={selectedPaper} onBack={() => setSelectedPaper(null)} />;
  }

  return (
    <section className="page content-section reviews-section">
      <header className="section-heading">
        <h2>Literature Review</h2>
        <p style={{ color: "#999999", fontWeight: "300", fontSize: "15px", lineHeight: "1.65", maxWidth: "680px", margin: "14px 0 0" }}>
          My notes on papers, reports and textbooks about datacenter energy, warehouse-scale computing, power electronics and power systems. These are the readings behind my work on datacenters and their impact on the grid.
        </p>
      </header>

      {literatureCategories.map((category) => (
        <div className="literature-category-block" key={category.title}>
          <header className="literature-category-header">
            <h3>{category.title}</h3>
            <p>{category.subtitle}</p>
          </header>
          <div className="literature-paper-list">
            {category.papers.map((item) => (
              <article
                className="literature-paper-row"
                key={item.title}
                onClick={() => item.details && setSelectedPaper(item)}
                style={{ cursor: item.details ? "pointer" : "default" }}
              >
                <span className="literature-bullet">•</span>
                <div>
                  <h3>
                    <span style={{ color: "inherit", textDecoration: "none" }}>
                      {item.title}
                    </span>
                  </h3>
                </div>
                <div className="project-meta" style={{ justifyContent: "flex-end" }}>
                  <span className="project-year-arrow">
                    <time>{item.year}</time>
                    <span
                      className="project-arrow"
                      style={{ textDecoration: "none", cursor: "pointer" }}
                    >
                      ↗
                    </span>
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

function CvPage() {
  return (
    <section className="page cv-page" aria-label="Curriculum Vitae">
      <article className="cv-content">
        <header className="cv-heading">
          <h1>Curriculum Vitae</h1>
          <p>
            Electrical Engineer · M.Sc. in Electrical Systems and Data Analytics at UCL.
          </p>
        </header>

        <section className="cv-section">
          <h2>Research Institutions</h2>
          <div className="cv-item">
            <div className="cv-item-header">
              <h3>Massachusetts Institute of Technology (MIT)</h3>
              <time>Apr 2027 — Sep 2027</time>
            </div>
            <p className="cv-org">Visiting Researcher, MIT Energy Initiative, Shin Group (Upcoming) — Cambridge, MA</p>
            <p>M.Sc. thesis research on GPU computing modeling and datacenters. Thesis: <em>Assessment of Data Centre Power Transients: From Rack-Level Dynamics to Grid-Level Impacts</em>, with a comparative assessment of UK and US grid requirements.</p>
          </div>
          <div className="cv-item">
            <div className="cv-item-header">
              <h3>University College London (UCL)</h3>
              <time>Sep 2026 — Present</time>
            </div>
            <p className="cv-org">M.Sc. in Electrical Systems and Data Analytics (Full Ride Merit Scholarship) — London, United Kingdom</p>
            <p>Awarded a full ride merit scholarship, granted to only the top 300 students. Primary interests: Datacenters, Power Electronics.</p>
          </div>
          <div className="cv-item">
            <div className="cv-item-header">
              <h3>Istanbul Technical University</h3>
              <time>Jun 2021 — Jun 2026</time>
            </div>
            <p className="cv-org">B.Sc. in Electrical Engineering — Istanbul, Türkiye</p>
            <p>GPA: 3.3 · Ranked 7/67 in class. Primary interests: Power Electronics, Electronic Systems.</p>
          </div>
        </section>

        <section className="cv-section">
          <h2>Collaboration Timeline</h2>
          <div className="cv-item">
            <div className="cv-item-header">
              <h3>ITU EHB: Microelec Lab</h3>
              <time>Fall 2024 — Spring 2026</time>
            </div>
          </div>
          <div className="cv-item">
            <div className="cv-item-header">
              <h3>UCL Engineering: Dynamic Systems Lab</h3>
              <time>Summer 2026 — Spring 2027</time>
            </div>
          </div>
          <div className="cv-item">
            <div className="cv-item-header">
              <h3>MIT Energy Initiative: Shin Group</h3>
              <time>Spring 2027 — Summer 2027</time>
            </div>
          </div>
          <div className="cv-item">
            <div className="cv-item-header">
              <h3>MIT Energy Initiative: Data Center Forum</h3>
              <time>Spring 2027 — Summer 2027</time>
            </div>
          </div>
        </section>

        <section className="cv-section">
          <h2>Professional Experience</h2>
          <div className="cv-item">
            <div className="cv-item-header">
              <h3>MIT Energy Initiative — Shin Group</h3>
              <time>Apr 2027 — Sep 2027</time>
            </div>
            <p className="cv-org">Visiting Researcher (Upcoming) — Cambridge, MA</p>
            <p>Joint research with Prof. Sungho Shin on GPU computing and datacenter systems. Collaboration with Deep Deka on data center power demand and grid impact modeling. Targeting a research paper for submission.</p>
          </div>
          <div className="cv-item">
            <div className="cv-item-header">
              <h3>UCL Engineering — Dynamic Systems Lab</h3>
              <time>Oct 2026 — Present</time>
            </div>
            <p className="cv-org">Graduate Researcher — London, United Kingdom</p>
            <p>Working with Prof. Yukun Hu on electromagnetic compatibility (EMC) for AI data centres, as the group extends its research from electric vehicle EMC to data centre EMC. Research motivated by NVIDIA&apos;s 800 VDC power architecture for next-generation AI data centres. Supporting the group&apos;s load prediction and power management project, contributing to system modelling.</p>
          </div>
          <div className="cv-item">
            <div className="cv-item-header">
              <h3>Turkish Aerospace (TUSAŞ)</h3>
              <time>Jul 2026 — Sep 2026</time>
            </div>
            <p className="cv-org">Electrical Design Engineer Intern — Ankara, Türkiye</p>
            <p>Designed a MIL-STD-1553 to Ethernet bridge board using an STM32 microcontroller and HI-3584 transceiver. Implemented TVS protection and EMI filtering to address MIL-STD-461 requirements. Developed schematics and a 4-layer PCB using Altium Designer.</p>
          </div>
          <div className="cv-item">
            <div className="cv-item-header">
              <h3>Baykar Technologies</h3>
              <time>May 2026 — Jul 2026</time>
            </div>
            <p className="cv-org">Electronic System Design Intern — Istanbul, Türkiye</p>
            <p>Designed an STM32F407-based USB-to-UART converter with automatic RS-232/485/422 protocol switching. Developed schematics and PCB layout, optimizing signal integrity.</p>
          </div>
          <div className="cv-item">
            <div className="cv-item-header">
              <h3>ITU Microelectronics Lab</h3>
              <time>Oct 2024 — May 2026</time>
            </div>
            <p className="cv-org">Embedded Systems Assistant (Part-Time) — Istanbul, Türkiye</p>
            <p>Designed a 12-layer PCB integrating FPGA and DDR memory using Mentor Xpedition. Applied layout practices for power supplies, sensing circuits, differential pairs, and length-matched traces.</p>
          </div>
          <div className="cv-item">
            <div className="cv-item-header">
              <h3>Analog Devices</h3>
              <time>Jun 2023 — Aug 2023</time>
            </div>
            <p className="cv-org">Digital Design / FPGA Engineering Intern — Istanbul, Türkiye</p>
            <p>Worked on digital design and FPGA engineering as part of an engineering internship. Built UVM-like verification environments and ran formal protocol checks under strict constraints. Boosted internal prototype operating frequency from 480 MHz to over 800 MHz (a 67% increase).</p>
          </div>
        </section>

        <section className="cv-section">
          <h2>Projects &amp; Thesis</h2>
          <div className="cv-item">
            <div className="cv-item-header">
              <h3>Dynamic Equivalent Modelling of Complex Electrical Distribution Networks</h3>
            </div>
            <p className="cv-org">Undergraduate Thesis</p>
            <p>Developed dynamic equivalent models for complex electrical distribution networks. Used MATLAB/Simulink and DIgSILENT PowerFactory for modelling and analysis.</p>
          </div>
          <div className="cv-item">
            <div className="cv-item-header">
              <h3>RISC-V Architecture Project</h3>
            </div>
            <p>Worked on a RISC-V architecture project as part of undergraduate engineering studies.</p>
          </div>
        </section>

        <section className="cv-section">
          <h2>Technical Skills &amp; Languages</h2>
          <div className="cv-skills-grid">
            <div>
              <h4>PCB &amp; Hardware Design</h4>
              <p>Altium Designer, Mentor Xpedition, STM32, EMI/TVS Protection, Signal Integrity, FPGA &amp; DDR Layout</p>
            </div>
            <div>
              <h4>Power Systems &amp; Digital Design</h4>
              <p>MATLAB/Simulink, DIgSILENT PowerFactory, FPGA Design, UVM-like Verification, RISC-V</p>
            </div>
            <div>
              <h4>Languages</h4>
              <p>Azerbaijani (Native), Turkish (Native / Fluent), English (Fluent)</p>
            </div>
          </div>
        </section>

        <hr />
        <footer>
          <p>© 2026 {profile.name}</p>
          <a href={`mailto:${profile.email}`}>Contact via Email ↗</a>
        </footer>
      </article>
    </section>
  );
}

function NowPage() {
  return (
    <section className="page now-page">
      <article className="now-content">
        <h1>What I&apos;m Doing Now</h1>
        <p>
          <em>
            This is a{" "}
            <a href="https://nownownow.com/about" target="_blank" rel="noreferrer">
              now page
            </a>
            , inspired by Derek Sivers.
          </em>
        </p>
        <p>Currently in: 🇬🇧 London, United Kingdom</p>

        <h3>M.Sc. at UCL</h3>
        <p>
          Most of my time right now goes into my M.Sc. in Electrical Systems and Data Analytics
          at University College London, which I&apos;m doing on a full-ride merit scholarship.
          My main interests here are datacenters and power electronics. Since October, I&apos;ve
          also been working with Prof. Yukun Hu at the UCL Dynamic Systems Lab on EMC for AI
          data centres, inspired by NVIDIA&apos;s 800 VDC architecture, and helping with the
          modelling for the group&apos;s load prediction and power management project.
        </p>

        <h3>Getting Ready for MIT</h3>
        <p>
          In April 2027 I&apos;ll join the Shin Group at the MIT Energy Initiative as a visiting
          researcher for my M.Sc. thesis. I&apos;ll be working on GPU computing and datacenter
          systems with Prof. Sungho Shin, and on datacenter power demand and grid impact modeling
          with Deep Deka. The thesis will assess data centre power transients, from rack-level
          dynamics to grid-level impacts, and compare UK and US grid requirements. Right now
          I&apos;m preparing the background for that work.
        </p>

        <h3>Reading</h3>
        <p>
          Working through papers and reports on datacenter energy use, power provisioning and power
          electronics. Every jump in computing ends up as a question about power, and that&apos;s
          the part I want to understand better.
        </p>

        <h3>Training</h3>
        <p>
          This year, I&apos;m focusing on speed, mobility, endurance, and strength.
          Check out my <a href="#training">Training</a> and{" "}
          <a href="#home">2026 Goals</a>.
        </p>

        <hr />
        <p><em>Last updated: December 2026</em></p>
      </article>
    </section>
  );
}

const stuffLinks = [
  ["books", "Books", "What I’ve been reading"],
  ["tools", "Tools", "Hardware and gear I use daily"],
  ["goals", "2026 Goals", "What I want to accomplish this year"],
];

const goals2026 = [
  "Box for 3+ months",
  "Graduate",
  "Earn a 3.3+ GPA",
  "Get an internship",
  "Earn $2,000+/month",
  "Win a State Scholarship",
  "Choose a good university for my master's",
  "Keep going to the gym",
  "Stick to my routine 60% of the time",
  "Visit one new country",
  "Buy a watch",
  "Finish 5+ books",
  "Finish Deep Work",
  "Remember birthdays",
];

const toolSections = [
  {
    title: "Workstation",
    items: [
      ["iPhone 15", "Everyday phone and camera"],
      ['MacBook Air 13" M2', "Main machine for study and personal work"],
      ["DELL G15", "Work computer"],
    ],
  },
  {
    title: "Technical Stack",
    items: [
      ["Fragment", "Interface structure and layout"],
      ["SvelteKit", "Web application framework"],
      ["THREE.js", "Interactive 3D experiences"],
      ["Vite", "Development and build tooling"],
      ["Altium Designer", "Schematics and PCB layout"],
      ["Mentor Xpedition", "High-speed, multi-layer PCB design"],
      ["MATLAB/Simulink", "Modelling and simulation"],
      ["DIgSILENT PowerFactory", "Power system modelling and analysis"],
      ["STM32", "Embedded hardware and firmware"],
      ["Verilog/SystemVerilog", "FPGA design and verification"],
      ["Python", "Data analysis and research tooling"],
      ["C", "Embedded firmware and device interfaces"],
      ["RISC-V", "Computer architecture"],
    ],
  },
  {
    title: "Running & Training",
    items: [
      ["Altra Running Shoes", "Zero-drop because I want strong calves and it feels natural"],
      ["Adidas Adizero Boston", "Because they feel fast"],
      ["Garmin Fenix 7 Pro", "Love this thing"],
    ],
  },
];

function ToolRow({ name, description }) {
  return (
    <div className={`tool-row${description ? "" : " tool-row--solo"}`}>
      <strong>{name}</strong>
      <span className="tool-dot-line" aria-hidden="true" />
      {description && <span>{description}</span>}
    </div>
  );
}

function ToolsPage({ navigate }) {
  return (
    <section className="page tools-page">
      <div className="tools-content">
        <header className="tools-heading">
          <h1>Tools I Use</h1>
          <p>Hardware, software, and gear that I rely on daily.</p>
        </header>

        <div className="tool-sections">
          {toolSections.map((section) => (
            <section className="tool-section" key={section.title}>
              <h2>{section.title}</h2>
              {section.description && <p>{section.description}</p>}
              <div className="tool-list">
                {section.items.map(([name, description]) => (
                  <ToolRow name={name} description={description} key={name} />
                ))}
              </div>
              {section.link && (
                <button className="tool-photo-link" onClick={() => navigate("posters")} type="button">
                  See my photos →
                </button>
              )}
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}

function StuffPage({ navigate }) {
  return (
    <section className="page stuff-page">
      <div className="stuff-content">
        <header className="stuff-heading">
          <h1>Stuff</h1>
          <p>Other things I’m into.</p>
        </header>

        <div className="stuff-links">
          {stuffLinks.map(([page, title, description]) => (
            <button
              className="stuff-row"
              key={title}
              onClick={() => navigate(page)}
              type="button"
            >
              <strong>{title}</strong>
              <span className="stuff-dot-line" aria-hidden="true" />
              <span>{description}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function GoalsPage() {
  return (
    <section className="page goals-page">
      <div className="goals-content">
        <header className="goals-heading">
          <h1>2026 Goals</h1>
          <p>Study, work, health and life goals for the year</p>
          <p>9/14 completed</p>
        </header>

        <div className="goals-grid">
          {goals2026.map((goal) => {
            const completed = [
              "Finish Deep Work",
              "Win a State Scholarship",
              "Keep going to the gym",
              "Stick to my routine 60% of the time",
              "Visit one new country",
              "Graduate",
              "Earn a 3.3+ GPA",
              "Get an internship",
              "Choose a good university for my master's",
            ].includes(goal);

            return (
              <div
                className={completed ? "goal-cell is-completed" : "goal-cell"}
                key={goal}
              >
                <span>{goal}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function PlaceholderPage({ title }) {
  return (
    <section className="page placeholder-page">
      <p className="section-label">Archive / Coming soon</p>
      <h2>{title}</h2>
      <p>This page is ready for your content.</p>
    </section>
  );
}

export default function App() {
  const [activePage, setActivePage] = useState(getPageFromHash);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => setActivePage(getPageFromHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const navigate = (page) => {
    window.location.hash = `/${page}`;
    setActivePage(page);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  return (
    <div className="site-shell">
      <CurlyCursor />
      <PageInspector pageKey={activePage} />
      <aside className={menuOpen ? "sidebar is-open" : "sidebar"}>
        <button className="mobile-close" onClick={() => setMenuOpen(false)} aria-label="Close menu">Close</button>
        <button className="monogram" onClick={() => navigate("home")} aria-label="Nijat Mahmudov - Go to homepage" type="button">
          <img src={brandLogo} alt="" />
        </button>
        <nav aria-label="Main navigation">
          {pages.map(([id, label]) => {
            const isActive =
              activePage === id ||
              (["books", "goals"].includes(activePage) && id === "stuff") ||
              (activePage === "posters" && id === "research");

            return (
              <button key={id} className={isActive ? "nav-link active" : "nav-link"} onClick={() => navigate(id)}>
                {label}
              </button>
            );
          })}
        </nav>
        <div className="side-note"><span>Selected work</span><span>2024—26</span></div>
      </aside>

      <button className="mobile-menu" onClick={() => setMenuOpen(true)} aria-label="Open menu">Menu</button>
      {menuOpen && <button className="backdrop" aria-label="Close menu" onClick={() => setMenuOpen(false)} />}

      <main>
        {activePage === "home" && <HomePage navigate={navigate} />}
        {activePage === "now" && <NowPage />}
        {activePage === "map" && <TravelMap />}
        {activePage === "training" && <TrainingPage />}
        {activePage === "books" && <BooksPage />}
        {activePage === "goals" && <GoalsPage />}
        {activePage === "tools" && <ToolsPage navigate={navigate} />}
        {activePage === "stuff" && <StuffPage navigate={navigate} />}
        {(activePage === "research" || activePage === "posters") && <ResearchPage />}
        {activePage === "projects" && <ProjectsPage />}
        {activePage === "reviews" && <ReviewsPage />}
        {activePage === "cv" && <CvPage />}
        {!["home", "now", "map", "training", "books", "goals", "tools", "stuff", "research", "posters", "projects", "reviews", "cv"].includes(activePage) && (
          <PlaceholderPage title={pages.find(([id]) => id === activePage)?.[1] ?? "Page"} />
        )}
      </main>
    </div>
  );
}
