import React from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Image as ImageIcon } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';

const CATEGORY_PILL = {
  Engineering: 'pill-green',
  Design: 'pill-pink',
  Crafts: 'pill-yellow',
};

export default function CaseStudyView({ project, onClose, onSelectProject }) {
  if (!project) return null;

  const currentIdx = PROJECTS.findIndex((p) => p.id === project.id);
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <div className="case-study-overlay" role="dialog" aria-modal="true" aria-label={`${project.title} case study`}>
      <div className="case-study-shell">
        <header className="case-study-topbar">
          <button type="button" className="case-back-btn" onClick={onClose}>
            <ArrowLeft size={15} />
            Back to notebook
          </button>

          <span className="page-running-title">
            {project.index} · {project.category} · {project.period}
          </span>
        </header>

        <article className="case-study-article">
          {/* Hero Preview Placeholder */}
          <div className={`case-hero-banner thumb-${project.category.toLowerCase()}`}>
            {project.thumbnail ? (
              <img src={project.thumbnail} alt={project.title} />
            ) : (
              <div className="thumb-placeholder-inner">
                <ImageIcon size={24} strokeWidth={1.6} />
                <span className="thumb-placeholder-title">{project.title} — Hero Preview</span>
                <span className="thumb-placeholder-sub">
                  placeholder banner · swap in a screenshot or mockup anytime
                </span>
              </div>
            )}
          </div>

          <div className="case-meta-row">
            <span className={`page-section-pill ${CATEGORY_PILL[project.category] || 'pill-brown'}`}>
              {project.category}
            </span>
            <span className="status-dot-pill">• {project.status}</span>
            <span className="archive-index">{project.role}</span>
            <span className="archive-index">{project.period}</span>
          </div>

          <h1 className="case-title">{project.title}</h1>
          <p className="case-subtitle">{project.subtitle}</p>

          <div className="tag-row" style={{ marginBottom: 28 }}>
            {project.tags.map((tag) => (
              <span key={tag} className="tag-chip">
                {tag}
              </span>
            ))}
          </div>

          {/* Section: TL;DR */}
          <section className="case-section">
            <div className="case-eyebrow">TL;DR</div>
            <p className="case-prose">{project.summary}</p>
          </section>

          {/* Section 01: Problem */}
          <section className="case-section">
            <div className="case-eyebrow">01 · Problem &amp; Context</div>
            <p className="case-prose">
              <em>[Placeholder]</em> Describe the core user pain point, technical constraint, or creative spark that kicked off {project.title}. Why did this matter, and what were you hoping to explore?
            </p>
          </section>

          {/* Section 02: Process & Highlights */}
          <section className="case-section">
            <div className="case-eyebrow">02 · Process &amp; Key Decisions</div>
            <ul className="case-bullet-list">
              {project.highlights.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            <div className="case-media-grid">
              <div className="case-media-slot">
                <ImageIcon size={18} strokeWidth={1.6} />
                <span>Process sketch / wireframe placeholder</span>
              </div>
              <div className="case-media-slot">
                <ImageIcon size={18} strokeWidth={1.6} />
                <span>Final UI / craft photo placeholder</span>
              </div>
            </div>
          </section>

          {/* Section 03: Reflections */}
          <section className="case-section">
            <div className="case-eyebrow">03 · Reflections</div>
            <p className="case-prose">
              {project.note || '[Placeholder] What surprised you while building this, and what would you try differently next time?'}
            </p>
          </section>

          {project.links?.length > 0 && (
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 32 }}>
              {project.links.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="case-link-pill"
                >
                  {link.label} <ArrowUpRight size={14} />
                </a>
              ))}
            </div>
          )}

          {/* Warm Sign-Off + Up Next */}
          <div className="case-signoff">
            <p className="case-thanks">thanks for reading (✿・‿・)ノ゛</p>

            {nextProject && nextProject.id !== project.id && (
              <button
                type="button"
                className="case-upnext-card"
                onClick={() => onSelectProject(nextProject.id)}
              >
                <div>
                  <span className="case-eyebrow" style={{ marginBottom: 2 }}>
                    Up next
                  </span>
                  <div className="case-upnext-title">
                    {nextProject.index} · {nextProject.title}
                  </div>
                  <div className="case-upnext-sub">{nextProject.subtitle}</div>
                </div>
                <ArrowRight size={18} />
              </button>
            )}
          </div>
        </article>
      </div>
    </div>
  );
}
