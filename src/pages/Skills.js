import React from 'react';
import { motion } from 'framer-motion';
import {
  FaPython,
  FaReact,
  FaNodeJs,
  FaDatabase,
  FaGitAlt,
  FaChartLine,
  FaBrain,
  FaCode,
  FaServer,
  FaHtml5,
  FaCss3Alt,
  FaLaptopCode,
  FaUserShield,
  FaPlug,
  FaRocket,
  FaFileExcel,
  FaAws,
} from 'react-icons/fa';
import {
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiVite,
  SiFlask,
  SiFastapi,
  SiMongodb,
  SiPostgresql,
  SiSqlite,
  SiSupabase,
  SiPytorch,
  SiOpencv,
  SiVercel,
  SiCloudflare,
  SiRender,
} from 'react-icons/si';

const Skills = () => {
  const skillsCategories = [
    {
      title: 'Languages',
      gradient: 'from-[#FF8A3D] to-[#A855F7]',
      icon: <FaCode className="text-sm" />,
      skills: [
        { name: 'Python', level: 90, icon: <FaPython className="text-[#60A5FA]" /> },
        { name: 'JavaScript', level: 85, icon: <FaCode className="text-[#FACC15]" /> },
        { name: 'TypeScript', level: 80, icon: <SiTypescript className="text-[#3B82F6]" /> },
        { name: 'SQL', level: 85, icon: <FaDatabase className="text-[#FF8A3D]" /> },
        { name: 'HTML5', level: 80, icon: <FaHtml5 className="text-[#F97316]" /> },
        { name: 'CSS3', level: 80, icon: <FaCss3Alt className="text-[#38BDF8]" /> },
      ],
    },
    {
      title: 'Frontend',
      gradient: 'from-[#38BDF8] to-[#8B45F7]',
      icon: <FaLaptopCode className="text-sm" />,
      skills: [
        { name: 'React', level: 85, icon: <FaReact className="text-[#38BDF8]" /> },
        { name: 'Next.js', level: 75, icon: <SiNextdotjs className="text-[#171426] dark:text-white" /> },
        { name: 'Tailwind CSS', level: 85, icon: <SiTailwindcss className="text-[#14B8A6]" /> },
        { name: 'Vite', level: 75, icon: <SiVite className="text-[#A855F7]" /> },
        { name: 'Responsive Design', level: 80, icon: <FaLaptopCode className="text-[#777184]" /> },
      ],
    },
    {
      title: 'Backend',
      gradient: 'from-[#22C55E] to-[#10B981]',
      icon: <FaServer className="text-sm" />,
      skills: [
        { name: 'Node.js', level: 90, icon: <FaNodeJs className="text-[#22C55E]" /> },
        { name: 'Express.js', level: 85, icon: <FaServer className="text-[#777184]" /> },
        { name: 'FastAPI', level: 75, icon: <SiFastapi className="text-[#14B8A6]" /> },
        { name: 'Flask', level: 75, icon: <SiFlask className="text-[#60A5FA]" /> },
        { name: 'REST APIs', level: 90, icon: <FaServer className="text-[#3B82F6]" /> },
        { name: 'JWT / OAuth2', level: 80, icon: <FaUserShield className="text-[#FF8A3D]" /> },
      ],
    },
    {
      title: 'Databases',
      gradient: 'from-[#F59E0B] to-[#FF8A3D]',
      icon: <FaDatabase className="text-sm" />,
      skills: [
        { name: 'MongoDB', level: 85, icon: <SiMongodb className="text-[#22C55E]" /> },
        { name: 'PostgreSQL', level: 75, icon: <SiPostgresql className="text-[#3B82F6]" /> },
        { name: 'SQLite', level: 75, icon: <SiSqlite className="text-[#38BDF8]" /> },
        { name: 'Supabase', level: 70, icon: <SiSupabase className="text-[#10B981]" /> },
        { name: 'Database Design', level: 80, icon: <FaDatabase className="text-[#8B45F7]" /> },
      ],
    },
    {
      title: 'Tools, Cloud & Deployment',
      gradient: 'from-[#8B45F7] to-[#FF8A3D]',
      icon: <FaGitAlt className="text-sm" />,
      skills: [
        { name: 'Git / GitHub', level: 90, icon: <FaGitAlt className="text-[#FF8A3D]" /> },
        { name: 'AWS', level: 75, icon: <FaAws className="text-[#FF9900]" /> },
        { name: 'Vercel', level: 85, icon: <SiVercel className="text-[#171426] dark:text-white" /> },
        { name: 'Render', level: 80, icon: <SiRender className="text-[#46E3B7]" /> },
        { name: 'Cloudflare', level: 75, icon: <SiCloudflare className="text-[#F38020]" /> },
        { name: 'VPS Hosting', level: 80, icon: <FaServer className="text-[#FFAD66]" /> },
        { name: 'Third-Party APIs', level: 80, icon: <FaPlug className="text-[#A855F7]" /> },
        { name: 'Production Deploy', level: 80, icon: <FaRocket className="text-[#FF8A3D]" /> },
      ],
    },
    {
      title: 'Data, Analytics & AI',
      gradient: 'from-[#A855F7] to-[#EC4899]',
      icon: <FaBrain className="text-sm" />,
      skills: [
        { name: 'Pandas & NumPy', level: 85, icon: <FaChartLine className="text-[#10B981]" /> },
        { name: 'Power BI & Tableau', level: 80, icon: <FaChartLine className="text-[#FF8A3D]" /> },
        { name: 'Excel Analytics', level: 85, icon: <FaFileExcel className="text-[#22C55E]" /> },
        { name: 'PyTorch', level: 65, icon: <SiPytorch className="text-[#FF8A3D]" /> },
        { name: 'OpenCV', level: 65, icon: <SiOpencv className="text-[#14B8A6]" /> },
        { name: 'CNNs & NLP', level: 70, icon: <FaBrain className="text-[#A855F7]" /> },
      ],
    },
  ];

  return (
    <div className="relative min-h-screen bg-[#FFF8F1] dark:bg-[#10101B] text-[#171426] dark:text-white pt-28 pb-24 px-5 sm:px-8 lg:px-12 overflow-hidden transition-colors duration-300">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-[#8B45F7]/12 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-[#FF8A3D]/12 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 space-y-3"
        >
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#8B45F7]">
            <span className="w-2.5 h-1 rounded-full bg-gradient-brand" />
            <span>02 / EXPERTISE</span>
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold font-display uppercase tracking-tight text-[#171426] dark:text-white">
            My Tech <span className="text-gradient-brand">Universe.</span>
          </h1>
          <p className="text-sm sm:text-base text-[#777184] dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
            A comprehensive toolkit of full-stack engineering, databases, analytics, and AI technologies.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: index * 0.06 }}
              whileHover={{ y: -4 }}
              className="rounded-3xl liquid-glass-light p-6 sm:p-7"
            >
              <div className="flex items-center gap-3 mb-5 pb-4 border-b border-[#E9DCFF] dark:border-white/10">
                <div
                  className={`w-9 h-9 rounded-xl bg-gradient-to-br ${category.gradient} text-white flex items-center justify-center shadow-sm`}
                >
                  {category.icon}
                </div>
                <h2 className="text-lg font-bold font-display text-[#171426] dark:text-white">
                  {category.title}
                </h2>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <span>{skill.icon}</span>
                        <span className="font-medium text-[#171426] dark:text-gray-200">
                          {skill.name}
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-[#8B45F7] dark:text-[#FFAD66] font-mono">
                        {skill.level}%
                      </span>
                    </div>

                    <div className="w-full bg-[#E9DCFF]/60 dark:bg-white/10 rounded-full h-1.5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 0.9, delay: 0.15 + index * 0.04 }}
                        className="h-full bg-gradient-to-r from-[#FF8A3D] to-[#8B45F7] rounded-full"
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
