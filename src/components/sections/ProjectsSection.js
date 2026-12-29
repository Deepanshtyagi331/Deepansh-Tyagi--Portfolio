import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaTimes, FaExternalLinkAlt } from 'react-icons/fa';
import { PROJECTS } from '../../data/portfolioData';
import ProjectCard from './ProjectCard';

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      id="projects"
      className="relative bg-[#FFF8F1] dark:bg-[#171426] text-[#171426] dark:text-white pt-10 pb-20 overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Header Row matching reference editorial proportions */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="space-y-3"
          >
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#8B45F7]">
              <span className="w-2.5 h-1 rounded-full bg-gradient-brand" />
              <span>03 / PROJECTS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-display uppercase tracking-tight text-[#171426] dark:text-white">
              Things I&apos;ve Built.
            </h2>
            <p className="text-sm sm:text-base text-[#777184] dark:text-gray-300">
              Real projects. Real impact.
            </p>
          </motion.div>

          <Link
            to="/projects"
            className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white dark:bg-white/10 border border-[#8B45F7]/30 text-[#171426] dark:text-white text-xs sm:text-sm font-semibold shadow-card-light hover:border-[#8B45F7] hover:text-[#8B45F7] transition-all"
          >
            <span>View All Projects</span>
            <FaArrowRight className="text-xs text-[#8B45F7]" />
          </Link>
        </div>

        {/* Responsive 4-Column Desktop Grid showing all 5 preserved + added projects */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onSelectDetails={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Project Details Modal (for projects without external URL in repo, e.g. AYM Yoga) */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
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
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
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
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-brand text-white text-xs font-semibold"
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
    </section>
  );
}
