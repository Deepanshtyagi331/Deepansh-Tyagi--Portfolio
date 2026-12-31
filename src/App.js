import React, { useState, useCallback, useRef } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

// Components
import Navbar, { NAV_ITEMS } from './components/Navbar';
import IntroSplash from './components/IntroSplash';
import BottomSearchBar from './components/BottomSearchBar';
import CustomCursor from './components/CustomCursor';
import CinematicIntro from './components/CinematicIntro';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Skills from './pages/Skills';
import Experience from './pages/Experience';
import Education from './pages/Education';
import Contact from './pages/Contact';

function App({ themeMode, setThemeMode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const touchStartRef = useRef(null);

  // Decide once whether the cinematic intro should play this session
  const [cinematicEligible] = useState(() => {
    try {
      const seen = sessionStorage.getItem('portfolio-intro-seen');
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      return !seen && !reduced;
    } catch {
      return true;
    }
  });
  const [showCinematic, setShowCinematic] = useState(cinematicEligible);
  const [showIntro, setShowIntro] = useState(!cinematicEligible);
  const [splashDelay, setSplashDelay] = useState(0);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  // Fired when the video ends/skips: mount the splash underneath the fading overlay.
  // Delay its inner animations so the word-by-word reveal plays AS the portal lifts,
  // not hidden behind it.
  const handleCinematicHandoff = useCallback(() => {
    setSplashDelay(1.15);
    setShowIntro(true);
  }, []);

  const handleCinematicComplete = useCallback(() => {
    try {
      sessionStorage.setItem('portfolio-intro-seen', '1');
    } catch {
      // sessionStorage unavailable — intro will replay next visit, which is acceptable
    }
    setShowCinematic(false);
  }, []);

  const replayIntro = useCallback(() => {
    setShowIntro(false);
    setShowCinematic(true);
  }, []);

  // 7). Swipe between tabs (on Home) + 10). Swipe back anywhere (on subpages)
  const handleTouchStart = (e) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
      time: Date.now(),
    };
  };

  const handleTouchEnd = (e) => {
    if (!touchStartRef.current || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    const elapsed = Date.now() - touchStartRef.current.time;
    touchStartRef.current = null;

    // Require a clear, intentional horizontal swipe
    if (elapsed > 600 || Math.abs(dx) < 85 || Math.abs(dx) < Math.abs(dy) * 1.7) {
      return;
    }

    // 10). Swipe right anywhere on subpages -> go back
    if (location.pathname !== '/' && dx > 85) {
      if (window.history.length > 1) {
        navigate(-1);
      } else {
        navigate('/');
      }
      return;
    }

    // 7). Swipe between tabs/sections on Home
    if (location.pathname === '/') {
      let currentIdx = 0;
      for (let i = 0; i < NAV_ITEMS.length; i++) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.getBoundingClientRect().top <= 180) {
          currentIdx = i;
        }
      }
      const nextIdx = dx < 0
        ? Math.min(NAV_ITEMS.length - 1, currentIdx + 1)
        : Math.max(0, currentIdx - 1);

      if (nextIdx !== currentIdx) {
        document.getElementById(NAV_ITEMS[nextIdx].id)?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const pageVariants = {
    initial: {
      opacity: 0,
      y: 20
    },
    in: {
      opacity: 1,
      y: 0
    },
    out: {
      opacity: 0,
      y: -20
    }
  };

  const pageTransition = {
    duration: 0.45,
    ease: [0.22, 1, 0.36, 1]
  };

  return (
    <div className={`min-h-screen ${themeMode === 'dark' ? 'dark' : ''}`}>
      {showCinematic && (
        <CinematicIntro onHandoff={handleCinematicHandoff} onComplete={handleCinematicComplete} />
      )}
      {showIntro && <IntroSplash onComplete={handleIntroComplete} delay={splashDelay} />}
      <CustomCursor />

      <Navbar
        themeMode={themeMode}
        setThemeMode={setThemeMode}
        drawerOpen={drawerOpen}
        setDrawerOpen={setDrawerOpen}
        onReplayIntro={replayIntro}
      />

      {/* 6). Push-Over Drawer Container + 7 & 10). Swipe Gesture Listener */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className={`bg-[#FFF8F1] dark:bg-[#10101B] text-[#171426] dark:text-white transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] min-h-screen flex flex-col origin-right ${
          drawerOpen
            ? '-translate-x-64 scale-[0.97] rounded-3xl overflow-hidden shadow-2xl'
            : 'translate-x-0 scale-100'
        }`}
      >
        <div className="flex-1">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={
                <motion.div
                  initial="initial"
                  animate="in"
                  exit="out"
                  variants={pageVariants}
                  transition={pageTransition}
                >
                  <Home />
                </motion.div>
              } />
              <Route path="/about" element={
                <motion.div
                  initial="initial"
                  animate="in"
                  exit="out"
                  variants={pageVariants}
                  transition={pageTransition}
                >
                  <About />
                </motion.div>
              } />
              <Route path="/projects" element={
                <motion.div
                  initial="initial"
                  animate="in"
                  exit="out"
                  variants={pageVariants}
                  transition={pageTransition}
                >
                  <Projects />
                </motion.div>
              } />
              <Route path="/skills" element={
                <motion.div
                  initial="initial"
                  animate="in"
                  exit="out"
                  variants={pageVariants}
                  transition={pageTransition}
                >
                  <Skills />
                </motion.div>
              } />
              <Route path="/experience" element={
                <motion.div
                  initial="initial"
                  animate="in"
                  exit="out"
                  variants={pageVariants}
                  transition={pageTransition}
                >
                  <Experience />
                </motion.div>
              } />
              <Route path="/education" element={
                <motion.div
                  initial="initial"
                  animate="in"
                  exit="out"
                  variants={pageVariants}
                  transition={pageTransition}
                >
                  <Education />
                </motion.div>
              } />
              <Route path="/contact" element={
                <motion.div
                  initial="initial"
                  animate="in"
                  exit="out"
                  variants={pageVariants}
                  transition={pageTransition}
                >
                  <Contact />
                </motion.div>
              } />
            </Routes>
          </AnimatePresence>
        </div>

        <Footer />
      </div>

      {/* 5). Search at the Bottom */}
      <BottomSearchBar themeMode={themeMode} />
    </div>
  );
}

export default App;
