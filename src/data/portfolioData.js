export const PERSONAL_INFO = {
  name: 'Deepansh Tyagi',
  initials: 'DT',
  role: 'Full-Stack Engineer | Co-Founder at TriviLabs | AI Enthusiast',
  email: 'tyagideepansh60@gmail.com',
  phone: '+91 7728076303',
  location: 'Ghaziabad, Uttar Pradesh, India',
  resumePath: '/resume.pdf',
  profileImage: '/profile.jpeg',
  introVideoUrl: null, // Add your intro video URL or '/intro.mp4' here when ready
  availability: 'Available for opportunities',
  aboutSummary:
    "I'm Deepansh Tyagi, a Full-Stack Engineer building production-ready software and Co-Founder at TriviLabs, where we deliver AI-powered digital solutions, automation, and modern web engineering.",
  socials: {
    linkedin: 'https://www.linkedin.com/in/deepansh-tyagi-03110927a',
    github: 'https://github.com/Deepanshtyagi331',
    twitter: 'https://twitter.com',
    instagram: 'https://instagram.com',
    email: 'mailto:tyagideepansh60@gmail.com',
  },
};

export const ABOUT_CARDS = [
  {
    id: 'engineer',
    title: 'Full-Stack Engineer',
    subtitle: 'Production Web & Software',
    accent: 'purple',
  },
  {
    id: 'cofounder',
    title: 'Co-Founder at TriviLabs',
    subtitle: 'AI-Powered Digital Solutions',
    accent: 'orange',
  },
  {
    id: 'education',
    title: 'B.Tech in AI & ML',
    subtitle: 'Strong technical foundation',
    accent: 'indigo',
  },
];

export const TECH_CATEGORIES = [
  {
    id: 'frontend',
    title: 'Frontend',
    items: 'React, Next.js, TypeScript, Tailwind CSS',
    color: 'from-[#38BDF8] to-[#8B45F7]',
  },
  {
    id: 'backend',
    title: 'Backend',
    items: 'Node.js, Express.js, Python, REST APIs',
    color: 'from-[#22C55E] to-[#10B981]',
  },
  {
    id: 'database',
    title: 'Database',
    items: 'MongoDB, PostgreSQL, Supabase, SQLite',
    color: 'from-[#F59E0B] to-[#FF8A3D]',
  },
  {
    id: 'tools',
    title: 'Tools',
    items: 'Git, GitHub, Vite, API Integrations',
    color: 'from-[#FF8A3D] to-[#EF4444]',
  },
  {
    id: 'analytics',
    title: 'Analytics',
    items: 'SQL, Excel, Power BI, Pandas, NumPy',
    color: 'from-[#A855F7] to-[#EC4899]',
  },
  {
    id: 'cloud',
    title: 'Cloud & Deployment',
    items: 'AWS, Vercel, Render, Cloudflare, VPS',
    color: 'from-[#8B45F7] to-[#3B82F6]',
  },
];

export const PROJECTS = [
  {
    id: 'dream-byte-crm',
    title: 'Dream Byte CRM',
    category: 'CRM & Business Automation',
    shortDesc: 'Full-stack CRM platform with analytics, lead management, employee workflows and business automation.',
    fullDesc:
      'Built a full-stack internal CRM for team operations with modules for lead management, data collection, employee & RBAC permission management, attendance, leave requests, and finance workflows (quotations, invoices, payments).',
    tech: ['React', 'Node.js', 'MongoDB', 'RBAC'],
    website: 'https://crm-v2.dreambytesolution.com',
    ctaLabel: 'Live Project',
    github: null,
    featured: false,
    previewType: 'crm',
  },
  {
    id: 'yatra-expertz',
    title: 'Yatra Expertz',
    category: 'Travel Technology',
    shortDesc: 'Travel booking platform with a modern web experience and mobile application.',
    fullDesc:
      'Contributed to a full-stack travel platform with service discovery and booking/enquiry journeys across flights, cabs, trains, buses, and stays/properties.',
    tech: ['React', 'Node.js', 'REST APIs', 'Integrations'],
    website: 'https://www.yatraexpertz.com/',
    ctaLabel: 'Live Website',
    github: null,
    featured: false,
    previewType: 'yatra',
  },
  {
    id: 'aym-yoga',
    title: 'AYM Yoga',
    category: 'Wellness & Digital Experience',
    shortDesc: 'Premium yoga and wellness digital experience.',
    fullDesc:
      'Designed and crafted a serene, responsive wellness & yoga digital platform focused on intuitive program discovery, retreat information, and calm user experience.',
    tech: ['React', 'Tailwind CSS', 'Responsive UI'],
    website: null, // No URL present in repository; do not invent
    ctaLabel: 'View Details',
    github: null,
    featured: false,
    previewType: 'aym',
  },
  {
    id: 'trivilabs',
    title: 'TriviLabs',
    category: 'AI-Powered Technology Venture',
    badge: 'Co-Founder',
    shortDesc: 'Co-founded AI-powered technology venture delivering intelligent digital solutions, chatbots & AI agents, automation, and custom software.',
    fullDesc:
      'Co-founding and building TriviLabs — an AI-powered technology venture focused on AI/ML applications, chatbots and AI agents, AI testing and automation, custom software and web development, and technology strategy.',
    tech: ['AI/ML', 'Chatbots & Agents', 'Automation', 'Custom Software'],
    website: 'https://trivilabs.in',
    ctaLabel: 'Visit Website',
    github: null,
    featured: false,
    previewType: 'trivilabs',
  },
  {
    id: 'holiday-expertz',
    title: 'Holiday Expertz',
    category: 'Travel Technology & Holiday Rental Platform',
    shortDesc:
      'A global holiday rental platform connecting property owners with travellers, enabling property discovery, property listings, direct enquiries, and accommodation management.',
    fullDesc:
      'A global holiday rental platform connecting property owners with travellers—featuring property discovery and listings, property owner listing management, direct traveller enquiries, booking and availability experience, property listing plans and tiers, iCal calendar synchronization, and email enquiry notifications.',
    tech: ['Next.js', 'React', 'iCal Sync', 'Email Enquiries'],
    website: 'https://www.holidayexpertz.com/',
    ctaLabel: 'Live Website',
    github: null,
    featured: false,
    previewType: 'holiday',
  },
  {
    id: 'bharatronix',
    title: 'BharatroniX',
    category: 'E-Commerce Backend Architecture',
    shortDesc: 'Scalable backend architecture for an electronic components and hardware e-commerce platform.',
    fullDesc:
      'Developed and implemented the backend architecture supporting online operations for electronic components and hardware products with robust REST APIs.',
    tech: ['Node.js', 'Express', 'MongoDB', 'REST APIs'],
    website: 'https://www.bharatronix.com',
    ctaLabel: 'Visit Website',
    github: null,
    featured: false,
    previewType: 'bharatronix',
  },
];

export const EXPERIENCES = [
  {
    id: 'trivilabs-cofounder',
    title: 'Co-Founder',
    company: 'TriviLabs',
    location: 'AI-Powered Technology Venture',
    type: 'Co-Founder',
    period: 'Venture Leadership',
    description:
      'Co-founding and building an AI-powered technology venture focused on delivering intelligent digital solutions, software development, automation, and emerging AI technologies.',
    responsibilities: [
      'AI-powered digital solutions',
      'AI/ML applications',
      'Chatbots and AI agents',
      'AI testing and automation',
      'Custom software and web development',
      'Product innovation and business development',
      'Technology strategy and solution delivery',
    ],
    technologies: ['AI/ML', 'AI Agents', 'Automation', 'Custom Software', 'Web Development'],
  },
  {
    id: 'dream-byte',
    title: 'Full-Stack Engineer',
    company: 'Dream Byte Solutions Pvt. Ltd.',
    location: 'On-site',
    type: 'Full Time',
    period: 'November 2026 – Present',
    description:
      'Develop and maintain full-stack business applications, including an internal CRM platform. Build and integrate frontend interfaces, backend APIs, authentication, database-driven modules, and production workflows.',
    technologies: ['Node.js', 'React', 'MongoDB', 'REST APIs', 'RBAC'],
  },
  {
    id: 'expertz',
    title: 'Full-Stack Developer',
    company: 'Expertz Solutions',
    location: 'On-site',
    type: 'Full Time',
    period: 'August 2026 – November 2026',
    description:
      'Developed and maintained full-stack applications using Node.js, TypeScript, Next.js, and MongoDB. Built REST APIs, admin dashboards, and database-driven features.',
    technologies: ['Node.js', 'TypeScript', 'Next.js', 'MongoDB'],
  },
  {
    id: 'truwix',
    title: 'Full-Stack (MERN) Developer',
    company: 'Truwix Tech Solution Pvt. Ltd.',
    location: 'On-site',
    type: 'Full Time',
    period: 'September 2025 – August 2026',
    description:
      'Developed and maintained full-stack MERN applications, REST APIs, JWT/OAuth2 authentication, and database schemas. Integrated third-party services and optimized performance.',
    technologies: ['MongoDB', 'Express', 'React', 'Node.js', 'JWT / OAuth2'],
  },
  {
    id: 'tanvika',
    title: 'Junior Data Analyst',
    company: 'Tanvika Software Pvt. Ltd.',
    location: 'On-site',
    type: 'Full Time',
    period: 'May 2025 – September 2025',
    description:
      'Completed data analysis projects using Python, Pandas, NumPy, Matplotlib, and Seaborn. Worked with CSV, Excel, and SQL data for cleaning, transformation, and visualization.',
    technologies: ['Python', 'Pandas', 'NumPy', 'SQL', 'Excel'],
  },
];

export const EDUCATION_DATA = {
  degree: 'B.Tech — Artificial Intelligence & Machine Learning',
  fullTitle: 'B.Tech in Computer Science Engineering (AI & ML)',
  institution: 'NITRA Technical Campus, Ghaziabad',
  period: '2022 – 2026',
  summary: 'Building the foundation for a technological future.',
  highlights: [
    'Specializing in Artificial Intelligence & Machine Learning with practical applications',
    'Strong foundation in data structures, algorithms, and software engineering',
  ],
  certifications: [
    {
      name: 'Data Analysis Training',
      issuer: 'Appwars Technologies Pvt. Ltd.',
      date: 'June 2025 – Sep 2025',
    },
    {
      name: 'Advance Python Course',
      issuer: 'Udemy',
      date: 'Nov 2024 – Jan 2025',
    },
    {
      name: 'Python Training Program',
      issuer: 'Internshala',
      date: 'July 2023 – Aug 2023',
    },
  ],
};

export const INTERESTS = [
  {
    id: 'ai',
    title: 'Artificial Intelligence',
    description: 'Exploring LLMs, applied ML, and intelligent automation.',
    accent: 'purple',
  },
  {
    id: 'architecture',
    title: 'Product Architecture',
    description: 'Designing scalable, resilient end-to-end software systems.',
    accent: 'cyan',
  },
  {
    id: 'web',
    title: 'Modern Web Technologies',
    description: 'Crafting fast, interactive, and accessible web experiences.',
    accent: 'blue',
  },
  {
    id: 'innovation',
    title: 'Digital Innovation',
    description: 'Turning complex ideas into impactful user-first products.',
    accent: 'orange',
  },
  {
    id: 'experimentation',
    title: 'Tech Experimentation',
    description: 'Prototyping with 3D web, new frameworks, and AI tooling.',
    accent: 'emerald',
  },
];
