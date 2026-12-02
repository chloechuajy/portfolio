import React from 'react';
import { PROFILE } from '../data/portfolio';

export default function SiteHeader({ onLogoClick, onResumeClick, activeTabId = null }) {
  return (
    <header className="figma-header">
      <button
        type="button"
        className="custom-logo-btn"
        onClick={onLogoClick}
        aria-label="Chloe Chua — home"
        title="inspired by my mom's bedframe ✿"
      >
        <img
          src="/assets/chloe-logo.png"
          alt="chloe chua"
          className="custom-logo-img"
          draggable={false}
        />
      </button>

      <nav className="editorial-nav" aria-label="Primary links">
        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="noreferrer"
          className="editorial-nav-link"
        >
          LINKEDIN
        </a>
        <a
          href={`mailto:${PROFILE.email}`}
          className="editorial-nav-link"
        >
          EMAIL
        </a>
        <button
          type="button"
          className={`editorial-nav-link ${activeTabId === 'work' ? 'is-current' : ''}`}
          onClick={onResumeClick}
        >
          RESUME
        </button>
      </nav>
    </header>
  );
}
