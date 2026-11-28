"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { achievements, blogs, experience, highlights, profile, projects, skills } from "@/data/portfolio";
import { ScrollAnimations } from "./scroll-animations";
import dpImage from "@/assets/dp.png";
import { AvatarAssistant } from "./avatar-assistant";

const sectionIds = ["home", "work", "logic", "log", "connect"] as const;

export function PortfolioClient() {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const [showDpPreview, setShowDpPreview] = useState(false);
  const dpPreviewTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const filteredBlogs = useMemo(() => {
    return blogs.filter((blog: any) => {
      const target = `${blog.title} ${blog.summary} ${blog.month}`.toLowerCase();
      return target.includes(query.toLowerCase());
    });
  }, [query]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  };

  const smoothTo = (id: (typeof sectionIds)[number]) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const openDpPreview = () => {
    if (dpPreviewTimer.current) {
      clearTimeout(dpPreviewTimer.current);
    }

    setShowDpPreview(true);
    dpPreviewTimer.current = setTimeout(() => {
      setShowDpPreview(false);
      dpPreviewTimer.current = null;
    }, 5000);
  };

  useEffect(() => {
    return () => {
      if (dpPreviewTimer.current) {
        clearTimeout(dpPreviewTimer.current);
      }
    };
  }, []);

  return (
    <>
      <ScrollAnimations />
      <AvatarAssistant />
      <header className="top-nav glass">
        <div className="top-brand">
          <button className="top-avatar-button" onClick={openDpPreview} aria-label="Open profile photo preview">
            <Image
              src={dpImage}
              alt="Atharv Mishra profile photo"
              width={42}
              height={42}
              className="top-avatar"
              priority
            />
          </button>
          <button className="logo" onClick={() => smoothTo("home")}>ATHARV.M</button>
        </div>
        <nav>
          {sectionIds.map((id) => (
            <button key={id} onClick={() => smoothTo(id)}>
              {id.toUpperCase()}
            </button>
          ))}
        </nav>
        <a className="resume-btn" href="https://drive.google.com/file/d/1Wml1-jkpPPahhBH4-mzsDwyBzBvPkzlD/view?usp=sharing" target="_blank" rel="noreferrer">
          Resume.exe
        </a>
      </header>

      {showDpPreview && (
        <div className="dp-preview-overlay" onClick={() => setShowDpPreview(false)}>
          <div className="dp-preview-modal" onClick={(e) => e.stopPropagation()}>
            <Image
              src={dpImage}
              alt="Atharv Mishra large profile preview"
              width={420}
              height={420}
              className="dp-preview-image"
            />
          </div>
        </div>
      )}

      <main>
        <section id="home" className="hero section" data-parallax="0.12">
          <h1>
            SOFTWARE <span>DEV.</span>
          </h1>
          <p className="muted max-2xl">{profile.tagline}</p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={() => smoothTo("work")}>START_PROJECT</button>
            <button className="btn-ghost" onClick={() => smoothTo("log")}>VIEW_LOGS</button>
          </div>
        </section>

        <section id="work" className="section" data-reveal>
          <div className="section-head">
            <h2>PROJECTS</h2>
            <p className="mono muted">HANDCRAFTED DIGITAL ARTIFACTS</p>
          </div>
          <div className="project-grid">
            {projects.map((project: any) => (
              <article className="card glass" key={project.title} data-reveal>
                <p className="mono accent">{project.domain}</p>
                <h3>{project.title}</h3>
                <p className="muted">{project.description}</p>
                <div className="tag-wrap">
                  {project.technologies.map((tech: any) => (
                    <span className="tag" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-2 mt-2">
                  {project.link && <a href={project.link} target="_blank" rel="noreferrer" className="link-btn">GITHUB ↗</a>}
                  {project.liveLink && (
                    <a href={project.liveLink} target="_blank" rel="noreferrer" className="link-btn">
                      LIVE ↗
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="logic" className="section" data-reveal>
          <div className="section-head">
            <h2>LOGIC_PATH</h2>
            <p className="muted">Professional experience timeline and impact snapshots.</p>
          </div>
          <div className="timeline">
            {experience.map((item: any) => (
              <article className="timeline-item glass" key={item.company}>
                <p className="mono accent">{item.duration}</p>
                <h3>{item.company}</h3>
                <p className="mono muted">{item.role} · {item.location}</p>
                <ul>
                  {item.points.map((point: any) => (
                    <li key={point}>[+] {point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="skills glass">
            <h3>SYSTEM_CAPABILITIES</h3>
            <div className="skill-cols">
              <SkillColumn title="LANGUAGES" list={skills.languages} />
              <SkillColumn title="WEB+DB" list={skills.webAndDatabases} />
              <SkillColumn title="NETWORK" list={skills.networking} />
              <SkillColumn title="CLOUD+TOOLS" list={[...skills.cloudInfra, ...skills.tools]} />
            </div>
          </div>
        </section>

        <section className="section" data-reveal>
          <div className="section-head">
            <h2>UNLOCKS</h2>
            <p className="mono muted">AWARDS · HACKATHONS · OPEN SOURCE</p>
          </div>
          <div className="achievements">
            {achievements.map((a) => (
              <div className="achievement-card glass" key={a.id}>
                <span className="achievement-id mono">{a.id}</span>
                <div className="achievement-body">
                  <p className="mono accent">{a.label}</p>
                  <h3>{a.title}</h3>
                  <p className="muted">{a.description}</p>
                  <div className="achievement-meta-row">
                    {a.meta && <span className="achievement-meta mono">{a.meta}</span>}
                    {a.link && (
                      <a href={a.link} target="_blank" rel="noreferrer" className="achievement-paper-btn mono">
                        READ_PAPER ↗
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section" data-reveal>
          <div className="section-head">
            <h2>HIGHLIGHTS</h2>
            <p className="mono muted">FIELD NOTES · ENGINEERING INTERESTS</p>
          </div>
          <div className="project-grid">
            {highlights.map((highlight) => (
              <article className="card glass" key={highlight.title}>
                <p className="mono accent">{highlight.label}</p>
                <h3>{highlight.title}</h3>
                <p className="muted">{highlight.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="log" className="section" data-reveal>
          <div className="section-head">
            <h2>LOG_SCREEN</h2>
            <p className="mono muted">Featured technical writing.</p>
          </div>
          <div className="log-search glass">
            <span className="mono accent">&gt;</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="search_logs --query='go | ai | performance'"
              aria-label="Search blogs"
            />
          </div>
          <div className="blogs">
            {filteredBlogs.map((blog: any) => (
              <article className="blog-item" key={blog.title}>
                <p className="mono accent">{blog.month}</p>
                <h3>{blog.title}</h3>
                <p className="muted">{blog.summary}</p>
                <a href={blog.link} target="_blank" rel="noreferrer">
                  {blog.readTime} · Read ↗
                </a>
              </article>
            ))}
            {filteredBlogs.length === 0 ? <p className="muted">No logs found.</p> : null}
          </div>
        </section>

        <section id="connect" className="section connect glass" data-reveal data-parallax="-0.08">
          <h2>CONNECT</h2>
          <p className="muted">{profile.education}</p>
          <div className="contact-grid">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={profile.links.github} target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href={profile.links.leetcode} target="_blank" rel="noreferrer">LeetCode ↗</a>
            <a href={profile.links.medium} target="_blank" rel="noreferrer">Medium ↗</a>
          </div>
          <button className="btn-primary" onClick={copyEmail}>
            {copied ? "COPIED_EMAIL" : "COPY_EMAIL"}
          </button>
        </section>
      </main>
    </>
  );
}

function SkillColumn({ title, list }: { title: string; list: string[] }) {
  return (
    <div>
      <p className="mono accent">{title}</p>
      <div className="tag-wrap">
        {list.map((s) => (
          <span className="tag" key={s}>
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}
