import React, { useEffect, useRef, useState } from 'react';

// ---------- helpers ----------

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e) => setReduced(e.matches);
    query.addEventListener('change', handler);
    return () => query.removeEventListener('change', handler);
  }, []);

  return reduced;
}

// ---------- precipitation canvas (rain / drizzle / snow) ----------

function PrecipitationCanvas({ condition }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isSnow = condition === 'snow';
    const isDrizzle = condition === 'drizzle';
    const isMobile = window.innerWidth < 768;
    const count = isSnow ? (isMobile ? 45 : 90) : isDrizzle ? (isMobile ? 30 : 60) : isMobile ? 80 : 140;

    let width = 0;
    let height = 0;
    let particles = [];
    let rafId = 0;

    const spawn = (randomY = false) => {
      if (isSnow) {
        return {
          x: Math.random() * width,
          y: randomY ? Math.random() * height : -10,
          r: Math.random() * 1.8 + 0.8,
          vy: Math.random() * 0.9 + 0.4,
          swayAmp: Math.random() * 24 + 10,
          swaySpeed: Math.random() * 0.02 + 0.008,
          phase: Math.random() * Math.PI * 2,
          alpha: Math.random() * 0.35 + 0.45,
        };
      }
      // rain / drizzle streak
      const speed = isDrizzle
        ? Math.random() * 4 + 3
        : Math.random() * 5 + 8;
      const len = isDrizzle ? Math.random() * 8 + 6 : Math.random() * 14 + 12;
      return {
        x: Math.random() * (width + 120) - 60,
        y: randomY ? Math.random() * height : -30,
        len,
        vy: speed,
        vx: -speed * 0.12, // slight wind slant
        alpha: isDrizzle ? Math.random() * 0.18 + 0.1 : Math.random() * 0.25 + 0.18,
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, width * dpr);
      canvas.height = Math.max(1, height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = Array.from({ length: count }, () => spawn(true));
    };

    resize();
    window.addEventListener('resize', resize);

    let time = 0;
    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.016;

      if (isSnow) {
        ctx.fillStyle = '#E8EEF7';
        for (const p of particles) {
          p.y += p.vy;
          p.x += Math.sin(time * 60 * p.swaySpeed + p.phase) * p.swayAmp * 0.02;
          if (p.y > height + 8 || p.x < -20 || p.x > width + 20) Object.assign(p, spawn());
          ctx.globalAlpha = p.alpha;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        ctx.strokeStyle = '#AEC2E0';
        ctx.lineWidth = isDrizzle ? 0.8 : 1;
        ctx.lineCap = 'round';
        for (const p of particles) {
          p.y += p.vy;
          p.x += p.vx;
          if (p.y > height + 30 || p.x < -80) Object.assign(p, spawn());
          ctx.globalAlpha = p.alpha;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - p.vx * 2.2, p.y - p.len);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [condition]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}

// ---------- drifting clouds ----------

const CLOUD_LAYOUTS = {
  light: [
    { top: '6%', width: '34%', height: '16%', duration: 90, delay: -20, opacity: 0.5 },
    { top: '16%', width: '28%', height: '13%', duration: 110, delay: -65, opacity: 0.4 },
    { top: '3%', width: '40%', height: '18%', duration: 130, delay: -95, opacity: 0.35 },
  ],
  heavy: [
    { top: '4%', width: '46%', height: '22%', duration: 80, delay: -15, opacity: 0.75 },
    { top: '14%', width: '38%', height: '18%', duration: 100, delay: -50, opacity: 0.7 },
    { top: '2%', width: '52%', height: '24%', duration: 120, delay: -85, opacity: 0.65 },
    { top: '20%', width: '34%', height: '15%', duration: 95, delay: -30, opacity: 0.6 },
  ],
};

function CloudLayer({ density }) {
  const clouds = CLOUD_LAYOUTS[density] || CLOUD_LAYOUTS.light;
  return (
    <>
      {clouds.map((cloud, i) => (
        <div
          key={i}
          className="absolute rounded-full pointer-events-none weather-cloud"
          style={{
            top: cloud.top,
            width: cloud.width,
            height: cloud.height,
            opacity: cloud.opacity,
            background:
              'radial-gradient(ellipse at center, rgba(226,230,240,0.9) 0%, rgba(200,206,220,0.55) 55%, transparent 75%)',
            filter: 'blur(18px)',
            animationDuration: `${cloud.duration}s`,
            animationDelay: `${cloud.delay}s`,
          }}
        />
      ))}
    </>
  );
}

// ---------- thunderstorm lightning ----------

function LightningOverlay() {
  const [flash, setFlash] = useState(0);

  useEffect(() => {
    let strikeTimer;
    let stepTimers = [];

    const strike = () => {
      // double-strike flicker pattern
      setFlash(0.85);
      stepTimers.push(setTimeout(() => setFlash(0.25), 90));
      stepTimers.push(setTimeout(() => setFlash(0.7), 170));
      stepTimers.push(setTimeout(() => setFlash(0), 320));
      strikeTimer = setTimeout(strike, 4500 + Math.random() * 9000);
    };

    strikeTimer = setTimeout(strike, 3000 + Math.random() * 5000);
    return () => {
      clearTimeout(strikeTimer);
      stepTimers.forEach(clearTimeout);
    };
  }, []);

  if (flash <= 0) return null;
  return (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        background: `radial-gradient(circle at 50% 0%, rgba(240,244,255,${flash}) 0%, rgba(226,232,255,${flash * 0.6}) 45%, transparent 80%)`,
        transition: 'opacity 80ms linear',
        opacity: flash,
      }}
      aria-hidden="true"
    />
  );
}

// ---------- main overlay ----------

const CLOUDY_CONDITIONS = ['partly', 'overcast', 'fog', 'drizzle', 'rain', 'snow', 'thunder'];
const PRECIPITATION_CONDITIONS = ['drizzle', 'rain', 'snow', 'thunder'];

export default function HeroWeatherEffects({ weather, phase }) {
  const reducedMotion = usePrefersReducedMotion();
  const condition = weather?.condition || 'clear';
  const isDay = weather?.isDay ?? phase !== 'night';

  const isPrecipitating = PRECIPITATION_CONDITIONS.includes(condition);
  const isClearDay = condition === 'clear' && isDay;
  const cloudDensity =
    condition === 'overcast' || condition === 'thunder' || condition === 'fog' ? 'heavy' : 'light';

  // Respect prefers-reduced-motion: keep only the static fog wash, no animation.
  if (reducedMotion) {
    if (condition === 'fog' || condition === 'drizzle') {
      return (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(220,226,236,0.10) 0%, rgba(220,226,236,0.22) 60%, rgba(220,226,236,0.3) 100%)',
          }}
          aria-hidden="true"
        />
      );
    }
    return null;
  }

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Clear-day extra sun glow boost */}
      {isClearDay && (
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 85% 18%, rgba(255,236,190,0.4) 0%, rgba(255,200,130,0.16) 40%, transparent 70%)',
            mixBlendMode: 'screen',
          }}
        />
      )}

      {/* Drifting clouds for cloudy / precipitating skies */}
      {CLOUDY_CONDITIONS.includes(condition) && <CloudLayer density={cloudDensity} />}

      {/* Fog / mist wash */}
      {(condition === 'fog' || condition === 'drizzle' || condition === 'overcast') && (
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(220,226,236,0.06) 0%, rgba(220,226,236,0.16) 55%, rgba(220,226,236,0.26) 100%)',
          }}
        />
      )}

      {/* Rain / drizzle / snow particles */}
      {isPrecipitating && <PrecipitationCanvas condition={condition} />}

      {/* Thunderstorm lightning flashes */}
      {condition === 'thunder' && <LightningOverlay />}

      {/* Slight cool tint while precipitating so the scene feels wetter */}
      {isPrecipitating && (
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(120,140,180,0.10) 0%, rgba(90,110,160,0.16) 100%)',
            mixBlendMode: 'multiply',
          }}
        />
      )}
    </div>
  );
}
