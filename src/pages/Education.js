import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaCertificate, FaCalendarAlt } from 'react-icons/fa';

const Education = () => {
  const education = [
    {
      degree: 'B.Tech in Computer Science Engineering',
      specialization: 'Artificial Intelligence and Machine Learning',
      institution: 'NITRA Technical Campus, Ghaziabad',
      period: '2022 - 2026',
      achievements: [
        'Specializing in AI/ML with focus on practical applications',
        'Building strong foundation in computer science fundamentals',
        'Developing expertise in machine learning algorithms and neural networks',
      ],
    },
  ];

  const certifications = [
    {
      name: 'Python Training Program',
      issuer: 'Internshala',
      date: 'July 2023 - Aug 2023',
      credential:
        'Completed comprehensive Basic Python Training Program covering core programming fundamentals including variables, data types, loops, functions, and file handling.',
    },
    {
      name: 'Advance Python Course',
      issuer: 'Udemy',
      date: 'Nov 2024 - Jan 2025',
      credential:
        'Completed an intensive Advanced Python training program focusing on object-oriented programming, decorators, generators, and multithreading. Built scalable Python applications with in-depth understanding of memory management, performance tuning, and error handling.',
    },
    {
      name: 'Data Analysis Training',
      issuer: 'Appwars Technologies Pvt. Ltd.',
      date: 'June 2025 - Sep 2025',
      credential:
        'Completed a data analyst internship program focused on data wrangling, visualization, and business insights using tools like Excel, SQL, and Power BI. Worked on real-world datasets to uncover insights and present findings using Power BI and Python during a 4-months data analyst internship.',
    },
  ];

  return (
    <div className="relative min-h-screen bg-[#FFF8F1] dark:bg-[#10101B] text-[#171426] dark:text-white pt-28 pb-24 px-5 sm:px-8 lg:px-12 overflow-hidden transition-colors duration-300">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-[#8B45F7]/12 blur-[120px]" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full bg-[#FF8A3D]/12 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto space-y-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-3"
        >
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#8B45F7]">
            <span className="w-2.5 h-1 rounded-full bg-gradient-brand" />
            <span>05 / EDUCATION</span>
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold font-display uppercase tracking-tight text-[#171426] dark:text-white">
            Education &amp; <span className="text-gradient-brand">Credentials.</span>
          </h1>
          <p className="text-sm sm:text-base text-[#777184] dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Academic foundation in Artificial Intelligence &amp; Machine Learning alongside specialized engineering certifications.
          </p>
        </motion.div>

        {/* Formal Education */}
        <div className="space-y-5">
          <h2 className="text-lg font-bold font-display text-[#171426] dark:text-white flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#8B45F7] to-[#A855F7] text-white flex items-center justify-center">
              <FaGraduationCap className="text-sm" />
            </span>
            <span>Formal Education</span>
          </h2>

          <div className="grid gap-6">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08 }}
                whileHover={{ y: -3 }}
                className="rounded-3xl liquid-glass-light p-7 sm:p-8"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#E9DCFF] dark:border-white/10">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold font-display text-[#171426] dark:text-white">
                      {edu.degree}
                    </h3>
                    <p className="text-sm font-semibold text-[#8B45F7] dark:text-[#FFAD66] mt-0.5">
                      {edu.institution}
                    </p>
                  </div>
                  <span className="flex items-center gap-1.5 text-xs font-medium text-[#777184] dark:text-gray-300">
                    <FaCalendarAlt className="text-[#FF8A3D]" />
                    {edu.period}
                  </span>
                </div>

                <div className="pt-4 space-y-3">
                  <p className="text-sm font-medium text-[#777184] dark:text-gray-300">
                    Specialization:{' '}
                    <span className="text-[#171426] dark:text-white font-semibold">
                      {edu.specialization}
                    </span>
                  </p>
                  <ul className="space-y-2">
                    {edu.achievements.map((item, i) => (
                      <li
                        key={i}
                        className="text-xs sm:text-sm text-[#171426]/85 dark:text-gray-300 flex items-start gap-2"
                      >
                        <span className="text-[#FF8A3D] font-bold">▸</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="space-y-5">
          <h2 className="text-lg font-bold font-display text-[#171426] dark:text-white flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#FF8A3D] to-[#A855F7] text-white flex items-center justify-center">
              <FaCertificate className="text-sm" />
            </span>
            <span>Certifications &amp; Training</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.12 + index * 0.06 }}
                whileHover={{ y: -3 }}
                className="rounded-3xl liquid-glass-light p-6 sm:p-7 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-semibold text-[#8B45F7] dark:text-[#FFAD66] uppercase tracking-wider">
                      {cert.issuer}
                    </span>
                    <span className="text-[#777184] dark:text-gray-400">{cert.date}</span>
                  </div>
                  <h3 className="text-lg font-bold font-display text-[#171426] dark:text-white">
                    {cert.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#777184] dark:text-gray-300 leading-relaxed">
                    {cert.credential}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Education;
