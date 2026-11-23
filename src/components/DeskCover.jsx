import React, { useRef, useState } from 'react';
import { PROFILE } from '../data/portfolio';

const INITIAL_STICKERS = [
  { id: 'clam', x: 8, y: 8, rotate: -10, z: 1 },
  { id: 'yarn', x: 72, y: 9, rotate: 9, z: 2 },
  { id: 'daisy', x: 9, y: 74, rotate: -6, z: 3 },
  { id: 'stamp', x: 45, y: 81, rotate: 4, z: 4 },
  { id: 'star', x: 76, y: 44, rotate: 14, z: 5 },
  { id: 'matcha', x: 4, y: 40, rotate: -9, z: 6 },
];

function StickerArt({ id }) {
  switch (id) {
    case 'clam':
      return (
        <svg viewBox="0 0 90 78" className="sticker-svg" aria-hidden="true">
          <path
            d="M45 68 C22 68 8 52 10 34 C12 18 27 10 45 10 C63 10 78 18 80 34 C82 52 68 68 45 68 Z"
            fill="#F6D5DC"
            stroke="#7D3F4D"
            strokeWidth="2.4"
          />
          <path d="M45 64 L45 13" stroke="#7D3F4D" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M45 64 L26 18" stroke="#7D3F4D" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M45 64 L64 18" stroke="#7D3F4D" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M45 64 L14 34" stroke="#7D3F4D" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M45 64 L76 34" stroke="#7D3F4D" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="38" cy="44" r="2.2" fill="#382A24" />
          <circle cx="52" cy="44" r="2.2" fill="#382A24" />
          <path d="M42 49 Q45 52 48 49" fill="none" stroke="#382A24" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'yarn':
      return (
        <svg viewBox="0 0 92 84" className="sticker-svg" aria-hidden="true">
          <line x1="12" y1="68" x2="78" y2="14" stroke="#B89574" strokeWidth="5" strokeLinecap="round" />
          <path d="M75 16 Q82 10 79 20" fill="none" stroke="#B89574" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="44" cy="45" r="26" fill="#D9E6CC" stroke="#3E5930" strokeWidth="2.4" />
          <path d="M23 36 Q44 26 65 36" fill="none" stroke="#3E5930" strokeWidth="1.8" />
          <path d="M20 48 Q44 38 68 48" fill="none" stroke="#3E5930" strokeWidth="1.8" />
          <path d="M26 60 Q44 50 62 60" fill="none" stroke="#3E5930" strokeWidth="1.8" />
          <path d="M36 20 Q28 45 38 69" fill="none" stroke="#3E5930" strokeWidth="1.8" />
          <path d="M55 21 Q63 45 53 68" fill="none" stroke="#3E5930" strokeWidth="1.8" />
        </svg>
      );
    case 'daisy':
      return (
        <svg viewBox="0 0 84 84" className="sticker-svg" aria-hidden="true">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <ellipse
              key={deg}
              cx="42"
              cy="19"
              rx="8.5"
              ry="14"
              fill="#FFF9F0"
              stroke="#7D3F4D"
              strokeWidth="2"
              transform={`rotate(${deg} 42 42)`}
            />
          ))}
          <circle cx="42" cy="42" r="12" fill="#F6E6B4" stroke="#7D3F4D" strokeWidth="2.2" />
          <circle cx="38" cy="40" r="1.7" fill="#382A24" />
          <circle cx="46" cy="40" r="1.7" fill="#382A24" />
          <path d="M39 45 Q42 48 45 45" fill="none" stroke="#382A24" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'star':
      return (
        <svg viewBox="0 0 76 76" className="sticker-svg" aria-hidden="true">
          <path
            d="M38 8 L46 27 L67 29 L51 43 L56 64 L38 53 L20 64 L25 43 L9 29 L30 27 Z"
            fill="#F6E6B4"
            stroke="#6D5318"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <circle cx="33" cy="37" r="1.8" fill="#382A24" />
          <circle cx="43" cy="37" r="1.8" fill="#382A24" />
          <path d="M35 42 Q38 45 41 42" fill="none" stroke="#382A24" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'matcha':
      return (
        <svg viewBox="0 0 80 86" className="sticker-svg" aria-hidden="true">
          <line x1="46" y1="8" x2="40" y2="26" stroke="#D99AA8" strokeWidth="4.5" strokeLinecap="round" />
          <path
            d="M20 26 L60 26 L54 72 C53.5 75 50 77 40 77 C30 77 26.5 75 26 72 Z"
            fill="#D9E6CC"
            stroke="#3E5930"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path d="M22 36 Q40 42 58 36" fill="none" stroke="#FFF9F0" strokeWidth="4.5" strokeLinecap="round" />
          <rect x="17" y="21" width="46" height="7" rx="3.5" fill="#FFF9F0" stroke="#3E5930" strokeWidth="2.2" />
          <circle cx="35" cy="52" r="1.8" fill="#382A24" />
          <circle cx="45" cy="52" r="1.8" fill="#382A24" />
          <path d="M37 57 Q40 60 43 57" fill="none" stroke="#382A24" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'stamp':
    default:
      return (
        <div className="sticker-stamp-pill">
          <span>design · code · crafts</span>
        </div>
      );
  }
}

/* Realistic 3D Architectural Desk Lamp (top-down studio view) */
function RealisticLamp3D({ isLampOn }) {
  return (
    <svg viewBox="0 0 260 260" className="desk-lamp-svg" aria-hidden="true">
      <defs>
        {/* Heavy cast base metallic gradient */}
        <radialGradient id="lampBase" cx="38%" cy="34%" r="65%">
          <stop offset="0%" stopColor={isLampOn ? '#877265' : '#4a3f3a'} />
          <stop offset="55%" stopColor={isLampOn ? '#534137' : '#2d2623'} />
          <stop offset="100%" stopColor="#1e1714" />
        </radialGradient>
        {/* Brushed brass collar */}
        <linearGradient id="brassMetal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={isLampOn ? '#f5dfa8' : '#8f7d5b'} />
          <stop offset="40%" stopColor={isLampOn ? '#c9a35d' : '#65573e'} />
          <stop offset="75%" stopColor={isLampOn ? '#8b6830' : '#433827'} />
          <stop offset="100%" stopColor={isLampOn ? '#dfbf78' : '#7a6a4d'} />
        </linearGradient>
        {/* 3D sculpted matte-cream / warm metallic dome shade */}
        <radialGradient id="lampShade3D" cx="34%" cy="30%" r="70%">
          <stop offset="0%" stopColor={isLampOn ? '#fffcf4' : '#726761'} />
          <stop offset="28%" stopColor={isLampOn ? '#efe3cc' : '#524944'} />
          <stop offset="68%" stopColor={isLampOn ? '#c7b396' : '#332c29'} />
          <stop offset="100%" stopColor={isLampOn ? '#7e6a54' : '#1b1614'} />
        </radialGradient>
        {/* Warm bulb halo peeking under the rim */}
        <radialGradient id="bulbSpill" cx="62%" cy="62%" r="55%">
          <stop offset="0%" stopColor="rgba(255, 232, 160, 0.95)" />
          <stop offset="45%" stopColor="rgba(255, 214, 125, 0.45)" />
          <stop offset="100%" stopColor="rgba(255, 214, 125, 0)" />
        </radialGradient>
        {/* Specular highlight curve */}
        <linearGradient id="domeSheen" x1="15%" y1="10%" x2="85%" y2="85%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.75)" />
          <stop offset="50%" stopColor="rgba(255,255,255,0.08)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0)" />
        </linearGradient>
        <filter id="softCast" x="-30%" y="-30%" width="180%" height="180%">
          <feDropShadow dx="10" dy="16" stdDeviation="10" floodColor="#140c08" floodOpacity="0.46" />
        </filter>
      </defs>

      {/* Warm bulb glow spilling out from beneath shade when ON */}
      {isLampOn && <circle cx="178" cy="176" r="76" fill="url(#bulbSpill)" />}

      <g filter="url(#softCast)">
        {/* Weighted desk base */}
        <circle cx="48" cy="48" r="36" fill="url(#lampBase)" />
        <circle cx="48" cy="48" r="35" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />
        {/* Brass stem socket */}
        <circle cx="48" cy="48" r="14" fill="url(#brassMetal)" />
        <circle cx="48" cy="48" r="6" fill="#2d221c" />

        {/* Twin articulated brass-and-steel arm */}
        <line x1="56" y1="50" x2="146" y2="128" stroke="#2c221d" strokeWidth="9" strokeLinecap="round" />
        <line x1="50" y1="56" x2="140" y2="134" stroke="url(#brassMetal)" strokeWidth="5.5" strokeLinecap="round" />
        {/* Mid elbow joint */}
        <circle cx="101" cy="95" r="7.5" fill="url(#brassMetal)" stroke="#2c221d" strokeWidth="1.8" />
        <circle cx="101" cy="95" r="2.6" fill="#2c221d" />

        {/* Brass neck hinge connecting to shade */}
        <ellipse
          cx="148"
          cy="138"
          rx="15"
          ry="11"
          transform="rotate(42 148 138)"
          fill="url(#brassMetal)"
          stroke="#2c221d"
          strokeWidth="1.6"
        />

        {/* 3D Sculpted Dome Shade */}
        <ellipse
          cx="172"
          cy="162"
          rx="58"
          ry="54"
          transform="rotate(-24 172 162)"
          fill="url(#lampShade3D)"
        />
        {/* Rim bevel */}
        <ellipse
          cx="172"
          cy="162"
          rx="57.5"
          ry="53.5"
          transform="rotate(-24 172 162)"
          fill="none"
          stroke={isLampOn ? 'rgba(255, 244, 214, 0.55)' : 'rgba(255,255,255,0.12)'}
          strokeWidth="1.6"
        />
        {/* Curved specular sheen */}
        <ellipse
          cx="158"
          cy="146"
          rx="34"
          ry="20"
          transform="rotate(-34 158 146)"
          fill="url(#domeSheen)"
        />

        {/* Top brass vent cap & tactile click switch */}
        <circle cx="163" cy="153" r="14" fill="url(#brassMetal)" stroke="#3b2b1e" strokeWidth="1.4" />
        <circle cx="163" cy="153" r="6.5" fill={isLampOn ? '#fff2c4' : '#4a403a'} stroke="#3b2b1e" strokeWidth="1.4" />
        {/* Tiny power indicator dot */}
        <circle cx="163" cy="153" r="2.2" fill={isLampOn ? '#f5b841' : '#26201d'} />
      </g>
    </svg>
  );
}

/* Realistic Stainless-Steel Craft Scissors (top-down view) */
function RealisticScissors() {
  return (
    <svg viewBox="0 0 180 340" className="desk-prop-svg scissors-svg" aria-hidden="true">
      <defs>
        <linearGradient id="steelBladeA" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#d7dbe0" />
          <stop offset="35%" stopColor="#ffffff" />
          <stop offset="70%" stopColor="#a7aeb6" />
          <stop offset="100%" stopColor="#697079" />
        </linearGradient>
        <linearGradient id="steelBladeB" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8d949d" />
          <stop offset="45%" stopColor="#e5e8ec" />
          <stop offset="100%" stopColor="#636a73" />
        </linearGradient>
        <linearGradient id="steelHandle" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f3f5f7" />
          <stop offset="45%" stopColor="#aeb5be" />
          <stop offset="85%" stopColor="#6b727b" />
          <stop offset="100%" stopColor="#dfe3e8" />
        </linearGradient>
      </defs>

      {/* Bottom blade (left to tip) */}
      <path
        d="M90 14 L76 154 L94 166 L98 22 Z"
        fill="url(#steelBladeB)"
        stroke="#525861"
        strokeWidth="1"
      />
      {/* Top blade (right to tip) */}
      <path
        d="M92 12 L106 154 L86 166 L85 24 Z"
        fill="url(#steelBladeA)"
        stroke="#525861"
        strokeWidth="1"
      />
      {/* Cutting edge specular line */}
      <line x1="91" y1="18" x2="90" y2="152" stroke="rgba(255,255,255,0.75)" strokeWidth="1.2" />

      {/* Left shank & finger loop */}
      <path
        d="M84 156 L66 232 C54 234 32 246 28 274 C24 302 44 324 68 320 C88 317 94 294 84 268 L88 164 Z
           M50 274 C53 258 67 251 74 264 C80 278 75 300 62 303 C50 306 46 290 50 274 Z"
        fill="url(#steelHandle)"
        fillRule="evenodd"
        stroke="#4f555e"
        strokeWidth="1.2"
      />

      {/* Right shank & finger loop */}
      <path
        d="M96 156 L114 232 C126 234 148 246 152 274 C156 302 136 324 112 320 C92 317 86 294 96 268 L92 164 Z
           M130 274 C127 258 113 251 106 264 C100 278 105 300 118 303 C130 306 134 290 130 274 Z"
        fill="url(#steelHandle)"
        fillRule="evenodd"
        stroke="#4f555e"
        strokeWidth="1.2"
      />

      {/* Pivot screw */}
      <circle cx="90" cy="156" r="7.5" fill="#d9dde2" stroke="#484e56" strokeWidth="1.4" />
      <circle cx="90" cy="156" r="4.8" fill="#a8afb8" />
      <line x1="86" y1="153" x2="94" y2="159" stroke="#3c4249" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

/* Realistic Black Pilot Juice 0.5mm Gel Pen (top-down view) */
function RealisticPilotJuicePen() {
  return (
    <svg viewBox="0 0 64 380" className="desk-prop-svg pilot-juice-svg" aria-hidden="true">
      <defs>
        <linearGradient id="juiceBarrel" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1b1c1e" />
          <stop offset="28%" stopColor="#45484e" />
          <stop offset="48%" stopColor="#26282c" />
          <stop offset="82%" stopColor="#161719" />
          <stop offset="100%" stopColor="#35383d" />
        </linearGradient>
        <linearGradient id="juiceGrip" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#111214" />
          <stop offset="35%" stopColor="#2d3035" />
          <stop offset="70%" stopColor="#141517" />
          <stop offset="100%" stopColor="#222428" />
        </linearGradient>
        <linearGradient id="chromeTip" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#868b92" />
          <stop offset="40%" stopColor="#f5f7f9" />
          <stop offset="75%" stopColor="#6a7078" />
          <stop offset="100%" stopColor="#b8bec6" />
        </linearGradient>
        <linearGradient id="juiceClip" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#5c6068" />
          <stop offset="45%" stopColor="#cfd4dc" />
          <stop offset="100%" stopColor="#464950" />
        </linearGradient>
      </defs>

      {/* Retractable knock top */}
      <rect x="24" y="10" width="16" height="26" rx="5" fill="#17181a" stroke="#3c4047" strokeWidth="1" />
      <rect x="26" y="14" width="4" height="18" rx="2" fill="rgba(255,255,255,0.22)" />

      {/* Top collar ring */}
      <rect x="20" y="34" width="24" height="10" rx="2.5" fill="#232529" />

      {/* Main translucent smoke-black barrel */}
      <rect x="19" y="42" width="26" height="196" rx="4" fill="url(#juiceBarrel)" stroke="#111" strokeWidth="1" />
      {/* Inner black gel ink refill tube visible through barrel */}
      <rect x="28" y="54" width="8" height="176" rx="2" fill="#0c0d0e" opacity="0.72" />
      {/* Glossy vertical plastic specular reflection */}
      <rect x="23" y="46" width="3.5" height="188" rx="1.7" fill="rgba(255,255,255,0.24)" />

      {/* Subtle white Pilot Juice 0.5 barrel print */}
      <text
        x="32"
        y="174"
        fill="rgba(255,255,255,0.78)"
        fontSize="8.5"
        fontFamily="DM Sans, sans-serif"
        fontWeight="600"
        letterSpacing="0.8"
        textAnchor="middle"
        transform="rotate(90 32 174)"
      >
        PILOT Juice 0.5
      </text>

      {/* Iconic spring-loaded binder clip on the side */}
      <rect x="43" y="42" width="7" height="16" rx="2" fill="#3a3d42" />
      <path
        d="M44 48 L51 50 L50 132 C50 137 46 139 44 136 Z"
        fill="url(#juiceClip)"
        stroke="#2a2d32"
        strokeWidth="0.9"
      />
      <circle cx="46" cy="54" r="1.8" fill="#1a1c1f" />

      {/* Black matte ergonomic rubber grip */}
      <rect x="18" y="236" width="28" height="92" rx="5" fill="url(#juiceGrip)" stroke="#0d0e10" strokeWidth="1" />
      {/* Subtle rubber grip highlight */}
      <rect x="22" y="242" width="4" height="80" rx="2" fill="rgba(255,255,255,0.1)" />

      {/* Tapered nose cone */}
      <polygon points="19,328 45,328 38,356 26,356" fill="url(#juiceBarrel)" stroke="#141517" strokeWidth="0.9" />
      {/* Chrome needle-tip & 0.5mm ballpoint */}
      <polygon points="27,356 37,356 33.4,371 30.6,371" fill="url(#chromeTip)" />
      <circle cx="32" cy="372" r="1.6" fill="#111" />
    </svg>
  );
}

export default function DeskCover({ isLampOn, onToggleLamp, onOpenNotebook }) {
  const coverRef = useRef(null);
  const [stickers, setStickers] = useState(INITIAL_STICKERS);
  const [draggingId, setDraggingId] = useState(null);
  const dragStateRef = useRef(null);

  const handleStickerPointerDown = (e, sticker) => {
    e.stopPropagation();
    const coverEl = coverRef.current;
    if (!coverEl) return;

    const rect = coverEl.getBoundingClientRect();
    const maxZ = Math.max(...stickers.map((s) => s.z), 1);

    setStickers((prev) =>
      prev.map((s) => (s.id === sticker.id ? { ...s, z: maxZ + 1 } : s))
    );
    setDraggingId(sticker.id);

    dragStateRef.current = {
      id: sticker.id,
      startX: e.clientX,
      startY: e.clientY,
      origX: sticker.x,
      origY: sticker.y,
      rectW: rect.width,
      rectH: rect.height,
      moved: false,
    };

    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleStickerPointerMove = (e) => {
    const drag = dragStateRef.current;
    if (!drag) return;

    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    if (Math.hypot(dx, dy) > 3) {
      drag.moved = true;
    }

    const dxPct = (dx / drag.rectW) * 100;
    const dyPct = (dy / drag.rectH) * 100;

    const nextX = Math.max(-28, Math.min(104, drag.origX + dxPct));
    const nextY = Math.max(-16, Math.min(96, drag.origY + dyPct));

    setStickers((prev) =>
      prev.map((s) =>
        s.id === drag.id ? { ...s, x: nextX, y: nextY } : s
      )
    );
  };

  const handleStickerPointerUp = (e) => {
    e.stopPropagation();
    if (!dragStateRef.current) return;
    dragStateRef.current = null;
    setDraggingId(null);
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleStickerClick = (e) => {
    // Clicking or releasing a sticker should never open the notebook
    e.stopPropagation();
  };

  return (
    <div className={`desk-topview ${isLampOn ? 'lamp-on' : 'lamp-off'}`}>
      {/* Hidden SVG filter for realistic pebbled leather texture */}
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <defs>
          <filter id="leatherGrain" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.72"
              numOctaves="4"
              seed="7"
              result="noise"
            />
            <feDiffuseLighting
              in="noise"
              lightingColor="#e7d4c0"
              surfaceScale="1.65"
              result="lit"
            >
              <feDistantLight azimuth="45" elevation="58" />
            </feDiffuseLighting>
            <feColorMatrix
              type="saturate"
              values="0.22"
              in="lit"
              result="grain"
            />
          </filter>
        </defs>
      </svg>

      {/* Warm volumetric desk lamp light cone */}
      <div className="lamp-light-cone" aria-hidden="true" />

      {/* Realistic 3D Clickable Desk Lamp (no annotation box!) */}
      <button
        type="button"
        className="desk-lamp-btn"
        onClick={onToggleLamp}
        aria-label={
          isLampOn
            ? 'Turn desk lamp off (dark mode)'
            : 'Turn desk lamp on (light mode)'
        }
      >
        <RealisticLamp3D isLampOn={isLampOn} />
      </button>

      {/* Scattered Desk Items */}
      {/* 1. Chloe's real pink 3.0mm crochet hook (bottom-left of table) */}
      <img
        src="/assets/crochet-hook.png"
        alt=""
        aria-hidden="true"
        className="desk-item-crochet"
        draggable={false}
      />

      {/* 2. Realistic stainless-steel scissors (top-right of table) */}
      <div className="desk-item-scissors" aria-hidden="true">
        <RealisticScissors />
      </div>

      {/* 3. Realistic black Pilot Juice 0.5mm pen (bottom-right of table) */}
      <div className="desk-item-pen" aria-hidden="true">
        <RealisticPilotJuicePen />
      </div>

      {/* Closed 3D Leather Moleskine Journal — hovers open slightly, clicks to open */}
      <div className="closed-journal-stage">
        <div
          className="closed-journal-book"
          role="button"
          tabIndex={0}
          aria-label="Open Chloe's Notebook"
          onClick={onOpenNotebook}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenNotebook();
            }
          }}
        >
          {/* Back cover + realistic cream dotted inner page revealed on hover */}
          <div className="closed-inner-page" aria-hidden="true">
            <div className="closed-inner-page-content">
              <span className="inner-peek-label">CHLOE CHUA · VOL. 01</span>
              <span className="inner-peek-hand">open me ✿</span>
            </div>
          </div>

          {/* Pink silk ribbon bookmark peeking out from the bottom */}
          <div className="closed-ribbon" aria-hidden="true" />

          {/* Hinged 3D Leather Front Cover */}
          <div className="closed-leather-front" ref={coverRef}>
            {/* Real pebbled leather grain texture overlay */}
            <div className="leather-grain-layer" aria-hidden="true" />
            <div className="leather-sheen-layer" aria-hidden="true" />

            {/* Spine hinge crease & stitched perimeter */}
            <div className="closed-spine" aria-hidden="true" />
            <div className="leather-perimeter-stitch" aria-hidden="true" />

            {/* Woven elastic closure band */}
            <div className="closed-elastic-band" aria-hidden="true" />

            {/* Blind-debossed / inlaid cover title plate (NO button!) */}
            <div className="cover-debossed-plate">
              <span className="cover-vol">NOTEBOOK · VOL. 01</span>
              <h1 className="cover-title">{PROFILE.name}</h1>
              <p className="cover-subtitle">{PROFILE.tagline}</p>
            </div>

            {/* Draggable Stickers Layer */}
            {stickers.map((sticker) => {
              const isDragging = draggingId === sticker.id;
              return (
                <div
                  key={sticker.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`Drag ${sticker.id} sticker`}
                  className={`draggable-sticker ${isDragging ? 'is-dragging' : ''}`}
                  style={{
                    left: `${sticker.x}%`,
                    top: `${sticker.y}%`,
                    zIndex: sticker.z,
                    transform: `rotate(${sticker.rotate}deg) scale(${isDragging ? 1.09 : 1})`,
                  }}
                  onPointerDown={(e) => handleStickerPointerDown(e, sticker)}
                  onPointerMove={handleStickerPointerMove}
                  onPointerUp={handleStickerPointerUp}
                  onPointerCancel={handleStickerPointerUp}
                  onClick={handleStickerClick}
                >
                  <StickerArt id={sticker.id} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
