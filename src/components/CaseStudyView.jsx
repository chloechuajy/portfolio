import React from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Image as ImageIcon } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';

const CATEGORY_PILL = {
  Tech: 'pill-green',
  AI: 'pill-yellow',
  Design: 'pill-pink',
};

const THUMB_CLASS = {
  Tech: 'thumb-engineering',
  AI: 'thumb-crafts',
  Design: 'thumb-design',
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
          {/* Full Uncropped Hero Visual at Top */}
          <div
            className={`case-hero-banner case-hero-full ${
              project.caseStudy?.layout === 'ntu-stars' ? 'case-hero-stars' : ''
            } ${
              project.bannerPair
                ? 'is-pair-banner'
                : (project.isLogoBanner !== undefined
                    ? project.isLogoBanner
                    : project.isLogoThumbnail)
                ? 'is-logo-thumb'
                : THUMB_CLASS[project.category] || 'thumb-engineering'
            }`}
          >
            {project.bannerPair ? (
              <div className="case-banner-pair">
                {project.bannerPair.map((src, idx) => (
                  <img
                    key={idx}
                    src={src}
                    alt={project.title}
                    draggable={false}
                  />
                ))}
              </div>
            ) : project.banner || project.thumbnail ? (
              <img
                src={project.banner || project.thumbnail}
                alt={project.title}
                draggable={false}
              />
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

          {/* Meta, Logo Title, Subtitle & Tags below the hero image */}
          <div className="case-meta-row">
            <span className={`page-section-pill ${CATEGORY_PILL[project.category] || 'pill-brown'}`}>
              {project.category}
            </span>
            <span className="archive-index">{project.role}</span>
            <span className="archive-index">{project.period}</span>
          </div>

          {project.logo ? (
            <h1 className="case-logo-heading">
              <img
                src={project.logo}
                alt={project.title}
                className="case-logo-heading-img"
                draggable={false}
              />
            </h1>
          ) : (
            <h1 className="case-title">{project.title}</h1>
          )}
          <p className="case-subtitle">{project.subtitle}</p>

          <div className="tag-row" style={{ marginBottom: 28 }}>
            {project.tags.map((tag) => (
              <span key={tag} className="tag-chip">
                {tag}
              </span>
            ))}
          </div>

          {/* ===============================================================
              CUSTOM EDITORIAL CASE STUDY: NTU STARS REDESIGN (FROM FIGMA)
              =============================================================== */}
          {project.caseStudy?.layout === 'ntu-stars' ? (
            <>
              <section className="case-section">
                <div className="case-eyebrow">Key Contributions · {project.caseStudy.team}</div>
                <p className="case-prose">{project.caseStudy.myRoleSummary}</p>
              </section>

              {/* The Problem */}
              <section className="case-section">
                <div className="case-eyebrow">The Problem</div>
                <h2 className="stars-subhead">STARS is how every NTU student plans their semester</h2>
                <div className="stars-split-row">
                  <figure className="case-gallery-figure stars-split-img">
                    <img src="/assets/ntu-stars-old.png" alt="The original STARS planner" draggable={false} />
                    <figcaption>The original STARS planner</figcaption>
                  </figure>
                  <div className="stars-split-copy">
                    <p className="case-prose">
                      STARS is NTU&apos;s course registration system. Each semester, students use it to find courses, compare class indexes, plan a timetable, and register within a short registration window.
                    </p>
                    <p className="case-prose" style={{ marginTop: 10 }}>
                      STARS already holds the information students need — course details, prerequisites, and index timings. <strong>The problem is that it isn&apos;t organized around how students actually plan.</strong>
                    </p>
                  </div>
                </div>
              </section>

              {/* Step 1: Gathering Information */}
              <section className="case-section">
                <div className="case-eyebrow">Step 01 · Gathering Information</div>
                <p className="case-prose" style={{ marginBottom: 16 }}>
                  We surveyed <strong>46 NTU students</strong>, then grouped their open-ended responses using affinity mapping to surface the biggest pain points.
                </p>

                <div className="stars-stats-grid">
                  <div className="stars-stat-card">
                    <span className="stars-stat-num">57%</span>
                    <span className="stars-stat-label">found checking timetable fit hardest</span>
                  </div>
                  <div className="stars-stat-card">
                    <span className="stars-stat-num">22%</span>
                    <span className="stars-stat-label">find STARS efficient</span>
                  </div>
                  <div className="stars-stat-card">
                    <span className="stars-stat-num">89%</span>
                    <span className="stars-stat-label">rely on STARS alone</span>
                  </div>
                </div>

                <div className="stars-quotes-grid">
                  <blockquote className="stars-quote">
                    &ldquo;It would be helpful if we can see all the timeslots of a course instead of clicking through all indexes.&rdquo;
                    <cite>— Year 3 NTU student</cite>
                  </blockquote>
                  <blockquote className="stars-quote">
                    &ldquo;Expected it to be within STARS itself. Quite cumbersome to toggle between different tabs.&rdquo;
                    <cite>— Year 4 NTU student</cite>
                  </blockquote>
                </div>

                <div className="stars-hmw-banner">
                  <span className="stars-hmw-tag">How Might We</span>
                  <p>How might we simplify the navigation process to make it seamless?</p>
                </div>
              </section>

              {/* Step 2: Exploring Directions */}
              <section className="case-section">
                <div className="case-eyebrow">Step 02 · Exploring Directions</div>
                <p className="case-prose" style={{ marginBottom: 14 }}>
                  We split our brainstormed ideas into two directions — improving the planning stage vs. helping freshmen learn STARS — sketched 3 concepts as low-fidelity prototypes &amp; a storyboard, and tested them with students.
                </p>

                <div className="stars-directions-grid">
                  <div className="stars-dir-card is-chosen">
                    <span className="stars-dir-badge">Selected ✓</span>
                    <h3>Hover preview of indexes</h3>
                    <p>Hovering over an index shows where it sits on the timetable with full details. Both students&apos; favorite — just needed a visible hover cue.</p>
                  </div>
                  <div className="stars-dir-card is-chosen">
                    <span className="stars-dir-badge">Selected ✓</span>
                    <h3>Split-view course info</h3>
                    <p>Course details open right beside the planner so students never have to juggle multiple tabs to check prerequisites or AUs.</p>
                  </div>
                  <div className="stars-dir-card">
                    <span className="stars-dir-badge is-muted">Dropped ✕</span>
                    <h3>Interactive walkthrough</h3>
                    <p>Step-by-step on-page guide for freshmen — helpful, but seniors already teach juniors, so we focused on core planning friction.</p>
                  </div>
                </div>

                <blockquote className="stars-quote" style={{ marginTop: 14 }}>
                  &ldquo;Yes the hover will help a lot… I used to have to write it out to compare.&rdquo;
                  <cite>— Interviewee B, Year 4</cite>
                </blockquote>
              </section>

              {/* Step 3: Design Choices */}
              <section className="case-section">
                <div className="case-eyebrow">Step 03 · Design Choices</div>
                <figure className="case-gallery-figure" style={{ marginBottom: 14 }}>
                  <img src="/assets/ntu-stars-swatches.png" alt="NTU STARS Redesign color palette: NTU Navy, NTU Red, Fits Green, Action Blue, Page Grey" draggable={false} />
                  <figcaption>
                    Keeping NTU Navy &amp; Red preserves trust and familiarity, paired with Action Blue for interactive focus, Fits Green for status, and a calm Page Grey background.
                  </figcaption>
                </figure>
                <p className="case-prose">
                  <strong>Typography — Lato:</strong> We kept Lato because STARS already uses it, keeping the redesign immediately familiar while staying legible at compact timetable sizes.
                </p>
              </section>

              {/* Step 4: Refining the Design */}
              <section className="case-section">
                <div className="case-eyebrow">Step 04 · Refining the Design</div>
                <p className="case-prose" style={{ marginBottom: 16 }}>
                  Each timetable state (<strong>Chosen</strong>, <strong>Preview</strong>, <strong>Clash</strong>, <strong>Preview Clash</strong>) uses a distinct border style and badge label so students can tell them apart even without relying on color alone.
                </p>

                <div className="stars-refine-list">
                  <div className="stars-refine-item">
                    <img src="/assets/ntu-stars-preview.png" alt="Hover previewing an index on the timetable" draggable={false} />
                    <div>
                      <span className="stars-step-num">01</span>
                      <h3>Previewing an index without choosing it</h3>
                      <p><strong>Problem:</strong> Every index click reloads the page, forcing students to compare timings one by one.</p>
                      <p><strong>Design:</strong> Hovering over an index previews it immediately as a dashed tile with a <code>PREVIEW</code> tag and subtle on-page hint.</p>
                    </div>
                  </div>

                  <div className="stars-refine-item">
                    <img src="/assets/ntu-stars-split.png" alt="Course details split screen beside planner" draggable={false} />
                    <div>
                      <span className="stars-step-num">02</span>
                      <h3>Course details split screen</h3>
                      <p><strong>Problem:</strong> Clicking a course opens a separate page, making students lose their place across tabs.</p>
                      <p><strong>Design:</strong> Details open inline inside Course Selection in priority order: name, AUs, exam date &amp; type, description, prerequisites, and indexes.</p>
                    </div>
                  </div>

                  <div className="stars-refine-item">
                    <img src="/assets/ntu-stars-clash.png" alt="Instant clash detection in red" draggable={false} />
                    <div>
                      <span className="stars-step-num">03</span>
                      <h3>Clashes detected at a glance</h3>
                      <p><strong>Problem:</strong> Original STARS required clicking into every index to discover timetable clashes.</p>
                      <p><strong>Design:</strong> Clashes are flagged before even previewing, with clear red outlines, backgrounds, and <code>CLASH</code> badges.</p>
                    </div>
                  </div>

                  <div className="stars-refine-item stars-refine-textonly">
                    <div>
                      <span className="stars-step-num">04</span>
                      <h3>Clearer course list with context</h3>
                      <p><strong>Problem:</strong> Courses only showed as cryptic codes, making it easy to lose track.</p>
                      <p><strong>Design:</strong> Full course names sit beside codes alongside Major / Minor / BDE filter tags and exam dates right in the list.</p>
                    </div>
                  </div>
                </div>
              </section>

              {/* The Final Design + Try It Out CTA */}
              <section className="case-section">
                <div className="case-eyebrow">The Final Design</div>
                <figure className="case-gallery-figure" style={{ marginBottom: 16 }}>
                  <img src="/assets/ntu-stars-proto.png" alt="Redesigned NTU STARS interactive prototype" draggable={false} />
                  <figcaption>
                    Final redesigned NTU STARS interactive prototype — Course Selection &amp; Planner with inline split-screen details, clash badges, and hover previews.
                  </figcaption>
                </figure>
                <div className="stars-try-cta-wrap">
                  <a
                    href={project.caseStudy.prototypeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="stars-try-cta"
                  >
                    Click here to try it out! <ArrowUpRight size={16} />
                  </a>
                </div>
              </section>

              {/* Usability Testing & Reflections */}
              <section className="case-section">
                <div className="case-eyebrow">Usability Testing &amp; Reflections</div>
                <p className="case-prose" style={{ marginBottom: 12 }}>
                  We tested the prototype with 2 NTU students — both preferred our redesign over original STARS, while noting that bright green felt slightly too colorful and a red ✕ read like an error rather than a neutral remove button.
                </p>
                <div className="stars-quotes-grid" style={{ marginBottom: 18 }}>
                  <blockquote className="stars-quote">
                    &ldquo;I like that it tells me which slot fits my timetable.&rdquo;
                    <cite>— Tester A</cite>
                  </blockquote>
                  <blockquote className="stars-quote">
                    &ldquo;At one glance, I can tell which indexes clash, and it saves a lot of time having to click one index then refresh.&rdquo;
                    <cite>— Tester B</cite>
                  </blockquote>
                </div>

                <ul className="case-bullet-list">
                  <li>
                    <strong>Research without bias:</strong> As STARS users ourselves, writing neutral survey questions and using affinity mapping kept us focused on real student pain points instead of our own assumptions.
                  </li>
                  <li>
                    <strong>Explore before committing:</strong> Testing multiple directions early meant user feedback — not personal preference — decided what stayed.
                  </li>
                  <li>
                    <strong>Design for the audience:</strong> For stressed students during registration windows, a calm, familiar interface (NTU colors, Lato, clear status states) beats a flashy redesign.
                  </li>
                </ul>
              </section>

              {project.note && (
                <div className="case-closing-note">
                  <p>{project.note}</p>
                </div>
              )}
            </>
          ) : project.caseStudy?.layout === 'clamstank' ? (
            <>
              {/* The Problem */}
              <section className="case-section">
                <div className="case-eyebrow">01 · The Problem</div>
                <div className="stars-split-row clam-problem-row">
                  <div className="stars-split-copy">
                    <p className="case-prose">
                      clamstank started as a place to post my crochet work, just for fun. Through it I made new friends who loved the same things I did, and I posted consistently. That lasted until the end of 2025, when I started an internship and then went on a summer exchange, and I stopped posting completely.
                    </p>
                    <p className="case-prose" style={{ marginTop: 10 }}>
                      Posting had already started to feel like a chore before then, but I kept going anyway. After all of that, I just couldn&apos;t bring myself to come back.
                    </p>
                    <p className="case-prose" style={{ marginTop: 10 }}>
                      <em>It didn&apos;t feel like me anymore.</em>
                    </p>
                  </div>
                  <figure className="case-gallery-figure clam-old-phone">
                    <img
                      src="/assets/clamstank/old-grid-ig.png"
                      alt="Screenshot of the old @clamstank Instagram profile"
                      draggable={false}
                    />
                    <figcaption>The old @clamstank grid on mixed backgrounds</figcaption>
                  </figure>
                </div>
              </section>

              {/* The Direction & Moodboard */}
              <section className="case-section">
                <div className="case-eyebrow">02 · The Direction — cozy, playful, authentic</div>
                <p className="case-prose" style={{ marginBottom: 14 }}>
                  Goal: keep a consistent mood throughout my posts, with a more authentic, less-staged setup — warm daylight, fabric, and a pop of colour.
                </p>

                <div className="clam-mood-grid">
                  <img src="/assets/clamstank/mood-bedroom.jpg" alt="Plushies on a sunlit bed" draggable={false} />
                  <img src="/assets/clamstank/mood-sunset.jpg" alt="Warm sunlight through trees" draggable={false} />
                  <img src="/assets/clamstank/mood-messy-note.jpg" alt="Messy authenticity over fake perfection note" draggable={false} />
                  <img src="/assets/clamstank/mood-knit.jpg" alt="Warm knit texture" draggable={false} />
                  <img src="/assets/clamstank/mood-lilypads.jpg" alt="Soft green lily pads" draggable={false} />
                  <img src="/assets/clamstank/mood-crayon.jpg" alt="Playful crayon scribbles" draggable={false} />
                </div>

                <div className="clam-palette-row" aria-label="clamstank color palette">
                  {[
                    { hex: '#F7EED9', name: 'Cream' },
                    { hex: '#EEABA4', name: 'Blush' },
                    { hex: '#DE746B', name: 'Coral' },
                    { hex: '#C6E08F', name: 'Sprout' },
                    { hex: '#4A8A46', name: 'Leaf' },
                  ].map((c) => (
                    <div key={c.hex} className="clam-swatch-chip">
                      <span className="clam-swatch-dot" style={{ backgroundColor: c.hex }} />
                      <code>{c.hex}</code>
                    </div>
                  ))}
                </div>
              </section>

              {/* Brand Identity: Old vs. New */}
              <section className="case-section">
                <div className="case-eyebrow">03 · Splitting the Identity</div>
                <p className="case-prose" style={{ marginBottom: 16 }}>
                  The old combined logo was too busy at small sizes, so I split it into a dedicated <strong>hand-lettered wordmark</strong> and a standalone <strong>clam mascot</strong>.
                </p>

                <div className="clam-identity-compare">
                  <figure className="clam-id-card">
                    <span className="clam-id-tag">Before</span>
                    <img src="/assets/clamstank/logo-old.png" alt="Old combined clamstank logo" draggable={false} />
                    <figcaption>Combined emblem — hard to read at profile-pic scale</figcaption>
                  </figure>
                  <figure className="clam-id-card is-after">
                    <span className="clam-id-tag is-green">After</span>
                    <div className="clam-new-pair">
                      <img src="/assets/clamstank/wordmark-final.png" alt="New clam stank! wordmark" draggable={false} />
                      <img src="/assets/clamstank/mascot.png" alt="Standalone running clam mascot" draggable={false} />
                    </div>
                    <figcaption>Separate wordmark for headers + clam mascot for 40px avatars &amp; stickers</figcaption>
                  </figure>
                </div>
              </section>

              {/* Wordmark Process */}
              <section className="case-section">
                <div className="case-eyebrow">04 · Wordmark Exploration</div>
                <figure className="case-gallery-figure" style={{ marginBottom: 16 }}>
                  <img
                    src="/assets/clamstank/wordmark-thumbnails.png"
                    alt="15 black and white sketches of the clamstank wordmark"
                    draggable={false}
                  />
                  <figcaption>Drew 15 black-and-white thumbnails with the moodboard in mind, then refined the top 3</figcaption>
                </figure>

                <div className="clam-top3-grid">
                  <div className="clam-option-card">
                    <img src="/assets/clamstank/wordmark-option-bouncy.png" alt="Bouncy mixed-case clam stank!" draggable={false} />
                    <h3>01 · Bouncy</h3>
                    <p>Most playful vibes — big and clear at small sizes.</p>
                  </div>
                  <div className="clam-option-card">
                    <img src="/assets/clamstank/wordmark-option-yarn.png" alt="clamstank with yarn balls in letters" draggable={false} />
                    <h3>02 · Yarn Letters</h3>
                    <p>Built crochet yarn balls directly into the letterforms.</p>
                  </div>
                  <div className="clam-option-card is-winner">
                    <img src="/assets/clamstank/wordmark-option-hook.png" alt="clam stank! with crochet hook forming l and t" draggable={false} />
                    <h3>03 · Crochet Hook ★</h3>
                    <p>Crochet hook forms the &ldquo;l&rdquo; in clam and &ldquo;t&rdquo; in stank, with a yarn strand crossing the t.</p>
                  </div>
                </div>
              </section>

              {/* The Mascot */}
              <section className="case-section">
                <div className="case-eyebrow">05 · The Mascot</div>
                <div className="clam-mascot-row">
                  <div>
                    <p className="case-prose">
                      I kept the running clam from the old brand because it&apos;s what people already recognised — carrying a yarn ball in its mouth with a green yarn &ldquo;C&rdquo; looped over it!
                    </p>
                  </div>
                  <div className="clam-avatar-previews">
                    <div className="clam-avatar-circle is-lg">
                      <img src="/assets/clamstank/mascot.png" alt="Clam mascot at 96px avatar size" draggable={false} />
                    </div>
                    <div className="clam-avatar-circle is-sm">
                      <img src="/assets/clamstank/mascot.png" alt="Clam mascot at 44px avatar size" draggable={false} />
                    </div>
                  </div>
                </div>
              </section>

              {project.note && (
                <div className="case-closing-note">
                  <p>{project.note}</p>
                </div>
              )}
            </>
          ) : project.caseStudy?.layout === 'mushmellow' ? (
            <>
              {/* 01 · Pragmatic Analysis */}
              <section className="case-section">
                <div className="case-eyebrow">01 · Pragmatic Analysis</div>
                <p className="case-prose" style={{ marginBottom: 14 }}>
                  Started by studying how people physically install, set, and interact with the IKEA TJINGA clock across comfort, ease of use, performance, safety, and aesthetics — surfacing ergonomic friction like small knobs obstructed by ridges, low dial legibility from a desk, and raised symbols that are hard to read.
                </p>
                <figure className="case-gallery-figure">
                  <img
                    src="/assets/mushmellow/pragmatic.jpg"
                    alt="Pragmatic Analysis of the IKEA TJINGA clock"
                    draggable={false}
                  />
                  <figcaption>
                    Pragmatic Analysis — installation walkthrough and physical, cognitive, and organizational ergonomics.
                  </figcaption>
                </figure>
              </section>

              {/* 02 · Semantic Analysis */}
              <section className="case-section">
                <div className="case-eyebrow">02 · Semantic Analysis</div>
                <p className="case-prose" style={{ marginBottom: 14 }}>
                  Explored the clock&apos;s contexts of use, form analogies (Polaroid camera, smooth pebbles, rotary telephone, thermostat dial), and emotional spirit (calm focus, playful, warmth, and order) to understand how its rounded geometry communicates approachability.
                </p>
                <figure className="case-gallery-figure">
                  <img
                    src="/assets/mushmellow/semantic.jpg"
                    alt="Semantic Analysis of the IKEA TJINGA clock"
                    draggable={false}
                  />
                  <figcaption>
                    Semantic Analysis — Context, Form analogies, Spirit, and emotional advantages &amp; trade-offs.
                  </figcaption>
                </figure>
              </section>

              {/* 03 · Syntactic Analysis */}
              <section className="case-section">
                <div className="case-eyebrow">03 · Syntactic Analysis</div>
                <p className="case-prose" style={{ marginBottom: 14 }}>
                  Disassembled and modeled every internal component of the TJINGA clock (7.4 × 7.4 × 4.2 cm) in 3D CAD — mapping out the back casing, quartz mechanism, PCB chip, adjustment knobs, ABS hands, and polystyrene front cover alongside snap-fit joints and material trade-offs.
                </p>
                <figure className="case-gallery-figure">
                  <img
                    src="/assets/mushmellow/syntactic.jpg"
                    alt="Exploded 3D CAD Syntactic Analysis of the IKEA TJINGA clock"
                    draggable={false}
                  />
                  <figcaption>
                    Syntactic Analysis — full exploded 3D CAD breakdown of components, joints, and materials.
                  </figcaption>
                </figure>
              </section>

              {/* 04 · Form Deformation */}
              <section className="case-section">
                <div className="case-eyebrow">04 · Deformation in Design</div>
                <p className="case-prose" style={{ marginBottom: 14 }}>
                  Iterated through 6 progressive 3D-modeled deformations of the original TJINGA silhouette — stretching curvature, softening corners, and testing base proportions to see how far the form could evolve while staying recognizably calm and balanced.
                </p>
                <figure className="case-gallery-figure">
                  <img
                    src="/assets/mushmellow/deformation.jpg"
                    alt="Six progressive 3D deformations of the IKEA TJINGA clock"
                    draggable={false}
                  />
                  <figcaption>
                    Deformation in Design — 6 progressive 3D variations exploring proportion, curvature, and base stability.
                  </figcaption>
                </figure>
              </section>

              {/* 05 · Final Design Mini Case Study: mushmellow */}
              <section className="case-section">
                <div className="case-eyebrow">05 · Final Design — mushmellow</div>
                <h2 className="stars-subhead">
                  Soft · Cozy · Calm — made to bring joy into everyday spaces
                </h2>

                <div className="mush-final-hero">
                  <figure className="case-gallery-figure mush-poster-fig">
                    <img
                      src="/assets/mushmellow/mushmellow-poster.png"
                      alt="mushmellow final 3D product poster"
                      draggable={false}
                    />
                  </figure>

                  <div className="mush-mini-cards">
                    <div className="mush-mini-card">
                      <h3>Spirit</h3>
                      <p>
                        The clock&apos;s core aura is whimsical, gentle, and comforting — driven by both its colours and form. A soft butter-yellow body paired with a baby-pink face removes the seriousness of an alarm clock and builds a warm, cottagecore vibe.
                      </p>
                    </div>

                    <div className="mush-mini-card">
                      <h3>Form Analogy</h3>
                      <p>
                        Its chonky, rounded silhouette strongly resembles a mushroom, with a wide cap resting over a smaller base. The overhanging cap creates a subtle sense of shelter, echoing the safety and comfort of being under a roof or inside a home.
                      </p>
                    </div>

                    <div className="mush-mini-card">
                      <h3>Context · A 7-Year-Old Girl&apos;s Bedside Table</h3>
                      <p>
                        Placed on a bedside table for quick glances rather than precision time-reading, its visual softness lets it function as a comforting room companion — similar to a toy or figurine — with zero instructions or cognitive load.
                      </p>
                    </div>

                    <div className="mush-mini-card">
                      <h3>Syntactic Analysis</h3>
                      <p>
                        The mushroom cap and stalk form a stable vertical structure, with the circular dial seated symmetrically in the cap for easy scanning. Smooth plastic keeps it lightweight, durable, and child-safe with no sharp edges.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="clam-palette-row" style={{ marginTop: 16 }} aria-label="mushmellow color palette">
                  {[
                    { hex: '#CCA4A5', name: 'Baby Pink' },
                    { hex: '#EBE0A8', name: 'Butter Yellow' },
                    { hex: '#EBEBEB', name: 'Soft White' },
                  ].map((c) => (
                    <div key={c.hex} className="clam-swatch-chip">
                      <span className="clam-swatch-dot" style={{ backgroundColor: c.hex }} />
                      <span>{c.name}</span>
                      <code>{c.hex}</code>
                    </div>
                  ))}
                </div>
              </section>

              {project.note && (
                <div className="case-closing-note">
                  <p>{project.note}</p>
                </div>
              )}
            </>
          ) : (
            <>
          {/* Section: TL;DR */}
          <section className="case-section">
            <div className="case-eyebrow">TL;DR</div>
            <p className="case-prose">{project.summary}</p>
          </section>

          {/* Section 01: Problem */}
          <section className="case-section">
            <div className="case-eyebrow">01 · Problem &amp; Context</div>
            <p className="case-prose">
              {project.caseStudy?.problem ? (
                project.caseStudy.problem
              ) : (
                <>
                  <em>[Placeholder]</em> Describe the core user pain point, technical constraint, or creative spark that kicked off {project.title}. Why did this matter, and what were you hoping to explore?
                </>
              )}
            </p>
          </section>

          {/* Section 02: My Role & Contributions */}
          {project.caseStudy?.contributions ? (
            <section className="case-section">
              <div className="case-eyebrow">
                02 · My Role &amp; Contributions
                {project.caseStudy.team ? ` · ${project.caseStudy.team}` : ''}
              </div>
              <p className="case-prose" style={{ marginBottom: 12 }}>
                {project.caseStudy.myRoleSummary}
              </p>
              <ul className="case-bullet-list">
                {project.caseStudy.contributions.map((item) => (
                  <li key={item.title}>
                    <strong>{item.title}:</strong> {item.detail}
                  </li>
                ))}
              </ul>
            </section>
          ) : (
            <section className="case-section">
              <div className="case-eyebrow">02 · Process &amp; Key Decisions</div>
              <ul className="case-bullet-list">
                {project.highlights.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </section>
          )}

          {/* Optional Demo Video (supports local .mp4/.webm or YouTube/Drive embed URL) */}
          {project.caseStudy?.video && (
            <section className="case-section">
              <div className="case-eyebrow">
                {project.caseStudy.video.eyebrow || 'Demo Video'}
              </div>
              <figure className="case-gallery-figure">
                {project.caseStudy.video.embedUrl ? (
                  <div className="case-video-embed">
                    <iframe
                      src={project.caseStudy.video.embedUrl}
                      title={project.caseStudy.video.caption || `${project.title} demo video`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <video
                    src={project.caseStudy.video.src}
                    poster={project.caseStudy.video.poster}
                    controls
                    playsInline
                    className="case-video-player"
                  />
                )}
                {project.caseStudy.video.caption && (
                  <figcaption>{project.caseStudy.video.caption}</figcaption>
                )}
              </figure>
            </section>
          )}

          {/* Section 03: Product Screens / Gallery */}
          {project.caseStudy?.gallery?.length > 0 && (
            <section className="case-section">
              <div className="case-eyebrow">03 · Product Walkthrough</div>
              <div className="case-gallery-stack">
                {project.caseStudy.gallery.map((shot, idx) => (
                  <figure key={idx} className="case-gallery-figure">
                    {shot.type === 'video' ? (
                      <video
                        src={shot.src}
                        poster={shot.poster}
                        controls
                        playsInline
                        className="case-video-player"
                      />
                    ) : (
                      <img src={shot.src} alt={shot.caption} draggable={false} />
                    )}
                    {shot.caption && <figcaption>{shot.caption}</figcaption>}
                  </figure>
                ))}
              </div>
            </section>
          )}

          {/* Section 04: Challenges (or Reflections for projects without custom challenges) */}
          {project.caseStudy?.challenges ? (
            <section className="case-section">
              <div className="case-eyebrow">
                {project.caseStudy?.video || project.caseStudy?.gallery?.length > 0
                  ? '04 · Challenges'
                  : '03 · Challenges'}
              </div>
              <p className="case-prose">{project.caseStudy.challenges}</p>
            </section>
          ) : (
            <section className="case-section">
              <div className="case-eyebrow">03 · Reflections</div>
              <p className="case-prose">
                {project.note || '[Placeholder] What surprised you while building this, and what would you try differently next time?'}
              </p>
            </section>
          )}

          {/* Centered standalone closing note & acknowledgements */}
          {project.caseStudy?.challenges && project.note && (
            <div className="case-closing-note">
              <p>{project.note}</p>
            </div>
          )}
            </>
          )}

          {project.caseStudy?.layout !== 'ntu-stars' && project.links?.length > 0 && (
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
