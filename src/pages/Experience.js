import React from 'react';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaMapMarkerAlt, FaArrowRight } from 'react-icons/fa';
import { PERSONAL_INFO } from '../data/portfolioData';

const Experience = () => {
  const experiences = [
    {
      title: 'Co-Founder',
      company: 'TriviLabs',
      location: 'AI-Powered Technology Venture',
      type: 'Co-Founder',
      period: 'Venture Leadership',
      description:
        'Co-founding and building an AI-powered technology venture focused on delivering intelligent digital solutions, software development, automation, and emerging AI technologies.',
      achievements: [
        'AI-powered digital solutions and AI/ML applications',
        'Chatbots, AI agents, and AI testing and automation',
        'Custom software and web development',
        'Product innovation, business development, technology strategy, and solution delivery',
      ],
      technologies: ['AI/ML', 'Chatbots & AI Agents', 'Automation', 'Custom Software', 'Web Development'],
    },
    {
      title: 'Full-Stack Engineer',
      company: 'Dream Byte Solutions Pvt. Ltd.',
      location: 'On-site',
      type: 'Full Time',
      period: 'Nov 2026 - Present',
      description:
        'Develop and maintain full-stack business applications, including an internal CRM platform. Build and integrate frontend interfaces, backend APIs, authentication, database-driven modules, and administrative workflows; contribute to deployment and production maintenance.',
      achievements: [
        'Developed a full-stack internal CRM platform for team operations',
        'Built and integrated frontend interfaces with backend APIs and authentication',
        'Contributed to deployment and production maintenance',
        'Implemented database-driven modules and administrative workflows',
      ],
      technologies: ['Node.js', 'React', 'REST APIs', 'Authentication', 'MongoDB', 'Admin Dashboards'],
    },
    {
      title: 'Full-Stack Developer',
      company: 'Expertz Solutions',
      location: 'On-site',
      type: 'Full Time',
      period: 'Aug 2026 - Nov 2026',
      description:
        'Developed and maintained full-stack applications using Node.js, TypeScript, Next.js, and MongoDB. Built REST APIs, admin dashboards, and database-driven features, integrating frontend and backend systems.',
      achievements: [
        'Developed and maintained full-stack applications with Node.js, TypeScript, and Next.js',
        'Built REST APIs and admin dashboards',
        'Integrated frontend and backend systems with MongoDB',
      ],
      technologies: ['Node.js', 'TypeScript', 'Next.js', 'MongoDB', 'REST APIs'],
    },
    {
      title: 'Full-Stack (MERN) Developer',
      company: 'Truwix Tech Solution Pvt. Ltd.',
      location: 'On-site',
      type: 'Full Time',
      period: 'Sep 2025 - Aug 2026',
      description:
        'Developed and maintained full-stack MERN applications, REST APIs, JWT/OAuth2 authentication, and database schemas. Integrated third-party services and optimized application performance and security.',
      achievements: [
        'Developed and maintained full-stack MERN applications',
        'Implemented JWT/OAuth2 authentication and database schemas',
        'Integrated third-party services and optimized performance and security',
      ],
      technologies: ['MongoDB', 'Express', 'React', 'Node.js', 'JWT', 'OAuth2'],
    },
    {
      title: 'Junior Data Analyst',
      company: 'Tanvika Software Pvt. Ltd.',
      location: 'On-site',
      type: 'Full Time',
      period: 'May 2025 - Sep 2025',
      description:
        'Completed data analysis projects using Python, Pandas, NumPy, Matplotlib, and Seaborn. Worked with CSV, Excel, and SQL data for cleaning, transformation, analysis, and visualization.',
      achievements: [
        'Completed data analysis projects using Python, Pandas, NumPy, Matplotlib, and Seaborn',
        'Worked with CSV, Excel, and SQL data for cleaning, transformation, analysis, and visualization',
      ],
      technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'SQL', 'Excel'],
    },
  ];

  return (
    <div className="relative min-h-screen bg-[#FFF8F1] dark:bg-[#10101B] text-[#171426] dark:text-white pt-28 pb-24 px-5 sm:px-8 lg:px-12 overflow-hidden transition-colors duration-300">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#8B45F7]/12 blur-[120px]" />
        <div className="absolute bottom-0 -right-24 w-96 h-96 rounded-full bg-[#FF8A3D]/12 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 space-y-3"
        >
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#8B45F7]">
            <span className="w-2.5 h-1 rounded-full bg-gradient-brand" />
            <span>04 / EXPERIENCE</span>
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold font-display uppercase tracking-tight text-[#171426] dark:text-white">
            My Professional <span className="text-gradient-brand">Journey.</span>
          </h1>
          <p className="text-sm sm:text-base text-[#777184] dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Venture leadership, full-stack engineering, API architecture, and data analytics experience.
          </p>
          <div className="pt-2">
            <a
              href={process.env.PUBLIC_URL + PERSONAL_INFO.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full liquid-glass-cta text-white text-xs font-semibold"
            >
              <span>View Detailed Resume</span>
              <FaArrowRight className="text-[10px]" />
            </a>
          </div>
        </motion.div>

        <div className="relative pl-6 sm:pl-8 border-l-2 border-[#8B45F7]/35 space-y-7">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              whileHover={{ y: -3 }}
              className="relative rounded-3xl liquid-glass-light p-6 sm:p-8"
            >
              {/* Timeline Indicator */}
              <span
                className={`absolute -left-[33px] sm:-left-[41px] top-8 w-4 h-4 rounded-full border-2 border-[#FFF8F1] dark:border-[#10101B] ${
                  index === 0
                    ? 'bg-[#FF8A3D] shadow-[0_0_12px_rgba(255,138,61,0.9)]'
                    : 'bg-[#8B45F7] shadow-[0_0_12px_rgba(139,69,247,0.8)]'
                }`}
              />

              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-[#E9DCFF] dark:border-white/10">
                <div>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h2 className="text-xl sm:text-2xl font-bold font-display text-[#171426] dark:text-white">
                      {exp.title}
                    </h2>
                    {exp.type && (
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold tracking-wide ${
                          exp.type === 'Co-Founder'
                            ? 'bg-gradient-to-r from-[#FF8A3D] to-[#8B45F7] text-white'
                            : 'bg-[#8B45F7]/15 text-[#8B45F7] dark:text-[#E9DCFF] border border-[#8B45F7]/30'
                        }`}
                      >
                        {exp.type}
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-semibold text-[#FF8A3D] mt-0.5">{exp.company}</p>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#777184] dark:text-gray-300">
                  <span className="flex items-center gap-1.5">
                    <FaMapMarkerAlt className="text-[#8B45F7]" />
                    {exp.location}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <FaCalendarAlt className="text-[#FF8A3D]" />
                    {exp.period}
                  </span>
                </div>
              </div>

              <div className="pt-4 space-y-4">
                <p className="text-sm sm:text-base text-[#777184] dark:text-gray-300 leading-relaxed">
                  {exp.description}
                </p>

                <div>
                  <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[#8B45F7] mb-2">
                    Key Contributions
                  </h3>
                  <ul className="space-y-1.5">
                    {exp.achievements.map((achievement, achIndex) => (
                      <li
                        key={achIndex}
                        className="text-xs sm:text-sm text-[#171426]/85 dark:text-gray-300 flex items-start gap-2"
                      >
                        <span className="text-[#FF8A3D] font-bold">▸</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-1 flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-white/70 dark:bg-white/5 border border-[#E9DCFF] dark:border-white/10 text-[#171426] dark:text-gray-200 text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Experience;
