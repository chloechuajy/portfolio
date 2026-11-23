import React, { useMemo } from 'react';
import {
  ArrowUpRight,
  Award,
  Check,
  Copy,
  Disc3,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Music2,
  Search,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  COMMUNITY,
  EDUCATION,
  EXPERIENCE,
  FAV_SONGS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  WIP_PROJECTS,
} from '../data/portfolio';

const CATEGORIES = ['All', 'Engineering', 'Design', 'Crafts'];

const CATEGORY_PILL = {
  Engineering: 'pill-green',
  Design: 'pill-pink',
  Crafts: 'pill-yellow',
};

const SKILL_PILL_CLASS = {
  green: 'pill-green',
  pink: 'pill-pink',
  yellow: 'pill-yellow',
  brown: 'pill-brown',
};

const BUJO_SYMBOL = {
  'in-progress': '•',
  exploring: '○',
  done: '✓',
};

const INK_SWATCHES = [
  { name: 'Blush Pink', swatch: 'var(--pink-bg)', border: 'var(--pink-border)', role: 'Design & Crafts' },
  { name: 'Matcha Green', swatch: 'var(--green-bg)', border: 'var(--green-border)', role: 'Engineering' },
  { name: 'Butter Yellow', swatch: 'var(--yellow-bg)', border: 'var(--yellow-border)', role: 'Margin Notes' },
  { name: 'Espresso Brown', swatch: 'var(--brown-bg)', border: 'var(--brown-border)', role: 'Ink & Cover' },
];

export default function SpreadContent({
  tabId,
  side,
  archiveCategory,
  setArchiveCategory,
  archiveQuery,
  setArchiveQuery,
  selectedProjectId,
  setSelectedProjectId,
  selectedSongId,
  setSelectedSongId,
  copiedEmail,
  onCopyEmail,
}) {
  const filteredProjects = useMemo(() => {
    const q = archiveQuery.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCat =
        archiveCategory === 'All' || project.category === archiveCategory;
      const matchesQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.subtitle.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        project.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [archiveCategory, archiveQuery]);

  const activeProject =
    PROJECTS.find((p) => p.id === selectedProjectId) ||
    filteredProjects[0] ||
    PROJECTS[0];

  const currentSong =
    FAV_SONGS.find((s) => s.id === selectedSongId) || FAV_SONGS[0];

  // =========================================================================
  // 01 ABOUT
  // =========================================================================
  if (tabId === 'about') {
    if (side === 'left') {
      return (
        <div className="spread-content">
          <span className="about-greeting">hello, welcome to my notebook!</span>
          <h1 className="page-title">{PROFILE.name}</h1>
          <p className="page-subtitle">{PROFILE.tagline}</p>

          <div className="about-bio">
            {PROFILE.bio.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="margin-note-box" style={{ marginTop: 24 }}>
            note: use the color-coded index tabs on the right edge (or ← / → keys)
            to flip through the pages of this notebook.
          </div>

          <p
            className="handwritten"
            style={{
              fontSize: 24,
              color: 'var(--pink-ink)',
              marginTop: 22,
              marginBottom: 0,
            }}
          >
            — {PROFILE.firstName} ✿
          </p>
        </div>
      );
    }

    return (
      <div className="spread-content">
        <aside className="index-card washi-tape" style={{ marginBottom: 24 }}>
          <h2 className="index-card-title">quick index card</h2>
          <ul className="fact-list">
            {PROFILE.quickFacts.map((fact) => (
              <li className="fact-item" key={fact.label}>
                <span className="fact-label">{fact.label}</span>
                <span className="fact-value">{fact.value}</span>
              </li>
            ))}
          </ul>
        </aside>

        <h3 className="section-heading">Ink &amp; Tab Swatches</h3>
        <div className="swatch-grid">
          {INK_SWATCHES.map((s) => (
            <div key={s.name} className="swatch-card">
              <span
                className="swatch-dot"
                style={{
                  backgroundColor: s.swatch,
                  borderColor: s.border,
                }}
              />
              <div>
                <div className="swatch-name">{s.name}</div>
                <div className="swatch-role">{s.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // =========================================================================
  // 02 ARCHIVE
  // =========================================================================
  if (tabId === 'archive') {
    if (side === 'left') {
      return (
        <div className="spread-content">
          <h1 className="page-title">Project Archive</h1>
          <p className="page-subtitle">
            things I&apos;ve coded, designed, and crafted
          </p>

          <div className="archive-controls">
            <div className="filter-row" role="tablist" aria-label="Filter projects">
              {CATEGORIES.map((cat) => {
                const count =
                  cat === 'All'
                    ? PROJECTS.length
                    : PROJECTS.filter((p) => p.category === cat).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    className={`filter-pill ${
                      archiveCategory === cat ? 'is-active' : ''
                    }`}
                    onClick={() => setArchiveCategory(cat)}
                  >
                    {cat}
                    <span style={{ opacity: 0.72, fontSize: 10.5 }}>({count})</span>
                  </button>
                );
              })}
            </div>

            <div className="archive-search">
              <Search size={13} className="archive-search-icon" />
              <input
                type="text"
                placeholder="Search archive..."
                value={archiveQuery}
                onChange={(e) => setArchiveQuery(e.target.value)}
                aria-label="Search project archive"
              />
            </div>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="index-card" style={{ textAlign: 'center', padding: 24 }}>
              <p className="handwritten" style={{ fontSize: 21, margin: 0 }}>
                no notebook entries match &ldquo;{archiveQuery}&rdquo; yet!
              </p>
            </div>
          ) : (
            <div className="archive-index-list">
              {filteredProjects.map((project) => {
                const isSelected = project.id === activeProject?.id;
                return (
                  <button
                    key={project.id}
                    type="button"
                    className={`archive-row-card ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => setSelectedProjectId(project.id)}
                  >
                    <div className="archive-card-top">
                      <span className="archive-index">
                        {project.index} · {project.year}
                      </span>
                      <span
                        className={`page-section-pill ${
                          CATEGORY_PILL[project.category] || 'pill-brown'
                        }`}
                      >
                        {project.category}
                      </span>
                    </div>
                    <h2 className="archive-card-title">{project.title}</h2>
                    <p className="archive-card-subtitle">{project.subtitle}</p>
                    <div className="tag-row" style={{ marginTop: 4 }}>
                      {project.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="tag-chip">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      );
    }

    // Right page: Full Entry Sheet for selected project
    return (
      <div className="spread-content">
        {activeProject && (
          <div className="entry-sheet washi-tape washi-green">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 8,
                marginBottom: 10,
              }}
            >
              <span className="archive-index">{activeProject.index}</span>
              <span
                className={`page-section-pill ${
                  CATEGORY_PILL[activeProject.category] || 'pill-brown'
                }`}
              >
                {activeProject.category}
              </span>
              <span className="archive-index">{activeProject.period}</span>
              <span className="archive-index" style={{ marginLeft: 'auto' }}>
                {activeProject.status}
              </span>
            </div>

            <h2 className="page-title" style={{ fontSize: 28, marginBottom: 4 }}>
              {activeProject.title}
            </h2>
            <p
              style={{
                margin: '0 0 14px',
                fontSize: 13.5,
                color: 'var(--ink-soft)',
              }}
            >
              {activeProject.role} · {activeProject.subtitle}
            </p>

            <p style={{ fontSize: 14, lineHeight: 1.65, margin: '0 0 16px' }}>
              {activeProject.summary}
            </p>

            <h3 className="section-heading">Key Notes &amp; Highlights</h3>
            <ul className="modal-highlights">
              {activeProject.highlights.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>

            <div className="tag-row" style={{ marginBottom: 14 }}>
              {activeProject.tags.map((tag) => (
                <span key={tag} className="tag-chip">
                  {tag}
                </span>
              ))}
            </div>

            {activeProject.links?.length > 0 && (
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {activeProject.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="ink-btn ink-btn-ghost"
                    style={{ padding: '6px 12px', fontSize: 12.5 }}
                  >
                    {link.label} <ArrowUpRight size={13} />
                  </a>
                ))}
              </div>
            )}

            {activeProject.note && (
              <div className="margin-note-box">
                margin note: &ldquo;{activeProject.note}&rdquo;
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // 03 RESUME
  // =========================================================================
  if (tabId === 'resume') {
    if (side === 'left') {
      return (
        <div className="spread-content">
          <h1 className="page-title">Experience</h1>
          <p className="page-subtitle">internships, roles &amp; university</p>

          <h2 className="section-heading">Work Experience</h2>
          <div className="timeline-list">
            {EXPERIENCE.map((item) => (
              <article
                key={item.company}
                className={`timeline-card accent-${item.accent}`}
              >
                <h3 className="timeline-role">{item.role}</h3>
                <div className="timeline-meta">
                  <strong>{item.company}</strong>
                  <span className="timeline-period">{item.period}</span>
                </div>
                <ul className="timeline-bullets">
                  {item.bullets.map((b, idx) => (
                    <li key={idx}>{b}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <h2 className="section-heading">Education</h2>
          <div className="timeline-list" style={{ marginBottom: 0 }}>
            {EDUCATION.map((edu) => (
              <article key={edu.school} className="timeline-card accent-pink">
                <h3 className="timeline-role">{edu.degree}</h3>
                <div className="timeline-meta">
                  <strong>{edu.school}</strong>
                  <span className="timeline-period">{edu.period}</span>
                </div>
                <p
                  style={{
                    margin: 0,
                    fontSize: 13,
                    lineHeight: 1.55,
                    color: 'var(--ink-soft)',
                  }}
                >
                  {edu.details}
                </p>
              </article>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div className="spread-content">
        <h2 className="section-heading">Certifications</h2>
        <ul className="cert-list">
          {CERTIFICATIONS.map((cert) => (
            <li key={cert} className="cert-item">
              <Award
                size={15}
                style={{
                  color: 'var(--green-ink)',
                  flexShrink: 0,
                  marginTop: 2,
                }}
              />
              <span>{cert}</span>
            </li>
          ))}
        </ul>

        <h2 className="section-heading">Toolkit &amp; Skills</h2>
        {SKILL_GROUPS.map((group) => (
          <div key={group.label} className="skill-group">
            <div className="skill-group-label">{group.label}</div>
            <div className="tag-row">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className={`page-section-pill ${
                    SKILL_PILL_CLASS[group.color] || 'pill-brown'
                  }`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}

        <h2 className="section-heading" style={{ marginTop: 22 }}>
          Community Service
        </h2>
        <div className="timeline-list" style={{ marginBottom: 0 }}>
          {COMMUNITY.map((item) => (
            <article key={item.title} className="timeline-card">
              <h3 className="timeline-role" style={{ fontSize: 16 }}>
                {item.title}
              </h3>
              <div className="timeline-meta">
                <span className="timeline-period">{item.period}</span>
              </div>
              <p
                style={{
                  margin: 0,
                  fontSize: 12.8,
                  lineHeight: 1.5,
                  color: 'var(--ink-soft)',
                }}
              >
                {item.summary}
              </p>
            </article>
          ))}
        </div>
      </div>
    );
  }

  // =========================================================================
  // 04 EXTRAS
  // =========================================================================
  if (tabId === 'extras') {
    if (side === 'left') {
      return (
        <div className="spread-content">
          <h1 className="page-title">On My Desk</h1>
          <p className="page-subtitle">projects I&apos;m currently tinkering with</p>

          <div className="bujo-legend">
            <span>• in progress</span>
            <span>○ exploring</span>
            <span>✓ shipped</span>
          </div>

          <div className="wip-list">
            {WIP_PROJECTS.map((item) => (
              <div key={item.id} className="wip-card">
                <div className="wip-top">
                  <div className="wip-title-row">
                    <span className="bujo-symbol">
                      {BUJO_SYMBOL[item.status] || '•'}
                    </span>
                    <span>{item.title}</span>
                  </div>
                  <span className="archive-index">{item.progress}%</span>
                </div>
                <p className="wip-note">{item.note}</p>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${item.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div className="spread-content">
        <h1 className="page-title">Fav Songs</h1>
        <p className="page-subtitle">currently on repeat while coding &amp; crafting</p>

        <div className="playlist-box washi-tape washi-yellow">
          <div className="now-spinning">
            <div className="vinyl-disc" aria-hidden="true" />
            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 10,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  opacity: 0.8,
                }}
              >
                now playing in my head
              </div>
              <div
                style={{
                  fontWeight: 600,
                  fontSize: 14.5,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {currentSong.title} — {currentSong.artist}
              </div>
            </div>
            <Disc3 size={16} style={{ marginLeft: 'auto', opacity: 0.7 }} />
          </div>

          <div className="song-list">
            {FAV_SONGS.map((song, index) => {
              const isSelected = song.id === currentSong.id;
              return (
                <button
                  key={song.id}
                  type="button"
                  className={`song-row ${isSelected ? 'is-selected' : ''}`}
                  onClick={() => setSelectedSongId(song.id)}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      minWidth: 0,
                    }}
                  >
                    <span className="archive-index">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <div className="song-title">{song.title}</div>
                      <div className="song-artist">
                        {song.artist} · {song.mood}
                      </div>
                    </div>
                  </div>
                  <span className="song-duration">{song.duration}</span>
                </button>
              );
            })}
          </div>

          <div className="song-note-bubble">
            <Music2
              size={14}
              style={{
                display: 'inline',
                verticalAlign: 'middle',
                marginRight: 6,
              }}
            />
            &ldquo;{currentSong.note}&rdquo;
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 05 CONTACT
  // =========================================================================
  if (side === 'left') {
    return (
      <div className="spread-content">
        <h1 className="page-title">Say Hello</h1>
        <p className="page-subtitle">
          always happy to chat about internships, design, code, or crochet
        </p>

        <div className="letter-card">
          <h2
            className="handwritten"
            style={{ fontSize: 28, margin: '0 0 12px', color: 'var(--ink)' }}
          >
            dear visitor,
          </h2>
          <p
            style={{
              fontSize: 15,
              lineHeight: 1.75,
              color: 'var(--ink-soft)',
              margin: '0 0 14px',
            }}
          >
            Thanks for flipping all the way to the back of my notebook! Whether
            you&apos;re reaching out about a software or UI/UX internship, a
            creative collaboration, a song recommendation, or handmade crafts —
            I&apos;d love to hear from you.
          </p>
          <p
            className="handwritten"
            style={{ fontSize: 25, margin: '20px 0 0', color: 'var(--pink-ink)' }}
          >
            — {PROFILE.firstName} ✿
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="spread-content">
      <div className="postcard-single washi-tape">
        <div className="stamp-box">
          <span>SG</span>
          <span style={{ fontSize: 15, margin: '2px 0' }}>✿</span>
          <span>POST</span>
        </div>

        <h2 className="section-heading">Find Me Online</h2>

        <div className="contact-link-list">
          <button
            type="button"
            className="contact-link-row"
            onClick={onCopyEmail}
          >
            <span className="contact-link-left">
              <Mail size={16} />
              <span>{PROFILE.email}</span>
            </span>
            <span className="copy-badge">
              {copiedEmail ? (
                <>
                  <Check size={11} style={{ display: 'inline', marginRight: 3 }} />
                  Copied
                </>
              ) : (
                <>
                  <Copy size={11} style={{ display: 'inline', marginRight: 3 }} />
                  Copy
                </>
              )}
            </span>
          </button>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="contact-link-row"
          >
            <span className="contact-link-left">
              <Github size={16} />
              <span>GitHub</span>
            </span>
            <ArrowUpRight size={15} style={{ color: 'var(--ink-faint)' }} />
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="contact-link-row"
          >
            <span className="contact-link-left">
              <Linkedin size={16} />
              <span>LinkedIn</span>
            </span>
            <ArrowUpRight size={15} style={{ color: 'var(--ink-faint)' }} />
          </a>

          {PROFILE.instagram && (
            <a
              href={PROFILE.instagram}
              target="_blank"
              rel="noreferrer"
              className="contact-link-row"
            >
              <span className="contact-link-left">
                <Instagram size={16} />
                <span>@clamstank (crochet)</span>
              </span>
              <ArrowUpRight size={15} style={{ color: 'var(--ink-faint)' }} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
