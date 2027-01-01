import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaForward, FaVolumeUp, FaVolumeMute } from 'react-icons/fa';

const VIDEO_SRC = '/videos/portfolio-intro.mp4';

const CinematicIntro = ({ onHandoff, onComplete }) => {
  const videoRef = useRef(null);
  const finishTimerRef = useRef(null);
  const completedRef = useRef(false);

  const [muted, setMuted] = useState(true);
  const [poster, setPoster] = useState(null);
  const [needsTap, setNeedsTap] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const [progress, setProgress] = useState(0);

  const finish = useCallback((delay = 1350) => {
    if (completedRef.current) return;
    completedRef.current = true;

    const video = videoRef.current;
    if (video) {
      video.pause();
      video.muted = true;
    }

    setTransitioning(true);
    // Mount the next scene immediately so its animation is fully underway by
    // the time the overlay dissolves — zero gap between the two transitions
    if (onHandoff) onHandoff();
    finishTimerRef.current = setTimeout(() => {
      onComplete();
    }, delay);
  }, [onComplete, onHandoff]);

  // Skip instantly (used by button + Escape key)
  const skip = useCallback(() => finish(950), [finish]);

  // Autoplay with sound. Browsers block unmuted autoplay, so if the first
  // attempt fails we fall back to muted playback and unmute on the user's
  // first interaction (click/keypress) — sound stays on from then on.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const unmute = () => {
      video.muted = false;
      setMuted(false);
    };

    const tryPlay = () => {
      video.muted = false;
      const p = video.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          video.muted = true;
          setMuted(true);
          const p2 = video.play();
          if (p2 && typeof p2.catch === 'function') {
            p2.catch(() => setNeedsTap(true));
          }
          window.addEventListener('pointerdown', unmute, { once: true });
          window.addEventListener('keydown', unmute, { once: true });
        });
      }
    };

    if (video.readyState >= 2) {
      tryPlay();
    } else {
      video.addEventListener('canplay', tryPlay, { once: true });
    }

    return () => {
      video.removeEventListener('canplay', tryPlay);
      window.removeEventListener('pointerdown', unmute);
      window.removeEventListener('keydown', unmute);
    };
  }, []);

  // Poster frame: grab a frame ~1s in so the first paint isn't a black frame
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let seeked = false;
    const capture = () => {
      if (seeked || !video.videoWidth) return;
      seeked = true;
      try {
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        canvas.getContext('2d').drawImage(video, 0, 0);
        setPoster(canvas.toDataURL('image/jpeg', 0.72));
      } catch {
        // Canvas tainting / decode failure -> no poster, video still plays
      }
    };

    const onLoaded = () => {
      const target = Math.min(1, (video.duration || 2) * 0.1);
      if (target > 0.05) video.currentTime = target;
      else capture();
    };
    const onSeeked = () => {
      if (seeked) return;
      seeked = true;
      capture();
      // Only rewind if the poster seek actually moved us — resetting to the
      // same position would retrigger 'seeked' and loop forever
      if (video.currentTime > 0.05) {
        video.currentTime = 0;
      }
    };

    video.addEventListener('loadeddata', onLoaded);
    video.addEventListener('seeked', onSeeked);
    return () => {
      video.removeEventListener('loadeddata', onLoaded);
      video.removeEventListener('seeked', onSeeked);
    };
  }, []);

  // Escape key skips the intro
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') skip();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [skip]);

  // Cleanup timers/media on unmount
  useEffect(() => () => {
    if (finishTimerRef.current) clearTimeout(finishTimerRef.current);
    const video = videoRef.current;
    if (video) {
      video.pause();
      video.removeAttribute('src');
      video.load();
    }
  }, []);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (video && video.duration) {
      setProgress(video.currentTime / video.duration);
    }
  };

  const toggleSound = () => {
    const video = videoRef.current;
    const next = !muted;
    setMuted(next);
    if (video) video.muted = next;
  };

  const handlePlayTap = () => {
    const video = videoRef.current;
    setNeedsTap(false);
    if (video) {
      video.muted = false;
      setMuted(false);
      video.play().catch(() => setNeedsTap(true));
    }
  };

  return (
    <div
      className="fixed inset-0 z-[200] bg-[#05050A] overflow-hidden select-none"
      role="region"
      aria-label="Cinematic intro"
    >
      {/* Video — object-contain preserves the full 16:9 frame on every screen */}
      <motion.div
        animate={transitioning ? { scale: 1.08, opacity: 0, filter: 'blur(12px)' } : { scale: 1, opacity: 1, filter: 'blur(0px)' }}
        transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <video
          ref={videoRef}
          src={VIDEO_SRC}
          poster={poster || undefined}
          playsInline
          autoPlay
          preload="auto"
          className="w-full h-full object-contain"
          onEnded={() => finish()}
          onError={() => finish(0)}
          onTimeUpdate={handleTimeUpdate}
          aria-label="Portfolio introduction video"
        />
        {/* Fade the last frame into the dark backdrop so the portal
            transition starts from a clean, blended image */}
        <motion.div
          animate={{ opacity: transitioning ? 1 : 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="absolute inset-0 bg-[#05050A] pointer-events-none"
        />
      </motion.div>

      {/* Tap-to-play fallback when autoplay is blocked */}
      <AnimatePresence>
        {needsTap && !transitioning && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            type="button"
            onClick={handlePlayTap}
            className="absolute inset-0 z-10 flex items-center justify-center bg-black/60 backdrop-blur-sm"
            aria-label="Play intro video"
          >
            <span className="w-20 h-20 rounded-full liquid-glass-cta flex items-center justify-center text-white text-2xl shadow-[0_0_40px_rgba(139,69,247,0.6)]">
              &#9654;
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Cinematic portal transition: core flash -> shockwave rings -> light streaks -> reveal */}
      <AnimatePresence>
        {transitioning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 1, 0] }}
            transition={{ duration: 1.35, times: [0, 0.12, 0.78, 1], ease: [0.4, 0, 0.2, 1] }}
            className="absolute inset-0 z-20 pointer-events-none overflow-hidden"
            aria-hidden="true"
          >
            {/* White-hot core flash */}
            <motion.div
              initial={{ scale: 0.2, opacity: 0 }}
              animate={{ scale: [0.2, 1.45, 2.1], opacity: [0, 0.85, 0] }}
              transition={{ duration: 1.2, times: [0, 0.3, 1], ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[150vmax] h-[150vmax] bg-[radial-gradient(circle,rgba(255,255,255,0.95)_0%,rgba(255,200,140,0.8)_12%,rgba(255,138,61,0.65)_25%,rgba(168,85,247,0.5)_42%,rgba(139,69,247,0)_68%)]"
            />

            {/* Expanding shockwave rings */}
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                initial={{ scale: 0.15, opacity: 0 }}
                animate={{
                  scale: 2.2 + i * 0.5,
                  opacity: [0, 0.7 - i * 0.15, 0],
                }}
                transition={{
                  duration: 1.25,
                  delay: 0.1 + i * 0.14,
                  times: [0, 0.38, 1],
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[85vmin] h-[85vmin] rounded-full border-2"
                style={{
                  borderColor:
                    i % 2 === 0
                      ? 'rgba(255, 138, 61, 0.75)'
                      : 'rgba(168, 85, 247, 0.75)',
                }}
              />
            ))}

            {/* Radiating light streaks */}
            <motion.div
              initial={{ rotate: 0, opacity: 0 }}
              animate={{ rotate: 160, opacity: [0, 0.3, 0] }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[220vmax] h-[220vmax] bg-[conic-gradient(from_0deg,transparent_0deg,rgba(255,190,120,0.28)_8deg,transparent_16deg,transparent_170deg,rgba(190,140,255,0.28)_178deg,transparent_186deg,transparent_350deg,rgba(255,138,61,0.22)_358deg,transparent_360deg)]"
            />

            {/* Drifting color blooms */}
            <motion.div
              initial={{ x: '-30vw', y: '20vh', opacity: 0 }}
              animate={{ x: '35vw', y: '-25vh', opacity: [0, 0.45, 0] }}
              transition={{ duration: 1.3, ease: 'easeInOut' }}
              className="absolute w-[55vmax] h-[55vmax] rounded-full bg-[#FF8A3D]/50 blur-[110px]"
            />
            <motion.div
              initial={{ x: '30vw', y: '-15vh', opacity: 0 }}
              animate={{ x: '-40vw', y: '30vh', opacity: [0, 0.4, 0] }}
              transition={{ duration: 1.35, ease: 'easeInOut' }}
              className="absolute w-[60vmax] h-[60vmax] rounded-full bg-[#8B45F7]/50 blur-[120px]"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Minimal controls */}
      {!transitioning && (
        <div className="absolute bottom-5 right-5 sm:bottom-7 sm:right-8 z-30 flex items-center gap-3">
          {/* Slim progress indicator */}
          <div
            className="w-20 sm:w-28 h-1 rounded-full bg-white/15 overflow-hidden"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress * 100)}
            aria-label="Intro video progress"
          >
            <div
              className="h-full bg-gradient-to-r from-[#FF8A3D] to-[#A855F7] transition-[width] duration-200 ease-linear"
              style={{ width: `${Math.round(progress * 100)}%` }}
            />
          </div>

          <button
            type="button"
            onClick={toggleSound}
            aria-label={muted ? 'Unmute intro video' : 'Mute intro video'}
            aria-pressed={!muted}
            className="w-10 h-10 rounded-full liquid-glass liquid-glass-interactive flex items-center justify-center text-white/90 hover:text-white"
          >
            {muted ? <FaVolumeMute size={14} /> : <FaVolumeUp size={14} />}
          </button>

          <button
            type="button"
            onClick={skip}
            autoFocus
            className="h-10 pl-4 pr-5 rounded-full liquid-glass liquid-glass-interactive flex items-center gap-2 text-xs font-medium text-white/90 hover:text-white"
          >
            <span>Skip Intro</span>
            <FaForward size={11} />
          </button>
        </div>
      )}
    </div>
  );
};

export default CinematicIntro;
