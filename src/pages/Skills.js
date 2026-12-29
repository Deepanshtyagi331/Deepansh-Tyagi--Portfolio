import React from 'react';
import { motion } from 'framer-motion';
import { FaPython, FaReact, FaNodeJs, FaDatabase, FaGitAlt, FaChartLine, FaBrain, FaCode, FaServer, FaHtml5, FaCss3Alt, FaLaptopCode, FaUserShield, FaPlug, FaRocket, FaFileExcel } from 'react-icons/fa';
import { SiTypescript, SiNextdotjs, SiTailwindcss, SiVite, SiFlask, SiFastapi, SiMongodb, SiPostgresql, SiSqlite, SiSupabase, SiPytorch, SiOpencv } from 'react-icons/si';
import PageBackground3D from '../components/common/PageBackground3D';

const Skills = () => {
  const skillsCategories = [
    {
      title: "Languages",
      icon: <FaCode className="text-xl" />,
      skills: [
        { name: "Python", level: 90, icon: <FaPython className="text-blue-400" /> },
        { name: "JavaScript", level: 85, icon: <FaCode className="text-yellow-400" /> },
        { name: "TypeScript", level: 80, icon: <SiTypescript className="text-blue-500" /> },
        { name: "SQL", level: 85, icon: <FaDatabase className="text-amber-400" /> },
        { name: "HTML5", level: 80, icon: <FaHtml5 className="text-orange-500" /> },
        { name: "CSS3", level: 80, icon: <FaCss3Alt className="text-sky-400" /> }
      ]
    },
    {
      title: "Frontend",
      icon: <FaLaptopCode className="text-xl" />,
      skills: [
        { name: "React", level: 85, icon: <FaReact className="text-cyan-400" /> },
        { name: "Next.js", level: 75, icon: <SiNextdotjs className="text-white" /> },
        { name: "Tailwind CSS", level: 85, icon: <SiTailwindcss className="text-teal-400" /> },
        { name: "Vite", level: 75, icon: <SiVite className="text-purple-400" /> },
        { name: "Responsive Web Design", level: 80, icon: <FaLaptopCode className="text-gray-300" /> }
      ]
    },
    {
      title: "Backend",
      icon: <FaServer className="text-xl" />,
      skills: [
        { name: "Node.js", level: 90, icon: <FaNodeJs className="text-emerald-400" /> },
        { name: "Express.js", level: 85, icon: <FaServer className="text-gray-300" /> },
        { name: "FastAPI", level: 75, icon: <SiFastapi className="text-teal-400" /> },
        { name: "Flask", level: 75, icon: <SiFlask className="text-blue-400" /> },
        { name: "REST APIs", level: 90, icon: <FaServer className="text-blue-400" /> },
        { name: "JWT / OAuth2", level: 80, icon: <FaUserShield className="text-amber-400" /> },
        { name: "Role-Based Access Control", level: 75, icon: <FaUserShield className="text-rose-400" /> }
      ]
    },
    {
      title: "Databases",
      icon: <FaDatabase className="text-xl" />,
      skills: [
        { name: "MongoDB", level: 85, icon: <SiMongodb className="text-emerald-400" /> },
        { name: "PostgreSQL", level: 75, icon: <SiPostgresql className="text-blue-400" /> },
        { name: "SQLite", level: 75, icon: <SiSqlite className="text-cyan-400" /> },
        { name: "Supabase", level: 70, icon: <SiSupabase className="text-emerald-300" /> },
        { name: "Database Design", level: 80, icon: <FaDatabase className="text-indigo-400" /> }
      ]
    },
    {
      title: "Tools & Delivery",
      icon: <FaGitAlt className="text-xl" />,
      skills: [
        { name: "Git / GitHub", level: 90, icon: <FaGitAlt className="text-orange-400" /> },
        { name: "Third-Party API Integration", level: 80, icon: <FaPlug className="text-violet-400" /> },
        { name: "Production Deployment & Maintenance", level: 75, icon: <FaRocket className="text-amber-400" /> }
      ]
    },
    {
      title: "Data & ML",
      icon: <FaBrain className="text-xl" />,
      skills: [
        { name: "Pandas", level: 85, icon: <FaChartLine className="text-emerald-400" /> },
        { name: "NumPy", level: 85, icon: <FaChartLine className="text-blue-400" /> },
        { name: "EDA & Data Cleaning", level: 85, icon: <FaChartLine className="text-cyan-400" /> },
        { name: "Hypothesis Testing", level: 70, icon: <FaChartLine className="text-purple-400" /> },
        { name: "Predictive Modeling", level: 75, icon: <FaBrain className="text-pink-400" /> },
        { name: "PyTorch", level: 65, icon: <SiPytorch className="text-orange-400" /> },
        { name: "OpenCV", level: 65, icon: <SiOpencv className="text-teal-400" /> },
        { name: "CNNs & NLP", level: 70, icon: <FaBrain className="text-rose-400" /> }
      ]
    },
    {
      title: "Visualization",
      icon: <FaChartLine className="text-xl" />,
      skills: [
        { name: "Power BI", level: 80, icon: <FaChartLine className="text-amber-400" /> },
        { name: "Tableau", level: 75, icon: <FaChartLine className="text-blue-400" /> },
        { name: "Matplotlib & Seaborn", level: 80, icon: <FaChartLine className="text-emerald-400" /> },
        { name: "Excel (Pivot Tables, Charts)", level: 85, icon: <FaFileExcel className="text-green-500" /> }
      ]
    }
  ];

  return (
    <div className="relative min-h-[calc(100vh-5rem)] py-16 px-4 sm:px-6 lg:px-8">
      {/* Interactive 3D Ambient Background */}
      <PageBackground3D variant="skills" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16 space-y-4"
        >
          <span className="text-xs uppercase tracking-widest font-semibold text-amber-500">
            Services & Skills
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-display tracking-tight text-gray-900 dark:text-white">
            Technical Capabilities
          </h1>
          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Full-stack engineering and data analytics capabilities honed to craft performant, reliable, and intelligent digital products.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className="bg-white dark:bg-[#121215]/90 backdrop-blur-md rounded-2xl border border-gray-200/80 dark:border-white/5 shadow-xl p-7 hover:border-white/15 transition-all duration-300"
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100 dark:border-white/5">
                <div className="text-amber-500">
                  {category.icon}
                </div>
                <h3 className="text-lg font-bold font-display text-gray-900 dark:text-white">
                  {category.title}
                </h3>
              </div>

              {/* Skills List */}
              <div className="space-y-4">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <span>{skill.icon}</span>
                        <span className="font-medium text-gray-800 dark:text-gray-200">
                          {skill.name}
                        </span>
                      </div>
                      <span className="text-xs text-gray-500 dark:text-gray-400 font-mono">
                        {skill.level}%
                      </span>
                    </div>

                    {/* Minimalist Progress Bar */}
                    <div className="w-full bg-gray-100 dark:bg-white/5 rounded-full h-1.5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: 0.2 + index * 0.05, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full bg-gradient-to-r from-amber-500 to-amber-300 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;
