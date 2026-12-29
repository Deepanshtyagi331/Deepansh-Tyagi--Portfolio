import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import { EXPERIENCES, EDUCATION_DATA, PERSONAL_INFO } from '../../data/portfolioData';

export default function ExperienceEducationSplit() {
  return (
    <section className="relative overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* LEFT: 04 / EXPERIENCE (Dark Midnight Section) */}
        <div
          id="experience"
          className="lg:col-span-7 relative bg-[#10101B] text-white py-14 sm:py-16 px-5 sm:px-8 lg:px-12 overflow-hidden"
        >
          {/* Subtle diagonal glow */}
          <div className="absolute -left-20 top-10 w-72 h-72 rounded-full bg-[#8B45F7]/20 blur-[100px] pointer-events-none" />
          <div className="absolute right-0 bottom-0 w-56 h-56 rounded-full bg-[#FF8A3D]/10 blur-[90px] pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto lg:mx-0 lg:ml-auto lg:pr-6 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Heading Column */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="md:col-span-5 space-y-4"
            >
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#FFAD66]">
                <span className="w-2.5 h-1 rounded-full bg-gradient-brand" />
                <span>04 / EXPERIENCE</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold font-display uppercase leading-tight text-white">
                My Professional Journey.
              </h2>

              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                Building solutions, creating impact.
              </p>

              <div className="pt-2">
                <a
                  href={process.env.PUBLIC_URL + PERSONAL_INFO.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full liquid-glass liquid-glass-interactive text-white text-xs font-semibold"
                >
                  <span>View Detailed Resume</span>
                  <FaArrowRight className="text-[10px] text-[#FFAD66]" />
                </a>
              </div>
            </motion.div>

            {/* Vertical Timeline Column */}
            <div className="md:col-span-7 relative pl-6 border-l border-[#8B45F7]/40 space-y-6">
              {EXPERIENCES.map((exp, idx) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: 14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="relative"
                >
                  {/* Glowing Timeline Node */}
                  <span
                    className={`absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-[#10101B] ${
                      idx === 0
                        ? 'bg-[#FF8A3D] shadow-[0_0_12px_rgba(255,138,61,0.9)]'
                        : 'bg-[#8B45F7] shadow-[0_0_12px_rgba(139,69,247,0.85)]'
                    }`}
                  />

                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-sm sm:text-base font-bold font-display text-white">
                      {exp.company}
                    </h3>
                    {exp.type === 'Co-Founder' && (
                      <span className="px-2 py-0.5 rounded-full bg-gradient-to-r from-[#FF8A3D] to-[#8B45F7] text-white text-[10px] font-bold uppercase tracking-wider">
                        Co-Founder
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-medium text-[#E9DCFF]">
                    {exp.title}
                  </p>
                  <p className="text-[11px] text-[#FFAD66] mt-0.5">
                    {exp.period} · {exp.location}
                  </p>
                  {exp.responsibilities && (
                    <p className="text-[11px] text-gray-400 mt-1.5 leading-relaxed">
                      {exp.responsibilities.slice(0, 4).join(' • ')}
                    </p>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT: 05 / EDUCATION (Light Lavender/Cream Section) */}
        <div
          id="education"
          className="lg:col-span-5 relative bg-[#F6F2F8] dark:bg-[#171426] text-[#171426] dark:text-white py-14 sm:py-16 px-5 sm:px-8 lg:px-10 flex items-center overflow-hidden transition-colors duration-300"
        >
          {/* Soft Purple/Orange Ambient Accent */}
          <div className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-[#E9DCFF] dark:bg-[#8B45F7]/20 blur-3xl pointer-events-none" />

          <div className="relative z-10 w-full flex flex-col sm:flex-row items-center justify-between gap-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="space-y-3 flex-1"
            >
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#8B45F7]">
                <span className="w-2.5 h-1 rounded-full bg-gradient-brand" />
                <span>05 / EDUCATION</span>
              </div>

              <h2 className="text-2xl sm:text-[26px] font-bold font-display uppercase leading-tight text-[#171426] dark:text-white">
                {EDUCATION_DATA.degree}
              </h2>

              <p className="text-xs sm:text-sm font-semibold text-[#8B45F7]">
                {EDUCATION_DATA.institution} · {EDUCATION_DATA.period}
              </p>

              <p className="text-xs sm:text-sm text-[#777184] dark:text-gray-300 leading-relaxed">
                {EDUCATION_DATA.summary}
              </p>

              {/* Verified Certifications Pills */}
              <div className="pt-2 flex flex-wrap gap-1.5">
                {EDUCATION_DATA.certifications.map((cert) => (
                  <span
                    key={cert.name}
                    className="px-2.5 py-1 rounded-full bg-white dark:bg-white/10 border border-[#E9DCFF] dark:border-white/10 text-[11px] font-medium text-[#171426] dark:text-gray-200 shadow-sm"
                  >
                    {cert.name}
                  </span>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  to="/education"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full liquid-glass-light text-[#171426] dark:text-white text-xs font-semibold hover:text-[#8B45F7]"
                >
                  <span>Explore Education</span>
                  <FaArrowRight className="text-[10px] text-[#8B45F7]" />
                </Link>
              </div>
            </motion.div>

            {/* 3D Graduation Cap on Books Illustration */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="w-40 sm:w-44 flex-shrink-0 animate-float-slow"
              aria-hidden="true"
            >
              <svg viewBox="0 0 220 200" className="w-full h-auto drop-shadow-[0_18px_22px_rgba(23,20,38,0.22)]">
                <defs>
                  <linearGradient id="capGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#2A2444" />
                    <stop offset="100%" stopColor="#10101B" />
                  </linearGradient>
                  <linearGradient id="bookGrad1" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#171426" />
                    <stop offset="100%" stopColor="#3B2E5E" />
                  </linearGradient>
                  <linearGradient id="bookGrad2" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#2D2548" />
                    <stop offset="100%" stopColor="#4C3B78" />
                  </linearGradient>
                </defs>
                {/* Bottom Book */}
                <path d="M25,148 L140,126 L198,150 L82,175 Z" fill="url(#bookGrad1)" />
                <path d="M25,148 L82,175 L82,188 L25,160 Z" fill="#10101B" />
                <path d="M82,175 L198,150 L198,162 L82,188 Z" fill="#FFF8F1" stroke="#D1C4E9" strokeWidth="1" />
                {/* Top Book */}
                <path d="M32,126 L142,106 L194,128 L84,150 Z" fill="url(#bookGrad2)" />
                <path d="M32,126 L84,150 L84,162 L32,138 Z" fill="#171426" />
                <path d="M84,150 L194,128 L194,140 L84,162 Z" fill="#FFF8F1" stroke="#D1C4E9" strokeWidth="1" />
                {/* Graduation Cap Base */}
                <path d="M74,84 C74,104 146,104 146,84 L146,104 C146,120 74,120 74,104 Z" fill="#171426" />
                {/* Mortarboard Top */}
                <polygon points="110,36 184,68 110,98 36,68" fill="url(#capGrad)" stroke="#8B45F7" strokeOpacity="0.45" strokeWidth="1.2" />
                {/* Tassel */}
                <circle cx="110" cy="67" r="4" fill="#FF8A3D" />
                <path d="M110,67 Q148,72 152,108" fill="none" stroke="#FFAD66" strokeWidth="2.5" strokeLinecap="round" />
                <rect x="148" y="106" width="7" height="15" rx="3" fill="#FF8A3D" />
              </svg>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
