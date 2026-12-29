import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaArrowRight,
  FaDownload,
  FaPlay,
  FaTimes,
  FaLinkedinIn,
  FaGithub,
  FaEnvelope,
} from 'react-icons/fa';
import HeroOrbital3D from '../three/HeroOrbital3D';
import { PERSONAL_INFO } from '../../data/portfolioData';

const HERO_STACK = ['React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'AI / ML'];

export default function HeroSection() {
  const [introOpen, setIntroOpen] = useState(false);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#10101B] text-white pt-20 sm:pt-24 pb-12 sm:pb-16"
    >
      {/* Dramatic Mountain & Sunset Atmospheric Backdrop */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <img
          src={process.env.PUBLIC_URL + '/hero-mountains.jpg'}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center opacity-100 brightness-125 contrast-110 saturate-125 scale-[1.01]"
          loading="eager"
        />

        {/* Minimal Left-Edge Readability Gradient so Mountain Landscape Shines Through */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(16, 16, 27, 0.45) 0%, rgba(16, 16, 27, 0.15) 36%, rgba(16, 16, 27, 0) 68%)',
          }}
        />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-12 my-auto py-2">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-6 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-5">
            {/* Frosted Availability + Venture Pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex flex-wrap items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-xl border border-white/15 shadow-lg text-xs font-medium text-gray-100"
            >
              <span className="inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
                <span>{PERSONAL_INFO.availability}</span>
              </span>
              <span className="w-px h-3 bg-white/25 hidden sm:inline-block" />
              <span className="text-[#FFAD66] font-semibold hidden sm:inline-block">
                Co-Founder @ TriviLabs
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="text-4xl sm:text-5xl lg:text-[clamp(2.75rem,4.4vw,4rem)] font-bold font-display leading-[1.05] tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]"
            >
              Crafting Digital
              <br />
              Solutions for a
              <br />
              Smarter{' '}
              <span className="relative inline-block">
                <span className="text-gradient-brand">Tomorrow.</span>
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 right-0 h-[3px] rounded-full bg-gradient-to-r from-[#FF8A3D] via-[#A855F7] to-transparent opacity-80"
                />
              </span>
            </motion.h1>

            {/* Modern Role Identity Pills */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm text-gray-200"
            >
              <span className="px-3.5 py-1.5 rounded-full bg-[#171426]/75 backdrop-blur-md border border-white/15 font-medium">
                Full-Stack Engineer
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-[#8B45F7]/20 backdrop-blur-md border border-[#8B45F7]/40 text-[#E9DCFF] font-medium">
                Co-Founder at TriviLabs
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-[#FF8A3D]/15 backdrop-blur-md border border-[#FF8A3D]/35 text-[#FFAD66] font-medium">
                AI Enthusiast
              </span>
            </motion.div>

            {/* CTA Buttons Row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="group relative overflow-hidden inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#FF8A3D] via-[#C0549B] to-[#8B45F7] text-white text-sm font-semibold shadow-glow-orange hover:scale-[1.03] active:scale-[0.98] transition-all"
              >
                <span className="relative z-10">Explore My Work</span>
                <FaArrowRight className="relative z-10 text-xs group-hover:translate-x-0.5 transition-transform" />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                />
              </button>

              <a
                href={process.env.PUBLIC_URL + PERSONAL_INFO.resumePath}
                download="Deepansh_Tyagi_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-[#171426]/80 backdrop-blur-xl border border-white/20 text-white text-sm font-medium hover:bg-white/10 hover:border-[#FFAD66]/60 transition-all shadow-lg"
              >
                <span>Download CV</span>
                <FaDownload className="text-xs text-[#FFAD66]" />
              </a>

              <button
                type="button"
                onClick={() => setIntroOpen(true)}
                className="inline-flex items-center gap-2.5 px-4 py-3 rounded-full text-sm font-medium text-gray-200 hover:text-white transition-colors group"
              >
                <span className="relative w-9 h-9 rounded-full bg-white/15 border border-white/25 flex items-center justify-center group-hover:bg-[#8B45F7] group-hover:border-[#8B45F7] transition-all">
                  <FaPlay className="text-[10px] ml-0.5" />
                </span>
                <span>Watch Intro</span>
              </button>
            </motion.div>
          </div>

          {/* Right Column: 3D Orbital Sculpture */}
          <div className="lg:col-span-5 relative h-[290px] sm:h-[360px] lg:h-[min(440px,54vh)] flex items-center justify-center overflow-visible">
            {/* Ambient radial glow behind 3D sculpture */}
            <div className="absolute w-56 h-56 sm:w-72 sm:h-72 rounded-full bg-gradient-to-tr from-[#8B45F7]/30 via-[#A855F7]/15 to-[#FF8A3D]/25 blur-3xl pointer-events-none" />

            <HeroOrbital3D />
          </div>
        </div>
      </div>

      {/* Bottom Glassmorphic Quick-Bar: Scroll Indicator + Core Stack + Socials */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-12 mt-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-5 py-3 rounded-2xl bg-[#171426]/65 backdrop-blur-xl border border-white/10 shadow-lg">
          <button
            type="button"
            onClick={() => scrollToSection('about')}
            className="inline-flex items-center gap-2.5 text-xs text-gray-200 hover:text-white transition-colors"
          >
            <span className="w-4 h-6 rounded-full border border-white/40 flex items-start justify-center p-1">
              <span className="w-1 h-1.5 rounded-full bg-[#FF8A3D] animate-bounce" />
            </span>
            <span>Scroll to explore</span>
          </button>

          <div className="hidden md:flex items-center gap-2">
            {HERO_STACK.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-medium text-gray-300"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={PERSONAL_INFO.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-8 h-8 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-gray-200 hover:text-white hover:bg-[#8B45F7] transition-all"
            >
              <FaLinkedinIn className="text-xs" />
            </a>
            <a
              href={PERSONAL_INFO.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-8 h-8 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-gray-200 hover:text-white hover:bg-[#8B45F7] transition-all"
            >
              <FaGithub className="text-xs" />
            </a>
            <a
              href={PERSONAL_INFO.socials.email}
              aria-label="Email"
              className="w-8 h-8 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-gray-200 hover:text-white hover:bg-[#FF8A3D] transition-all"
            >
              <FaEnvelope className="text-xs" />
            </a>
          </div>
        </div>
      </div>

      {/* Smooth Curved Transition into Light About Section */}
      <div className="absolute -bottom-px left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 72" preserveAspectRatio="none" className="w-full h-10 sm:h-14">
          <path
            d="M0,48 C360,92 1080,-10 1440,38 L1440,72 L0,72 Z"
            className="fill-[#FFF8F1] dark:fill-[#171426]"
          />
        </svg>
      </div>

      {/* Watch Intro Modal */}
      <AnimatePresence>
        {introOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setIntroOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-lg w-full rounded-3xl bg-[#171426] border border-white/15 p-6 sm:p-8 text-white shadow-2xl space-y-5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#FFAD66]">
                  Quick Introduction
                </span>
                <button
                  type="button"
                  onClick={() => setIntroOpen(false)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
                  aria-label="Close intro modal"
                >
                  <FaTimes className="text-sm" />
                </button>
              </div>
              <h3 className="text-2xl font-bold font-display">
                Hi, I&apos;m Deepansh Tyagi
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                I&apos;m a Full-Stack Engineer, Co-Founder at TriviLabs, and B.Tech (AI &amp; ML) student
                building production-ready web applications, CRM platforms, RESTful APIs, and
                AI-powered digital solutions using React, Next.js, TypeScript, Node.js, Python, and MongoDB.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setIntroOpen(false);
                    scrollToSection('projects');
                  }}
                  className="px-5 py-2.5 rounded-full bg-gradient-brand text-white text-xs font-semibold"
                >
                  Explore Projects
                </button>
                <a
                  href={process.env.PUBLIC_URL + PERSONAL_INFO.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/15 text-white text-xs font-medium"
                >
                  Open Resume PDF
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
