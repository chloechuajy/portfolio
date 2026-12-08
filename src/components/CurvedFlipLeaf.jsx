import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import html2canvas from 'html2canvas';

const DURATION_MS = 720;
const SEG_X = 42;
const SEG_Y = 12;

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function createFallbackPaperCanvas(width, height) {
  const c = document.createElement('canvas');
  c.width = Math.max(2, Math.round(width));
  c.height = Math.max(2, Math.round(height));
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#fffdfa';
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.fillStyle = 'rgba(139, 112, 103, 0.22)';
  for (let y = 14; y < c.height; y += 22) {
    for (let x = 14; x < c.width; x += 22) {
      ctx.beginPath();
      ctx.arc(x, y, 1.15, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  return c;
}

export default function CurvedFlipLeaf({
  direction,
  frontContent,
  backContent,
  onReady,
  onStartSound,
  onEndSound,
  onComplete,
}) {
  const hostRef = useRef(null);
  const frontCaptureRef = useRef(null);
  const backCaptureRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    const frontEl = frontCaptureRef.current;
    const backEl = backCaptureRef.current;
    if (!host || !frontEl || !backEl) return;

    let cancelled = false;
    let rafId = null;
    let renderer = null;
    let frontTex = null;
    let backTex = null;
    let frontGeo = null;
    let backGeo = null;
    let frontMat = null;
    let backMat = null;
    let shadowGeo = null;
    let shadowMat = null;

    const rect = host.getBoundingClientRect();
    const W = Math.max(10, rect.width);
    const H = Math.max(10, rect.height);
    const PW = W / 2;
    const PH = H;
    const OVERFLOW_PAD = 96;
    const canvasW = W + OVERFLOW_PAD * 2;
    const canvasH = H + OVERFLOW_PAD * 2;

    frontEl.style.width = `${PW}px`;
    frontEl.style.height = `${PH}px`;
    backEl.style.width = `${PW}px`;
    backEl.style.height = `${PH}px`;

    const isTouchDevice =
      typeof navigator !== 'undefined' && (navigator.maxTouchPoints || 0) > 1;
    const dpr = Math.min(window.devicePixelRatio || 1, isTouchDevice ? 1.5 : 2);

    // Use html2canvas (native 2D canvas ctx.fillText with live document.fonts, NOT SVG foreignObject)
    // so DM Sans, Instrument Serif, Gaegu, and DM Mono match the static pages weight-for-weight!
    const capturePage = async (el) => {
      try {
        if (document.fonts?.ready) {
          await document.fonts.ready;
        }
        return await Promise.race([
          html2canvas(el, {
            scale: dpr,
            width: PW,
            height: PH,
            backgroundColor: '#fffdfa',
            useCORS: true,
            logging: false,
            foreignObjectRendering: false,
            onclone: (clonedDoc, clonedEl) => {
              // 1. Preserve object-fit: cover & contain images (html2canvas otherwise stretches them!)
              const origImgs = el.querySelectorAll('img');
              const clonedImgs = clonedEl.querySelectorAll('img');
              clonedImgs.forEach((cImg, idx) => {
                const oImg = origImgs[idx];
                if (!oImg) return;
                const cs = window.getComputedStyle(oImg);
                if (cs.objectFit === 'cover' || cs.objectFit === 'contain') {
                  const div = clonedDoc.createElement('div');
                  div.className = cImg.className;
                  div.style.width = cs.width;
                  div.style.height = cs.height;
                  div.style.maxWidth = cs.maxWidth;
                  div.style.maxHeight = cs.maxHeight;
                  div.style.flexShrink = cs.flexShrink;
                  div.style.margin = cs.margin;
                  div.style.borderRadius = cs.borderRadius;
                  div.style.backgroundImage = `url("${oImg.currentSrc || oImg.src}")`;
                  div.style.backgroundSize = cs.objectFit;
                  div.style.backgroundPosition = cs.objectPosition || 'center center';
                  div.style.backgroundRepeat = 'no-repeat';
                  div.style.display = 'block';
                  cImg.parentNode?.replaceChild(div, cImg);
                }
              });

              // 2. Ensure inline SVGs (like the star paperclip) have explicit pixel width/height
              const origSvgs = el.querySelectorAll('svg');
              const clonedSvgs = clonedEl.querySelectorAll('svg');
              clonedSvgs.forEach((cSvg, idx) => {
                const oSvg = origSvgs[idx];
                if (!oSvg) return;
                const r = oSvg.getBoundingClientRect();
                if (r.width > 0 && r.height > 0) {
                  cSvg.setAttribute('width', `${Math.round(r.width)}`);
                  cSvg.setAttribute('height', `${Math.round(r.height)}`);
                }
              });
            },
          }),
          new Promise((_, reject) =>
            setTimeout(() => reject(new Error('capture timeout')), 1200)
          ),
        ]);
      } catch {
        return createFallbackPaperCanvas(PW * dpr, PH * dpr);
      }
    };

    const runWebGLFlip = async () => {
      const [frontCanvas, backCanvas] = await Promise.all([
        capturePage(frontEl),
        capturePage(backEl),
      ]);

      if (cancelled) return;

      const scene = new THREE.Scene();
      const fov = 28;
      const cameraZ = (canvasH / 2) / Math.tan((fov * Math.PI) / 360);
      const camera = new THREE.PerspectiveCamera(fov, canvasW / canvasH, 1, cameraZ * 4);
      camera.position.set(0, 0, cameraZ);
      camera.lookAt(0, 0, 0);

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(dpr);
      renderer.setSize(canvasW, canvasH, false);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.domElement.className = 'webgl-flip-canvas';
      renderer.domElement.style.left = `${-OVERFLOW_PAD}px`;
      renderer.domElement.style.top = `${-OVERFLOW_PAD}px`;
      renderer.domElement.style.width = `${canvasW}px`;
      renderer.domElement.style.height = `${canvasH}px`;
      host.appendChild(renderer.domElement);

      frontTex = new THREE.CanvasTexture(frontCanvas);
      frontTex.colorSpace = THREE.SRGBColorSpace;
      frontTex.generateMipmaps = false;
      frontTex.minFilter = THREE.LinearFilter;
      frontTex.magFilter = THREE.LinearFilter;
      frontTex.wrapS = THREE.ClampToEdgeWrapping;
      frontTex.wrapT = THREE.ClampToEdgeWrapping;
      frontTex.needsUpdate = true;

      backTex = new THREE.CanvasTexture(backCanvas);
      backTex.colorSpace = THREE.SRGBColorSpace;
      backTex.generateMipmaps = false;
      backTex.minFilter = THREE.LinearFilter;
      backTex.magFilter = THREE.LinearFilter;
      backTex.wrapS = THREE.ClampToEdgeWrapping;
      backTex.wrapT = THREE.ClampToEdgeWrapping;
      backTex.needsUpdate = true;

      frontGeo = new THREE.PlaneGeometry(PW, PH, SEG_X, SEG_Y);
      backGeo = new THREE.PlaneGeometry(PW, PH, SEG_X, SEG_Y);

      // Mirror back-page UVs in geometry instead of RepeatWrapping (NPOT RepeatWrapping renders solid black on iPadOS Safari WebGL!)
      const backUv = backGeo.attributes.uv;
      for (let i = 0; i < backUv.count; i++) {
        backUv.setX(i, 1 - backUv.getX(i));
      }
      backUv.needsUpdate = true;

      frontMat = new THREE.MeshBasicMaterial({
        map: frontTex,
        side: THREE.FrontSide,
      });

      backMat = new THREE.MeshBasicMaterial({
        map: backTex,
        side: THREE.BackSide,
      });

      const frontMesh = new THREE.Mesh(frontGeo, frontMat);
      const backMesh = new THREE.Mesh(backGeo, backMat);
      scene.add(frontMesh);
      scene.add(backMesh);

      const shadowCanvas = document.createElement('canvas');
      shadowCanvas.width = 256;
      shadowCanvas.height = 16;
      const sCtx = shadowCanvas.getContext('2d');
      const grad = sCtx.createLinearGradient(0, 0, 256, 0);
      grad.addColorStop(0, 'rgba(42, 24, 16, 0.11)');
      grad.addColorStop(0.5, 'rgba(42, 24, 16, 0.03)');
      grad.addColorStop(1, 'rgba(42, 24, 16, 0)');
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, 256, 16);
      const shadowTex = new THREE.CanvasTexture(shadowCanvas);

      shadowGeo = new THREE.PlaneGeometry(PW * 0.24, PH);
      shadowMat = new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      });
      const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
      shadowMesh.position.z = -0.5;
      scene.add(shadowMesh);

      const isNext = direction === 'next';
      const du = PW / SEG_X;

      const updatePaperMesh = (t) => {
        const p = easeInOutCubic(t);
        const flex = Math.sin(Math.PI * t);
        const baseTheta = isNext ? Math.PI * p : Math.PI * (1 - p);
        const bendDir = isNext ? -1 : 1;
        const maxBend = 0.72 * flex;
        const cornerLead = 0.22 * flex;

        const fPos = frontGeo.attributes.position;
        const bPos = backGeo.attributes.position;

        for (let iy = 0; iy <= SEG_Y; iy++) {
          const vNorm = iy / SEG_Y;
          const yCoord = (0.5 - vNorm) * PH;
          let curX = 0;
          let curZ = 0.5;

          for (let ix = 0; ix <= SEG_X; ix++) {
            const u = ix / SEG_X;
            if (ix > 0) {
              const localAngle =
                baseTheta +
                bendDir * (maxBend * Math.pow(u, 1.25) - cornerLead * u * vNorm);
              curX += Math.cos(localAngle) * du;
              curZ += Math.sin(localAngle) * du;
            }
            const col = isNext ? ix : SEG_X - ix;
            const vertIdx = iy * (SEG_X + 1) + col;
            fPos.setXYZ(vertIdx, curX, yCoord, curZ);
            bPos.setXYZ(vertIdx, curX, yCoord, curZ - 0.15);
          }
        }

        fPos.needsUpdate = true;
        bPos.needsUpdate = true;

        shadowMat.opacity = 0.24 * flex;
        if (isNext) {
          shadowMesh.scale.x = 1;
          shadowMesh.position.x = PW * 0.12;
        } else {
          shadowMesh.scale.x = -1;
          shadowMesh.position.x = -PW * 0.12;
        }
      };

      updatePaperMesh(0);
      renderer.render(scene, camera);
      onReady?.();
      onStartSound?.();

      const startTime = performance.now();
      let endSoundFired = false;

      const animate = (now) => {
        if (cancelled) return;
        const t = Math.min(1, (now - startTime) / DURATION_MS);

        if (!endSoundFired && t >= 0.74) {
          endSoundFired = true;
          onEndSound?.();
        }

        updatePaperMesh(t);
        renderer.render(scene, camera);

        if (t < 1) {
          rafId = requestAnimationFrame(animate);
        } else {
          onComplete?.();
        }
      };

      rafId = requestAnimationFrame(animate);
    };

    runWebGLFlip();

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      frontTex?.dispose();
      backTex?.dispose();
      frontGeo?.dispose();
      backGeo?.dispose();
      frontMat?.dispose();
      backMat?.dispose();
      shadowGeo?.dispose();
      shadowMat?.dispose();
      if (renderer) {
        renderer.dispose();
        renderer.domElement?.remove();
      }
    };
  }, [direction, onReady, onStartSound, onEndSound, onComplete]);

  return (
    <div className="webgl-flip-host" ref={hostRef} aria-hidden="true">
      <div className="webgl-capture-staging">
        <div ref={frontCaptureRef} className="webgl-capture-slot">
          {frontContent}
        </div>
        <div ref={backCaptureRef} className="webgl-capture-slot">
          {backContent}
        </div>
      </div>
    </div>
  );
}
