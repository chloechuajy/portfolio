import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Camera,
  Check,
  Copy,
  Disc3,
  FastForward,
  Github,
  Image as ImageIcon,
  Instagram,
  Linkedin,
  Mail,
  Music2,
  Pause,
  Play,
  Rewind,
  Search,
} from 'lucide-react';
import {
  ABOUT_PHOTO,
  CERTIFICATIONS,
  COMMUNITY,
  EDUCATION,
  EXPERIENCE,
  FAV_SONGS,
  NOTE_CARDS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  WIP_PROJECTS,
  WORK_ENTRIES,
} from '../data/portfolio';

const CATEGORIES = ['All', 'AI & Tech', 'Design'];

const CATEGORY_PILL = {
  'AI & Tech': 'pill-green',
  Design: 'pill-pink',
};

const THUMB_CLASS = {
  'AI & Tech': 'thumb-engineering',
  Design: 'thumb-design',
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

function renderHighlightedText(text) {
  const parts = String(text).split(/(==[^=]+==)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('==') && part.endsWith('==')) {
      return (
        <span key={idx} className="work-kw">
          {part.slice(2, -2)}
        </span>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function SelflessMusicCard() {
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <div className="music-player-card">
      <div className="music-cover-wrap">
        <img
          src="/assets/strokes-abnormal.jpg"
          alt="The New Abnormal — The Strokes"
          className="music-cover-art"
          draggable={false}
        />
      </div>

      <div className="music-title-row">
        <div className="music-meta">
          <div className="music-song-title">Selfless</div>
          <div className="music-song-artist">The Strokes</div>
        </div>
        <div
          className={`music-wave-bars ${isPlaying ? 'is-playing' : ''}`}
          aria-hidden="true"
        >
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>

      <div className="music-scrubber">
        <div className="music-progress-track">
          <div className="music-progress-fill" />
        </div>
        <div className="music-time-row">
          <span>1:03</span>
          <span>-2:39</span>
        </div>
      </div>

      <div className="music-controls">
        <button
          type="button"
          className="music-ctrl-btn"
          aria-label="Rewind"
          onClick={() => setIsPlaying(true)}
        >
          <Rewind size={15} fill="currentColor" />
        </button>
        <button
          type="button"
          className="music-ctrl-btn music-ctrl-main"
          aria-label={isPlaying ? 'Pause' : 'Play'}
          onClick={() => setIsPlaying((prev) => !prev)}
        >
          {isPlaying ? (
            <Pause size={17} fill="currentColor" />
          ) : (
            <Play size={17} fill="currentColor" />
          )}
        </button>
        <button
          type="button"
          className="music-ctrl-btn"
          aria-label="Fast forward"
          onClick={() => setIsPlaying(true)}
        >
          <FastForward size={15} fill="currentColor" />
        </button>
      </div>
    </div>
  );
}

function PageTwoAboutRight({ todos, onToggleTodo }) {
  const pageRef = useRef(null);
  const [items, setItems] = useState({
    hangyodon: { x: 320, y: 8, z: 9 },
    sticky: { x: 248, y: 488, z: 10 },
  });
  const [draggingKey, setDraggingKey] = useState(null);
  const dragRef = useRef(null);

  const handleDragDown = (e, key) => {
    e.stopPropagation();
    const maxZ = Math.max(items.hangyodon.z, items.sticky.z, 9);
    setItems((prev) => ({
      ...prev,
      [key]: { ...prev[key], z: maxZ + 1 },
    }));
    setDraggingKey(key);
    dragRef.current = {
      key,
      startX: e.clientX,
      startY: e.clientY,
      origX: items[key].x,
      origY: items[key].y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleDragMove = (e) => {
    const drag = dragRef.current;
    if (!drag) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    const bounds = pageRef.current?.getBoundingClientRect();
    const scrollBox = pageRef.current?.parentElement;
    const availW = bounds ? bounds.width : 440;
    const availH = Math.max(
      bounds ? bounds.height : 560,
      scrollBox ? scrollBox.clientHeight - 24 : 560
    );
    const maxX = Math.max(220, availW - 100);
    const maxY = Math.max(480, availH - 70);

    setItems((prev) => ({
      ...prev,
      [drag.key]: {
        ...prev[drag.key],
        x: Math.max(-14, Math.min(maxX, drag.origX + dx)),
        y: Math.max(-14, Math.min(maxY, drag.origY + dy)),
      },
    }));
  };

  const handleDragUp = (e) => {
    if (!dragRef.current) return;
    dragRef.current = null;
    setDraggingKey(null);
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <div className="spread-content page2-about-right" ref={pageRef}>
      {/* Top: Interactive Ruled To-Do Index Card */}
      <div className="todo-index-card page2-todo-top">
        <div className="todo-card-header">to do:</div>
        <ul className="todo-list">
          {todos.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                className={`todo-item-btn ${item.done ? 'is-done' : ''}`}
                onClick={() => onToggleTodo(item.id)}
                aria-pressed={item.done}
              >
                <span className="todo-checkbox" aria-hidden="true">
                  {item.done && <Check size={11} strokeWidth={3} />}
                </span>
                <span className="todo-text">{item.text}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom: Bigger Paperclipped Stacked Logo Frames (left) + Overlapping Selfless Music Card (right) */}
      <div className="page2-bottom-overlap">
        <div className="logo-clip-section">
          <div className="paperclip-stack" tabIndex={0}>
            {/* Metallic Star Paperclip holding both frames together */}
            <svg
              width="46"
              height="66"
              viewBox="0 0 46 66"
              className="star-paperclip-svg"
              aria-hidden="true"
            >
              <path
                d="M23 4 L27.5 14 L38.5 15.2 L30.2 22.8 L32.4 33.6 L23 28.2 L13.6 33.6 L15.8 22.8 L7.5 15.2 L18.5 14 Z"
                fill="none"
                stroke="#9a8d82"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              <path
                d="M17 29 L17 54 C17 60 29 60 29 54 L29 27"
                fill="none"
                stroke="#9a8d82"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>

            {/* Back tilted frame: Parents' bedframe (pops to front on hover!) */}
            <figure className="stacked-frame stacked-frame-back">
              <div className="bedframe-photo-frame">
                <img
                  src="/assets/bedframe.jpg"
                  alt="My parents' swirl metal bedframe"
                  draggable={false}
                />
              </div>
            </figure>

            {/* Front tilted frame: Chloe's swirl logo */}
            <div className="stacked-frame stacked-frame-front">
              <img
                src="/assets/chloe-logo.png"
                alt="Chloe Chua swirl logo"
                className="stacked-logo-img"
                draggable={false}
              />
            </div>
          </div>

          <p className="logo-origin-typed logo-clip-caption">
            this logo is inspired by my parents&apos; bedframe that I played
            with all the time as a kid!
          </p>
        </div>

        {/* Music Player Card overlapping bottom-right of to-do card */}
        <div className="page2-music-overlap">
          <SelflessMusicCard />
        </div>
      </div>

      {/* Bigger, Draggable Hangyodon Sticker on Page 2 */}
      <div
        role="button"
        tabIndex={0}
        aria-label="Drag Hangyodon sticker"
        className={`page2-hangyodon-draggable ${
          draggingKey === 'hangyodon' ? 'is-dragging' : ''
        }`}
        style={{
          left: `${items.hangyodon.x}px`,
          top: `${items.hangyodon.y}px`,
          zIndex: items.hangyodon.z,
        }}
        onPointerDown={(e) => handleDragDown(e, 'hangyodon')}
        onPointerMove={handleDragMove}
        onPointerUp={handleDragUp}
        onPointerCancel={handleDragUp}
      >
        <img
          src="/assets/hangyodon-sticker.png"
          alt="Hangyodon sticker"
          draggable={false}
        />
      </div>

      {/* Movable Yellow Sticky Note on Page 2 */}
      <div
        role="button"
        tabIndex={0}
        aria-label="Drag yellow sticky note: use the tabs or arrow keys to flip!"
        className={`yellow-sticky-note yellow-sticky-compact page1-draggable ${
          draggingKey === 'sticky' ? 'is-dragging' : ''
        }`}
        style={{
          left: `${items.sticky.x}px`,
          top: `${items.sticky.y}px`,
          zIndex: items.sticky.z,
        }}
        onPointerDown={(e) => handleDragDown(e, 'sticky')}
        onPointerMove={handleDragMove}
        onPointerUp={handleDragUp}
        onPointerCancel={handleDragUp}
      >
        <p>use the tabs or arrow keys to flip!</p>
      </div>
    </div>
  );
}

function PageOneAboutLeft() {
  return (
    <div className="spread-content page1-scrapbook">
      {/* 1. Centered, bigger Korea Polaroid at the top */}
      <div className="page1-polaroid-top">
        <figure className="instax-polaroid page1-polaroid-hero">
          <img
            src="/assets/grid-washi.png"
            alt=""
            aria-hidden="true"
            className="instax-washi-img"
            draggable={false}
          />
          <div className="instax-window">
            {ABOUT_PHOTO.photoUrl ? (
              <img src={ABOUT_PHOTO.photoUrl} alt={ABOUT_PHOTO.caption} />
            ) : (
              <div className="polaroid-placeholder">
                <Camera size={22} strokeWidth={1.5} />
                <span>korea photo here ✿</span>
              </div>
            )}
          </div>
          <figcaption className="instax-caption">
            {ABOUT_PHOTO.caption}
          </figcaption>
        </figure>
      </div>

      {/* 2. Centered, bigger handwritten "hi, i'm chloe!" BELOW the Polaroid */}
      <div className="page1-hi-header page1-hi-centered">
        <img
          src="/assets/hi-im-chloe.png"
          alt="hi, i'm chloe!"
          className="page1-hi-img page1-hi-below"
          draggable={false}
        />
      </div>

      {/* 3. Typed intro text */}
      <div className="about-bio page1-typed-bio">
        {PROFILE.bio.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>

      {/* 4. Cursive sign-off */}
      <div className="about-signoff" aria-label="Signed Chloe">
        <span className="signoff-dash">—</span>
        <span className="signoff-cursive-crop">
          <img src="/figma/logo-chloe.png" alt="chloe" draggable={false} />
        </span>
      </div>
    </div>
  );
}

function PageThreeWorkLeft({ activeWork, setSelectedWorkId }) {
  const pageRef = useRef(null);
  const [items, setItems] = useState({
    sticky: { x: 18, y: 416, z: 22 },
    smiski: { x: 242, y: 392, z: 23 },
  });
  const [draggingKey, setDraggingKey] = useState(null);
  const dragRef = useRef(null);
  const topZRef = useRef(26);

  const handleDragDown = (e, key) => {
    e.preventDefault();
    e.stopPropagation();
    topZRef.current += 1;
    const nextZ = topZRef.current;
    setDraggingKey(key);
    setItems((prev) => ({
      ...prev,
      [key]: { ...prev[key], z: nextZ },
    }));
    dragRef.current = {
      key,
      startX: e.clientX,
      startY: e.clientY,
      origX: items[key].x,
      origY: items[key].y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleDragMove = (e) => {
    const drag = dragRef.current;
    if (!drag) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    const bounds = pageRef.current?.getBoundingClientRect();
    const scrollBox = pageRef.current?.parentElement;
    const availW = bounds ? bounds.width : 440;
    const availH = Math.max(
      bounds ? bounds.height : 560,
      scrollBox ? scrollBox.clientHeight - 24 : 560
    );
    const maxX = Math.max(220, availW - 100);
    const maxY = Math.max(460, availH - 70);

    setItems((prev) => ({
      ...prev,
      [drag.key]: {
        ...prev[drag.key],
        x: Math.max(-14, Math.min(maxX, drag.origX + dx)),
        y: Math.max(-14, Math.min(maxY, drag.origY + dy)),
      },
    }));
  };

  const handleDragUp = (e) => {
    if (!dragRef.current) return;
    dragRef.current = null;
    setDraggingKey(null);
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <div className="spread-content work-index-page" ref={pageRef}>
      <div className="work-handwritten-heading">
        <img
          src="/assets/experience-title.png"
          alt="Experience"
          className="work-experience-title-img"
          draggable={false}
        />
      </div>
      <p className="page-subtitle work-page-subtitle">
        internships, industry experience &amp; field notes
      </p>

      <div className="archive-index-list work-index-list">
        {WORK_ENTRIES.map((entry) => {
          const isSelected = entry.id === activeWork?.id;
          return (
            <button
              key={entry.id}
              type="button"
              className={`archive-row-card work-row-card ${
                entry.comingSoon ? 'work-card-coming-soon' : ''
              } ${isSelected ? 'is-selected' : ''}`}
              onClick={() => setSelectedWorkId(entry.id)}
            >
              <div className="work-card-top">
                <span className="archive-index">{entry.index}</span>
                <span className="status-dot-pill">
                  {entry.comingSoon ? '○' : '•'} {entry.status}
                </span>
                <span
                  className={`page-section-pill ${
                    entry.comingSoon ? 'pill-yellow' : 'pill-green'
                  }`}
                  style={{ marginLeft: 'auto' }}
                >
                  {entry.comingSoon ? 'Future' : entry.category}
                </span>
              </div>

              <div className="work-card-title-row">
                {entry.logo && (
                  <img
                    src={entry.logo}
                    alt=""
                    aria-hidden="true"
                    className="work-card-logo"
                    draggable={false}
                  />
                )}
                <div className="work-card-title-text">
                  <h2 className="archive-card-title">{entry.company}</h2>
                  <p className="archive-card-subtitle">
                    {entry.role} · {entry.period}
                  </p>
                </div>
              </div>

              {!entry.comingSoon && entry.tags.length > 0 && (
                <div className="work-card-mini-tags">
                  {entry.tags.slice(0, 4).map((tag) => (
                    <span key={tag} className="tag-chip work-mini-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Draggable Pink Sticky Note: note to self */}
      <div
        role="button"
        tabIndex={0}
        aria-label="Drag sticky note: note to self: find another internship before graduating"
        className={`yellow-sticky-note work-left-sticky page1-draggable ${
          draggingKey === 'sticky' ? 'is-dragging' : ''
        }`}
        style={{
          left: `${items.sticky.x}px`,
          top: `${items.sticky.y}px`,
          zIndex: items.sticky.z,
        }}
        onPointerDown={(e) => handleDragDown(e, 'sticky')}
        onPointerMove={handleDragMove}
        onPointerUp={handleDragUp}
        onPointerCancel={handleDragUp}
      >
        <p>note to self: find another internship before graduating 🙏</p>
      </div>

      {/* Draggable Smiski Laptop Sticker */}
      <div
        role="button"
        tabIndex={0}
        aria-label="Drag Smiski laptop sticker"
        className={`work-smiski-draggable ${
          draggingKey === 'smiski' ? 'is-dragging' : ''
        }`}
        style={{
          left: `${items.smiski.x}px`,
          top: `${items.smiski.y}px`,
          zIndex: items.smiski.z,
        }}
        onPointerDown={(e) => handleDragDown(e, 'smiski')}
        onPointerMove={handleDragMove}
        onPointerUp={handleDragUp}
        onPointerCancel={handleDragUp}
      >
        <img
          src="/assets/smiski-laptop.png"
          alt="Smiski working on a laptop sticker"
          draggable={false}
        />
      </div>
    </div>
  );
}

export default function SpreadContent({
  tabId,
  side,
  archiveCategory,
  setArchiveCategory,
  archiveQuery,
  setArchiveQuery,
  selectedProjectId,
  setSelectedProjectId,
  selectedWorkId,
  setSelectedWorkId,
  onOpenCaseStudy,
  selectedSongId,
  setSelectedSongId,
  todos,
  onToggleTodo,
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

  const activeWork =
    WORK_ENTRIES.find((w) => w.id === selectedWorkId) || WORK_ENTRIES[0];

  const currentSong =
    FAV_SONGS.find((s) => s.id === selectedSongId) || FAV_SONGS[0];

  // =========================================================================
  // 01 ABOUT
  // =========================================================================
  if (tabId === 'about') {
    if (side === 'left') {
      return <PageOneAboutLeft />;
    }

    return <PageTwoAboutRight todos={todos} onToggleTodo={onToggleTodo} />;
  }

  // =========================================================================
  // PLAY (PROJECT ARCHIVE)
  // =========================================================================
  if (tabId === 'play') {
    if (side === 'left') {
      return (
        <div className="spread-content">
          <div className="work-handwritten-heading">
            <img
              src="/assets/projects-title.png"
              alt="Projects"
              className="projects-title-img"
              draggable={false}
            />
          </div>
          <p className="page-subtitle work-page-subtitle">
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
                const thumbTone = THUMB_CLASS[project.category] || 'thumb-engineering';
                return (
                  <button
                    key={project.id}
                    type="button"
                    className={`archive-row-card ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => setSelectedProjectId(project.id)}
                  >
                    <div className="archive-row-layout">
                      {/* Visual thumbnail / logo */}
                      <div
                        className={`archive-mini-thumb ${
                          project.isLogoThumbnail ? 'is-logo-thumb' : thumbTone
                        }`}
                        aria-hidden="true"
                      >
                        {project.thumbnail ? (
                          <img src={project.thumbnail} alt="" draggable={false} />
                        ) : (
                          <>
                            <ImageIcon size={16} strokeWidth={1.6} />
                            <span>{project.index}</span>
                          </>
                        )}
                      </div>

                      <div className="archive-row-body">
                        <div className="archive-card-top">
                          <span className="archive-index">{project.index}</span>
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
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      );
    }

    // Right page: Full Entry Sheet for selected project + Read Case Study CTA
    const activeThumbTone = activeProject
      ? THUMB_CLASS[activeProject.category] || 'thumb-engineering'
      : 'thumb-engineering';

    const bannerSrc = activeProject?.banner || activeProject?.thumbnail;
    const isLogoBanner =
      activeProject?.isLogoBanner !== undefined
        ? activeProject.isLogoBanner
        : activeProject?.isLogoThumbnail;

    return (
      <div className="spread-content">
        {activeProject && (
          <div className="entry-sheet washi-tape washi-green project-entry-sheet">
            {/* Preview Banner */}
            <div
              className={`entry-preview-banner project-preview-banner ${
                activeProject.id === 'ntu-stars' ? 'is-stars-banner' : ''
              } ${
                activeProject.bannerPair
                  ? 'is-pair-banner'
                  : isLogoBanner
                  ? 'is-logo-thumb'
                  : activeThumbTone
              }`}
            >
              {activeProject.bannerPair ? (
                <div className="project-banner-pair">
                  {activeProject.bannerPair.map((src, idx) => (
                    <img
                      key={idx}
                      src={src}
                      alt={activeProject.title}
                      draggable={false}
                    />
                  ))}
                </div>
              ) : bannerSrc ? (
                <img
                  src={bannerSrc}
                  alt={activeProject.title}
                  draggable={false}
                />
              ) : (
                <div className="thumb-placeholder-inner">
                  <ImageIcon size={20} strokeWidth={1.6} />
                  <span>{activeProject.title} — preview placeholder</span>
                </div>
              )}
            </div>

            <div className="project-sheet-meta">
              <span className="archive-index">{activeProject.index}</span>
              <span
                className={`page-section-pill ${
                  CATEGORY_PILL[activeProject.category] || 'pill-brown'
                }`}
              >
                {activeProject.category}
              </span>
              <span className="archive-index" style={{ marginLeft: 'auto' }}>
                {activeProject.period}
              </span>
            </div>

            <h2 className="page-title project-sheet-title">
              {activeProject.title}
            </h2>
            <p className="project-sheet-role">
              {activeProject.role} · {activeProject.subtitle}
            </p>

            <p className="project-sheet-summary">{activeProject.summary}</p>

            <h3 className="section-heading project-sheet-heading">
              Key Notes &amp; Highlights
            </h3>
            <ul className="modal-highlights project-sheet-highlights">
              {activeProject.highlights.slice(0, 3).map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>

            <div className="tag-row project-sheet-tags">
              {activeProject.tags.map((tag) => (
                <span key={tag} className="tag-chip">
                  {tag}
                </span>
              ))}
            </div>

            <div className="project-sheet-actions">
              <button
                type="button"
                className="read-case-btn"
                onClick={() => onOpenCaseStudy(activeProject.id)}
              >
                Read full case study
                <ArrowRight size={14} />
              </button>

              {activeProject.links?.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="ink-btn ink-btn-ghost"
                  style={{ padding: '7px 12px', fontSize: 12 }}
                >
                  {link.label} <ArrowUpRight size={13} />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // WORK (SCALABLE INTERNSHIPS & EXPERIENCE LOG)
  // =========================================================================
  if (tabId === 'work') {
    if (side === 'left') {
      return (
        <PageThreeWorkLeft
          activeWork={activeWork}
          setSelectedWorkId={setSelectedWorkId}
        />
      );
    }

    // Right page: Selected Work Entry Sheet (or Coming Soon placeholder)
    return (
      <div className="spread-content work-detail-page">
        {activeWork && (
          <div
            className={`entry-sheet washi-tape washi-yellow work-entry-sheet ${
              activeWork.comingSoon ? 'work-coming-soon-sheet' : ''
            }`}
          >
            <div className="work-sheet-meta">
              <span className="archive-index">{activeWork.index}</span>
              <span
                className={`page-section-pill ${
                  activeWork.comingSoon ? 'pill-yellow' : 'pill-green'
                }`}
              >
                {activeWork.comingSoon ? 'Coming Soon' : activeWork.category}
              </span>
              {!activeWork.comingSoon && (
                <span className="status-dot-pill">• {activeWork.status}</span>
              )}
              <span className="archive-index" style={{ marginLeft: 'auto' }}>
                {activeWork.period}
              </span>
            </div>

            <div className="work-sheet-header-row">
              {activeWork.logo && (
                <img
                  src={activeWork.logo}
                  alt={`${activeWork.company} logo`}
                  className="work-sheet-logo"
                  draggable={false}
                />
              )}
              <div>
                <h2 className="page-title work-sheet-title">
                  {activeWork.company}
                </h2>
                <p className="work-sheet-role">{activeWork.role}</p>
              </div>
            </div>

            <p className="work-sheet-summary">{activeWork.summary}</p>

            {!activeWork.comingSoon && activeWork.highlights.length > 0 && (
              <>
                <h3 className="section-heading work-sheet-heading">
                  What I Worked On
                </h3>
                <ul className="modal-highlights work-sheet-highlights">
                  {activeWork.highlights.map((item, idx) => (
                    <li key={idx}>{renderHighlightedText(item)}</li>
                  ))}
                </ul>
              </>
            )}

            {activeWork.tags.length > 0 && (
              <div className="tag-row work-sheet-tags">
                {activeWork.tags.map((tag) => (
                  <span key={tag} className="tag-chip work-pink-tag">
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {activeWork.takeaway && (
              <div className="work-takeaway-sticky">
                <span className="work-takeaway-sticky-label">
                  {activeWork.comingSoon ? 'note' : 'biggest takeaway'}
                </span>
                <p>{activeWork.takeaway}</p>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // 04 EXTRAS / PLAY (WIP Tracker + Fav Songs)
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
      <div className="spread-content contact-letter-page">
        <div className="contact-open-letter">
          <img
            src="/assets/dear-visitor.png"
            alt="Dear Visitor,"
            className="contact-dear-img"
            draggable={false}
          />

          <p className="contact-letter-body">
            Thanks for flipping all the way to the back of my notebook! Whether
            you&apos;re reaching out about a job, a creative collaboration, or
            handmade crafts, I&apos;d love to hear from you! :)
          </p>

          <img
            src="/assets/love-chloe.png"
            alt="Love, Chloe"
            className="contact-signoff-img"
            draggable={false}
          />
        </div>

        <img
          src="/assets/hello-wave.gif"
          alt="A smiley face waving hello"
          className="contact-wave-img"
          draggable={false}
        />
      </div>
    );
  }

  return (
    <PageEightContactRight
      onCopyEmail={onCopyEmail}
      copiedEmail={copiedEmail}
    />
  );
}

function PageEightContactRight({ onCopyEmail, copiedEmail }) {
  const pageRef = useRef(null);
  const stampRef = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef(null);

  const handleDragDown = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: offset.x,
      origY: offset.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleDragMove = (e) => {
    const drag = dragRef.current;
    if (!drag) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    const pageRect = pageRef.current?.getBoundingClientRect();
    const maxX = pageRect ? Math.max(120, pageRect.width / 2 - 48) : 160;
    const maxUp = pageRect ? Math.max(90, pageRect.height / 2 - 120) : 140;
    const maxDown = pageRect ? Math.max(240, pageRect.height / 2 + 120) : 320;

    setOffset({
      x: Math.max(-maxX, Math.min(maxX, drag.origX + dx)),
      y: Math.max(-maxUp, Math.min(maxDown, drag.origY + dy)),
    });
  };

  const handleDragUp = (e) => {
    if (!dragRef.current) return;
    dragRef.current = null;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <div ref={pageRef} className="spread-content contact-links-page">
      <div
        ref={stampRef}
        className={`contact-ranchu-draggable ${isDragging ? 'is-dragging' : ''}`}
        style={{
          transform: `translate3d(${offset.x}px, ${offset.y}px, 0) rotate(${
            isDragging ? 0 : 2.5
          }deg) scale(${isDragging ? 1.05 : 1})`,
        }}
        onPointerDown={handleDragDown}
        onPointerMove={handleDragMove}
        onPointerUp={handleDragUp}
        onPointerCancel={handleDragUp}
        title="Drag me around!"
      >
        <img
          src="/assets/sg-ranchu-stamp.png"
          alt="Singapore Ranchu 1st Local postage stamp"
          className="contact-ranchu-stamp"
          draggable={false}
        />
      </div>

      <div className="contact-links-body">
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
        </div>
      </div>
    </div>
  );
}
