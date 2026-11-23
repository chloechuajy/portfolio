import React from 'react';

export default function SiteHeader({ onLogoClick, onNavClick, activeTabId = null }) {
  return (
    <header className="figma-header">
      <button
        type="button"
        className="figma-logo-btn"
        onClick={onLogoClick}
        aria-label="Chloe — home"
      >
        <span className="figma-logo-star">
          <img src="/figma/star.png" alt="" draggable={false} />
        </span>
        <span className="figma-logo-word">
          <img src="/figma/logo-chloe.png" alt="chloe" draggable={false} />
        </span>
      </button>

      <nav className="figma-nav" aria-label="Primary navigation">
        <button
          type="button"
          className={`figma-nav-btn ${activeTabId === 'archive' ? 'is-current' : ''}`}
          onClick={() => onNavClick('archive')}
          aria-label="work"
        >
          <span className="figma-nav-crop nav-crop-work">
            <img src="/figma/nav-work.png" alt="work" draggable={false} />
          </span>
        </button>
        <button
          type="button"
          className={`figma-nav-btn ${activeTabId === 'extras' ? 'is-current' : ''}`}
          onClick={() => onNavClick('extras')}
          aria-label="play"
        >
          <span className="figma-nav-crop nav-crop-play">
            <img src="/figma/nav-play.png" alt="play" draggable={false} />
          </span>
        </button>
        <button
          type="button"
          className={`figma-nav-btn ${activeTabId === 'about' ? 'is-current' : ''}`}
          onClick={() => onNavClick('about')}
          aria-label="about"
        >
          <span className="figma-nav-crop nav-crop-about">
            <img src="/figma/nav-about.png" alt="about" draggable={false} />
          </span>
        </button>
        <button
          type="button"
          className={`figma-nav-btn ${activeTabId === 'contact' ? 'is-current' : ''}`}
          onClick={() => onNavClick('contact')}
          aria-label="contact"
        >
          <span className="figma-nav-crop nav-crop-contact">
            <img src="/figma/nav-contact.png" alt="contact" draggable={false} />
          </span>
        </button>
      </nav>
    </header>
  );
}
