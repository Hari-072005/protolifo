export interface StatItem {
  value: string;
  label: string;
  detail: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName: 'code' | 'layout' | 'server' | 'cloud' | 'database' | 'wrench';
  accent: 'cyan' | 'blue' | 'purple';
  skills: {
    name: string;
    tag?: string;
  }[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  duration: string;
  type: string;
  location: string;
  responsibilities: string[];
  tags: string[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  subtitle?: string;
  category: string;
  description: string;
  features: string[];
  techStack: string[];
  image: string;
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  fullWidth?: boolean;
}

export interface EducationItem {
  id: string;
  degree: string;
  specialization: string;
  institution: string;
  period: string;
  cgpa: string;
  status: string;
}

export const PROFILE = {
  initials: 'HHN',
  name: 'Munnangi Hari Hara Nadh',
  greeting: "HELLO, I'M",
  title: 'Software Developer | DevOps Engineer | Cloud Enthusiast',
  availability: 'Open to Opportunities',
  heroDescription:
    'Building scalable applications, automating infrastructure, and transforming ideas into reliable software solutions. Passionate about cloud-native technologies, backend engineering, and modern DevOps practices.',
  // Place your real portrait photo at public/images/profile.jpg (or .png / .webp)
  profileImages: [
    '/images/profile.jpg',
    '/images/profile.jpeg',
    '/images/profile.png',
    '/images/profile.webp',
  ],
  // Place your PDF resume at public/resume.pdf for one-click direct download
  resumePdfPath: '/resume.pdf',
  location: 'Andhra Pradesh, India',
  email: 'munnangihariharanadh@gmail.com',
  phone: '+91-6304938125',
  socials: {
    github: 'https://github.com/Hari-072005',
    linkedin: 'https://www.linkedin.com/in/munnangihariharanadh/',
    linkedinIsPlaceholder: false,
  },
};

export const FLOATING_TECH_BADGES = [
  { label: 'React.js', tone: 'cyan' as const },
  { label: 'Java', tone: 'blue' as const },
  { label: 'Docker', tone: 'cyan' as const },
  { label: 'Kubernetes', tone: 'purple' as const },
  { label: 'AWS', tone: 'blue' as const },
  { label: 'Jenkins', tone: 'purple' as const },
  { label: 'GitHub Actions', tone: 'cyan' as const },
];

export const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Certifications', href: '#certifications', id: 'certifications' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const ABOUT_PARAGRAPHS = [
  "I'm a Computer Science and Engineering student specializing in DevOps at KL University, with a strong foundation in software development, cloud technologies, system administration, and automation.",
  'I enjoy developing full-stack applications, designing RESTful APIs, working with databases, and implementing CI/CD pipelines.',
  'My interests include Cloud Native development, Kubernetes, infrastructure automation, distributed systems, and building scalable and reliable applications.',
  "I'm continuously learning new technologies and looking forward to contributing to innovative engineering teams.",
];

export const ABOUT_STATS: StatItem[] = [
  {
    value: '9.3',
    label: "CGPA – Bachelor's Degree",
    detail: 'CSE (DevOps) · KL University',
  },
  {
    value: '9.8',
    label: 'CGPA – Diploma',
    detail: 'Computer Engineering',
  },
  {
    value: '150+',
    label: 'Coding Problems Solved',
    detail: 'HackerRank, CodeChef, LeetCode & GFG',
  },
  {
    value: '6 Months',
    label: 'Industry Internship',
    detail: 'System Administrator · Efftronics',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core algorithmic & system foundations',
    iconName: 'code',
    accent: 'cyan',
    skills: [
      { name: 'Java', tag: 'OOP / Backend' },
      { name: 'JavaScript', tag: 'ES6+' },
      { name: 'C', tag: 'Systems' },
      { name: 'Python', tag: 'Scripting' },
      { name: 'SQL', tag: 'Querying' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Responsive & interactive interfaces',
    iconName: 'layout',
    accent: 'blue',
    skills: [
      { name: 'React.js', tag: 'SPA / Hooks' },
      { name: 'HTML5', tag: 'Semantic' },
      { name: 'CSS3', tag: 'Modern Layout' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    subtitle: 'APIs, services & data access layers',
    iconName: 'server',
    accent: 'purple',
    skills: [
      { name: 'Node.js', tag: 'Runtime' },
      { name: 'Express.js', tag: 'Web Framework' },
      { name: 'REST APIs', tag: 'Architecture' },
      { name: 'JDBC', tag: 'Java DB' },
    ],
  },
  {
    id: 'cloud-devops',
    title: 'Cloud & DevOps',
    subtitle: 'Automation, containers & delivery pipelines',
    iconName: 'cloud',
    accent: 'cyan',
    skills: [
      { name: 'Docker', tag: 'Containers' },
      { name: 'Kubernetes', tag: 'Orchestration' },
      { name: 'AWS', tag: 'Cloud' },
      { name: 'Linux', tag: 'OS / Shell' },
      { name: 'Git', tag: 'VCS' },
      { name: 'GitHub Actions', tag: 'Automation' },
      { name: 'CI/CD', tag: 'Pipelines' },
      { name: 'Infrastructure as Code', tag: 'IaC' },
      { name: 'Microservices', tag: 'Distributed' },
      { name: 'Containerization', tag: 'Runtime' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Relational & document persistence',
    iconName: 'database',
    accent: 'blue',
    skills: [
      { name: 'MySQL', tag: 'Relational' },
      { name: 'MongoDB', tag: 'NoSQL' },
    ],
  },
  {
    id: 'testing-tools',
    title: 'Testing & Tools',
    subtitle: 'Quality verification & daily workflow',
    iconName: 'wrench',
    accent: 'purple',
    skills: [
      { name: 'JUnit', tag: 'Unit Testing' },
      { name: 'Postman', tag: 'API Testing' },
      { name: 'VS Code', tag: 'IDE' },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'efftronics',
    company: 'Efftronics Private Limited',
    role: 'System Administrator Intern',
    duration: 'June 2023 – December 2023',
    type: '6 Months · Industry Internship',
    location: 'India',
    responsibilities: [
      'Supported enterprise system administration and IT operations.',
      'Installed, configured, and maintained operating systems and software applications.',
      'Managed security tools and antivirus configurations.',
      'Diagnosed hardware, software, and network-related issues.',
      'Assisted with system monitoring, preventive maintenance, and performance troubleshooting.',
    ],
    tags: [
      'System Administration',
      'OS Configuration',
      'Network Troubleshooting',
      'Security & Antivirus',
      'System Monitoring',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'cdgs',
    number: '01',
    title: 'Continuous Documentation Generation System (CDGS)',
    shortTitle: 'CDGS Documentation System',
    category: 'Full-Stack Development | AI | Software Engineering',
    description:
      'A web-based platform that automates technical documentation generation by analyzing GitHub repositories. It uses code parsing, dependency analysis, AI-assisted documentation generation, and diagram generation to produce structured technical documentation.',
    features: [
      'GitHub repository integration.',
      'Automated source-code analysis.',
      'Tree-sitter-based code parsing.',
      'Dependency analysis.',
      'AI-assisted documentation generation.',
      'Mermaid architecture diagrams.',
      'PDF and DOCX export.',
    ],
    techStack: [
      'React',
      'TypeScript',
      'Node.js',
      'Express.js',
      'Supabase',
      'PostgreSQL',
      'GitHub API',
    ],
    image: '/images/projects/cdgs-preview.jpg',
    githubUrl: 'https://github.com/Hari-072005/CDGS-Documentation-System.git',
    liveUrl: 'https://cdgs.netlify.app/',
    featured: true,
    fullWidth: true,
  },
  {
    id: 'ravi-auto',
    number: '02',
    title: 'Ravi Auto Enterprises',
    shortTitle: 'Ravi Auto Enterprises',
    subtitle: 'Spare Parts Booking Website',
    category: 'Full-Stack Web Development',
    description:
      'A web-based spare parts booking platform designed to help customers explore automotive spare parts and conveniently submit booking requests.',
    features: [
      'Vehicle category catalog (Lorry, Tractor, JCB, Generator, Harvester, Car).',
      'Search & OEM part-number lookup across 27+ parts and 18+ brands.',
      'Interactive multi-part booking & enquiry submission workflow.',
      'Automatic GPS location reverse-geocoding via OpenStreetMap.',
      'Automated EmailJS booking request dispatch.',
      'Interactive 3D tilt cards and Framer Motion transitions.',
    ],
    techStack: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Framer Motion',
      'EmailJS',
      'Lucide React',
    ],
    image: '/images/projects/ravi-auto-preview.jpg',
    githubUrl: 'https://github.com/Hari-072005/Ravi-Auto-Enterprises-New',
    liveUrl: 'https://ravi-auto-enterprises-new.vercel.app/',
  },
  {
    id: 'hms',
    number: '03',
    title: 'Hospital Management System',
    shortTitle: 'Hospital Management System',
    category: 'Healthcare Application Development',
    description:
      'A full-stack healthcare management application streamlining multi-role clinical workflows across admins, doctors, and patients—from appointment scheduling and live queues to prescriptions, lab test reports, and billing.',
    features: [
      'Dedicated role-based portals for Admin, Doctor, and Patient workflows.',
      'Doctor directory, appointment scheduling & live patient queue tracking.',
      'Digital prescription creation & diagnostic test report management.',
      'Patient health test booking & payment management modules.',
      'JWT authentication with bcryptjs password hashing & MySQL persistence.',
      'PDF report generation via jsPDF and jsPDF-AutoTable.',
    ],
    techStack: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MySQL',
      'JWT',
      'Firebase',
      'jsPDF',
    ],
    image: '/images/projects/hms-preview.jpg',
    githubUrl: 'https://github.com/Hari-072005/Hospital-Management-System',
  },
  {
    id: 'qshield',
    number: '04',
    title: 'QShield',
    shortTitle: 'QShield Security & Risk',
    subtitle: 'Autonomous Parametric Income Protection & Risk Intelligence',
    category: 'Software Engineering / Security',
    description:
      'An autonomous, AI-driven parametric insurance and risk-intelligence platform for gig delivery partners, combining real-time environmental telemetry, ML fraud detection, and automated payout triggers.',
    features: [
      'Zero-touch parametric disruption detection & automated payout triggers.',
      'ML velocity & geo-hopping fraud detection (Random Forest & Gradient Boosting).',
      'Dynamic AI premium pricing with Explainable AI (XAI) risk transparency.',
      'Situational Telemetry HUD with Leaflet maps & Chart.js analytics.',
      'Admin Command Center & Scenario Manager for crisis simulation.',
      'Automated node-cron risk polling & PostgreSQL audit trail.',
    ],
    techStack: [
      'React',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Python',
      'FastAPI',
      'Leaflet',
      'Chart.js',
      'JWT',
    ],
    image: '/images/projects/qshield-preview.jpg',
    githubUrl: 'https://github.com/Hari-072005/qsheild_Dev-Trails',
    liveUrl: 'https://q-shield.vercel.app/',
  },
  {
    id: 'tcms',
    number: '05',
    title: 'Test Case Management System',
    shortTitle: 'Test Case Management',
    category: 'Full-Stack Development',
    description:
      'A full-stack application for managing projects, test suites, test cases, execution tracking, authentication, and reporting.',
    features: [
      'Project and test suite management.',
      'Test case creation and execution tracking.',
      'Authentication and role-based workflows.',
      'Real-time updates and integrated code editor.',
      'RESTful API integration.',
      'Database-driven reporting.',
    ],
    techStack: ['React.js', 'Node.js', 'Express.js', 'SQL'],
    image: '/images/projects/tcms-preview.jpg',
    githubUrl: 'https://github.com/Hari-072005/test-case-management-system',
  },
  {
    id: 'movie-booking',
    number: '06',
    title: 'Movie Ticket Booking System',
    shortTitle: 'Movie Ticket Booking',
    category: 'Java Application Development',
    description:
      'Developed a Java-based movie ticket booking application with movie selection, scheduling, seat selection, and reservation functionality.',
    features: [
      'User authentication.',
      'Movie scheduling.',
      'Seat availability management.',
      'Ticket booking.',
      'Database persistence.',
    ],
    techStack: ['Java Swing', 'JDBC', 'MySQL'],
    image: '/images/projects/movie-booking-preview.jpg',
    githubUrl: 'https://github.com/Hari-072005/movie_booking-using-java',
    fullWidth: true,
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech',
    degree: 'Bachelor of Technology',
    specialization: 'Computer Science and Engineering (DevOps)',
    institution: 'KL University',
    period: '2024 – 2027',
    cgpa: '9.3',
    status: 'Final-Year Undergraduate',
  },
  {
    id: 'diploma',
    degree: 'Diploma',
    specialization: 'Computer Engineering',
    institution: 'A.A.N.M & V.V.R.S.R Polytechnic College',
    period: '2021 – 2024',
    cgpa: '9.8',
    status: 'Completed with Distinction',
  },
  {
    id: 'tenth',
    degree: '10th – CBSE',
    specialization: 'Secondary School Education (CBSE)',
    institution: 'USHODAYA ENGLISH MEDIUM SCHOOL CHETANA, GUNTUR',
    period: '2021',
    cgpa: '7.4',
    status: 'Completed',
  },
];

export const CERTIFICATION = {
  title: 'Microsoft Certified: Azure Fundamentals (AZ-900)',
  issuer: 'Microsoft',
  credentialCode: 'AZ-900',
  description:
    'Validated foundational knowledge of cloud concepts, core Azure services, security, privacy, compliance, pricing, and cloud governance.',
  // Replace with your real certificate image at public/images/az900-certificate.png
  certificateImage: '/images/az900-certificate.png',
};

export const ACHIEVEMENTS: string[] = [
  'Solved 150+ coding problems across HackerRank, CodeChef, LeetCode, and GeeksforGeeks.',
  'Participated in technical hackathons involving software development and problem-solving.',
  'Hands-on experience in full-stack development, DevOps tools, and cloud technologies.',
];
