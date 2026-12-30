import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FaTimes, FaExternalLinkAlt, FaArrowRight } from 'react-icons/fa';
import { PROJECTS } from '../data/portfolioData';
import ProjectCard from '../components/sections/ProjectCard';

const Projects = () => {
  const navigate = useNavigate();
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div className="relative min-h-screen bg-[#FFF8F1] dark:bg-[#10101B] text-[#171426] dark:text-white pt-28 pb-24 px-5 sm:px-8 lg:px-12 overflow-hidden transition-colors duration-300">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#8B45F7]/12 blur-[120px]" />
        <div className="absolute bottom-12 -left-24 w-96 h-96 rounded-full bg-[#FF8A3D]/12 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 space-y-3"
        >
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#8B45F7]">
            <span className="w-2.5 h-1 rounded-full bg-gradient-brand" />
            <span>03 / PROJECTS</span>
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold font-display uppercase tracking-tight text-[#171426] dark:text-white">
            Things I&apos;ve <span className="text-gradient-brand">Built.</span>
          </h1>
          <p className="text-sm sm:text-base text-[#777184] dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Production full-stack platforms, internal business CRMs, AI-powered venture work, and digital experiences.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onSelectDetails={setSelectedProject}
            />
          ))}
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="text-center mt-16"
        >
          <div className="rounded-3xl bg-[#10101B] text-white border border-white/10 p-8 sm:p-10 max-w-2xl mx-auto shadow-card-dark space-y-4">
            <h2 className="text-2xl font-bold font-display">
              Have a Project in Mind?
            </h2>
            <p className="text-sm sm:text-base text-gray-300">
              I&apos;m always open to discussing new products, architectures, and AI-powered solutions.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="group inline-flex items-center gap-2 px-7 py-3 rounded-full liquid-glass-cta text-white font-semibold text-sm hover:-translate-y-0.5"
              >
                <span>Let&apos;s Talk</span>
                <FaArrowRight className="text-xs group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-lg w-full rounded-3xl bg-[#171426] border border-white/15 p-6 sm:p-8 text-white shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#FFAD66]">
                  {selectedProject.category}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="w-8 h-8 rounded-full liquid-glass liquid-glass-interactive flex items-center justify-center"
                  aria-label="Close project details"
                >
                  <FaTimes className="text-sm" />
                </button>
              </div>
              <h3 className="text-2xl font-bold font-display">{selectedProject.title}</h3>
              <p className="text-sm text-gray-300 leading-relaxed">{selectedProject.fullDesc}</p>
              <div className="flex flex-wrap gap-2 pt-1">
                {selectedProject.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-full bg-white/10 border border-white/10 text-xs text-[#E9DCFF]"
                  >
                    {t}
                  </span>
                ))}
              </div>
              {selectedProject.website && (
                <div className="pt-3">
                  <a
                    href={selectedProject.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full liquid-glass-cta text-white text-xs font-semibold"
                  >
                    <span>Visit Website</span>
                    <FaExternalLinkAlt className="text-[10px]" />
                  </a>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Projects;
