import React from 'react';
import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaArrowRight, FaGithub } from 'react-icons/fa';
import ProjectPreviewArt from '../visuals/ProjectPreviewArt';

export default function ProjectCard({ project, index, onSelectDetails }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -6 }}
      className="group relative rounded-2xl bg-[#141225] text-white border border-white/10 overflow-hidden shadow-card-dark hover:border-[#8B45F7]/60 transition-all duration-300 flex flex-col justify-between"
    >
      {/* Top Preview Image / Artwork */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0E0D1B]">
        <div className="w-full h-full group-hover:scale-105 transition-transform duration-500">
          <ProjectPreviewArt type={project.previewType} />
        </div>

        {project.featured && (
          <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-emerald-500 text-[#0B1020] text-[10px] font-bold uppercase tracking-wider shadow">
            Featured
          </span>
        )}
        {project.badge && (
          <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#FF8A3D] to-[#8B45F7] text-white text-[10px] font-bold uppercase tracking-wider shadow">
            {project.badge}
          </span>
        )}
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
        <div className="space-y-1.5">
          <span className="inline-block text-[10px] font-semibold uppercase tracking-wider text-[#FFAD66]">
            {project.category}
          </span>
          <h3 className="text-base sm:text-lg font-bold font-display text-white leading-snug">
            {project.title}
          </h3>
          <p className="text-xs text-gray-300 leading-relaxed line-clamp-3">
            {project.shortDesc}
          </p>
        </div>

        {/* Footer Action */}
        <div className="pt-2 flex items-center justify-between gap-2 border-t border-white/10">
          {project.website ? (
            <a
              href={project.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#FFAD66] transition-colors"
            >
              <span>{project.ctaLabel}</span>
              <FaExternalLinkAlt className="text-[10px]" />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onSelectDetails(project)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E9DCFF] hover:text-[#FFAD66] transition-colors"
            >
              <span>{project.ctaLabel}</span>
              <FaArrowRight className="text-[10px]" />
            </button>
          )}

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} GitHub repository`}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <FaGithub className="text-sm" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
