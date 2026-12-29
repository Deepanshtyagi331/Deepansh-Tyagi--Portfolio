import React, { useState } from 'react';
import { createPortal } from 'react-dom';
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
import HeroSkyCelestial from './HeroSkyCelestial';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { useTimeGreeting } from '../../utils/timeGreeting';

const HERO_STACK = ['React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'AI / ML'];

export default function HeroSection() {
  const [introOpen, setIntroOpen] = useState(false);
  const { phase, greeting, localTime, timeZone } = useTimeGreeting();

  const backdropStyle = {
    morning: {
      filter: 'brightness(1.22) contrast(1.08) saturate(1.28) sepia(0.1)',
    },
    afternoon: {
      filter: 'brightness(1.48) contrast(1.04) saturate(1.12) hue-rotate(-8deg)',
    },
    evening: {
      filter: 'brightness(1.14) contrast(1.18) saturate(1.45)',
    },
    night: {
      filter: 'brightness(0.62) contrast(1.22) saturate(0.48) hue-rotate(195deg)',
    },
  }[phase];

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#10101B] text-white pt-20 sm:pt-24 pb-12 sm:pb-16"
    >
      {/* Dramatic Mountain & Real-Time Sky Backdrop */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <img
          src={process.env.PUBLIC_URL + '/hero-mountains.jpg'}
          alt=""
          aria-hidden="true"
          style={backdropStyle}
          className="w-full h-full object-cover object-center opacity-100 scale-[1.01] transition-all duration-700"
          loading="eager"
        />

        {/* Real-Time Sun (Morning/Afternoon/Evening) or Moon (Night) */}
        <HeroSkyCelestial phase={phase} />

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
            {/* Frosted Availability + Timezone Greeting Pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              title={timeZone ? `${localTime} (${timeZone})` : localTime}
              className="inline-flex flex-wrap items-center gap-2.5 px-4 py-1.5 rounded-full liquid-glass text-xs font-medium text-gray-100"
            >
              <span className="inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
                <span className="text-[#E9DCFF] font-semibold">{greeting}</span>
                <span className="text-white/40">&bull;</span>
                <span>{PERSONAL_INFO.availability}</span>
              </span>
              <span className="w-px h-3 bg-white/25 hidden sm:inline-block" />
              <span className="text-[#FFAD66] font-semibold hidden sm:inline-block">
                Co-Founder @ TriviLabs
              </span>
            </motion.div>

            {/* Main Headline with Editorial Weight & Tracking Contrast */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="text-4xl sm:text-5xl lg:text-[clamp(2.85rem,4.5vw,4.15rem)] font-display leading-[1.03] tracking-[-0.035em] text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.5)]"
            >
              <span className="font-medium text-white/90">Engineering </span>
              <span className="font-bold text-white">Intelligent</span>
              <br />
              <span className="font-bold text-white">Products </span>
              <span className="font-medium text-white/85">for a</span>
              <br />
              <span className="font-medium text-white/90">Smarter </span>
              <span className="relative inline-block font-bold">
                <span className="text-gradient-brand">Tomorrow.</span>
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1.5 left-0 right-0 h-[3px] rounded-full bg-gradient-to-r from-[#FF8A3D] via-[#A855F7] to-transparent opacity-90 shadow-[0_0_12px_rgba(168,85,247,0.6)]"
                />
              </span>
            </motion.h1>

            {/* Modern Role Identity Pills with Crisp Dot Indicators */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="flex flex-wrap items-center gap-2 text-xs sm:text-[13px] tracking-wide text-gray-100"
            >
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#171426]/80 backdrop-blur-md border border-white/15 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-white/80" />
                <span>Full-Stack Engineer</span>
              </span>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#8B45F7]/20 backdrop-blur-md border border-[#8B45F7]/45 text-[#E9DCFF] font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-[#A855F7]" />
                <span>Co-Founder at TriviLabs</span>
              </span>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF8A3D]/15 backdrop-blur-md border border-[#FF8A3D]/40 text-[#FFAD66] font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF8A3D]" />
                <span>AI Builder</span>
              </span>
            </motion.div>

            {/* Editorial Left-Accented Value Proposition */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="pl-3.5 border-l-2 border-[#FF8A3D]/70 text-sm sm:text-[15px] text-gray-200/95 font-normal leading-relaxed max-w-lg tracking-[0.01em]"
            >
              Building{' '}
              <span className="text-white font-medium">scalable web platforms</span> by day and{' '}
              <span className="text-[#FFAD66] font-medium">AI-powered digital solutions</span> at
              TriviLabs.
            </motion.p>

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
                className="group relative overflow-hidden inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full liquid-glass-cta text-white text-sm font-semibold"
              >
                <span className="relative z-10">Explore My Work</span>
                <FaArrowRight className="relative z-10 text-xs group-hover:translate-x-0.5 transition-transform" />
              </button>

              <a
                href={process.env.PUBLIC_URL + PERSONAL_INFO.resumePath}
                download="Deepansh_Tyagi_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-full liquid-glass liquid-glass-interactive text-white text-sm font-medium"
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
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-5 py-3 rounded-2xl liquid-glass">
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

      {/* Watch Intro Modal (Portal to document.body so parent transforms/overflow never clip it) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {introOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[90] bg-[#0B0B14]/80 backdrop-blur-md flex items-center justify-center p-4"
                onClick={() => setIntroOpen(false)}
              >
                <motion.div
                  initial={{ scale: 0.94, opacity: 0, y: 12 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.94, opacity: 0, y: 12 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="max-w-xl w-full rounded-3xl bg-[#171426]/95 border border-white/20 shadow-2xl p-6 sm:p-8 text-white space-y-5 max-h-[90vh] overflow-y-auto"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#FFAD66]">
                      Introduction
                    </span>
                    <button
                      type="button"
                      onClick={() => setIntroOpen(false)}
                      className="w-8 h-8 rounded-full liquid-glass liquid-glass-interactive flex items-center justify-center text-white"
                      aria-label="Close intro modal"
                    >
                      <FaTimes className="text-sm" />
                    </button>
                  </div>

                  {/* Optional Video Player when introVideoUrl is set in portfolioData.js */}
                  {PERSONAL_INFO.introVideoUrl ? (
                    <div className="rounded-2xl overflow-hidden border border-white/15 bg-black aspect-video">
                      <video
                        src={PERSONAL_INFO.introVideoUrl}
                        controls
                        autoPlay
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {/* Profile Header */}
                      <div className="flex items-center gap-4">
                        <img
                          src={process.env.PUBLIC_URL + PERSONAL_INFO.profileImage}
                          alt="Deepansh Tyagi"
                          className="w-14 h-14 rounded-2xl object-cover object-top border border-white/20 flex-shrink-0"
                        />
                        <div>
                          <h3 className="text-xl sm:text-2xl font-bold font-display text-white">
                            Hi, I&apos;m Deepansh Tyagi
                          </h3>
                          <p className="text-xs sm:text-sm text-[#FFAD66] font-medium">
                            Full-Stack Engineer &bull; Co-Founder at TriviLabs
                          </p>
                        </div>
                      </div>

                      {/* Structured Text Intro */}
                      <div className="space-y-3 text-xs sm:text-sm text-gray-200 leading-relaxed">
                        <p>
                          I engineer production-ready web applications, scalable RESTful APIs, and
                          database-driven platforms using{' '}
                          <span className="text-white font-medium">
                            React, Next.js, TypeScript, Node.js, Python, and MongoDB
                          </span>
                          .
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                          <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#E9DCFF] mb-1">
                              Full-Stack Engineering
                            </div>
                            <p className="text-xs text-gray-300">
                              Built internal business CRMs (Dream Byte CRM), travel platforms (Yatra
                              Expertz), and e-commerce backends (BharatroniX).
                            </p>
                          </div>
                          <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#FFAD66] mb-1">
                              Co-Founder @ TriviLabs
                            </div>
                            <p className="text-xs text-gray-300">
                              Building AI-powered digital solutions, chatbots &amp; AI agents,
                              automation, and custom software.
                            </p>
                          </div>
                        </div>
                        <p className="text-xs text-gray-300">
                          <span className="text-white font-medium">
                            B.Tech in CSE (AI &amp; ML)
                          </span>{' '}
                          from NITRA Technical Campus, Ghaziabad (2022–2026).
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
                    <div className="flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          setIntroOpen(false);
                          scrollToSection('projects');
                        }}
                        className="px-5 py-2.5 rounded-full liquid-glass-cta text-white text-xs font-semibold"
                      >
                        Explore Projects
                      </button>
                      <a
                        href={process.env.PUBLIC_URL + PERSONAL_INFO.resumePath}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-2.5 rounded-full liquid-glass liquid-glass-interactive text-white text-xs font-medium"
                      >
                        Open Resume PDF
                      </a>
                    </div>
                    {!PERSONAL_INFO.introVideoUrl && (
                      <span className="text-[11px] text-gray-400">
                        Video intro coming soon
                      </span>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
