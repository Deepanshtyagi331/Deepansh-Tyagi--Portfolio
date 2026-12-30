import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaReact,
  FaNodeJs,
  FaPython,
  FaGithub,
  FaDatabase,
  FaTools,
  FaChartBar,
  FaCloud,
  FaLayerGroup,
  FaServer,
  FaAws,
} from 'react-icons/fa';
import {
  SiJavascript,
  SiTypescript,
  SiMongodb,
  SiNextdotjs,
  SiFirebase,
  SiSupabase,
  SiVercel,
  SiRender,
  SiCloudflare,
} from 'react-icons/si';
import { TECH_CATEGORIES } from '../../data/portfolioData';

const OUTER_ORBIT_NODES = [
  { name: 'React', icon: FaReact, color: '#38BDF8', angle: 0 },
  { name: 'JavaScript', icon: SiJavascript, color: '#FACC15', angle: 40 },
  { name: 'Node.js', icon: FaNodeJs, color: '#4ADE80', angle: 80 },
  { name: 'AWS', icon: FaAws, color: '#FF9900', angle: 120 },
  { name: 'Python', icon: FaPython, color: '#60A5FA', angle: 160 },
  { name: 'MongoDB', icon: SiMongodb, color: '#22C55E', angle: 200 },
  { name: 'TypeScript', icon: SiTypescript, color: '#3B82F6', angle: 240 },
  { name: 'VPS', icon: FaServer, color: '#FFAD66', angle: 280 },
  { name: 'Firebase', icon: SiFirebase, color: '#FF8A3D', angle: 320 },
];

const INNER_ORBIT_NODES = [
  { name: 'Next.js', icon: SiNextdotjs, color: '#FFFFFF', angle: 0 },
  { name: 'Vercel', icon: SiVercel, color: '#FFFFFF', angle: 60 },
  { name: 'GitHub', icon: FaGithub, color: '#E9DCFF', angle: 120 },
  { name: 'Render', icon: SiRender, color: '#46E3B7', angle: 180 },
  { name: 'Supabase', icon: SiSupabase, color: '#34D399', angle: 240 },
  { name: 'Cloudflare', icon: SiCloudflare, color: '#F38020', angle: 300 },
];

const categoryIcons = {
  frontend: <FaLayerGroup className="text-sm" />,
  backend: <FaServer className="text-sm" />,
  database: <FaDatabase className="text-sm" />,
  tools: <FaTools className="text-sm" />,
  analytics: <FaChartBar className="text-sm" />,
  cloud: <FaCloud className="text-sm" />,
};

export default function ExpertiseSection() {
  const [hoveredTech, setHoveredTech] = useState(null);

  return (
    <section
      id="expertise"
      className="relative bg-[#10101B] text-white pt-16 pb-28 overflow-hidden"
    >
      {/* Ambient Background Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[300px] rounded-full bg-[#8B45F7]/20 blur-[120px]" />
        <div className="absolute bottom-10 left-[38%] w-[320px] h-[140px] rounded-full bg-[#FF8A3D]/20 blur-[90px]" />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 space-y-4"
          >
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#FFAD66]">
              <span className="w-2.5 h-1 rounded-full bg-gradient-brand" />
              <span>02 / EXPERTISE</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold font-display uppercase leading-[1.08] tracking-tight text-white">
              My Tech
              <br />
              Universe.
            </h2>

            <p className="text-sm text-gray-300 leading-relaxed">
              A comprehensive toolkit to build innovative and scalable solutions.
            </p>

            <div className="pt-2">
              <Link
                to="/skills"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full liquid-glass liquid-glass-interactive text-white text-xs sm:text-sm font-semibold"
              >
                <span>Explore Skills</span>
                <FaArrowRight className="text-xs text-[#FFAD66]" />
              </Link>
            </div>
          </motion.div>

          {/* Center Column: Interactive Circular Rotating 3D Tech Constellation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5 relative h-[320px] sm:h-[360px] flex items-center justify-center"
          >
            {/* Outer Circular Orbit Ring (Clockwise) */}
            <div
              style={{ animationPlayState: hoveredTech ? 'paused' : 'running' }}
              className="absolute w-[252px] h-[252px] sm:w-[308px] sm:h-[308px] rounded-full border border-[#8B45F7]/35 shadow-[0_0_25px_rgba(139,69,247,0.12)] animate-orbit-cw [--orbit-r:126px] sm:[--orbit-r:154px] pointer-events-none"
            >
              {OUTER_ORBIT_NODES.map((node) => {
                const Icon = node.icon;
                return (
                  <div
                    key={node.name}
                    className="absolute top-1/2 left-1/2 -ml-5 -mt-5 sm:-ml-[22px] sm:-mt-[22px] pointer-events-auto"
                    style={{
                      transform: `rotate(${node.angle}deg) translateX(var(--orbit-r)) rotate(-${node.angle}deg)`,
                    }}
                  >
                    <button
                      type="button"
                      onMouseEnter={() => setHoveredTech(node.name)}
                      onMouseLeave={() => setHoveredTech(null)}
                      onFocus={() => setHoveredTech(node.name)}
                      onBlur={() => setHoveredTech(null)}
                      style={{ animationPlayState: hoveredTech ? 'paused' : 'running' }}
                      className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#171426]/95 backdrop-blur-md border border-white/15 flex items-center justify-center shadow-card-dark hover:border-[#FF8A3D]/80 hover:brightness-125 transition-all animate-orbit-ccw [animation-duration:28s]"
                      aria-label={node.name}
                    >
                      <Icon className="text-lg sm:text-xl" style={{ color: node.color }} />
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Inner Circular Orbit Ring (Counter-Clockwise) */}
            <div
              style={{ animationPlayState: hoveredTech ? 'paused' : 'running' }}
              className="absolute w-[168px] h-[168px] sm:w-[208px] sm:h-[208px] rounded-full border border-[#FF8A3D]/35 shadow-[0_0_20px_rgba(255,138,61,0.12)] animate-orbit-ccw [--orbit-r:84px] sm:[--orbit-r:104px] pointer-events-none"
            >
              {INNER_ORBIT_NODES.map((node) => {
                const Icon = node.icon;
                return (
                  <div
                    key={node.name}
                    className="absolute top-1/2 left-1/2 -ml-[18px] -mt-[18px] sm:-ml-5 sm:-mt-5 pointer-events-auto"
                    style={{
                      transform: `rotate(${node.angle}deg) translateX(var(--orbit-r)) rotate(-${node.angle}deg)`,
                    }}
                  >
                    <button
                      type="button"
                      onMouseEnter={() => setHoveredTech(node.name)}
                      onMouseLeave={() => setHoveredTech(null)}
                      onFocus={() => setHoveredTech(node.name)}
                      onBlur={() => setHoveredTech(null)}
                      style={{ animationPlayState: hoveredTech ? 'paused' : 'running' }}
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#171426]/95 backdrop-blur-md border border-white/15 flex items-center justify-center shadow-card-dark hover:border-[#8B45F7]/80 hover:brightness-125 transition-all animate-orbit-cw [animation-duration:20s]"
                      aria-label={node.name}
                    >
                      <Icon className="text-base sm:text-lg" style={{ color: node.color }} />
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Central Glowing 3D Isometric Cube */}
            <div className="relative z-10 w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center animate-float-slow pointer-events-none">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#8B45F7] via-[#A855F7] to-[#FF8A3D] opacity-40 blur-xl" />
              <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-[0_0_22px_rgba(139,69,247,0.65)]">
                <defs>
                  <linearGradient id="cubeTop" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#E9DCFF" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#8B45F7" stopOpacity="0.85" />
                  </linearGradient>
                  <linearGradient id="cubeLeft" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#6D28D9" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.75" />
                  </linearGradient>
                  <linearGradient id="cubeRight" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#A855F7" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#FF8A3D" stopOpacity="0.85" />
                  </linearGradient>
                </defs>
                {/* Top Face */}
                <polygon points="60,12 104,36 60,60 16,36" fill="url(#cubeTop)" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="1.5" />
                {/* Left Face */}
                <polygon points="16,36 60,60 60,108 16,84" fill="url(#cubeLeft)" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.5" />
                {/* Right Face */}
                <polygon points="104,36 60,60 60,108 104,84" fill="url(#cubeRight)" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.5" />
                {/* Inner Glowing Core */}
                <circle cx="60" cy="60" r="10" fill="#FFFFFF" fillOpacity="0.85" />
              </svg>
            </div>

            {/* Active Hovered Tech Pill */}
            {hoveredTech && (
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 z-30 px-3.5 py-1 rounded-full bg-[#171426] border border-[#8B45F7]/70 text-xs font-medium text-[#E9DCFF] shadow-lg">
                {hoveredTech}
              </div>
            )}
          </motion.div>

          {/* Right Column: 6 Tech Category Cards */}
          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {TECH_CATEGORIES.map((cat, idx) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="flex items-start gap-3 p-3 rounded-2xl bg-[#171426]/80 border border-white/10 hover:border-[#8B45F7]/50 transition-all"
              >
                <div
                  className={`w-9 h-9 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-white flex-shrink-0 shadow-sm`}
                >
                  {categoryIcons[cat.id]}
                </div>
                <div className="min-w-0">
                  <h3 className="text-xs sm:text-sm font-bold font-display text-white">
                    {cat.title}
                  </h3>
                  <p className="text-[11px] text-gray-400 leading-snug mt-0.5">
                    {cat.items}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Smooth Curved Divider into Light Projects Section */}
      <div className="absolute -bottom-px left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 68" preserveAspectRatio="none" className="w-full h-10 sm:h-14">
          <path
            d="M0,38 C360,82 1080,-12 1440,34 L1440,68 L0,68 Z"
            className="fill-[#FFF8F1] dark:fill-[#171426]"
          />
        </svg>
      </div>
    </section>
  );
}
