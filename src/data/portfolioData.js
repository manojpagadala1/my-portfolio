export const PERSONAL_INFO = {
  name: 'PAGADALA MANOJ',
  shortName: 'Pagadala Manoj',
  headline: 'Building Digital Experiences with Code, Creativity & Technology.',
  roleSummary: 'Aspiring Full Stack / Software Developer',
  typingRoles: [
    'Software Developer',
    'React.js Developer',
    'Python Developer',
    'Technology Enthusiast',
  ],
  location: 'Tirupati, India',
  email: 'manojpagadala1@gmail.com',
  phone: '+91 79954 60737',
  phoneHref: 'tel:+917995460737',
  photoPath: '/manoj-original-photo.jpg',
  aboutParagraph:
    'I am Pagadala Manoj, a passionate technology enthusiast and aspiring software developer with a background in Electrical and Electronics Engineering. Currently undergoing technical training at NextWave Intensive, I enjoy building interactive web applications, solving problems, and exploring modern technologies across frontend development, Python programming, AI, IoT, and cloud technologies.',
  interests: [
    'Python Development',
    'Frontend Development',
    'React.js',
    'JavaScript',
    'SQL',
    'Artificial Intelligence',
    'IoT',
    'DevOps & Cloud',
  ],
  softSkills: [
    'Communication',
    'Problem Solving',
    'Teamwork',
    'Time Management',
    'Adaptability',
    'Attention to Detail',
  ],
};

// Strictly ordered newest first per portfolio checklist
export const EDUCATION_TIMELINE = [
  {
    id: 'btech-eee',
    period: '2022 – 2026',
    degree: 'B.Tech – Electrical and Electronics Engineering',
    institution: 'Sri Venkatesa Perumal College of Engineering and Technology, Puttur',
    scoreLabel: 'CGPA',
    scoreValue: '7.86',
    highlights: [
      'Currently undergoing full-stack technical training at NextWave Intensive alongside B.Tech studies.',
      'First Prize winner at the EEE Department Project Expo for Final Year Solar-Powered EV Charging project.',
    ],
  },
  {
    id: 'intermediate',
    period: '2020 – 2022',
    degree: 'Intermediate (MPC)',
    institution: 'Government Junior College, Satyavedu',
    scoreLabel: 'Score',
    scoreValue: '63%',
    highlights: [
      'Built strong analytical foundations in Mathematics, Physics, and Chemistry.',
      'Qualified AP EAPCET (Engineering, Agriculture and Pharmacy Common Entrance Test).',
    ],
  },
  {
    id: 'ssc',
    period: '2019 – 2020',
    degree: 'Secondary School of Education (SSC)',
    institution: "Master's High School, Satyavedu",
    scoreLabel: 'Score',
    scoreValue: '98%',
    highlights: [
      'Graduated with top academic distinction (98%).',
    ],
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    title: 'Programming Languages',
    subtitle: 'Core languages for logic, scripting, and application engineering',
    items: [
      { id: 'python', name: 'Python', tag: 'Core & Scripting' },
      { id: 'javascript', name: 'JavaScript', tag: 'ES6+ & Web Logic' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Technologies',
    subtitle: 'Responsive interfaces, state-driven UI, and modern styling',
    items: [
      { id: 'html5', name: 'HTML5', tag: 'Semantic Markup' },
      { id: 'css3', name: 'CSS3', tag: 'Responsive Layouts' },
      { id: 'react', name: 'React.js', tag: 'Component UI' },
    ],
  },
  {
    id: 'backend-db',
    title: 'Backend & Databases',
    subtitle: 'APIs, data modeling, and structured persistence',
    items: [
      { id: 'python-backend', name: 'Python Backend', tag: 'Server Logic' },
      { id: 'rest-apis', name: 'REST APIs', tag: 'API Integration' },
      { id: 'crud', name: 'CRUD Operations', tag: 'Data Workflows' },
      { id: 'sql', name: 'SQL', tag: 'Database Management' },
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    subtitle: 'Daily engineering environment, version control, and embedded IDE',
    items: [
      { id: 'github', name: 'GitHub', tag: 'Version Control' },
      { id: 'vscode', name: 'VS Code', tag: 'Code Editor' },
      { id: 'arduino', name: 'Arduino IDE', tag: 'IoT & Embedded' },
    ],
  },
  {
    id: 'deployment',
    title: 'Cloud & Deployment',
    subtitle: 'Hosting static apps, full-stack services, and CI builds',
    items: [
      { id: 'vercel', name: 'Vercel', tag: 'Frontend Hosting' },
      { id: 'render', name: 'Render', tag: 'Cloud Services' },
      { id: 'netlify', name: 'Netlify', tag: 'Web Deployment' },
    ],
  },
  {
    id: 'concepts',
    title: 'Core Engineering Concepts',
    subtitle: 'Foundational practices for reliable software delivery',
    items: [
      { id: 'debugging', name: 'Debugging', tag: 'Root Cause Analysis' },
      { id: 'testing', name: 'Testing', tag: 'Quality Verification' },
      { id: 'problem-solving', name: 'Problem Solving', tag: 'Algorithmic Thinking' },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'image-search-app',
    title: 'Image Search Application',
    category: 'Frontend Web App',
    date: 'React.js Project',
    coverImage: '/projects/image-search-cover.jpg',
    description:
      'A responsive image search application built with React.js and the Unsplash API that lets users discover high-resolution photography by keyword with dynamic loading states and interactive cards.',
    techStack: ['React.js', 'JavaScript', 'HTML', 'CSS', 'Unsplash API'],
    highlights: [
      'Dynamic keyword search integrated with the live Unsplash REST API',
      'Graceful loading skeletons and responsive multi-device card layout',
    ],
    isTemplateSlot: false,
  },
  {
    id: 'travel-trip-login',
    title: 'Travel Trip – Simple Login Application',
    category: 'UI / Authentication',
    date: 'React.js Project',
    coverImage: '/projects/travel-trip-cover.jpg',
    description:
      'A responsive travel-themed web application featuring a clean, user-friendly login interface, adaptive layout breakpoints, and smooth interactive form states across screen sizes.',
    techStack: ['React.js', 'JavaScript', 'HTML', 'CSS'],
    highlights: [
      'Clean travel-themed authentication UI built with reusable React components',
      'Mobile-first responsive styling and interactive client-side validation',
    ],
    isTemplateSlot: false,
  },
  {
    id: 'solar-ev-charging',
    title: 'Solar-Powered EV Charging & Power Management System',
    category: 'Final Year Engineering',
    date: 'Mar 2026',
    coverImage: '/projects/solar-ev-cover.jpg',
    description:
      'Final-year EEE engineering project implementing a coordinated control strategy to manage bidirectional power flow between solar PV generation, electric vehicles, and the utility grid.',
    techStack: ['Solar Energy', 'EV Charging', 'Power Management', 'Microgrid Control'],
    highlights: [
      'Prevents local utility grid overload while stabilizing microgrid operation',
      'Handles solar power variability with coordinated bidirectional power flow',
    ],
    isTemplateSlot: false,
  },
  {
    id: 'upcoming-fullstack-project',
    title: 'NextWave Full-Stack Project (Slot 4 — In Progress)',
    category: 'Upcoming Build',
    date: 'In Progress',
    coverImage: '/projects/upcoming-project-cover.jpg',
    description:
      'Reserved slot for your 4th portfolio project (such as a Python + SQL + React full-stack app). Replace this entry in src/data/portfolioData.js and src/config/portfolioConfig.js once built and deployed.',
    techStack: ['React.js', 'Python', 'SQL', 'REST API'],
    highlights: [
      'Revealed via the View More toggle to satisfy the 4-to-5 project portfolio structure without fabricating completed work',
    ],
    isTemplateSlot: true,
  },
];

export const CERTIFICATIONS = [
  {
    id: 'nptel-iot',
    title: 'Internet of Things',
    issuer: 'NPTEL',
    date: 'November 2024',
    domain: 'IoT & Embedded Systems',
  },
  {
    id: 'simplilearn-genai',
    title: 'Introduction to Generative AI Studio',
    issuer: 'Simplilearn',
    date: 'August 2025',
    domain: 'Generative AI',
  },
  {
    id: 'nptel-uhv',
    title: 'Advances in UHV Transmission and Distribution',
    issuer: 'NPTEL',
    date: 'September 2025',
    domain: 'Power Systems',
  },
  {
    id: 'hp-life-ai',
    title: 'AI for Beginners',
    issuer: 'HP LIFE',
    date: 'September 2026',
    domain: 'Artificial Intelligence',
  },
];

export const ACHIEVEMENTS = [
  {
    id: 'project-expo',
    title: 'First Prize — EEE Department Project Expo',
    detail: 'Secured 1st Prize for project presentation on Solar-Powered EV Charging and Power Management System.',
    badge: '1st Prize',
  },
  {
    id: 'ap-pgecet',
    title: 'Qualified AP PGECET 2026 — Rank 536',
    detail: 'Achieved state-level rank 536 in the Andhra Pradesh Post Graduate Engineering Common Entrance Test.',
    badge: 'Rank 536',
  },
  {
    id: 'ap-eapcet',
    title: 'Qualified AP EAPCET',
    detail: 'Qualified the Andhra Pradesh Engineering, Agriculture and Pharmacy Common Entrance Test.',
    badge: 'Qualified',
  },
];
