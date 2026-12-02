import React, { useRef, useState } from 'react';
import SiteHeader from './SiteHeader';
import ChloaiBar from './ChloaiBar';
import WashiFooter from './WashiFooter';

const JOURNAL_TABS = [
  { id: 'about', label: 'about', color: 'pink' },
  { id: 'work', label: 'work', color: 'yellow' },
  { id: 'play', label: 'play', color: 'green' },
  { id: 'contact', label: 'contact', color: 'rose' },
];

export default function FigmaLanding({ onOpenNotebook, isTransitioning }) {
  const notebookStageRef = useRef(null);
  const [charmWiggle, setCharmWiggle] = useState(false);

  const triggerOpen = (targetTabId = 'about') => {
    if (isTransitioning) return;
    const rect = notebookStageRef.current?.getBoundingClientRect();
    onOpenNotebook(targetTabId, rect);
  };

  const handleCharmClick = (e) => {
    e.stopPropagation();
    setCharmWiggle(false);
    requestAnimationFrame(() => setCharmWiggle(true));
    setTimeout(() => setCharmWiggle(false), 750);
  };

  return (
    <div className={`figma-landing ${isTransitioning ? 'is-transitioning' : ''}`}>
      <div className="figma-shell">
        <SiteHeader
          onLogoClick={() => triggerOpen('about')}
          onResumeClick={() => triggerOpen('work')}
        />

        {/* Centered Editorial Poster Hero: chloe (left-aligned) | Journal + Star + Tabs | chua (right-aligned) */}
        <section className="centered-hero">
          {/* Left Flank — aligned with left edge of header & chloai bar */}
          <div className="hero-flank hero-flank-left">
            <h1 className="hero-name-word">chloe</h1>
            <p className="hero-sub-caption">final year @ ntu</p>
          </div>

          {/* Centerpiece: Spinning 8-Point Star + Floral Leather Journal + Middle Band + Keychain + Flush Tabs */}
          <div className="hero-centerpiece">
            <div className="centered-starburst-wrap" aria-hidden="true">
              <img
                src="/figma/starburst.png"
                alt=""
                className="centered-starburst-img"
                draggable={false}
              />
            </div>

            <div className="closed-journal-with-tabs">
              <nav className="cover-index-tabs" aria-label="Open journal to section">
                {JOURNAL_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    className={`cover-index-tab tab-${tab.color}`}
                    onClick={() => triggerOpen(tab.id)}
                    title={`Open ${tab.label}`}
                  >
                    <span className="cover-tab-label">{tab.label.toLowerCase()}</span>
                  </button>
                ))}
              </nav>

              <div
                className="figma-notebook-stage"
                ref={notebookStageRef}
                role="button"
                tabIndex={0}
                aria-label="Open Chloe's notebook"
                onClick={() => triggerOpen('about')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    triggerOpen('about');
                  }
                }}
              >
                <div className="figma-notebook-peek" aria-hidden="true" />

                <div className="figma-notebook-front">
                  <img
                    src="/figma/notebook-cover.png"
                    alt="Chloe's floral leather notebook"
                    className="figma-notebook-img"
                    draggable={false}
                  />

                  <div className="journal-elastic-band" aria-hidden="true" />

                  <button
                    type="button"
                    className={`bear-keychain-anchor ${charmWiggle ? 'is-wiggling' : ''}`}
                    onClick={handleCharmClick}
                    aria-label="Wiggle crocheted bear keychain"
                    title="handmade crochet bear keychain ✿"
                  >
                    <img
                      src="/assets/bear-keychain.png"
                      alt="Crocheted pink bear keychain"
                      className="bear-keychain-img"
                      draggable={false}
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Flank — aligned with right edge of header & chloai bar */}
          <div className="hero-flank hero-flank-right">
            <span className="hero-name-word hero-name-italic">chua</span>
            <p className="hero-sub-caption">
              information engineering &amp; media
            </p>
          </div>
        </section>

        <ChloaiBar showChips />
      </div>

      <WashiFooter />
    </div>
  );
}
