import React from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight, FaCode, FaGraduationCap, FaCube } from 'react-icons/fa';
import AboutPrism3D from '../three/AboutPrism3D';
import { ABOUT_CARDS, PERSONAL_INFO } from '../../data/portfolioData';

const cardIcons = {
  engineer: <FaCode className="text-base" />,
  cofounder: <FaCube className="text-base" />,
  education: <FaGraduationCap className="text-base" />,
};

const cardBadgeStyles = {
  purple: 'bg-gradient-to-br from-[#8B45F7] to-[#A855F7] text-white',
  indigo: 'bg-gradient-to-br from-[#6366F1] to-[#8B45F7] text-white',
  orange: 'bg-gradient-to-br from-[#FF8A3D] to-[#A855F7] text-white',
};

export default function AboutSection() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="about"
      className="relative bg-[#FFF8F1] dark:bg-[#171426] text-[#171426] dark:text-white pt-10 pb-24 overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left Column: Heading & Bio */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4 space-y-4"
          >
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#8B45F7]">
              <span className="w-2.5 h-1 rounded-full bg-gradient-brand" />
              <span>01 / ABOUT</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold font-display uppercase leading-[1.08] tracking-tight text-[#171426] dark:text-white">
              Behind the Code.
              <br />
              Beyond the Interface.
            </h2>

            <p className="text-sm sm:text-base text-[#777184] dark:text-gray-300 leading-relaxed">
              {PERSONAL_INFO.aboutSummary}
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => scrollTo('expertise')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white dark:bg-white/10 border border-[#8B45F7]/30 text-[#171426] dark:text-white text-xs sm:text-sm font-semibold shadow-card-light hover:border-[#8B45F7] hover:text-[#8B45F7] transition-all"
              >
                <span>Learn More</span>
                <FaArrowRight className="text-xs text-[#8B45F7]" />
              </button>
            </div>
          </motion.div>

          {/* Center Column: Actual Portrait with Orange/Purple Abstract Shapes */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-4 relative flex justify-center items-end min-h-[290px] sm:min-h-[340px]"
          >
            {/* Decorative Organic Shapes Behind Portrait */}
            <div className="absolute top-6 left-4 sm:left-8 w-24 h-24 rounded-full bg-gradient-to-br from-[#FF8A3D] to-[#FFAD66] opacity-85 blur-[1px]" />
            <div className="absolute bottom-8 left-8 sm:left-12 w-32 h-32 rounded-full bg-gradient-to-tr from-[#8B45F7] to-[#A855F7] opacity-80" />
            <div className="absolute inset-x-4 top-8 bottom-4 rounded-full border border-[#8B45F7]/25 rotate-[-14deg] pointer-events-none" />

            {/* Portrait Image */}
            <div className="relative z-10 w-60 sm:w-68 md:w-72 aspect-[4/4.4] overflow-hidden rounded-t-[2.5rem] about-portrait-fade">
              <img
                src={process.env.PUBLIC_URL + PERSONAL_INFO.profileImage}
                alt="Deepansh Tyagi"
                className="w-full h-full object-cover object-top select-none"
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* Right Column: 3 Info Cards + 3D Prism */}
          <div className="lg:col-span-4 relative flex items-center gap-4">
            <div className="flex-1 space-y-3.5 relative z-10">
              {ABOUT_CARDS.map((card, idx) => (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  whileHover={{ y: -3 }}
                  className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white/95 dark:bg-[#10101B]/80 backdrop-blur-md border border-[#E9DCFF] dark:border-white/10 shadow-card-light"
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm ${
                      cardBadgeStyles[card.accent]
                    }`}
                  >
                    {cardIcons[card.id]}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold font-display text-[#171426] dark:text-white">
                      {card.title}
                    </h3>
                    <p className="text-xs text-[#777184] dark:text-gray-300">
                      {card.subtitle}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Decorative 3D Prism */}
            <div className="hidden xl:block w-36 h-48 flex-shrink-0 -mr-4">
              <AboutPrism3D />
            </div>
          </div>
        </div>
      </div>

      {/* Curved/Angled Bottom Divider into Dark Midnight Expertise Section */}
      <div className="absolute -bottom-px left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 68" preserveAspectRatio="none" className="w-full h-10 sm:h-14">
          <path
            d="M0,22 C420,76 1020,-8 1440,34 L1440,68 L0,68 Z"
            fill="#10101B"
          />
        </svg>
      </div>
    </section>
  );
}
