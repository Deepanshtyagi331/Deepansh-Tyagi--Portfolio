import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSearch, FaTimes, FaArrowRight } from 'react-icons/fa';
import { PROJECTS, EXPERIENCES, TECH_CATEGORIES, INTERESTS } from '../data/portfolioData';

export default function BottomSearchBar() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();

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
            className="w-full mb-2.5 rounded-2xl liquid-glass p-2.5 pointer-events-auto max-h-72 overflow-y-auto"
          >
            {results.length === 0 ? (
              <div className="px-3 py-4 text-center text-xs text-gray-300">
                No matching sections, projects, or skills found.
              </div>
            ) : (
              <div className="space-y-1">
                {results.map((item, idx) => (
                  <button
                    key={`${item.type}-${item.title}-${idx}`}
                    type="button"
                    onClick={() => handleSelect(item)}
                    className="w-full text-left px-3 py-2 rounded-xl hover:bg-white/10 transition-colors flex items-center justify-between gap-3 group"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded-full bg-[#8B45F7]/30 text-[10px] font-semibold text-[#E9DCFF]">
                          {item.type}
                        </span>
                        <span className="text-xs font-semibold text-white truncate">
                          {item.title}
                        </span>
                      </div>
                      <p className="text-[11px] text-gray-300 truncate mt-0.5">
                        {item.subtitle}
                      </p>
                    </div>
                    <FaArrowRight className="text-[10px] text-[#FFAD66] opacity-70 group-hover:translate-x-0.5 transition-transform flex-shrink-0" />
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
        className={`pointer-events-auto flex items-center gap-2.5 rounded-full liquid-glass px-3.5 py-2 transition-all ${
          open ? 'w-full' : 'w-auto'
        }`}
      >
        <FaSearch className="text-xs text-[#FFAD66] flex-shrink-0" />
        {open ? (
          <>
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects, skills, sections..."
              aria-label="Search portfolio"
              className="w-full bg-transparent text-xs sm:text-sm text-white placeholder-gray-300 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close search"
              className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-gray-200"
            >
              <FaTimes className="text-[10px]" />
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-2 text-xs text-gray-200 hover:text-white pr-1"
          >
            <span>Search portfolio</span>
            <kbd className="hidden sm:inline-block px-1.5 py-0.5 rounded bg-white/10 text-[10px] text-gray-300 font-mono">
              ⌘K
            </kbd>
          </button>
        )}
      </motion.div>
    </div>
  );
}
