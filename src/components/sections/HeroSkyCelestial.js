import React from 'react';
import { motion } from 'framer-motion';

const NIGHT_STARS = [
  { top: '10%', left: '12%', size: 2, delay: 0 },
  { top: '17%', left: '26%', size: 2.5, delay: 0.6 },
  { top: '8%', left: '42%', size: 1.8, delay: 1.1 },
  { top: '21%', left: '55%', size: 2.8, delay: 0.3 },
  { top: '13%', left: '67%', size: 2, delay: 1.4 },
  { top: '26%', left: '76%', size: 2.2, delay: 0.8 },
  { top: '11%', left: '89%', size: 1.8, delay: 0.2 },
  { top: '29%', left: '35%', size: 2, delay: 1.6 },
  { top: '23%', left: '18%', size: 1.6, delay: 0.9 },
];

export default function HeroSkyCelestial({ phase }) {
  if (phase === 'night') {
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {/* Natural Midnight Atmospheric Moon Wash */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 86% 18%, rgba(226, 232, 255, 0.28) 0%, rgba(129, 140, 248, 0.16) 30%, rgba(16, 16, 27, 0.45) 68%, rgba(16, 16, 27, 0.65) 100%)',
          }}
        />

        {/* Feathered Cool Moonlight Cast Over Mountains */}
        <div
          className="absolute inset-0 mix-blend-color"
          style={{
            background:
              'linear-gradient(180deg, rgba(165, 180, 252, 0) 0%, rgba(165, 180, 252, 0.2) 38%, rgba(129, 140, 248, 0.45) 74%, rgba(99, 102, 241, 0.52) 100%)',
          }}
        />

        {/* Subtle Diagonal Moonlight Beams Grazing the Snow Peaks */}
        <div
          className="absolute inset-0 mix-blend-screen"
          style={{
            background:
              'conic-gradient(from 215deg at 86% 18%, transparent 0deg, rgba(224,231,255,0.12) 14deg, transparent 30deg, rgba(199,210,254,0.1) 44deg, transparent 62deg)',
          }}
        />

        {/* Twinkling Night Stars */}
        {NIGHT_STARS.map((star, idx) => (
          <motion.span
            key={idx}
            animate={{ opacity: [0.3, 0.95, 0.3], scale: [0.9, 1.15, 0.9] }}
            transition={{ duration: 3.4, delay: star.delay, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              top: star.top,
              left: star.left,
              width: star.size,
              height: star.size,
            }}
            className="absolute rounded-full bg-[#E9DCFF] shadow-[0_0_8px_#E9DCFF]"
          />
        ))}

        {/* Natural Luminous Moon with Atmospheric Corona */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute right-[9%] sm:right-[12%] top-[12%] sm:top-[14%] w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center"
        >
          {/* Wide Soft Lunar Atmosphere Halo */}
          <div
            className="absolute -inset-24 rounded-full mix-blend-screen blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(226,232,255,0.55) 0%, rgba(165,180,252,0.22) 45%, transparent 75%)',
            }}
          />
          <div
            className="absolute -inset-6 rounded-full mix-blend-screen blur-xl"
            style={{
              background: 'radial-gradient(circle, rgba(255,255,255,0.65) 0%, transparent 70%)',
            }}
          />
          {/* Natural Moon Disc with Soft Edge & Mare Shading */}
          <div
            className="relative w-full h-full rounded-full overflow-hidden"
            style={{
              background:
                'radial-gradient(circle at 38% 36%, #FFFFFF 0%, #F1F5F9 52%, #CBD5E1 82%, rgba(196, 181, 253, 0.85) 100%)',
              boxShadow:
                '0 0 28px rgba(226, 232, 255, 0.85), 0 0 70px rgba(165, 180, 252, 0.45)',
            }}
          >
            <span className="absolute top-2.5 left-3.5 w-4 h-4 rounded-full bg-[#94A3B8]/25 blur-[1px]" />
            <span className="absolute bottom-3.5 right-3.5 w-5 h-4 rounded-full bg-[#94A3B8]/20 blur-[1px]" />
            <span className="absolute top-7 right-2.5 w-2.5 h-2.5 rounded-full bg-[#94A3B8]/25 blur-[0.5px]" />
          </div>
        </motion.div>

        {/* Silver Moonlight Sheen & Specular Rim Light Across the Mountains */}
        <div
          className="absolute inset-0 mix-blend-soft-light"
          style={{
            background:
              'radial-gradient(ellipse at 82% 72%, rgba(226, 232, 255, 0.52) 0%, rgba(165, 180, 252, 0.28) 46%, rgba(16, 16, 27, 0.25) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(233, 220, 255, 0) 0%, rgba(233, 220, 255, 0) 42%, rgba(196, 181, 253, 0.2) 72%, rgba(16, 16, 27, 0.32) 100%)',
          }}
        />
      </div>
    );
  }

  // Morning (Sunrise), Afternoon (Full Daylight), Evening (Sunset)
  const sunConfig = {
    morning: {
      posClass: 'right-[9%] sm:right-[12%] bottom-[37%] sm:bottom-[39%]',
      coreSize: 'w-14 h-14 sm:w-16 sm:h-16',
      initialY: 26,
      origin: '88% 58%',
      coreGradient:
        'radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(255,244,214,0.95) 38%, rgba(255,188,110,0.55) 70%, rgba(255,138,61,0) 100%)',
      coronaGradient:
        'radial-gradient(circle, rgba(255,214,153,0.75) 0%, rgba(255,158,84,0.38) 40%, rgba(255,138,61,0.12) 68%, transparent 85%)',
      skyWash:
        'radial-gradient(circle at 88% 58%, rgba(255, 190, 120, 0.42) 0%, rgba(255, 138, 61, 0.18) 38%, transparent 72%)',
      beams:
        'conic-gradient(from 210deg at 88% 58%, transparent 0deg, rgba(255,220,165,0.18) 12deg, transparent 28deg, rgba(255,185,110,0.15) 42deg, transparent 60deg)',
    },
    afternoon: {
      posClass: 'right-[11%] sm:right-[15%] top-[13%] sm:top-[15%]',
      coreSize: 'w-16 h-16 sm:w-20 sm:h-20',
      initialY: 0,
      origin: '84% 20%',
      coreGradient:
        'radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(255,251,235,0.95) 36%, rgba(254,230,138,0.52) 68%, rgba(255,190,110,0) 100%)',
      coronaGradient:
        'radial-gradient(circle, rgba(255,244,204,0.82) 0%, rgba(255,210,135,0.38) 42%, rgba(255,195,120,0.12) 70%, transparent 88%)',
      skyWash:
        'radial-gradient(circle at 84% 20%, rgba(255, 240, 195, 0.42) 0%, rgba(255, 200, 125, 0.2) 45%, rgba(255, 220, 160, 0.08) 82%)',
      beams:
        'conic-gradient(from 195deg at 84% 20%, transparent 0deg, rgba(255,245,210,0.18) 16deg, transparent 34deg, rgba(255,230,175,0.14) 50deg, transparent 72deg)',
    },
    evening: {
      posClass: 'right-[8%] sm:right-[11%] bottom-[25%] sm:bottom-[27%]',
      coreSize: 'w-14 h-14 sm:w-16 sm:h-16',
      initialY: -20,
      origin: '88% 70%',
      coreGradient:
        'radial-gradient(circle, rgba(255,248,225,1) 0%, rgba(255,180,105,0.92) 38%, rgba(249,115,22,0.55) 70%, rgba(234,88,12,0) 100%)',
      coronaGradient:
        'radial-gradient(circle, rgba(255,155,80,0.75) 0%, rgba(234,88,12,0.35) 42%, rgba(139,69,247,0.16) 72%, transparent 90%)',
      skyWash:
        'radial-gradient(circle at 88% 70%, rgba(255, 130, 65, 0.44) 0%, rgba(139, 69, 247, 0.22) 42%, transparent 76%)',
      beams:
        'conic-gradient(from 225deg at 88% 70%, transparent 0deg, rgba(255,175,105,0.18) 14deg, transparent 32deg, rgba(255,130,70,0.14) 48deg, transparent 66deg)',
    },
  }[phase] || {
    posClass: 'right-[10%] bottom-[34%]',
    coreSize: 'w-16 h-16',
    initialY: 0,
    origin: '85% 60%',
    coreGradient:
      'radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(255,214,153,0.7) 55%, transparent 100%)',
    coronaGradient:
      'radial-gradient(circle, rgba(255,190,120,0.6) 0%, transparent 75%)',
    skyWash: 'radial-gradient(circle at 85% 60%, rgba(255, 138, 61, 0.3) 0%, transparent 65%)',
    beams: 'none',
  };

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* 1. Natural Atmospheric Sky Wash */}
      <div className="absolute inset-0 mix-blend-screen" style={{ background: sunConfig.skyWash }} />

      {/* 2. Natural Volumetric Sunbeams Fanning Toward the Mountains */}
      <div className="absolute inset-0 mix-blend-screen blur-xl" style={{ background: sunConfig.beams }} />

      {/* 3. Multi-Layered Natural Sun Corona & Feathered Solar Core */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: sunConfig.initialY }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        className={`absolute ${sunConfig.posClass} ${sunConfig.coreSize} flex items-center justify-center`}
      >
        {/* Wide Outer Atmospheric Scatter */}
        <div
          className="absolute -inset-32 sm:-inset-40 rounded-full mix-blend-screen blur-3xl"
          style={{ background: sunConfig.coronaGradient }}
        />
        {/* Inner Solar Corona Flare */}
        <div
          className="absolute -inset-10 rounded-full mix-blend-screen blur-xl"
          style={{ background: sunConfig.coronaGradient }}
        />
        {/* Subtle Rotating Light Rays */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          style={{
            background:
              'conic-gradient(from 0deg, transparent 0deg, rgba(255,235,190,0.32) 12deg, transparent 28deg, transparent 72deg, rgba(255,210,150,0.28) 88deg, transparent 106deg, transparent 162deg, rgba(255,235,190,0.3) 178deg, transparent 196deg, transparent 252deg, rgba(255,210,150,0.26) 268deg, transparent 288deg)',
          }}
          className="absolute -inset-24 rounded-full mix-blend-screen blur-md"
        />
        {/* Feathered Blinding White-Gold Solar Core (no hard CSS border) */}
        <div
          className="relative w-full h-full rounded-full mix-blend-screen"
          style={{ background: sunConfig.coreGradient }}
        />
      </motion.div>

      {/* 4. Mountain Surface Sunlight Reflection (visibly illuminates peaks & snow) */}
      {phase === 'afternoon' && (
        <>
          <div
            className="absolute inset-0 mix-blend-screen"
            style={{
              background:
                'linear-gradient(180deg, rgba(186, 230, 253, 0.18) 0%, rgba(254, 240, 138, 0.18) 52%, rgba(255, 215, 140, 0.24) 100%)',
            }}
          />
          <div
            className="absolute inset-0 mix-blend-soft-light"
            style={{
              background:
                'linear-gradient(180deg, rgba(255, 245, 200, 0) 0%, rgba(255, 245, 200, 0.38) 45%, rgba(255, 210, 130, 0.55) 100%)',
            }}
          />
        </>
      )}

      {phase === 'morning' && (
        <>
          <div
            className="absolute inset-0 mix-blend-screen"
            style={{
              background:
                'radial-gradient(ellipse at 86% 68%, rgba(255, 195, 120, 0.44) 0%, rgba(255, 138, 61, 0.18) 46%, transparent 76%)',
            }}
          />
          <div
            className="absolute inset-0 mix-blend-soft-light"
            style={{
              background:
                'linear-gradient(105deg, rgba(23, 20, 38, 0.18) 0%, rgba(255, 190, 110, 0.38) 65%, rgba(255, 220, 150, 0.52) 100%)',
            }}
          />
        </>
      )}

      {phase === 'evening' && (
        <>
          <div
            className="absolute inset-0 mix-blend-screen"
            style={{
              background:
                'linear-gradient(180deg, rgba(139, 69, 247, 0) 0%, rgba(139, 69, 247, 0.18) 42%, rgba(255, 115, 55, 0.36) 76%, rgba(255, 173, 102, 0.44) 100%)',
            }}
          />
          <div
            className="absolute inset-0 mix-blend-soft-light"
            style={{
              background:
                'linear-gradient(180deg, rgba(139, 69, 247, 0) 0%, rgba(255, 120, 60, 0.35) 60%, rgba(255, 165, 90, 0.48) 100%)',
            }}
          />
        </>
      )}
    </div>
  );
}
