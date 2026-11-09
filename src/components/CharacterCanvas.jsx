import React, { useEffect, useRef, useState } from 'react';

const TOTAL_FRAMES = 64;
const BG_COLOR = '#F00A05';
const RESPONSE_FACTOR = 0.26; // ~35ms fast response with zero lag
const DEADZONE_SCREEN_RATIO = 0.12; // 12% screen radius

export default function CharacterCanvas({ onLoaded, onCursorAngleChange }) {
  const canvasRef = useRef(null);
  const [loadedCount, setLoadedCount] = useState(0);
  const [isReady, setIsReady] = useState(false);

  // Preloaded image references
  const framesRef = useRef([]);
  const centerImageRef = useRef(null);

  // Animation and physics state
  const stateRef = useRef({
    mouseX: null,
    mouseY: null,
    hasMoved: false,
    smoothedAngle: 0,
    targetAngle: 0,
    isDeadzone: true, // Default to eye contact until moved
    lastDrawnFrame: -1,
  });

  // 1. Preload all 64 WebP directional frames + 1 center frame
  useEffect(() => {
    let count = 0;
    const images = [];

    // Preload center frame
    const centerImg = new Image();
    centerImg.src = '/frames/center.webp';
    centerImg.onload = () => {
      centerImageRef.current = centerImg;
      count++;
      setLoadedCount(count);
      if (count === TOTAL_FRAMES + 1) {
        setIsReady(true);
        if (onLoaded) onLoaded();
      }
    };
    centerImg.onerror = () => {
      // Fallback path if needed
      centerImg.src = '/center.webp';
    };

    // Preload 64 directional frames
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      const numStr = String(i).padStart(2, '0');
      img.src = `/frames/frame_${numStr}.webp`;
      img.onload = () => {
        count++;
        setLoadedCount(count);
        if (count === TOTAL_FRAMES + 1) {
          setIsReady(true);
          if (onLoaded) onLoaded();
        }
      };
      images.push(img);
    }

    framesRef.current = images;
  }, [onLoaded]);

  // 2. High performance render loop and event listeners
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false }); // Disable alpha channel for max speed & zero ghosting

    let animId;
    let dpr = window.devicePixelRatio || 1;

    const resizeCanvas = () => {
      dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Mouse & Touch tracking
    const handlePointerMove = (e) => {
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      stateRef.current.mouseX = clientX;
      stateRef.current.mouseY = clientY;
      stateRef.current.hasMoved = true;
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    window.addEventListener('touchmove', handlePointerMove, { passive: true });

    // Shortest-path circular angular lerp
    const lerpAngle = (current, target, factor) => {
      let diff = (target - current) % (2 * Math.PI);
      if (diff < -Math.PI) diff += 2 * Math.PI;
      if (diff > Math.PI) diff -= 2 * Math.PI;
      return current + diff * factor;
    };

    // 60 FPS Render loop
    const render = () => {
      const canvasW = canvas.width;
      const canvasH = canvas.height;

      // Fill seamless background
      ctx.fillStyle = BG_COLOR;
      ctx.fillRect(0, 0, canvasW, canvasH);

      // Calculate object-fit: cover for 1920x1080 source image
      const imgAspect = 1920 / 1080;
      const canvasAspect = canvasW / canvasH;
      let drawW, drawH, drawX, drawY;

      if (canvasAspect > imgAspect) {
        drawW = canvasW;
        drawH = canvasW / imgAspect;
        drawX = 0;
        drawY = (canvasH - drawH) / 2;
      } else {
        drawH = canvasH;
        drawW = canvasH * imgAspect;
        drawX = (canvasW - drawW) / 2;
        drawY = (canvasH - drawH) / 2;
      }

      // Exact face center in image space: X ~ 48.0%, Y ~ 38.0%
      const faceCanvasX = drawX + drawW * 0.4802;
      const faceCanvasY = drawY + drawH * 0.3800;

      const faceScreenX = faceCanvasX / dpr;
      const faceScreenY = faceCanvasY / dpr;

      const state = stateRef.current;

      let imageToDraw = null;

      if (!state.hasMoved || state.mouseX === null) {
        // Initial state: Direct eye contact
        imageToDraw = centerImageRef.current || framesRef.current[0];
      } else {
        const dx = state.mouseX - faceScreenX;
        const dy = state.mouseY - faceScreenY;
        const dist = Math.hypot(dx, dy);

        // Deadzone check: within ~12% of screen dimension
        const deadzoneRadius = Math.min(window.innerWidth, window.innerHeight) * DEADZONE_SCREEN_RATIO;

        if (dist < deadzoneRadius) {
          state.isDeadzone = true;
          imageToDraw = centerImageRef.current || framesRef.current[0];
        } else {
          state.isDeadzone = false;

          // Angle clockwise from UP (0 = UP, PI/2 = RIGHT, PI = DOWN, 3PI/2 = LEFT)
          let targetAngle = Math.atan2(dx, -dy);
          if (targetAngle < 0) targetAngle += 2 * Math.PI;

          state.targetAngle = targetAngle;

          // Shortest-path angular lerp with fast response factor (~0.26) -> ~35ms tracking
          state.smoothedAngle = lerpAngle(state.smoothedAngle, targetAngle, RESPONSE_FACTOR);
          state.smoothedAngle = (state.smoothedAngle % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);

          // Map smoothed angle to nearest frame (0..63)
          const frameSpan = (2 * Math.PI) / TOTAL_FRAMES;
          let frameIndex = Math.round(state.smoothedAngle / frameSpan) % TOTAL_FRAMES;
          if (frameIndex < 0) frameIndex += TOTAL_FRAMES;

          state.lastDrawnFrame = frameIndex;
          imageToDraw = framesRef.current[frameIndex] || centerImageRef.current;

          if (onCursorAngleChange) {
            onCursorAngleChange(state.smoothedAngle, frameIndex);
          }
        }
      }

      // Draw EXACTLY ONE crisp frame at 100% opacity. NO alpha blending!
      if (imageToDraw && imageToDraw.complete && imageToDraw.naturalWidth > 0) {
        ctx.drawImage(imageToDraw, drawX, drawY, drawW, drawH);
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('touchmove', handlePointerMove);
      cancelAnimationFrame(animId);
    };
  }, [onCursorAngleChange]);

  const progressPercent = Math.min(100, Math.round((loadedCount / (TOTAL_FRAMES + 1)) * 100));

  return (
    <>
      {/* Loading Screen */}
      <div
        className={`fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#F00A05] transition-opacity duration-700 ease-in-out ${
          isReady ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <div className="text-center px-6">
          <p className="text-white/60 text-xs tracking-[0.3em] uppercase mb-3 font-medium">
            Portfolio Experience
          </p>
          <h1 className="font-script text-5xl md:text-6xl text-white mb-6 cursive-shadow">
            Krishnaprabha
          </h1>
          <div className="w-56 h-[2px] bg-white/20 mx-auto rounded-full overflow-hidden mb-3">
            <div
              className="h-full bg-white transition-all duration-200 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <p className="text-white/70 text-xs tracking-widest font-mono">
            {progressPercent}%
          </p>
        </div>
      </div>

      {/* Rock-solid Motionless Fullscreen Canvas (NO CSS 3D transforms!) */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none select-none"
        style={{
          backgroundColor: BG_COLOR,
          display: 'block',
        }}
      />
    </>
  );
}
