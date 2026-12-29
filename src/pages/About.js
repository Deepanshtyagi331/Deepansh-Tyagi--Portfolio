import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  FaUser,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhone,
  FaGraduationCap,
  FaBriefcase,
  FaArrowRight,
  FaCube,
} from 'react-icons/fa';
import { PERSONAL_INFO, EDUCATION_DATA } from '../data/portfolioData';

const About = () => {
  return (
    <div className="relative min-h-screen bg-[#FFF8F1] dark:bg-[#10101B] text-[#171426] dark:text-white pt-28 pb-24 px-5 sm:px-8 lg:px-12 overflow-hidden transition-colors duration-300">
      {/* Subtle Orange & Purple Ambient Glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#8B45F7]/12 blur-[120px]" />
        <div className="absolute top-1/3 -right-24 w-96 h-96 rounded-full bg-[#FF8A3D]/12 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 space-y-3"
        >
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#8B45F7]">
            <span className="w-2.5 h-1 rounded-full bg-gradient-brand" />
            <span>01 / ABOUT</span>
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold font-display uppercase tracking-tight text-[#171426] dark:text-white">
            Behind the Code.{' '}
            <span className="text-gradient-brand">Beyond the Interface.</span>
          </h1>
          <p className="text-sm sm:text-base text-[#777184] dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Full-Stack Engineer, Co-Founder at TriviLabs, and AI Builder crafting scalable web applications and AI-powered digital products.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5 rounded-3xl liquid-glass-light p-7 sm:p-8 lg:sticky lg:top-24"
          >
            <div className="text-center mb-6">
              <div className="relative w-36 h-36 mx-auto mb-5 rounded-3xl overflow-hidden border-2 border-[#8B45F7]/30 shadow-glow-purple">
                <img
                  src={process.env.PUBLIC_URL + PERSONAL_INFO.profileImage}
                  alt="Deepansh Tyagi"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <h2 className="text-2xl font-bold font-display text-[#171426] dark:text-white">
                {PERSONAL_INFO.name}
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-[#8B45F7] dark:text-[#FFAD66] mt-1">
                Full-Stack Engineer &amp; Co-Founder at TriviLabs
              </p>
            </div>

            <div className="space-y-3.5 pt-5 border-t border-[#E9DCFF] dark:border-white/10 text-sm">
              <div className="flex items-center gap-3 text-[#171426] dark:text-gray-200">
                <span className="w-8 h-8 rounded-xl bg-[#8B45F7]/15 text-[#8B45F7] flex items-center justify-center flex-shrink-0">
                  <FaMapMarkerAlt className="text-xs" />
                </span>
                <span>{PERSONAL_INFO.location}</span>
              </div>
              <div className="flex items-center gap-3 text-[#171426] dark:text-gray-200">
                <span className="w-8 h-8 rounded-xl bg-[#FF8A3D]/15 text-[#FF8A3D] flex items-center justify-center flex-shrink-0">
                  <FaEnvelope className="text-xs" />
                </span>
                <a href={`mailto:${PERSONAL_INFO.email}`} className="truncate hover:text-[#8B45F7] transition-colors">
                  {PERSONAL_INFO.email}
                </a>
              </div>
              <div className="flex items-center gap-3 text-[#171426] dark:text-gray-200">
                <span className="w-8 h-8 rounded-xl bg-[#8B45F7]/15 text-[#8B45F7] flex items-center justify-center flex-shrink-0">
                  <FaPhone className="text-xs" />
                </span>
                <span>{PERSONAL_INFO.phone}</span>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#E9DCFF] dark:border-white/10 flex flex-wrap gap-3">
              <Link
                to="/projects"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full liquid-glass-cta text-white text-xs font-semibold"
              >
                <span>View Projects</span>
                <FaArrowRight className="text-[10px]" />
              </Link>
              <a
                href={process.env.PUBLIC_URL + PERSONAL_INFO.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-4 py-2.5 rounded-full liquid-glass-light text-[#171426] dark:text-white text-xs font-semibold"
              >
                Resume
              </a>
            </div>
          </motion.div>

          {/* Details Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="lg:col-span-7 space-y-5"
          >
            <div className="rounded-3xl liquid-glass-light p-7">
              <h3 className="text-lg font-bold font-display text-[#171426] dark:text-white mb-3 flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#8B45F7] to-[#A855F7] text-white flex items-center justify-center">
                  <FaUser className="text-xs" />
                </span>
                <span>Who I Am</span>
              </h3>
              <p className="text-sm sm:text-base text-[#777184] dark:text-gray-300 leading-relaxed">
                {PERSONAL_INFO.aboutSummary}
              </p>
            </div>

            <div className="rounded-3xl liquid-glass-light p-7">
              <h3 className="text-lg font-bold font-display text-[#171426] dark:text-white mb-3 flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#FF8A3D] to-[#A855F7] text-white flex items-center justify-center">
                  <FaCube className="text-xs" />
                </span>
                <span>Co-Founder at TriviLabs</span>
              </h3>
              <p className="text-sm sm:text-base text-[#777184] dark:text-gray-300 leading-relaxed">
                Co-founding and building an AI-powered technology venture focused on delivering intelligent digital solutions, AI/ML applications, chatbots and AI agents, AI testing and automation, and custom web software.
              </p>
            </div>

            <div className="rounded-3xl liquid-glass-light p-7">
              <h3 className="text-lg font-bold font-display text-[#171426] dark:text-white mb-4 flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#8B45F7] to-[#FF8A3D] text-white flex items-center justify-center">
                  <FaBriefcase className="text-xs" />
                </span>
                <span>What I Do</span>
              </h3>
              <ul className="space-y-2.5 text-sm text-[#777184] dark:text-gray-300">
                <li className="flex items-start gap-2.5">
                  <span className="text-[#FF8A3D] font-bold">▸</span>
                  <span>Develop and maintain full-stack web applications and internal CRM platforms</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#8B45F7] font-bold">▸</span>
                  <span>Build and integrate RESTful APIs, RBAC authentication, and database-driven modules</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#FF8A3D] font-bold">▸</span>
                  <span>Architect AI-powered digital solutions, chatbots, and automation workflows</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#8B45F7] font-bold">▸</span>
                  <span>Create data analysis pipelines, visualizations, and analytics dashboards</span>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl liquid-glass-light p-7">
              <h3 className="text-lg font-bold font-display text-[#171426] dark:text-white mb-3 flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#6366F1] to-[#8B45F7] text-white flex items-center justify-center">
                  <FaGraduationCap className="text-xs" />
                </span>
                <span>Education</span>
              </h3>
              <h4 className="font-semibold text-[#171426] dark:text-white text-base">
                {EDUCATION_DATA.fullTitle}
              </h4>
              <p className="text-sm text-[#777184] dark:text-gray-300 mt-1">
                {EDUCATION_DATA.institution} &bull; {EDUCATION_DATA.period}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default About;
