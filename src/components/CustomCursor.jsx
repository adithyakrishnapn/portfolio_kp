import React, { useEffect, useRef, useState } from 'react';

export default function CustomCursor({ isHovered = false }) {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only show custom cursor on fine-pointer (mouse) devices
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let animId;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) setIsVisible(true);

      // Instantly position the crisp center dot
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
    };

    const onMouseLeave = () => {
      setIsVisible(false);
    };

    const onMouseEnter = () => {
      setIsVisible(true);
    };

    // Smooth trailing physics for outer aura ring
    const render = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }

      animId = requestAnimationFrame(render);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);
    animId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      cancelAnimationFrame(animId);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {/* Outer Trailing Aura Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 -ml-5 -mt-5 rounded-full transition-[width,height,opacity,border-color,background-color] duration-300 ease-out will-change-transform"
        style={{
          width: isHovered ? '64px' : '40px',
          height: isHovered ? '64px' : '40px',
          marginLeft: isHovered ? '-32px' : '-20px',
          marginTop: isHovered ? '-32px' : '-20px',
          border: isHovered
            ? '1.5px solid rgba(255, 255, 255, 0.9)'
            : '1px solid rgba(255, 255, 255, 0.45)',
          backgroundColor: isHovered
            ? 'rgba(255, 255, 255, 0.12)'
            : 'rgba(255, 255, 255, 0.03)',
          boxShadow: isHovered
            ? '0 0 20px rgba(255, 255, 255, 0.4), inset 0 0 10px rgba(255, 255, 255, 0.2)'
            : '0 0 10px rgba(255, 255, 255, 0.15)',
        }}
      />

      {/* Inner Glowing White Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 -ml-1 -mt-1 w-2 h-2 rounded-full bg-white will-change-transform shadow-[0_0_8px_#ffffff]"
        style={{
          transform: 'translate3d(-100px, -100px, 0)',
        }}
      />
    </div>
  );
}
