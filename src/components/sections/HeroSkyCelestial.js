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

// Approximate fixed rise/set windows (local visitor time, 24h clock).
const SUNRISE = 5.5; // 5:30 AM
const SUNSET = 19.5; // 7:30 PM
const MOONRISE = 18.5; // 6:30 PM
const MOON_WINDOW = 11; // moon above horizon ~6:30 PM -> ~5:30 AM (top at ~12:30 AM)

// 0 at horizon (half-hidden behind ridge) -> 1 at peak altitude.
function arcLift(progress) {
  return progress > 0 && progress < 1 ? Math.sin(Math.PI * progress) : 0;
}

// Feathered mask that fades the bottom of the disc near the horizon and
// disappears entirely once the body is high in the sky.
// horizonFactor: 1 = sitting on the ridge, 0 = fully clear of it.
function ridgeMask(horizonFactor) {
  const solid = 100 - horizonFactor * 50;
  const fade = 100 - horizonFactor * 20;
  return `linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) ${solid}%, rgba(0,0,0,0) ${fade}%)`;
}

function horizonFactor(topPct) {
  return Math.min(1, Math.max(0, (topPct - 16) / 28));
}

// Sunrise / high-noon / sunset palettes (positions are computed dynamically now).
const SUN_STYLES = {
  morning: {
    coreGradient:
      'radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(255,244,214,0.9) 32%, rgba(255,188,110,0.42) 56%, rgba(255,138,61,0) 74%)',
    coronaGradient:
      'radial-gradient(circle, rgba(255,214,153,0.75) 0%, rgba(255,158,84,0.38) 40%, rgba(255,138,61,0.12) 68%, transparent 85%)',
    skyWash:
      'radial-gradient(circle at 90% 54%, rgba(255, 190, 120, 0.42) 0%, rgba(255, 138, 61, 0.18) 38%, transparent 72%)',
    beams:
      'conic-gradient(from 210deg at 90% 54%, transparent 0deg, rgba(255,220,165,0.18) 12deg, transparent 28deg, rgba(255,185,110,0.15) 42deg, transparent 60deg)',
  },
  afternoon: {
    coreGradient:
      'radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(255,251,235,0.92) 32%, rgba(254,230,138,0.42) 56%, rgba(255,190,110,0) 74%)',
    coronaGradient:
      'radial-gradient(circle, rgba(255,244,204,0.82) 0%, rgba(255,210,135,0.38) 42%, rgba(255,195,120,0.12) 70%, transparent 88%)',
    skyWash:
      'radial-gradient(circle at 84% 20%, rgba(255, 240, 195, 0.42) 0%, rgba(255, 200, 125, 0.2) 45%, rgba(255, 220, 160, 0.08) 82%)',
    beams:
      'conic-gradient(from 195deg at 84% 20%, transparent 0deg, rgba(255,245,210,0.18) 16deg, transparent 34deg, rgba(255,230,175,0.14) 50deg, transparent 72deg)',
  },
  evening: {
    coreGradient:
      'radial-gradient(circle, rgba(255,232,194,0.96) 0%, rgba(255,154,68,0.88) 36%, rgba(234,88,12,0.45) 60%, rgba(194,65,12,0) 76%)',
    coronaGradient:
      'radial-gradient(circle, rgba(255,140,66,0.52) 0%, rgba(234,88,12,0.26) 44%, rgba(139,69,247,0.14) 74%, transparent 92%)',
    skyWash:
      'radial-gradient(circle at 92% 58%, rgba(255, 120, 55, 0.3) 0%, rgba(139, 69, 247, 0.18) 44%, transparent 76%)',
    beams:
      'conic-gradient(from 225deg at 92% 58%, transparent 0deg, rgba(255,165,95,0.14) 14deg, transparent 32deg, rgba(255,120,65,0.1) 48deg, transparent 66deg)',
  },
};

const MOON_GRADIENTS = {
  core: 'radial-gradient(circle at 38% 36%, #FFFFFF 0%, #F1F5F9 52%, #CBD5E1 82%, rgba(196, 181, 253, 0.85) 100%)',
  corona:
    'radial-gradient(circle, rgba(226,232,255,0.58) 0%, rgba(165,180,252,0.24) 45%, transparent 75%)',
  innerCorona: 'radial-gradient(circle, rgba(255,255,255,0.65) 0%, transparent 70%)',
  halo: 'radial-gradient(circle at 90% 56%, rgba(226, 232, 255, 0.34) 0%, rgba(129, 140, 248, 0.18) 32%, rgba(16, 16, 27, 0.45) 68%, rgba(16, 16, 27, 0.65) 100%)',
  sheen:
    'radial-gradient(ellipse at 82% 72%, rgba(226, 232, 255, 0.52) 0%, rgba(165, 180, 252, 0.28) 46%, rgba(16, 16, 27, 0.25) 100%)',
};

export default function HeroSkyCelestial({ phase, time, weatherDim = 1 }) {
  const fallbackNow = new Date();
  const t =
    typeof time === 'number' ? time : fallbackNow.getHours() + fallbackNow.getMinutes() / 60;

  // Sun arc: rises ~5:30 AM, peaks at noon, sets ~7:30 PM.
  const sunLift = arcLift((t - SUNRISE) / (SUNSET - SUNRISE));
  // Moon arc: rises ~6:30 PM, peaks ~12:30 AM, sets ~5:30 AM.
  const moonProgress = (((t - MOONRISE) % 24) + 24) % 24;
  const moonLift = moonProgress <= MOON_WINDOW ? Math.sin(Math.PI * (moonProgress / MOON_WINDOW)) : 0;

  const showSun = sunLift > 0.004;
  const showMoon = moonLift > 0.004;
  const isNight = phase === 'night';

  // Low sun near horizon keeps sunrise/sunset palette; high sun gets noon palette.
  const sunStyleKey = sunLift > 0.72 ? 'afternoon' : t < 12 ? 'morning' : 'evening';
  const sunConfig = SUN_STYLES[sunStyleKey];

  // Continuous position: top 46% (horizon, half-hidden) -> 13% (peak altitude).
  const sunTop = 46 - 33 * sunLift;
  const sunRight = 5 + 10 * sunLift;
  const sunOpacity = Math.min(1, sunLift * 5) * weatherDim;
  const sunHorizon = horizonFactor(sunTop);

  const moonTop = 46 - 33 * moonLift;
  const moonOpacity = Math.min(1, moonLift * 5) * weatherDim;
  const moonHorizon = horizonFactor(moonTop);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Twinkling Night Stars */}
      {isNight &&
        NIGHT_STARS.map((star, idx) => (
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

      {/* Moon: arcs from behind the ridge at dusk to the top at ~12:30 AM, then descends into dawn */}
      {showMoon && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: moonOpacity, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute right-[6%] w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center"
          style={{ top: `${moonTop}%` }}
        >
          {/* Wide Soft Lunar Atmosphere Halo */}
          <div
            className="absolute -inset-24 rounded-full mix-blend-screen blur-3xl"
            style={{ background: MOON_GRADIENTS.corona }}
          />
          <div
            className="absolute -inset-6 rounded-full mix-blend-screen blur-xl"
            style={{ background: MOON_GRADIENTS.innerCorona }}
          />
          {/* Natural Moon Disc (bottom fades behind the mountain ridge near horizon) */}
          <div
            className="relative w-full h-full rounded-full overflow-hidden"
            style={{
              background: MOON_GRADIENTS.core,
              boxShadow:
                '0 0 28px rgba(226, 232, 255, 0.85), 0 0 70px rgba(165, 180, 252, 0.45)',
              maskImage: ridgeMask(moonHorizon),
              WebkitMaskImage: ridgeMask(moonHorizon),
            }}
          >
            <span className="absolute top-2.5 left-3.5 w-4 h-4 rounded-full bg-[#94A3B8]/25 blur-[1px]" />
            <span className="absolute bottom-3.5 right-3.5 w-5 h-4 rounded-full bg-[#94A3B8]/20 blur-[1px]" />
            <span className="absolute top-7 right-2.5 w-2.5 h-2.5 rounded-full bg-[#94A3B8]/25 blur-[0.5px]" />
          </div>
        </motion.div>
      )}

      {/* Moonlight mountain sheen (only once the sun is down) */}
      {showMoon && !showSun && (
        <motion.div
          animate={{ opacity: Math.min(1, moonLift * 1.6) * weatherDim }}
          transition={{ duration: 1.5, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          <div
            className="absolute inset-0"
            style={{ background: MOON_GRADIENTS.halo }}
          />
          <div
            className="absolute inset-0 mix-blend-color"
            style={{
              background:
                'linear-gradient(180deg, rgba(165, 180, 252, 0) 0%, rgba(165, 180, 252, 0.2) 38%, rgba(129, 140, 248, 0.45) 74%, rgba(99, 102, 241, 0.52) 100%)',
            }}
          />
          <div
            className="absolute inset-0 mix-blend-screen"
            style={{
              background:
                'conic-gradient(from 225deg at 90% 56%, transparent 0deg, rgba(224,231,255,0.14) 14deg, transparent 30deg, rgba(199,210,254,0.12) 44deg, transparent 62deg)',
            }}
          />
          <div
            className="absolute inset-0 mix-blend-soft-light"
            style={{ background: MOON_GRADIENTS.sheen }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(233, 220, 255, 0) 0%, rgba(233, 220, 255, 0) 42%, rgba(196, 181, 253, 0.2) 72%, rgba(16, 16, 27, 0.32) 100%)',
            }}
          />
        </motion.div>
      )}

      {/* Sun: arcs from behind the ridge at sunrise to the top at noon, then back down at sunset */}
      {showSun && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: sunOpacity }}
          transition={{ duration: 1.5, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          {/* 1. Natural Atmospheric Sky Wash */}
          <div className="absolute inset-0 mix-blend-screen" style={{ background: sunConfig.skyWash }} />

          {/* 2. Natural Volumetric Sunbeams Fanning Toward the Mountains */}
          <div
            className="absolute inset-0 mix-blend-screen blur-xl"
            style={{ background: sunConfig.beams }}
          />

          {/* 3. Multi-Layered Natural Sun Corona & Feathered Solar Core */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="absolute w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center"
            style={{ top: `${sunTop}%`, right: `${sunRight}%` }}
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
            {/* Feathered Blinding White-Gold Solar Core (tucks behind the mountain ridge near horizon) */}
            <div
              className="relative w-full h-full mix-blend-screen blur-[2px]"
              style={{
                background: sunConfig.coreGradient,
                maskImage: ridgeMask(sunHorizon),
                WebkitMaskImage: ridgeMask(sunHorizon),
              }}
            />
          </motion.div>

          {/* 4. Mountain Surface Sunlight Reflection (visibly illuminates peaks & snow) */}
          {sunStyleKey === 'afternoon' && (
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

          {sunStyleKey === 'morning' && (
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

          {sunStyleKey === 'evening' && (
            <>
              <div
                className="absolute inset-0 mix-blend-screen"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(139, 69, 247, 0) 0%, rgba(139, 69, 247, 0.14) 44%, rgba(234, 88, 12, 0.24) 76%, rgba(255, 138, 61, 0.28) 100%)',
                }}
              />
              <div
                className="absolute inset-0 mix-blend-soft-light"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(23, 20, 38, 0.15) 0%, rgba(234, 88, 12, 0.24) 62%, rgba(255, 138, 61, 0.32) 100%)',
                }}
              />
            </>
          )}
        </motion.div>
      )}
    </div>
  );
}
