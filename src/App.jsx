import React, { useCallback, useEffect, useRef, useState } from 'react';
import FigmaLanding from './components/FigmaLanding';
import SiteHeader from './components/SiteHeader';
import ChloaiBar from './components/ChloaiBar';
import WashiFooter from './components/WashiFooter';
import CaseStudyView from './components/CaseStudyView';
import CurvedFlipLeaf from './components/CurvedFlipLeaf';
import SpreadContent from './components/SpreadContent';
import { FAV_SONGS, FONT_PRESETS, INITIAL_TODOS, PROFILE, PROJECTS, TYPOGRAPHY, WORK_ENTRIES } from './data/portfolio';

const TABS = [
  { id: 'about', leftPage: '01', rightPage: '02', label: 'about', color: 'pink', pill: 'pill-pink' },
  { id: 'work', leftPage: '03', rightPage: '04', label: 'work', color: 'yellow', pill: 'pill-yellow' },
  { id: 'play', leftPage: '05', rightPage: '06', label: 'play', color: 'green', pill: 'pill-green' },
  { id: 'contact', leftPage: '07', rightPage: '08', label: 'contact', color: 'rose', pill: 'pill-rose' },
];

const OPEN_ANIM_MS = 980;
const CLOSE_ANIM_MS = 740;

const PRELOAD_SPREAD_IMAGES = [
  '/figma/notebook-cover.png',
  '/figma/starburst.png',
  '/figma/leather-texture.jpg',
  '/assets/chloe-logo.png',
  '/assets/bear-keychain.png',
  '/assets/korea-exchange.jpg',
  '/assets/hi-im-chloe.png',
  '/assets/strokes-abnormal.jpg',
  '/assets/bedframe.jpg',
  '/assets/hangyodon-sticker.png',
  '/assets/grid-washi.png',
  '/assets/experience-title.png',
  '/assets/vector-logo.png',
  '/assets/smiski-laptop.png',
  '/assets/projects-title.png',
  '/assets/medvqa-dental.png',
  '/assets/ntu-logo.png',
  '/assets/deciwise-logo.png',
  '/assets/clamstank/logo-yellow-bg.jpg',
  '/assets/dear-visitor.png',
  '/assets/love-chloe.png',
  '/assets/hello-wave.gif',
  '/assets/sg-ranchu-stamp.png',
];

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [openingAnim, setOpeningAnim] = useState(null);
  const [closingAnim, setClosingAnim] = useState(null);
  const [activeTabId, setActiveTabId] = useState('about');
  const [flipState, setFlipState] = useState(null);
  const openTimerRef = useRef(null);
  const closeTimerRef = useRef(null);
  const lastCoverRectRef = useRef(null);
  const startFlipAudioRef = useRef(null);
  const endFlipAudioRef = useRef(null);

  // Shared in-page interactive state (persists across flips)
  const [archiveCategory, setArchiveCategory] = useState('All');
  const [archiveQuery, setArchiveQuery] = useState('');
  const [selectedProjectId, setSelectedProjectId] = useState(PROJECTS[0].id);
  const [selectedWorkId, setSelectedWorkId] = useState(WORK_ENTRIES[0].id);
  const [caseStudyProjectId, setCaseStudyProjectId] = useState(null);
  const [selectedSongId, setSelectedSongId] = useState(FAV_SONGS[0].id);
  const [todos, setTodos] = useState(INITIAL_TODOS);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleToggleTodo = (todoId) => {
    setTodos((prev) =>
      prev.map((item) =>
        item.id === todoId ? { ...item, done: !item.done } : item
      )
    );
  };

  // Apply editable typography preset from src/data/portfolio.js
  useEffect(() => {
    const activeFonts =
      TYPOGRAPHY.preset === 'custom'
        ? TYPOGRAPHY.custom
        : FONT_PRESETS[TYPOGRAPHY.preset] || FONT_PRESETS['editorial-journal'];
    const root = document.documentElement;
    root.style.setProperty('--font-serif', activeFonts.display);
    root.style.setProperty('--font-sans', activeFonts.body);
    root.style.setProperty('--font-hand', activeFonts.hand);
    root.style.setProperty('--font-mono', activeFonts.mono);
  }, []);

  // Preload 3D FlipBook start-flip and end-flip sounds + core spread images so opening is instant
  useEffect(() => {
    const startAudio = new Audio('/assets/start-flip.mp3');
    startAudio.preload = 'auto';
    startAudio.volume = 0.72;
    startFlipAudioRef.current = startAudio;

    const endAudio = new Audio('/assets/end-flip.mp3');
    endAudio.preload = 'auto';
    endAudio.volume = 0.72;
    endFlipAudioRef.current = endAudio;

    const preloadImages = () => {
      PRELOAD_SPREAD_IMAGES.forEach((src) => {
        const img = new Image();
        img.decoding = 'async';
        img.src = src;
        if (typeof img.decode === 'function') {
          img.decode().catch(() => {});
        }
      });
    };

    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(preloadImages, { timeout: 800 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = setTimeout(preloadImages, 200);
    return () => clearTimeout(timer);
  }, []);

  const playAudioRef = useCallback((ref) => {
    const audio = ref.current;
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

  const playStartFlipSound = useCallback(
    () => playAudioRef(startFlipAudioRef),
    [playAudioRef]
  );
  const playEndFlipSound = useCallback(
    () => playAudioRef(endFlipAudioRef),
    [playAudioRef]
  );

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
  const displayTabIndex = TABS.findIndex((t) => t.id === displayTabId);

  const flipToTab = useCallback(
    (targetId) => {
      const currentId = flipState ? flipState.toId : activeTabId;
      if (targetId === currentId) return;

      const currentIdx = TABS.findIndex((t) => t.id === currentId);
      const targetIdx = TABS.findIndex((t) => t.id === targetId);
      if (targetIdx === -1) return;

      // On tablet portrait & mobile (stacked single-column layout), switch tabs cleanly without 2-page WebGL curl
      if (window.innerWidth <= 900) {
        playStartFlipSound();
        setFlipState(null);
        setActiveTabId(targetId);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (flipState) {
        setActiveTabId(currentId);
      }

      const direction = targetIdx > currentIdx ? 'next' : 'prev';
      setFlipState({ fromId: currentId, toId: targetId, direction, ready: false });
    },
    [activeTabId, flipState, playStartFlipSound]
  );

  const handleFlipReady = useCallback(() => {
    setFlipState((prev) => (prev ? { ...prev, ready: true } : prev));
  }, []);

  const handleFlipComplete = useCallback(() => {
    setFlipState((prev) => {
      if (prev) setActiveTabId(prev.toId);
      return null;
    });
  }, []);

  useEffect(() => {
    return () => {
      if (openTimerRef.current) clearTimeout(openTimerRef.current);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const handleCloseNotebook = useCallback(() => {
    if (!isOpen || closingAnim) return;

    playStartFlipSound();
    setFlipState(null);
    setCaseStudyProjectId(null);

    // On tablet portrait & mobile (stacked single-column layout), close directly without 2-page horizontal zoom
    if (window.innerWidth <= 900) {
      setIsOpen(false);
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const shellWidth = Math.min(1180, vw);
    const openLeft = (vw - shellWidth) / 2 + 28;
    const openWidth = shellWidth - 56 - 44;
    const availTop = 14 + 54 + 10;
    const availHeight = vh - availTop - 10 - 57 - 12 - 28;
    const openHeight = Math.min(660, availHeight);
    const openTop = availTop + (availHeight - openHeight) / 2;

    const rect = lastCoverRectRef.current || {
      left: (vw - 300) / 2,
      top: (vh - 430) / 2,
      width: 300,
      height: 430,
    };

    const targetSpineX = openLeft + openWidth / 2;
    const targetCenterY = openTop + openHeight / 2;
    const dx = targetSpineX - rect.left;
    const dy = targetCenterY - (rect.top + rect.height / 2);
    const scaleX = openWidth / (rect.width * 2);
    const scaleY = openHeight / rect.height;

    setIsOpen(false);
    setClosingAnim({
      left: rect.left,
      top: rect.top,
      width: rect.width,
      height: rect.height,
      dx,
      dy,
      scaleX,
      scaleY,
    });

    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      playEndFlipSound();
      setClosingAnim(null);
      closeTimerRef.current = null;
    }, CLOSE_ANIM_MS);
  }, [isOpen, closingAnim, playStartFlipSound, playEndFlipSound]);

  // Browser Back button closes the open notebook cleanly
  useEffect(() => {
    const onPopState = () => {
      if (isOpen) {
        handleCloseNotebook();
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [isOpen, handleCloseNotebook]);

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

      if (caseStudyProjectId) {
        if (e.key === 'Escape') {
          setCaseStudyProjectId(null);
        }
        return;
      }

      const currentIdx = TABS.findIndex(
        (t) => t.id === (flipState ? flipState.toId : activeTabId)
      );

      if (e.key === 'ArrowRight' && currentIdx < TABS.length - 1) {
        flipToTab(TABS[currentIdx + 1].id);
      } else if (e.key === 'ArrowLeft') {
        if (currentIdx > 0) {
          flipToTab(TABS[currentIdx - 1].id);
        } else {
          handleCloseNotebook();
        }
      } else if (e.key >= '1' && e.key <= String(TABS.length)) {
        flipToTab(TABS[Number(e.key) - 1].id);
      } else if (e.key === 'Escape') {
        handleCloseNotebook();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, caseStudyProjectId, activeTabId, flipState, flipToTab, handleCloseNotebook]);

  const sharedSpreadProps = {
    archiveCategory,
    setArchiveCategory,
    archiveQuery,
    setArchiveQuery,
    selectedProjectId,
    setSelectedProjectId,
    selectedWorkId,
    setSelectedWorkId,
    onOpenCaseStudy: (id) => setCaseStudyProjectId(id),
    selectedSongId,
    setSelectedSongId,
    todos,
    onToggleTodo: handleToggleTodo,
    copiedEmail,
    onCopyEmail: handleCopyEmail,
  };

  const renderPageFrame = (tabId, side) => {
    const tab = TABS.find((t) => t.id === tabId) || TABS[0];
    const pageNum = side === 'left' ? tab.leftPage : tab.rightPage;

    return (
      <div className={`spread-page spread-page-${side}`}>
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

  // Only reveal the incoming underlying page once WebGL frame 0 is drawn on top (zero flicker!)
  const staticLeftTabId =
    flipState && flipState.ready
      ? flipState.direction === 'next'
        ? flipState.fromId
        : flipState.toId
      : flipState
        ? flipState.fromId
        : activeTabId;

  const staticRightTabId =
    flipState && flipState.ready
      ? flipState.direction === 'next'
        ? flipState.toId
        : flipState.fromId
      : flipState
        ? flipState.fromId
        : activeTabId;

  const handleOpenNotebook = (targetTabId = 'about', rect = null) => {
    if (closingAnim) return;
    setActiveTabId(targetTabId);
    setFlipState(null);
    playStartFlipSound();

    try {
      window.history.pushState({ notebookOpen: true, tab: targetTabId }, '');
    } catch {
      // Ignore history errors in restricted contexts
    }

    if (!rect || rect.width === 0 || window.innerWidth <= 900) {
      setIsOpen(true);
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    lastCoverRectRef.current = {
      left: rect.left,
      top: rect.top,
      width: rect.width,
      height: rect.height,
    };

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const shellWidth = Math.min(1180, vw);
    const openLeft = (vw - shellWidth) / 2 + 28;
    const openWidth = shellWidth - 56 - 44;
    const availTop = 14 + 54 + 10;
    const availHeight = vh - availTop - 10 - 57 - 12 - 28;
    const openHeight = Math.min(660, availHeight);
    const openTop = availTop + (availHeight - openHeight) / 2;

    const targetSpineX = openLeft + openWidth / 2;
    const targetCenterY = openTop + openHeight / 2;
    const dx = targetSpineX - rect.left;
    const dy = targetCenterY - (rect.top + rect.height / 2);
    const scaleX = openWidth / (rect.width * 2);
    const scaleY = openHeight / rect.height;

    setOpeningAnim({
      left: rect.left,
      top: rect.top,
      width: rect.width,
      height: rect.height,
      dx,
      dy,
      scaleX,
      scaleY,
    });

    if (openTimerRef.current) clearTimeout(openTimerRef.current);
    openTimerRef.current = setTimeout(() => {
      playEndFlipSound();
      setIsOpen(true);
      setOpeningAnim(null);
      openTimerRef.current = null;
    }, OPEN_ANIM_MS);
  };

  return (
    <div className="app-root theme-light">
      {!isOpen && (
        <FigmaLanding
          onOpenNotebook={handleOpenNotebook}
          isTransitioning={Boolean(openingAnim || closingAnim)}
        />
      )}

      {(isOpen || openingAnim) && (
        <main
          className={`open-stage ${
            openingAnim && !isOpen ? 'open-stage-prewarm' : ''
          }`}
          aria-hidden={Boolean(openingAnim && !isOpen)}
        >
          <div className="open-shell">
            <SiteHeader
              onLogoClick={handleCloseNotebook}
              onResumeClick={() => flipToTab('work')}
              activeTabId={displayTabId}
            />

            <div className="open-notebook-assembly">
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
                      <span className="index-tab-label">{tab.label.toLowerCase()}</span>
                    </button>
                  );
                })}
              </nav>

              <div className="open-book-cover floral-leather-frame">
                <div className="open-leather-clasp" aria-hidden="true">
                  <span className="open-clasp-button" />
                </div>

                <div className="spread-book">
                  <div className="spread-half spread-half-left">
                    {renderPageFrame(staticLeftTabId, 'left')}
                  </div>
                  <div className="spread-half spread-half-right">
                    {renderPageFrame(staticRightTabId, 'right')}
                  </div>

                  <div className="book-spine-gutter" aria-hidden="true" />

                  {!flipState && (
                    <>
                      <button
                        type="button"
                        className="page-corner-peel page-corner-prev"
                        onClick={() =>
                          displayTabIndex > 0
                            ? flipToTab(TABS[displayTabIndex - 1].id)
                            : handleCloseNotebook()
                        }
                        aria-label={
                          displayTabIndex > 0
                            ? `Flip back to ${TABS[displayTabIndex - 1].label}`
                            : 'Close notebook'
                        }
                        title={
                          displayTabIndex > 0
                            ? `← ${TABS[displayTabIndex - 1].label.toLowerCase()}`
                            : 'close notebook'
                        }
                      />

                      {displayTabIndex < TABS.length - 1 && (
                        <button
                          type="button"
                          className="page-corner-peel page-corner-next"
                          onClick={() => flipToTab(TABS[displayTabIndex + 1].id)}
                          aria-label={`Flip forward to ${TABS[displayTabIndex + 1].label}`}
                          title={`${TABS[displayTabIndex + 1].label.toLowerCase()} →`}
                        />
                      )}
                    </>
                  )}

                  {flipState && (
                    <CurvedFlipLeaf
                      key={`${flipState.fromId}-${flipState.toId}-${flipState.direction}`}
                      direction={flipState.direction}
                      frontContent={
                        flipState.direction === 'next'
                          ? renderPageFrame(flipState.fromId, 'right')
                          : renderPageFrame(flipState.fromId, 'left')
                      }
                      backContent={
                        flipState.direction === 'next'
                          ? renderPageFrame(flipState.toId, 'left')
                          : renderPageFrame(flipState.toId, 'right')
                      }
                      onReady={handleFlipReady}
                      onStartSound={playStartFlipSound}
                      onEndSound={playEndFlipSound}
                      onComplete={handleFlipComplete}
                    />
                  )}
                </div>
              </div>
            </div>

            <ChloaiBar showChips={false} />
          </div>

          <WashiFooter />

          {caseStudyProjectId && (
            <CaseStudyView
              project={PROJECTS.find((p) => p.id === caseStudyProjectId)}
              onClose={() => setCaseStudyProjectId(null)}
              onSelectProject={(nextId) => {
                setSelectedProjectId(nextId);
                setCaseStudyProjectId(nextId);
              }}
            />
          )}
        </main>
      )}

      {(openingAnim || closingAnim) && (() => {
        const anim = openingAnim || closingAnim;
        const isClosing = Boolean(closingAnim);
        return (
          <div className="opening-stage-overlay" aria-hidden="true">
            <div
              className={`opening-actor ${isClosing ? 'is-closing' : ''}`}
              style={{
                left: `${anim.left}px`,
                top: `${anim.top}px`,
                width: `${anim.width}px`,
                height: `${anim.height}px`,
                '--open-dx': `${anim.dx}px`,
                '--open-dy': `${anim.dy}px`,
                '--open-scale-x': anim.scaleX,
                '--open-scale-y': anim.scaleY,
              }}
            >
              <div className="opening-right-page" />

              <div className={`opening-cover-leaf ${isClosing ? 'is-closing' : ''}`}>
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
        );
      })()}
    </div>
  );
}
