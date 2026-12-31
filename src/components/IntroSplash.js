import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTimeGreeting } from '../utils/timeGreeting';

const FIRST_NAME = 'DEEPANSH'.split('');
const LAST_NAME = 'TYAGI'.split('');

export default function IntroSplash({ onComplete, delay = 0 }) {
  const [phase, setPhase] = useState('name'); // 'name' -> 'morph' -> 'exit'
  const [targetOffset, setTargetOffset] = useState({ x: -320, y: -260 });
  const { greeting } = useTimeGreeting();

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      onComplete();
      return;
    }

    const measureTarget = () => {
      const logoEl = document.querySelector('[data-brand-logo="true"]');
      if (logoEl) {
        const rect = logoEl.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        setTargetOffset({
          x: centerX - window.innerWidth / 2,
          y: centerY - window.innerHeight / 2,
        });
      }
    };

    measureTarget();
    window.addEventListener('resize', measureTarget);

    const t1 = setTimeout(() => {
      measureTarget();
      setPhase('morph');
    }, 2300 + delay * 1000);

    // Begin opening the split-curtain immediately as the DT badge glides toward the logo (eliminates blank screen)
    const t2 = setTimeout(() => {
      setPhase('exit');
    }, 2750 + delay * 1000);

    const t3 = setTimeout(() => {
      onComplete();
    }, 3900 + delay * 1000);

    return () => {
      window.removeEventListener('resize', measureTarget);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete, delay]);

  return (
    <AnimatePresence>
      <motion.div
        key="intro-splash"
        initial={{ opacity: 1 }}
        animate={{ opacity: phase === 'exit' ? 0 : 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden select-none pointer-events-auto"
        aria-hidden="true"
      >
        {/* Split-Curtain Top & Bottom Panels for Cinematic Aperture Reveal */}
        <motion.div
          initial={{ y: '0%' }}
          animate={{ y: phase === 'exit' ? '-100%' : '0%' }}
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
          className="absolute top-0 left-0 right-0 h-1/2 bg-[#10101B]"
        />
        <motion.div
          initial={{ y: '0%' }}
          animate={{ y: phase === 'exit' ? '100%' : '0%' }}
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
          className="absolute bottom-0 left-0 right-0 h-1/2 bg-[#10101B]"
        />

        {/* Ambient Midnight + Purple + Orange Aura */}
        <motion.div
          animate={{
            scale: phase === 'exit' ? 1.45 : [0.92, 1.1, 1],
            opacity: phase === 'exit' ? 0 : 0.72,
          }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="absolute w-[440px] h-[440px] sm:w-[560px] sm:h-[560px] rounded-full bg-gradient-to-tr from-[#8B45F7]/30 via-[#A855F7]/20 to-[#FF8A3D]/30 blur-[130px] pointer-events-none"
        />

        {/* Subtle Orbital Halo Framing the Intro */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotate: 0 }}
          animate={
            phase === 'name'
              ? { opacity: 0.55, scale: 1, rotate: 45 }
              : { opacity: 0, scale: 1.25, rotate: 110 }
          }
          transition={{ duration: 1.6, delay, ease: [0.16, 1, 0.3, 1] }}
          className="absolute w-[310px] h-[310px] sm:w-[430px] sm:h-[430px] rounded-full border border-white/10 pointer-events-none"
        >
          <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#FF8A3D] shadow-[0_0_12px_#FF8A3D]" />
          <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#A855F7] shadow-[0_0_12px_#A855F7]" />
        </motion.div>

        {/* Stage 1: Staggered Letter-by-Letter "DEEPANSH TYAGI" Reveal */}
        <motion.div
          animate={
            phase === 'name'
              ? { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }
              : { opacity: 0, y: -16, scale: 0.72, filter: 'blur(8px)' }
          }
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 text-center px-6"
        >
          <div className="inline-flex flex-col items-center gap-3.5">
            <motion.span
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 + delay }}
              className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.3em] text-[#E9DCFF]/85"
            >
              {greeting} &bull; Welcome to the Portfolio of
            </motion.span>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold font-display tracking-[0.08em] text-white flex flex-wrap items-center justify-center gap-x-4">
              <span className="inline-flex">
                {FIRST_NAME.map((char, idx) => (
                  <motion.span
                    key={`f-${idx}`}
                    initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{
                      duration: 0.65,
                      delay: 0.15 + delay + idx * 0.045,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
              <span className="inline-flex text-gradient-brand">
                {LAST_NAME.map((char, idx) => (
                  <motion.span
                    key={`l-${idx}`}
                    initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{
                      duration: 0.65,
                      delay: 0.52 + delay + idx * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
            </h1>

            <div className="w-44 sm:w-64 h-[2px] rounded-full bg-white/10 overflow-hidden mt-1">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 1.55, delay: 0.15 + delay, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full bg-gradient-to-r from-[#FF8A3D] via-[#A855F7] to-[#8B45F7]"
              />
            </div>

            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.65 + delay }}
              className="text-xs text-gray-300 tracking-wide"
            >
              Full-Stack Engineer &bull; Co-Founder @ TriviLabs
            </motion.span>
          </div>
        </motion.div>

        {/* Stage 2: Morph into Liquid-Glass "DT" Monogram & Glide into Top-Left Navbar Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.35, rotate: -25, x: 0, y: 0 }}
          animate={
            phase === 'name'
              ? { opacity: 0, scale: 0.35, rotate: -25, x: 0, y: 0 }
              : phase === 'morph'
              ? {
                  opacity: 1,
                  scale: 1,
                  rotate: 0,
                  x: targetOffset.x,
                  y: targetOffset.y,
                }
              : {
                  opacity: 0,
                  scale: 1,
                  rotate: 0,
                  x: targetOffset.x,
                  y: targetOffset.y,
                }
          }
          transition={{
            duration: 1.2,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="fixed top-1/2 left-1/2 -ml-5 -mt-5 z-20 pointer-events-none"
        >
          <div className="w-10 h-10 rounded-xl liquid-glass-cta flex items-center justify-center font-bold font-display text-sm text-white shadow-[0_0_36px_rgba(139,69,247,0.85)] tracking-tight">
            DT
          </div>
        </motion.div>

        {/* Liquid Glass Skip Button */}
        <button
          type="button"
          onClick={onComplete}
          className="absolute bottom-6 right-6 z-30 px-4 py-1.5 rounded-full liquid-glass liquid-glass-interactive text-[11px] font-medium text-gray-200 hover:text-white"
        >
          Skip Intro
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
