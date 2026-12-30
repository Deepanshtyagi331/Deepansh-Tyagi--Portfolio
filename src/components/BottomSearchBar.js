import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSearch, FaTimes, FaArrowRight } from 'react-icons/fa';
import { PROJECTS, EXPERIENCES, TECH_CATEGORIES, INTERESTS } from '../data/portfolioData';

export default function BottomSearchBar({ themeMode }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isLightSubpage = pathname !== '/' && themeMode !== 'dark';

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 80);
    } else {
      setQuery('');
    }
  }, [open]);

  const searchIndex = useMemo(() => {
    const sections = [
      { title: 'Home', subtitle: 'Hero & 3D Orbital Showcase', type: 'Section', sectionId: 'home' },
      { title: 'About', subtitle: 'Behind the Code. Beyond the Interface.', type: 'Section', sectionId: 'about' },
      { title: 'Expertise', subtitle: 'My Tech Universe & Constellation', type: 'Section', sectionId: 'expertise' },
      { title: 'Projects', subtitle: 'Things I’ve Built', type: 'Section', sectionId: 'projects' },
      { title: 'Experience', subtitle: 'TriviLabs Co-Founder & Full-Stack Roles', type: 'Section', sectionId: 'experience' },
      { title: 'Education', subtitle: 'B.Tech — AI & Machine Learning', type: 'Section', sectionId: 'education' },
      { title: 'Interests', subtitle: 'Beyond Development', type: 'Section', sectionId: 'interests' },
      { title: 'Contact', subtitle: 'Send a Message & Socials', type: 'Section', sectionId: 'contact' },
    ];

    const projectItems = PROJECTS.map((p) => ({
      title: p.title,
      subtitle: `${p.category} — ${p.shortDesc}`,
      type: 'Project',
      sectionId: 'projects',
      externalUrl: p.website,
    }));

    const expItems = EXPERIENCES.map((e) => ({
      title: `${e.company} (${e.title})`,
      subtitle: e.period,
      type: 'Experience',
      sectionId: 'experience',
    }));

    const techItems = TECH_CATEGORIES.map((t) => ({
      title: t.title,
      subtitle: t.items,
      type: 'Skill',
      sectionId: 'expertise',
    }));

    const interestItems = INTERESTS.map((i) => ({
      title: i.title,
      subtitle: i.description,
      type: 'Interest',
      sectionId: 'interests',
    }));

    return [...sections, ...projectItems, ...expItems, ...techItems, ...interestItems];
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return searchIndex.slice(0, 6);
    return searchIndex
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.type.toLowerCase().includes(q)
      )
      .slice(0, 7);
  }, [query, searchIndex]);

  const handleSelect = (item) => {
    setOpen(false);
    if (pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(item.sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
      return;
    }
    document.getElementById(item.sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-md pointer-events-none flex flex-col items-center">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className={`w-full mb-2.5 rounded-2xl p-2.5 pointer-events-auto max-h-72 overflow-y-auto ${
              isLightSubpage ? 'liquid-glass-light text-[#171426]' : 'liquid-glass text-white'
            }`}
          >
            {results.length === 0 ? (
              <div className={`px-3 py-4 text-center text-xs ${isLightSubpage ? 'text-[#777184]' : 'text-gray-300'}`}>
                No matching sections, projects, or skills found.
              </div>
            ) : (
              <div className="space-y-1">
                {results.map((item, idx) => (
                  <button
                    key={`${item.type}-${item.title}-${idx}`}
                    type="button"
                    onClick={() => handleSelect(item)}
                    className={`w-full text-left px-3 py-2 rounded-xl transition-colors flex items-center justify-between gap-3 group ${
                      isLightSubpage ? 'hover:bg-[#8B45F7]/10' : 'hover:bg-white/10'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                          isLightSubpage
                            ? 'bg-[#8B45F7]/15 text-[#8B45F7]'
                            : 'bg-[#8B45F7]/30 text-[#E9DCFF]'
                        }`}>
                          {item.type}
                        </span>
                        <span className={`text-xs font-semibold truncate ${isLightSubpage ? 'text-[#171426]' : 'text-white'}`}>
                          {item.title}
                        </span>
                      </div>
                      <p className={`text-[11px] truncate mt-0.5 ${isLightSubpage ? 'text-[#777184]' : 'text-gray-300'}`}>
                        {item.subtitle}
                      </p>
                    </div>
                    <FaArrowRight className="text-[10px] text-[#FF8A3D] opacity-80 group-hover:translate-x-0.5 transition-transform flex-shrink-0" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Floating Search Pill */}
      <motion.div
        layout
        className={`pointer-events-auto flex items-center gap-2.5 rounded-full px-3.5 py-2 transition-all ${
          isLightSubpage ? 'liquid-glass-light' : 'liquid-glass'
        } ${
          open ? 'w-full' : 'w-auto'
        }`}
      >
        <FaSearch className="text-xs text-[#FF8A3D] flex-shrink-0" />
        {open ? (
          <>
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects, skills, sections..."
              aria-label="Search portfolio"
              className={`w-full bg-transparent text-xs sm:text-sm focus:outline-none ${
                isLightSubpage ? 'text-[#171426] placeholder-[#777184]' : 'text-white placeholder-gray-300'
              }`}
            />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close search"
              className={`w-6 h-6 rounded-full flex items-center justify-center ${
                isLightSubpage ? 'bg-[#171426]/10 hover:bg-[#171426]/20 text-[#171426]' : 'bg-white/10 hover:bg-white/20 text-gray-200'
              }`}
            >
              <FaTimes className="text-[10px]" />
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className={`inline-flex items-center gap-2 text-xs pr-1 transition-colors ${
              isLightSubpage ? 'text-[#171426] font-medium hover:text-[#8B45F7]' : 'text-gray-200 hover:text-white'
            }`}
          >
            <span>Search portfolio</span>
            <kbd className={`hidden sm:inline-block px-1.5 py-0.5 rounded text-[10px] font-mono ${
              isLightSubpage ? 'bg-[#171426]/10 text-[#171426]' : 'bg-white/10 text-gray-300'
            }`}>
              ⌘K
            </kbd>
          </button>
        )}
      </motion.div>
    </div>
  );
}
