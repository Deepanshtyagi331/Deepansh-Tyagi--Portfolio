import React from 'react';
import { motion } from 'framer-motion';

const NIGHT_STARS = [
  { top: '12%', left: '14%', size: 2, delay: 0 },
  { top: '18%', left: '28%', size: 2.5, delay: 0.6 },
  { top: '9%', left: '44%', size: 2, delay: 1.1 },
  { top: '22%', left: '56%', size: 3, delay: 0.3 },
  { top: '14%', left: '68%', size: 2, delay: 1.4 },
  { top: '27%', left: '78%', size: 2.5, delay: 0.8 },
  { top: '11%', left: '88%', size: 2, delay: 0.2 },
  { top: '30%', left: '36%', size: 2, delay: 1.6 },
  { top: '24%', left: '18%', size: 1.8, delay: 0.9 },
];

export default function HeroSkyCelestial({ phase }) {
  if (phase === 'night') {
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {/* Cool Midnight & Silver-Lavender Moonlight Wash */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 86% 16%, rgba(233, 220, 255, 0.34) 0%, rgba(129, 140, 248, 0.2) 32%, rgba(16, 16, 27, 0.45) 70%, rgba(16, 16, 27, 0.65) 100%)',
          }}
        />
        {/* Cool Moonlight Color Cast (full-bleed with feathered top so no seam appears) */}
        <div
          className="absolute inset-0 mix-blend-color pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(165, 180, 252, 0) 0%, rgba(165, 180, 252, 0.18) 38%, rgba(129, 140, 248, 0.45) 72%, rgba(99, 102, 241, 0.55) 100%)',
          }}
        />

        {/* Twinkling Night Stars */}
        {NIGHT_STARS.map((star, idx) => (
          <motion.span
            key={idx}
            animate={{ opacity: [0.35, 1, 0.35], scale: [0.9, 1.15, 0.9] }}
            transition={{ duration: 3.2, delay: star.delay, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              top: star.top,
              left: star.left,
              width: star.size,
              height: star.size,
            }}
            className="absolute rounded-full bg-[#E9DCFF] shadow-[0_0_8px_#E9DCFF]"
          />
        ))}

        {/* Luminous Moon High in Upper-Right Sky */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="absolute right-[8%] sm:right-[11%] top-[12%] sm:top-[14%] w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center"
        >
          {/* Moonlight Halo */}
          <div className="absolute -inset-8 rounded-full bg-[#E9DCFF]/25 blur-2xl" />
          <div className="absolute -inset-3 rounded-full bg-white/20 blur-md" />
          {/* Moon Disc */}
          <div
            className="relative w-full h-full rounded-full shadow-[0_0_40px_rgba(233,220,255,0.85)] overflow-hidden"
            style={{
              background:
                'radial-gradient(circle at 35% 35%, #FFFFFF 0%, #F3ECFF 48%, #C4B5FD 85%, #8B5CF6 100%)',
            }}
          >
            {/* Subtle Moon Craters */}
            <span className="absolute top-3 left-4 w-3 h-3 rounded-full bg-[#A78BFA]/25" />
            <span className="absolute bottom-4 right-4 w-4 h-4 rounded-full bg-[#A78BFA]/20" />
            <span className="absolute top-7 right-3 w-2 h-2 rounded-full bg-[#A78BFA]/25" />
          </div>
        </motion.div>

        {/* Feathered Silver Moonlight Sheen Over Mountains (full-bleed, zero seam) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(233, 220, 255, 0) 0%, rgba(233, 220, 255, 0) 40%, rgba(196, 181, 253, 0.12) 72%, rgba(16, 16, 27, 0.34) 100%)',
          }}
        />
      </div>
    );
  }

  // Morning (Sunrise), Afternoon (Full Daylight), Evening (Sunset)
  const sunConfig = {
    morning: {
      posClass: 'right-[9%] sm:right-[12%] bottom-[38%] sm:bottom-[40%]',
      sizeClass: 'w-16 h-16 sm:w-20 sm:h-20',
      initialY: 28,
      haloColor: 'rgba(255, 173, 102, 0.55)',
      discGradient: 'radial-gradient(circle at 40% 40%, #FFFBEB 0%, #FFAD66 48%, #FF8A3D 100%)',
      washGradient:
        'radial-gradient(circle at 86% 56%, rgba(255, 173, 102, 0.36) 0%, rgba(255, 138, 61, 0.16) 34%, transparent 68%)',
      raysOpacity: 0.45,
    },
    afternoon: {
      posClass: 'right-[14%] sm:right-[18%] top-[12%] sm:top-[14%]',
      sizeClass: 'w-18 h-18 sm:w-22 sm:h-22',
      initialY: 0,
      haloColor: 'rgba(255, 224, 150, 0.6)',
      discGradient: 'radial-gradient(circle at 45% 45%, #FFFFFF 0%, #FDE68A 45%, #FFAD66 100%)',
      washGradient:
        'radial-gradient(circle at 80% 22%, rgba(255, 232, 170, 0.34) 0%, rgba(255, 173, 102, 0.18) 45%, rgba(255, 210, 140, 0.08) 80%)',
      raysOpacity: 0.32,
    },
    evening: {
      posClass: 'right-[7%] sm:right-[10%] bottom-[26%] sm:bottom-[28%]',
      sizeClass: 'w-16 h-16 sm:w-20 sm:h-20',
      initialY: -22,
      haloColor: 'rgba(255, 105, 55, 0.55)',
      discGradient: 'radial-gradient(circle at 45% 40%, #FFE4B5 0%, #FF8A3D 52%, #EA580C 100%)',
      washGradient:
        'radial-gradient(circle at 88% 68%, rgba(255, 115, 55, 0.38) 0%, rgba(139, 69, 247, 0.22) 38%, transparent 72%)',
      raysOpacity: 0.5,
    },
  }[phase] || {
    posClass: 'right-[10%] bottom-[34%]',
    sizeClass: 'w-16 h-16',
    haloColor: 'rgba(255, 173, 102, 0.5)',
    discGradient: 'radial-gradient(circle, #FFFBEB 0%, #FFAD66 50%, #FF8A3D 100%)',
    washGradient: 'radial-gradient(circle at 85% 60%, rgba(255, 138, 61, 0.3) 0%, transparent 65%)',
    raysOpacity: 0.4,
  };

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Sunlight Atmospheric Wash Over Sky & Mountains */}
      <div className="absolute inset-0" style={{ background: sunConfig.washGradient }} />

      {/* Sun Disc + Radiating Rays */}
      <motion.div
        initial={{ opacity: 0, scale: 0.88, y: sunConfig.initialY ?? 0 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        className={`absolute ${sunConfig.posClass} ${sunConfig.sizeClass} flex items-center justify-center`}
      >
        {/* Outer Warm Glow */}
        <div
          className="absolute -inset-12 rounded-full blur-3xl"
          style={{ backgroundColor: sunConfig.haloColor }}
        />
        {/* Rotating Subtle Sunrays */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
          style={{
            opacity: sunConfig.raysOpacity,
            background:
              'conic-gradient(from 0deg, transparent 0deg, rgba(255,215,150,0.45) 14deg, transparent 32deg, transparent 70deg, rgba(255,173,102,0.35) 86deg, transparent 106deg, transparent 160deg, rgba(255,215,150,0.4) 178deg, transparent 198deg, transparent 250deg, rgba(255,173,102,0.35) 268deg, transparent 290deg)',
          }}
          className="absolute -inset-24 rounded-full blur-md"
        />
        {/* Bright Sun Disc */}
        <div
          className="relative w-full h-full rounded-full shadow-[0_0_45px_rgba(255,173,102,0.9)]"
          style={{ background: sunConfig.discGradient }}
        />
      </motion.div>

      {/* Afternoon Full-Mountain Sunlight Boost (full-bleed, zero seam) */}
      {phase === 'afternoon' && (
        <>
          <div
            className="absolute inset-0 mix-blend-screen"
            style={{
              background:
                'linear-gradient(180deg, rgba(186, 230, 253, 0.22) 0%, rgba(254, 240, 138, 0.18) 55%, rgba(255, 215, 140, 0.2) 100%)',
            }}
          />
          <div
            className="absolute inset-0 mix-blend-soft-light"
            style={{
              background:
                'linear-gradient(180deg, rgba(255, 245, 200, 0) 0%, rgba(255, 245, 200, 0.22) 45%, rgba(255, 200, 120, 0.38) 100%)',
            }}
          />
        </>
      )}

      {/* Morning Sunrise Glow Over Right Slopes (full-bleed radial, zero seam) */}
      {phase === 'morning' && (
        <div
          className="absolute inset-0 mix-blend-screen"
          style={{
            background:
              'radial-gradient(ellipse at 86% 62%, rgba(255, 185, 110, 0.34) 0%, rgba(255, 138, 61, 0.12) 42%, transparent 74%)',
          }}
        />
      )}

      {/* Evening Sunset Alpenglow (full-bleed feathered, zero seam) */}
      {phase === 'evening' && (
        <div
          className="absolute inset-0 mix-blend-screen"
          style={{
            background:
              'linear-gradient(180deg, rgba(139, 69, 247, 0) 0%, rgba(139, 69, 247, 0.12) 42%, rgba(255, 115, 55, 0.28) 76%, rgba(255, 173, 102, 0.36) 100%)',
          }}
        />
      )}
    </div>
  );
}
