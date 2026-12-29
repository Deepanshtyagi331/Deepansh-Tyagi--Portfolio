import React from 'react';
import { motion } from 'framer-motion';
import {
  FaArrowRight,
  FaBrain,
  FaCube,
  FaGlobe,
  FaRocket,
  FaFlask,
} from 'react-icons/fa';
import { INTERESTS } from '../../data/portfolioData';

const interestIcons = {
  ai: <FaBrain className="text-2xl text-[#A855F7]" />,
  architecture: <FaCube className="text-2xl text-[#38BDF8]" />,
  web: <FaGlobe className="text-2xl text-[#60A5FA]" />,
  innovation: <FaRocket className="text-2xl text-[#FF8A3D]" />,
  experimentation: <FaFlask className="text-2xl text-[#34D399]" />,
};

export default function InterestsSection() {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="interests"
      className="relative bg-[#10101B] text-white py-16 sm:py-20 overflow-hidden border-t border-white/5"
    >
      {/* Flowing Aurora Waves Backdrop */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -bottom-16 left-1/4 w-[520px] h-[220px] rounded-full bg-[#8B45F7]/25 blur-[110px]" />
        <div className="absolute -bottom-12 right-1/4 w-[420px] h-[180px] rounded-full bg-[#FF8A3D]/20 blur-[100px]" />
        <svg
          viewBox="0 0 1440 240"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 w-full h-44 opacity-60"
        >
          <defs>
            <linearGradient id="waveGrad1" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#8B45F7" stopOpacity="0.35" />
              <stop offset="50%" stopColor="#A855F7" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#FF8A3D" stopOpacity="0.35" />
            </linearGradient>
          </defs>
          <path
            d="M0,180 C280,100 540,220 840,145 C1120,75 1300,185 1440,130 L1440,240 L0,240 Z"
            fill="url(#waveGrad1)"
          />
          <path
            d="M0,195 C320,145 640,95 960,165 C1180,210 1320,125 1440,165"
            fill="none"
            stroke="#FFAD66"
            strokeOpacity="0.35"
            strokeWidth="2"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Header */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-4 space-y-4"
          >
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#FFAD66]">
              <span className="w-2.5 h-1 rounded-full bg-gradient-brand" />
              <span>06 / INTERESTS</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold font-display uppercase leading-tight text-white">
              Beyond Development.
            </h2>

            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-sm">
              Exploring AI, modern design and cutting-edge technologies.
            </p>

            <div className="pt-1">
              <button
                type="button"
                onClick={scrollToContact}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 border border-[#8B45F7]/50 text-white text-xs font-semibold hover:bg-[#8B45F7]/25 transition-all"
              >
                <span>Explore More</span>
                <FaArrowRight className="text-[10px] text-[#FFAD66]" />
              </button>
            </div>
          </motion.div>

          {/* Right 5 Glassmorphism Interest Cards */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
            {INTERESTS.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                whileHover={{ y: -5 }}
                className={`rounded-2xl bg-[#171426]/80 backdrop-blur-md border border-white/15 hover:border-[#8B45F7]/60 p-4 flex flex-col items-center text-center gap-3 shadow-card-dark transition-all ${
                  idx === INTERESTS.length - 1 ? 'col-span-2 sm:col-span-1' : ''
                }`}
              >
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shadow-inner">
                  {interestIcons[item.id]}
                </div>
                <h3 className="text-xs sm:text-sm font-semibold font-display text-white leading-snug">
                  {item.title}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
