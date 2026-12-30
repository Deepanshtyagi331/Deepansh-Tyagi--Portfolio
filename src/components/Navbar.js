import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaBars,
  FaTimes,
  FaSun,
  FaMoon,
  FaArrowRight,
  FaHome,
  FaUser,
  FaLayerGroup,
  FaRocket,
  FaBriefcase,
  FaGraduationCap,
  FaEnvelope,
  FaDownload,
  FaCopy,
  FaCheck,
  FaRedo,
  FaExternalLinkAlt,
} from 'react-icons/fa';
import BrandLogo from './BrandLogo';
import { PERSONAL_INFO } from '../data/portfolioData';

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: FaHome, route: '/' },
  { id: 'about', label: 'About', icon: FaUser, route: '/about' },
  { id: 'expertise', label: 'Expertise', icon: FaLayerGroup, route: '/skills' },
  { id: 'projects', label: 'Projects', icon: FaRocket, route: '/projects' },
  { id: 'experience', label: 'Experience', icon: FaBriefcase, route: '/experience' },
  { id: 'education', label: 'Education', icon: FaGraduationCap, route: '/education' },
  { id: 'contact', label: 'Contact', icon: FaEnvelope, route: '/contact' },
];

const Navbar = ({ themeMode, setThemeMode, drawerOpen, setDrawerOpen, onReplayIntro }) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const holdTimerRef = useRef(null);

  useEffect(() => {
    const routeMap = {
      '/about': 'about',
      '/skills': 'expertise',
      '/projects': 'projects',
      '/experience': 'experience',
      '/education': 'education',
      '/contact': 'contact',
    };

    const onScroll = () => {
      setScrolled(window.scrollY > 28);
      if (pathname !== '/') {
        setActiveSection(routeMap[pathname] || 'home');
        return;
      }

      if (window.scrollY < 80) {
        setActiveSection('home');
        return;
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        setActiveSection('contact');
        return;
      }

      const threshold = 160;
      let current = 'home';
      for (let i = 0; i < NAV_ITEMS.length; i++) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.getBoundingClientRect().top <= threshold) {
          current = NAV_ITEMS[i].id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  const handleNavClick = (sectionId) => {
    setDrawerOpen?.(false);
    if (pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  const toggleTheme = () => {
    setThemeMode(themeMode === 'dark' ? 'light' : 'dark');
  };

  // 8). Hold for shortcuts (long-press ~450ms or right-click on DT logo)
  const startHold = () => {
    clearTimeout(holdTimerRef.current);
    holdTimerRef.current = setTimeout(() => {
      setShortcutsOpen(true);
    }, 450);
  };

  const cancelHold = () => {
    clearTimeout(holdTimerRef.current);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const activeLabel = NAV_ITEMS.find((i) => i.id === activeSection)?.label || 'Home';
  const isLightSubpage = pathname !== '/' && themeMode !== 'dark';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? isLightSubpage
              ? 'bg-[#FFF8F1]/85 backdrop-blur-xl border-b border-[#E9DCFF] shadow-sm py-2'
              : 'bg-[#10101B]/80 backdrop-blur-xl border-b border-white/10 shadow-lg py-2'
            : 'bg-transparent py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-3">
          {/* Fixed DT Brand Logo + 8). Hold for Shortcuts + 9). Collapsing Title */}
          <div className="relative flex items-center gap-3 min-w-0">
            <button
              type="button"
              data-brand-logo="true"
              onClick={() => handleNavClick('home')}
              onPointerDown={startHold}
              onPointerUp={cancelHold}
              onPointerLeave={cancelHold}
              onContextMenu={(e) => {
                e.preventDefault();
                setShortcutsOpen((prev) => !prev);
              }}
              title="Click for Home • Hold or right-click for quick shortcuts"
              className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B45F7] rounded-xl px-1 flex-shrink-0 transition-opacity hover:opacity-80"
              aria-label="Deepansh Tyagi Home (hold for shortcuts)"
            >
              <BrandLogo size={scrolled ? 'sm' : 'md'} />
            </button>

            {/* 9). Collapsing Title on Scroll */}
            <AnimatePresence>
              {scrolled && (
                <motion.div
                  initial={{ opacity: 0, width: 0, x: -8 }}
                  animate={{ opacity: 1, width: 'auto', x: 0 }}
                  exit={{ opacity: 0, width: 0, x: -8 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className={`hidden sm:flex items-center gap-2 overflow-hidden whitespace-nowrap`}
                >
                  <span className={`text-xs font-bold font-display ${isLightSubpage ? 'text-[#171426]' : 'text-white'}`}>
                    Deepansh Tyagi
                  </span>
                  <span className={`text-xs ${isLightSubpage ? 'text-[#777184]' : 'text-white/30'}`}>/</span>
                  <span className="text-xs font-medium text-[#FF8A3D]">
                    {activeLabel}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* 8). Hold-for-Shortcuts Popover */}
            <AnimatePresence>
              {shortcutsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.94 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute top-14 left-0 w-60 rounded-2xl liquid-glass p-2 z-50"
                >
                  <div className="flex items-center justify-between px-2.5 py-1.5 border-b border-white/10 mb-1">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#FFAD66]">
                      Quick Shortcuts
                    </span>
                    <button
                      type="button"
                      onClick={() => setShortcutsOpen(false)}
                      className="text-gray-300 hover:text-white transition-colors"
                      aria-label="Close shortcuts"
                    >
                      <FaTimes className="text-[10px]" />
                    </button>
                  </div>
                  <div className="space-y-0.5 text-xs">
                    <a
                      href={process.env.PUBLIC_URL + PERSONAL_INFO.resumePath}
                      download="Deepansh_Tyagi_Resume.pdf"
                      onClick={() => setShortcutsOpen(false)}
                      className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-gray-100 hover:bg-white/10 transition-colors"
                    >
                      <FaDownload className="text-[#FFAD66]" />
                      <span>Download Resume</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-gray-100 hover:bg-white/10 text-left transition-colors"
                    >
                      {copiedEmail ? (
                        <FaCheck className="text-emerald-400" />
                      ) : (
                        <FaCopy className="text-[#A855F7]" />
                      )}
                      <span>{copiedEmail ? 'Email Copied!' : 'Copy Email Address'}</span>
                    </button>
                    <a
                      href="https://trivilabs.in"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setShortcutsOpen(false)}
                      className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-gray-100 hover:bg-white/10 transition-colors"
                    >
                      <FaExternalLinkAlt className="text-[#38BDF8]" />
                      <span>Visit TriviLabs</span>
                    </a>
                    {onReplayIntro && (
                      <button
                        type="button"
                        onClick={() => {
                          setShortcutsOpen(false);
                          onReplayIntro();
                        }}
                        className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-gray-100 hover:bg-white/10 text-left transition-colors"
                      >
                        <FaRedo className="text-[#FF8A3D]" />
                        <span>Replay Opening Intro</span>
                      </button>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 1). Shrinks on scroll + 2). Floating Pill + 3). Grows into a menu + 4). Animated icons */}
          <div className="hidden lg:flex flex-col items-center relative">
            <motion.nav
              layout
              aria-label="Primary Navigation"
              className={`flex items-center gap-1 rounded-full transition-all duration-300 ${
                isLightSubpage ? 'liquid-glass-light' : 'liquid-glass'
              } ${
                scrolled ? 'px-1.5 py-1' : 'px-2 py-1.5'
              }`}
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                const Icon = item.icon;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleNavClick(item.id)}
                    className={`group inline-flex items-center gap-1.5 rounded-full font-medium transition-all duration-200 ${
                      scrolled ? 'px-3 py-1 text-xs' : 'px-3.5 py-1.5 text-xs sm:text-sm'
                    } ${
                      isActive
                        ? 'bg-gradient-to-r from-[#8B45F7] to-[#A855F7] text-white shadow-glow-purple'
                        : isLightSubpage
                        ? 'text-[#171426]/80 hover:text-[#171426] hover:bg-[#8B45F7]/10'
                        : 'text-gray-200 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <motion.span
                      animate={isActive ? { scale: [1, 1.18, 1], rotate: [0, -8, 0] } : undefined}
                      transition={{ duration: 0.35 }}
                      className="inline-flex group-hover:scale-110 transition-transform"
                    >
                      <Icon className="text-[11px]" />
                    </motion.span>
                    <span>{item.label}</span>
                  </motion.button>
                );
              })}

            </motion.nav>
          </div>

          {/* Right Actions: Theme Toggle + Let's Talk + Push-Over Drawer Toggle */}
          <div className="flex items-center gap-2.5">
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={toggleTheme}
              aria-label={themeMode === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className={`rounded-full flex items-center justify-center ${
                isLightSubpage
                  ? 'liquid-glass-light text-[#8B45F7]'
                  : 'liquid-glass liquid-glass-interactive text-amber-300 hover:text-white'
              } ${
                scrolled ? 'w-9 h-9' : 'w-10 h-10'
              }`}
            >
              {themeMode === 'dark' ? <FaSun className="text-sm" /> : <FaMoon className={`text-sm ${isLightSubpage ? 'text-[#8B45F7]' : 'text-[#E9DCFF]'}`} />}
            </motion.button>

            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className={`hidden sm:inline-flex items-center gap-2 rounded-full liquid-glass-cta text-white font-semibold transition-all hover:-translate-y-0.5 ${
                scrolled ? 'px-4 py-2 text-xs' : 'px-5 py-2.5 text-xs sm:text-sm'
              }`}
            >
              <span>Let&apos;s Talk</span>
              <FaArrowRight className="text-xs" />
            </button>

            {/* 6). Push-Over Drawer Toggle */}
            <button
              type="button"
              onClick={() => setDrawerOpen?.((prev) => !prev)}
              className={`lg:hidden rounded-full flex items-center justify-center ${
                isLightSubpage
                  ? 'liquid-glass-light text-[#171426]'
                  : 'liquid-glass liquid-glass-interactive text-white'
              } ${
                scrolled ? 'w-9 h-9' : 'w-10 h-10'
              }`}
              aria-label="Toggle navigation drawer"
              aria-expanded={drawerOpen}
            >
              {drawerOpen ? <FaTimes className="text-base" /> : <FaBars className="text-base" />}
            </button>
          </div>
        </div>
      </header>

      {/* 6). Push-Over Side Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 z-40 bg-black/45 backdrop-blur-[2px] lg:hidden"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-0 right-0 bottom-0 z-50 w-64 bg-[#10101B]/95 backdrop-blur-2xl border-l border-white/15 p-5 flex flex-col justify-between lg:hidden shadow-2xl"
              aria-label="Navigation Drawer"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <BrandLogo size="sm" />
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    className="w-8 h-8 rounded-full liquid-glass liquid-glass-interactive flex items-center justify-center text-white"
                    aria-label="Close drawer"
                  >
                    <FaTimes className="text-xs" />
                  </button>
                </div>

                <div className="space-y-1.5">
                  {NAV_ITEMS.map((item) => {
                    const isActive = activeSection === item.id;
                    const Icon = item.icon;
                    return (
                      <button
                        key={`drawer-${item.id}`}
                        type="button"
                        onClick={() => handleNavClick(item.id)}
                        className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-gradient-to-r from-[#8B45F7] to-[#A855F7] text-white'
                            : 'text-gray-200 hover:bg-white/10'
                        }`}
                      >
                        <Icon className="text-xs" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2.5 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => handleNavClick('contact')}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl liquid-glass-cta text-white text-sm font-semibold hover:-translate-y-0.5"
                >
                  <span>Let&apos;s Talk</span>
                  <FaArrowRight className="text-xs" />
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
