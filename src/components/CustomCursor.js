import React, { useEffect, useRef, useState } from 'react';

const CustomCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Only enable on devices with a fine pointer (mouse/trackpad)
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const noPreference = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || !noPreference) return;

    setEnabled(true);
    document.documentElement.classList.add('custom-cursor-enabled');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = null;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);
    };

    const onMouseLeave = () => setVisible(false);

    const tick = () => {
      // Lerp: ring chases the cursor with a trailing ease (same /9 factor as the reference)
      ringX += (mouseX - ringX) / 9;
      ringY += (mouseY - ringY) / 9;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onMouseLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.documentElement.removeEventListener('mouseleave', onMouseLeave);
      cancelAnimationFrame(rafId);
      document.documentElement.classList.remove('custom-cursor-enabled');
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const INTERACTIVE_SELECTOR = 'a, button, input, textarea, select, [role="button"], [data-cursor]';

    const onOver = (e) => {
      if (e.target.closest(INTERACTIVE_SELECTOR) && ringRef.current) {
        ringRef.current.classList.add('cursor-ring--active');
      }
    };
    const onOut = (e) => {
      if (e.target.closest(INTERACTIVE_SELECTOR) && ringRef.current) {
        ringRef.current.classList.remove('cursor-ring--active');
      }
    };

    document.addEventListener('mouseover', onOver, { passive: true });
    document.addEventListener('mouseout', onOut, { passive: true });

    return () => {
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        className={`custom-cursor-ring ${visible ? 'custom-cursor-visible' : ''}`}
        aria-hidden="true"
      />
      <div
        ref={dotRef}
        className={`custom-cursor-dot ${visible ? 'custom-cursor-visible' : ''}`}
        aria-hidden="true"
      />
    </>
  );
};

export default CustomCursor;
