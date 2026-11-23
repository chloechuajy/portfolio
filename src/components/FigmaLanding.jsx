import React, { useRef, useState } from 'react';
import SiteHeader from './SiteHeader';
import ChloaiBar from './ChloaiBar';

const INITIAL_FIGMA_STICKERS = [
  {
    id: 'yarn',
    src: '/figma/sticker-yarn.png',
    alt: 'Yarn basket sticker',
    x: 15,
    y: 28,
    width: 115,
    height: 115,
    rotate: -15,
    z: 2,
  },
  {
    id: 'gingham-star',
    src: '/figma/sticker-gingham-star.png',
    alt: 'Yellow gingham star sticker',
    x: 172,
    y: 48,
    width: 127,
    height: 127,
    rotate: -15,
    z: 3,
  },
  {
    id: 'laptop',
    src: '/figma/sticker-laptop.png',
    alt: 'Tiny laptop sticker',
    x: 68,
    y: 248,
    width: 92,
    height: 92,
    rotate: 0,
    z: 4,
  },
  {
    id: 'plush',
    src: '/figma/sticker-plush.png',
    alt: 'Plush monkey sticker',
    x: 117,
    y: 317,
    width: 203,
    height: 141,
    rotate: 0,
    z: 5,
  },
];

export default function FigmaLanding({ onOpenNotebook, isTransitioning }) {
  const notebookStageRef = useRef(null);
  const [stickers, setStickers] = useState(INITIAL_FIGMA_STICKERS);
  const [draggingId, setDraggingId] = useState(null);
  const dragRef = useRef(null);

  const triggerOpen = (targetTabId = 'about') => {
    if (isTransitioning) return;
    const rect = notebookStageRef.current?.getBoundingClientRect();
    onOpenNotebook(targetTabId, rect);
  };

  const handleStickerPointerDown = (e, sticker) => {
    e.stopPropagation();
    const maxZ = Math.max(...stickers.map((s) => s.z), 2);
    setStickers((prev) =>
      prev.map((s) => (s.id === sticker.id ? { ...s, z: maxZ + 1 } : s))
    );
    setDraggingId(sticker.id);

    dragRef.current = {
      id: sticker.id,
      startX: e.clientX,
      startY: e.clientY,
      origX: sticker.x,
      origY: sticker.y,
    };

    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleStickerPointerMove = (e) => {
    const drag = dragRef.current;
    if (!drag) return;

    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;

    setStickers((prev) =>
      prev.map((s) =>
        s.id === drag.id
          ? {
              ...s,
              x: Math.max(-70, Math.min(300, drag.origX + dx)),
              y: Math.max(-50, Math.min(410, drag.origY + dy)),
            }
          : s
      )
    );
  };

  const handleStickerPointerUp = (e) => {
    e.stopPropagation();
    if (!dragRef.current) return;
    dragRef.current = null;
    setDraggingId(null);
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <div className={`figma-landing ${isTransitioning ? 'is-transitioning' : ''}`}>
      <div className="figma-shell">
        <SiteHeader
          onLogoClick={() => triggerOpen('about')}
          onNavClick={(tabId) => triggerOpen(tabId)}
        />

        {/* Main Hero Row */}
        <section className="figma-hero">
          <div className="figma-hero-left">
            <div className="figma-title-lockup">
              <img
                src="/figma/title-shadow.png"
                alt=""
                aria-hidden="true"
                className="figma-title-shadow"
                draggable={false}
              />
              <div className="figma-title-crop">
                <img
                  src="/figma/title-text.png"
                  alt="I am chloe,"
                  draggable={false}
                />
              </div>
            </div>

            <div className="figma-intro-copy">
              <p>
                a final year{' '}
                <mark className="figma-highlight">information engineering</mark>{' '}
                <mark className="figma-highlight">&amp; media</mark> student at NTU!
              </p>
              <p>probably somewhere between code, design and yarn</p>
            </div>
          </div>

          <div className="figma-hero-right">
            <div className="figma-starburst-wrap" aria-hidden="true">
              <img
                src="/figma/starburst.png"
                alt=""
                className="figma-starburst-img"
                draggable={false}
              />
            </div>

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

                {stickers.map((sticker) => {
                  const isDragging = draggingId === sticker.id;
                  return (
                    <div
                      key={sticker.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`Drag ${sticker.alt}`}
                      className={`figma-sticker ${isDragging ? 'is-dragging' : ''}`}
                      style={{
                        left: `${sticker.x}px`,
                        top: `${sticker.y}px`,
                        width: `${sticker.width}px`,
                        height: `${sticker.height}px`,
                        zIndex: sticker.z,
                        transform: `rotate(${sticker.rotate}deg) scale(${
                          isDragging ? 1.07 : 1
                        })`,
                      }}
                      onPointerDown={(e) => handleStickerPointerDown(e, sticker)}
                      onPointerMove={handleStickerPointerMove}
                      onPointerUp={handleStickerPointerUp}
                      onPointerCancel={handleStickerPointerUp}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <img
                        src={sticker.src}
                        alt={sticker.alt}
                        draggable={false}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <ChloaiBar showChips />
      </div>
    </div>
  );
}
