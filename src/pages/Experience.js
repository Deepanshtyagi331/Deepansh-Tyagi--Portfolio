import React from 'react';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';
import PageBackground3D from '../components/common/PageBackground3D';

const Experience = () => {
  const experiences = [
    {
      title: "Co-Founder",
      company: "TriviLabs",
      location: "AI-Powered Technology Venture",
      type: "Co-Founder",
      period: "Venture Leadership",
      description: "Co-founding and building an AI-powered technology venture focused on delivering intelligent digital solutions, software development, automation, and emerging AI technologies.",
      achievements: [
        "AI-powered digital solutions and AI/ML applications",
        "Chatbots, AI agents, and AI testing and automation",
        "Custom software and web development",
        "Product innovation, business development, technology strategy, and solution delivery"
      ],
      technologies: ["AI/ML", "Chatbots & AI Agents", "Automation", "Custom Software", "Web Development"]
    },
    {
      title: "Full-Stack Engineer",
      company: "Dream Byte Solutions Pvt. Ltd.",
      location: "On-site",
      type: "Full Time",
      period: "Nov 2026 - Present",
      description: "Develop and maintain full-stack business applications, including an internal CRM platform. Build and integrate frontend interfaces, backend APIs, authentication, database-driven modules, and administrative workflows; contribute to deployment and production maintenance.",
      achievements: [
        "Developed a full-stack internal CRM platform for team operations",
        "Built and integrated frontend interfaces with backend APIs and authentication",
        "Contributed to deployment and production maintenance",
        "Implemented database-driven modules and administrative workflows"
      ],
      technologies: ["Node.js", "React", "REST APIs", "Authentication", "MongoDB", "Admin Dashboards"]
    },
    {
      title: "Full-Stack Developer",
      company: "Expertz Solutions",
      location: "On-site",
      type: "Full Time",
      period: "Aug 2026 - Nov 2026",
      description: "Developed and maintained full-stack applications using Node.js, TypeScript, Next.js, and MongoDB. Built REST APIs, admin dashboards, and database-driven features, integrating frontend and backend systems.",
      achievements: [
        "Developed and maintained full-stack applications with Node.js, TypeScript, and Next.js",
        "Built REST APIs and admin dashboards",
        "Integrated frontend and backend systems with MongoDB"
      ],
      technologies: ["Node.js", "TypeScript", "Next.js", "MongoDB", "REST APIs"]
    },
    {
      title: "Full-Stack (MERN) Developer",
      company: "Truwix Tech Solution Pvt. Ltd.",
      location: "On-site",
      type: "Full Time",
      period: "Sep 2025 - Aug 2026",
      description: "Developed and maintained full-stack MERN applications, REST APIs, JWT/OAuth2 authentication, and database schemas. Integrated third-party services and optimized application performance and security.",
      achievements: [
        "Developed and maintained full-stack MERN applications",
        "Implemented JWT/OAuth2 authentication and database schemas",
        "Integrated third-party services and optimized performance and security"
      ],
      technologies: ["MongoDB", "Express", "React", "Node.js", "JWT", "OAuth2"]
    },
    {
      title: "Junior Data Analyst",
      company: "Tanvika Software Pvt. Ltd.",
      location: "On-site",
      type: "Full Time",
      period: "May 2025 - Sep 2025",
      description: "Completed data analysis projects using Python, Pandas, NumPy, Matplotlib, and Seaborn. Worked with CSV, Excel, and SQL data for cleaning, transformation, analysis, and visualization.",
      achievements: [
        "Completed data analysis projects using Python, Pandas, NumPy, Matplotlib, and Seaborn",
        "Worked with CSV, Excel, and SQL data for cleaning, transformation, analysis, and visualization"
      ],
      technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "SQL", "Excel"]
    }
  ];

  return (
    <div className="relative min-h-[calc(100vh-5rem)] py-16 px-4 sm:px-6 lg:px-8">
      {/* Interactive 3D Ambient Background */}
      <PageBackground3D variant="experience" />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16 space-y-4"
        >
          <span className="text-xs uppercase tracking-widest font-semibold text-amber-500">
            Career Journey
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-display tracking-tight text-gray-900 dark:text-white">
            Work Experience
          </h1>
          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Professional roles in full-stack development, API design, and data analytics.
          </p>
        </motion.div>

        {/* Experience Timeline */}
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className="bg-white dark:bg-[#121215]/90 backdrop-blur-md rounded-2xl border border-gray-200/80 dark:border-white/5 shadow-xl p-8 hover:border-white/15 transition-all duration-300"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-gray-100 dark:border-white/5">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-xl sm:text-2xl font-bold font-display text-gray-900 dark:text-white">
                      {exp.title}
                    </h3>
                    {exp.type && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-500 border border-amber-500/30 tracking-wide">
                        {exp.type}
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-semibold text-amber-500 mt-0.5">
                    {exp.company}
                  </p>
                </div>
                <div className="flex items-center gap-4 text-xs font-medium text-gray-500 dark:text-gray-400 sm:pt-1">
                  <span className="flex items-center gap-1.5">
                    <FaMapMarkerAlt className="text-amber-500" />
                    {exp.location}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <FaCalendarAlt className="text-amber-500" />
                    {exp.period}
                  </span>
                </div>
              </div>

              <div className="pt-5 space-y-4">
                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                  {exp.description}
                </p>

                {/* Achievements */}
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
                    Key Contributions:
                  </h4>
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, achIndex) => (
                      <li key={achIndex} className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 flex items-start gap-2.5">
                        <span className="text-amber-500 font-bold">▸</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Pills */}
                <div className="pt-2 flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300 rounded-full text-xs font-medium"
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
