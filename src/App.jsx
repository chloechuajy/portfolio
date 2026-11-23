import React, { useCallback, useEffect, useRef, useState } from 'react';
import FigmaLanding from './components/FigmaLanding';
import SiteHeader from './components/SiteHeader';
import ChloaiBar from './components/ChloaiBar';
import SpreadContent from './components/SpreadContent';
import { FAV_SONGS, PROFILE, PROJECTS } from './data/portfolio';

const TABS = [
  { id: 'about', num: '01', leftPage: '01', rightPage: '02', label: 'About', color: 'pink', pill: 'pill-pink' },
  { id: 'archive', num: '02', leftPage: '03', rightPage: '04', label: 'Archive', color: 'green', pill: 'pill-green' },
  { id: 'resume', num: '03', leftPage: '05', rightPage: '06', label: 'Resume', color: 'yellow', pill: 'pill-yellow' },
  { id: 'extras', num: '04', leftPage: '07', rightPage: '08', label: 'Extras', color: 'brown', pill: 'pill-brown' },
  { id: 'contact', num: '05', leftPage: '09', rightPage: '10', label: 'Contact', color: 'rose', pill: 'pill-rose' },
];

const FLIP_DURATION_MS = 620;
const OPEN_ANIM_MS = 980;

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [openingAnim, setOpeningAnim] = useState(null);
  const [activeTabId, setActiveTabId] = useState('about');
  const [flipState, setFlipState] = useState(null);
  const flipTimerRef = useRef(null);
  const openTimerRef = useRef(null);
  const flipAudioRef = useRef(null);

  // Shared in-page interactive state (persists across flips)
  const [archiveCategory, setArchiveCategory] = useState('All');
  const [archiveQuery, setArchiveQuery] = useState('');
  const [selectedProjectId, setSelectedProjectId] = useState(PROJECTS[0].id);
  const [selectedSongId, setSelectedSongId] = useState(FAV_SONGS[0].id);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Preload page-flip audio once
  useEffect(() => {
    const audio = new Audio('/assets/page-flip.mp3');
    audio.preload = 'auto';
    audio.volume = 0.72;
    flipAudioRef.current = audio;
  }, []);

  const playPageFlipSound = useCallback(() => {
    const audio = flipAudioRef.current;
    if (!audio) return;
    try {
      audio.currentTime = 0;
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    } catch {
      // Ignore autoplay errors if user gesture wasn't registered
    }
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const displayTabId = flipState ? flipState.toId : activeTabId;

  const flipToTab = useCallback(
    (targetId) => {
      const currentId = flipState ? flipState.toId : activeTabId;
      if (targetId === currentId) return;

      const currentIdx = TABS.findIndex((t) => t.id === currentId);
      const targetIdx = TABS.findIndex((t) => t.id === targetId);
      if (targetIdx === -1) return;

      if (flipTimerRef.current) {
        clearTimeout(flipTimerRef.current);
        setActiveTabId(currentId);
      }

      playPageFlipSound();

      const direction = targetIdx > currentIdx ? 'next' : 'prev';
      setFlipState({ fromId: currentId, toId: targetId, direction });

      flipTimerRef.current = setTimeout(() => {
        setActiveTabId(targetId);
        setFlipState(null);
        flipTimerRef.current = null;
      }, FLIP_DURATION_MS);
    },
    [activeTabId, flipState, playPageFlipSound]
  );

  useEffect(() => {
    return () => {
      if (flipTimerRef.current) clearTimeout(flipTimerRef.current);
      if (openTimerRef.current) clearTimeout(openTimerRef.current);
    };
  }, []);

  // Keyboard shortcuts when notebook is open
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (
        e.target.tagName === 'INPUT' ||
        e.target.tagName === 'TEXTAREA' ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey
      ) {
        return;
      }

      const currentIdx = TABS.findIndex(
        (t) => t.id === (flipState ? flipState.toId : activeTabId)
      );

      if (e.key === 'ArrowRight' && currentIdx < TABS.length - 1) {
        flipToTab(TABS[currentIdx + 1].id);
      } else if (e.key === 'ArrowLeft' && currentIdx > 0) {
        flipToTab(TABS[currentIdx - 1].id);
      } else if (e.key >= '1' && e.key <= String(TABS.length)) {
        flipToTab(TABS[Number(e.key) - 1].id);
      } else if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeTabId, flipState, flipToTab]);

  const sharedSpreadProps = {
    archiveCategory,
    setArchiveCategory,
    archiveQuery,
    setArchiveQuery,
    selectedProjectId,
    setSelectedProjectId,
    selectedSongId,
    setSelectedSongId,
    copiedEmail,
    onCopyEmail: handleCopyEmail,
  };

  const renderPageFrame = (tabId, side) => {
    const tab = TABS.find((t) => t.id === tabId) || TABS[0];
    const pageNum = side === 'left' ? tab.leftPage : tab.rightPage;

    return (
      <div className={`spread-page spread-page-${side}`}>
        <header className="page-header">
          {side === 'left' ? (
            <>
              <span className="page-running-title">
                chloe chua · notebook vol. 01
              </span>
              <span className={`page-section-pill ${tab.pill}`}>
                {tab.num} {tab.label}
              </span>
            </>
          ) : (
            <>
              <span className="page-running-title">{tab.label}</span>
              <span className="page-running-title">p. {pageNum} / 10</span>
            </>
          )}
        </header>

        <div className="spread-scroll">
          <SpreadContent tabId={tabId} side={side} {...sharedSpreadProps} />
        </div>

        <footer className="page-footer">
          {side === 'left' ? (
            <span>p. {pageNum}</span>
          ) : (
            <span className="footer-right-num">p. {pageNum}</span>
          )}
        </footer>
      </div>
    );
  };

  const staticLeftTabId = flipState
    ? flipState.direction === 'next'
      ? flipState.fromId
      : flipState.toId
    : activeTabId;

  const staticRightTabId = flipState
    ? flipState.direction === 'next'
      ? flipState.toId
      : flipState.fromId
    : activeTabId;

  const handleOpenNotebook = (targetTabId = 'about', rect = null) => {
    setActiveTabId(targetTabId);
    setFlipState(null);
    playPageFlipSound();

    if (!rect || rect.width === 0) {
      setIsOpen(true);
      return;
    }

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    // Center of the open book between the persistent header (85px) and footer (84px)
    const targetCenterX = (vw - 44) / 2;
    const targetCenterY = vh / 2 + 4;
    const dx = targetCenterX - rect.left;
    const dy = targetCenterY - (rect.top + rect.height / 2);
    const scaleX = Math.min(1136, vw - 110) / (rect.width * 2);
    const scaleY = (vh - 196) / rect.height;
    const scale = Math.max(1.15, Math.min(scaleX, scaleY));

    setOpeningAnim({
      left: rect.left,
      top: rect.top,
      width: rect.width,
      height: rect.height,
      dx,
      dy,
      scale,
    });

    if (openTimerRef.current) clearTimeout(openTimerRef.current);
    openTimerRef.current = setTimeout(() => {
      setIsOpen(true);
      setOpeningAnim(null);
      openTimerRef.current = null;
    }, OPEN_ANIM_MS);
  };

  return (
    <div className="app-root theme-light">
      {!isOpen ? (
        <>
          <FigmaLanding
            onOpenNotebook={handleOpenNotebook}
            isTransitioning={Boolean(openingAnim)}
          />

          {/* 3D Floral Leather Notebook Opening -> Zooming In & Moving to Center */}
          {openingAnim && (
            <div className="opening-stage-overlay" aria-hidden="true">
              <div
                className="opening-actor"
                style={{
                  left: `${openingAnim.left}px`,
                  top: `${openingAnim.top}px`,
                  width: `${openingAnim.width}px`,
                  height: `${openingAnim.height}px`,
                  '--open-dx': `${openingAnim.dx}px`,
                  '--open-dy': `${openingAnim.dy}px`,
                  '--open-scale': openingAnim.scale,
                }}
              >
                {/* Right dotted page inside the exact same floral leather cover */}
                <div className="opening-right-page" />

                {/* Hinged floral leather cover swinging open to reveal left dotted page */}
                <div className="opening-cover-leaf">
                  <div className="opening-cover-front">
                    <img
                      src="/figma/notebook-cover.png"
                      alt=""
                      className="figma-notebook-img"
                    />
                  </div>
                  <div className="opening-cover-back" />
                </div>
              </div>
            </div>
          )}
        </>
      ) : (
        <main className="open-stage open-stage-enter">
          <div className="open-shell">
            {/* Persistent Figma Header on every page */}
            <SiteHeader
              onLogoClick={() => setIsOpen(false)}
              onNavClick={(tabId) => flipToTab(tabId)}
              activeTabId={displayTabId}
            />

            {/* Exact Same Floral Leather Notebook — Fullscreen Double-Sided Spread */}
            <div className="open-notebook-assembly">
              {/* Physical Index Tabs on the right edge */}
              <nav className="index-tabs" aria-label="Notebook sections">
                {TABS.map((tab) => {
                  const isActive = tab.id === displayTabId;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      className={`index-tab tab-${tab.color} ${
                        isActive ? 'is-active' : ''
                      }`}
                      onClick={() => flipToTab(tab.id)}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      <span className="index-tab-num">{tab.num}</span>
                      <span className="index-tab-label">{tab.label}</span>
                    </button>
                  );
                })}
              </nav>

              <div className="open-book-cover floral-leather-frame">
                {/* Floral leather snap-button strap tab matching the closed cover */}
                <div className="open-leather-clasp" aria-hidden="true">
                  <span className="open-clasp-button" />
                </div>

                <div className="spread-book">
                  {/* Static Left & Right Halves */}
                  <div className="spread-half spread-half-left">
                    {renderPageFrame(staticLeftTabId, 'left')}
                  </div>
                  <div className="spread-half spread-half-right">
                    {renderPageFrame(staticRightTabId, 'right')}
                  </div>

                  {/* Center Spine Shadow */}
                  <div className="book-spine-gutter" aria-hidden="true" />

                  {/* 3D Animated Turning Leaf */}
                  {flipState && (
                    <div
                      key={`${flipState.fromId}-${flipState.toId}-${flipState.direction}`}
                      className={`flip-leaf flip-${flipState.direction}`}
                      aria-hidden="true"
                    >
                      <div className="flip-face flip-front">
                        {flipState.direction === 'next'
                          ? renderPageFrame(flipState.fromId, 'right')
                          : renderPageFrame(flipState.fromId, 'left')}
                      </div>
                      <div className="flip-face flip-back">
                        {flipState.direction === 'next'
                          ? renderPageFrame(flipState.toId, 'left')
                          : renderPageFrame(flipState.toId, 'right')}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Persistent chloai Footer on every page (without preset questions) */}
            <ChloaiBar showChips={false} />
          </div>
        </main>
      )}
    </div>
  );
}
