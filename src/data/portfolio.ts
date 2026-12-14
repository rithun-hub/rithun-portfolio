export interface SkillCategory {
  id: string;
  category: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  duration: string;
  period: string;
  certificateUrl: string;
  certificateLabel: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  name: string;
  category: string;
  description: string;
  technologies?: string[];
  liveUrl: string;
  screenshots: {
    src: string;
    alt: string;
    caption: string;
  }[];
  layout: 'split-right' | 'panoramic' | 'split-left' | 'featured-top' | 'staggered';
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  role: string;
  period: string;
  issuedDate: string;
  pdfUrl: string;
  filename: string;
}

export const PROFILE = {
  name: 'RITHUN SAKTHIVEL',
  shortName: 'Rithun Sakthivel',
  initials: 'RS',
  role: 'FULL STACK DEVELOPER',
  location: 'Coimbatore, Tamil Nadu, India',
  heroStatement:
    'I build thoughtful digital experiences, modern web applications, and products that solve real-world problems.',
  aboutParagraph:
    'I am a Full Stack Developer and B.Tech Information Technology student who enjoys building practical digital products and exploring modern web technologies. I work across frontend and backend development, with an interest in real-time applications, responsive interfaces, and user-focused software.',
  portraitUrl: '/assets/profile/rithun-portrait.jpg',
  portraitAlt: 'Portrait of Rithun Sakthivel, Full Stack Developer',
  resumeUrl: '/assets/resume/Rithun_Sakthivel_Resume.pdf',
  resumeFilename: 'Rithun_Sakthivel_Resume.pdf',
  contact: {
    email: 'rithunsakthivel2@gmail.com',
    github: 'https://github.com/rithun-hub',
    githubHandle: 'github.com/rithun-hub',
    linkedin: 'https://www.linkedin.com/in/rithun-sakthivel',
    linkedinHandle: 'linkedin.com/in/rithun-sakthivel',
  },
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    category: 'Programming Languages',
    items: ['Java', 'JavaScript', 'TypeScript', 'Python', 'SQL'],
  },
  {
    id: 'frontend',
    category: 'Frontend Development',
    items: ['HTML5', 'CSS3', 'React', 'Responsive Web Design'],
  },
  {
    id: 'backend',
    category: 'Backend Development',
    items: ['Node.js', 'Express.js', 'REST APIs', 'EJS'],
  },
  {
    id: 'realtime',
    category: 'Real-Time Technologies',
    items: ['WebRTC', 'Socket.IO'],
  },
  {
    id: 'databases',
    category: 'Databases',
    items: ['PostgreSQL', 'MongoDB'],
  },
  {
    id: 'security',
    category: 'Authentication and Security',
    items: ['JWT', 'Refresh Tokens', 'Role-Based Access Control'],
  },
  {
    id: 'tools',
    category: 'Development Tools',
    items: ['Git', 'GitHub', 'Visual Studio Code', 'Postman', 'Vercel'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'elevance-skills',
    company: 'ELEVANCE SKILLS',
    position: 'Full Stack Developer Intern',
    duration: '3 months',
    period: 'August 9 – November 9, 2026',
    certificateUrl: '/assets/certificates/elevance-skills-certificate.pdf',
    certificateLabel: 'Elevance Skills Experience Letter',
  },
  {
    id: 'infospark-technologies',
    company: 'INFOSPARK TECHNOLOGIES',
    position: 'Full Stack Developer Intern',
    duration: 'Approximately 1 month',
    period: 'May 18 – June 10, 2026',
    certificateUrl: '/assets/certificates/infospark-technologies-certificate.pdf',
    certificateLabel: 'Infospark Technologies Certificate',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'live',
    number: '01',
    name: 'LIVE',
    category: 'Video Streaming & Real-Time Communication Platform',
    description:
      'A full-stack platform built for video management, online meetings, and real-time communication. It includes user authentication, meeting functionality, video management, and administrative controls.',
    technologies: [
      'React',
      'TypeScript',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'WebRTC',
      'Socket.IO',
    ],
    liveUrl: 'https://live-omega-one.vercel.app/',
    layout: 'split-right',
    screenshots: [
      {
        src: '/assets/projects/live/live-1.png',
        alt: 'LIVE platform home dashboard showing featured stream and meeting controls',
        caption: 'Platform Dashboard & Broadcast Discovery',
      },
      {
        src: '/assets/projects/live/live-2.png',
        alt: 'LIVE platform interface view two',
        caption: 'Live Communication & Meeting Interface',
      },
      {
        src: '/assets/projects/live/live-3.png',
        alt: 'LIVE platform interface view three',
        caption: 'Video Management & Administration',
      },
    ],
  },
  {
    id: 'unlimited',
    number: '02',
    name: 'UNLIMITED',
    category: 'Large File Sharing Platform',
    description:
      'A cross-device file-sharing platform designed for transferring large files while preserving original file quality. It includes private rooms, messaging, and convenient file transfers.',
    liveUrl: 'https://unlimited-ten-gilt.vercel.app/',
    layout: 'panoramic',
    screenshots: [
      {
        src: '/assets/projects/unlimited/unlimited-1.png',
        alt: 'UNLIMITED file sharing dashboard with nearby share, global P2P, and private rooms',
        caption: 'Cross-Device Transfer Hub & Live Queue',
      },
      {
        src: '/assets/projects/unlimited/unlimited-2.png',
        alt: 'UNLIMITED file sharing interface view two',
        caption: 'Private Rooms & Direct File Transfer',
      },
      {
        src: '/assets/projects/unlimited/unlimited-3.png',
        alt: 'UNLIMITED file sharing interface view three',
        caption: 'Messaging & Room Management',
      },
    ],
  },
  {
    id: 'daddys-home',
    number: '03',
    name: "DADDY'S HOME",
    category: 'Home Design Platform',
    description:
      'A luxury home design platform showcasing premium interior, exterior, and garden design ideas. It includes interactive 3D visualizations and the ability to upload home photographs for personalized design recommendations.',
    liveUrl: 'https://daddy-s-home.vercel.app/',
    layout: 'split-left',
    screenshots: [
      {
        src: '/assets/projects/daddys-home/daddys-home-1.png',
        alt: "DADDY'S HOME luxury architecture landing view",
        caption: 'Architectural Showcase & Editorial Hero',
      },
      {
        src: '/assets/projects/daddys-home/daddys-home-2.png',
        alt: "DADDY'S HOME interface view two",
        caption: 'Curated Interior & Exterior Concepts',
      },
      {
        src: '/assets/projects/daddys-home/daddys-home-3.png',
        alt: "DADDY'S HOME interface view three",
        caption: '3D Experience & Personalized Design Flow',
      },
    ],
  },
  {
    id: 'assess',
    number: '04',
    name: 'ASSESS',
    category: 'Online Examination Platform',
    description:
      'An online examination platform designed with secure authentication, AI-assisted proctoring, live monitoring, analytics, and role-based administration.',
    liveUrl: 'https://assess-delta.vercel.app/',
    layout: 'featured-top',
    screenshots: [
      {
        src: '/assets/projects/assess/assess-1.png',
        alt: 'ASSESS secure digital assessment platform role gateway',
        caption: 'Role-Based Assessment Gateway',
      },
      {
        src: '/assets/projects/assess/assess-2.png',
        alt: 'ASSESS examination interface view two',
        caption: 'Proctoring & Live Monitoring Workspace',
      },
      {
        src: '/assets/projects/assess/assess-3.png',
        alt: 'ASSESS examination interface view three',
        caption: 'Institutional Telemetry & Analytics',
      },
    ],
  },
  {
    id: 'foundly',
    number: '05',
    name: 'FOUNDLY',
    category: 'Lost & Found Platform',
    description:
      'A community-driven Lost & Found platform where verified members can post, discover, claim, and return lost belongings through ownership verification.',
    liveUrl: 'https://foundly-mu.vercel.app/',
    layout: 'staggered',
    screenshots: [
      {
        src: '/assets/projects/foundly/foundly-1.png',
        alt: 'FOUNDLY community lost and found district feed',
        caption: 'District Feed & Item Discovery',
      },
      {
        src: '/assets/projects/foundly/foundly-2.png',
        alt: 'FOUNDLY interface view two',
        caption: 'Reporting & Item Filtering',
      },
      {
        src: '/assets/projects/foundly/foundly-3.png',
        alt: 'FOUNDLY interface view three',
        caption: 'Ownership Verification & Claims',
      },
      {
        src: '/assets/projects/foundly/foundly-4.png',
        alt: 'FOUNDLY interface view four',
        caption: 'Private Messaging & Return Coordination',
      },
    ],
  },
];

export const EDUCATION = {
  institution: 'HINDUSTHAN COLLEGE OF ENGINEERING AND TECHNOLOGY',
  degree: 'B.Tech — Information Technology',
  period: '2024–2028',
  status: 'Third Year',
  location: 'Coimbatore, Tamil Nadu, India',
};

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'cert-elevance',
    title: 'Full Stack Web Development — Experience Letter',
    issuer: 'Elevance Skills',
    role: 'Full Stack Web Development Intern',
    period: 'August 9, 2026 – November 9, 2026',
    issuedDate: 'December 6, 2026',
    pdfUrl: '/assets/certificates/elevance-skills-certificate.pdf',
    filename: 'ElevanceSkills-Full-Stack-Web-Development-Experience-Letter.pdf',
  },
  {
    id: 'cert-infospark',
    title: 'Professional Virtual Internship Certificate',
    issuer: 'Infospark Technologies',
    role: 'Full Stack Development Intern',
    period: '18 May 2026 – 10 June 2026',
    issuedDate: 'June 10, 2026',
    pdfUrl: '/assets/certificates/infospark-technologies-certificate.pdf',
    filename: 'Infospark-Technologies-Internship-Certificate.pdf',
  },
];
