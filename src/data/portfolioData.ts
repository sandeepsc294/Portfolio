import type {
  CertificationItem,
  EducationItem,
  NavItem,
  Project,
  SkillCategory,
  SocialLinks,
} from '../types/portfolio';

export const PERSONAL_INFO = {
  fullName: 'Sandeep S Chinnagudi',
  shortMark: 'Sandeep S C',
  monogram: 'SC',
  availabilityLabel: 'Open to Internships & Collaborations',
  headline: 'Building Intelligent Digital Experiences.',
  introduction:
    "I'm a Computer Applications student passionate about software development, Python programming, Artificial Intelligence, and Generative AI. I enjoy building practical digital solutions and exploring technologies that solve real-world problems.",
  educationShort: 'Bachelor of Computer Applications (BCA)',
  educationDuration: '2024–2027',
  cgpa: '6.0',
  roleTitles: [
    'Python Developer',
    'AI / Generative AI Developer',
    'Software Developer',
    'Full Stack Developer',
  ],
  careerInterests: [
    'Generative AI Engineering',
    'Python Development',
    'Full Stack Development',
    'Artificial Intelligence',
    'LLMs',
    'AI Agents',
    'RAG',
    'Chatbot Development',
  ],
  /**
   * Original professional studio portrait (black blazer + white T-shirt)
   * stored in public/assets/sandeep-portrait.jpg.
   */
  profileImagePath: '/assets/sandeep-portrait.jpg' as string | null,
  /**
   * Drop your real PDF resume at /public/resume.pdf.
   * The Resume section checks this path gracefully before downloading.
   */
  resumePdfPath: '/resume.pdf',
};

/**
 * Verified social profile links.
 */
export const SOCIAL_LINKS: SocialLinks = {
  email: 'sandeepchinnagudi130@gmail.com',
  phone: '+91 77603 77387',
  phoneHref: 'tel:+917760377387',
  githubUrl: 'https://github.com/sandeepsc294',
  linkedinUrl: 'https://www.linkedin.com/in/sandeep-s-c-23aa9a30b',
};

/**
 * Direct Gmail compose URL so clicking the email opens a compose window reliably
 * even in browsers without a configured desktop mail app or inside preview iframes.
 */
export function getEmailComposeUrl(subject?: string, body?: string): string {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: SOCIAL_LINKS.email,
  });
  if (subject) params.set('su', subject);
  if (body) params.set('body', body);
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_PILLARS = [
  {
    index: '01',
    title: 'Education Background',
    body: 'Pursuing Bachelor of Computer Applications (2024–2027), building a foundation in programming, databases, and software engineering.',
  },
  {
    index: '02',
    title: 'Development Focus',
    body: 'Working with Python, FastAPI, PostgreSQL, React, TypeScript, HTML, CSS, and JavaScript.',
  },
  {
    index: '03',
    title: 'AI & Innovation',
    body: 'Exploring Generative AI, LLMs, prompt engineering, RAG systems, AI agents, and intelligent application development.',
  },
  {
    index: '04',
    title: 'Career Direction',
    body: 'Aspiring to become a Generative AI Engineer, building intelligent, scalable, and meaningful applications through continuous learning and practical development.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    index: '01',
    title: 'Programming Languages',
    description: 'Core languages used for scripting, backend logic, and interactive web applications.',
    items: ['Python', 'JavaScript', 'TypeScript'],
    emphasis: 'core',
  },
  {
    id: 'ai',
    index: '02',
    title: 'AI & Generative AI',
    description: 'Technical focus areas and active learning interests around intelligent software.',
    items: [
      'Artificial Intelligence',
      'Generative AI',
      'Large Language Models (LLMs)',
      'Prompt Engineering',
      'RAG',
      'AI Agents',
    ],
    emphasis: 'learning',
  },
  {
    id: 'frontend',
    index: '03',
    title: 'Frontend Development',
    description: 'Building clean, responsive user interfaces and accessible component layouts.',
    items: ['HTML', 'CSS', 'React', 'Tailwind CSS'],
    emphasis: 'core',
  },
  {
    id: 'backend',
    index: '04',
    title: 'Backend & APIs',
    description: 'Designing structured server routes, data validation, and service integrations.',
    items: ['FastAPI', 'REST APIs', 'API Integration'],
    emphasis: 'core',
  },
  {
    id: 'database',
    index: '05',
    title: 'Database Systems',
    description: 'Modeling relational schemas and exploring vector storage for AI applications.',
    items: ['SQL', 'PostgreSQL', 'Vector Databases'],
    emphasis: 'core',
  },
  {
    id: 'tools',
    index: '06',
    title: 'Developer Tools',
    description: 'Everyday environment for coding, version control, API testing, and containers.',
    items: ['VS Code', 'Git', 'GitHub', 'Postman', 'Docker'],
    emphasis: 'core',
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'sambhrama',
    index: '01',
    name: 'Sambhrama',
    category: 'Personal Project',
    summary:
      'An intelligent event booking platform connecting customers, vendors, and organizers through a role-based architecture.',
    description:
      'Sambhrama is a personal project connecting customers, vendors, and organizers through a role-based event booking architecture. It covers customer and vendor management, end-to-end event booking and lifecycle handling, and Generative AI features including an AI-powered chatbot, intelligent event recommendations, and an AI vendor assistant. Razorpay payment integration is currently in planning and under development.',
    technologies: ['Python', 'FastAPI', 'PostgreSQL', 'HTML', 'CSS', 'JavaScript'],
    aiFocus: ['Generative AI', 'LLM Integration', 'AI Agents'],
    keyAreas: [
      'Customer and vendor management',
      'Event booking and lifecycle management',
      'AI-powered chatbot',
      'Intelligent event recommendations',
      'AI vendor assistant',
    ],
    featureBreakdown: [
      {
        label: 'Customer & Vendor Management',
        scope: 'Core Area',
        detail: 'Separates customer, vendor, and organizer responsibilities across role-based endpoints and relational records.',
      },
      {
        label: 'Event Booking & Lifecycle Management',
        scope: 'Core Area',
        detail: 'Covers event booking creation, vendor coordination, and structured status transitions.',
      },
      {
        label: 'AI Chatbot, Recommendations & Vendor Assistant',
        scope: 'Core Area',
        detail: 'Integrates Generative AI, LLMs, and AI agent workflows to assist customers and vendors.',
      },
      {
        label: 'Razorpay Payment Integration',
        scope: 'Planned Feature',
        detail: 'Currently under development and planning.',
      },
    ],
    statusNote: 'Razorpay payment integration is under development and planning.',
    githubUrl: null,
    liveDemoUrl: null,
    accent: 'purple',
  },
  {
    id: 'freshlot',
    index: '02',
    name: 'FreshLot',
    category: 'Personal Project',
    summary:
      'A farmer-focused marketplace designed to improve perishable produce management through cold storage, shelf-life tracking, traceability, and intelligent AI assistance.',
    description:
      'FreshLot is a personal project focused on helping farmers and buyers manage perishable agricultural produce transparently. It brings together farmer and buyer applications, cold storage management, produce shelf-life tracking, product traceability, and an AI-powered listing assistant driven by Generative AI and LLM integration.',
    technologies: ['React', 'Python', 'FastAPI', 'PostgreSQL'],
    aiFocus: ['Generative AI', 'LLM Integration', 'Intelligent Recommendations'],
    keyAreas: [
      'Farmer and buyer applications',
      'Cold storage management',
      'Produce shelf-life tracking',
      'Product traceability',
      'AI-powered listing assistant',
    ],
    featureBreakdown: [
      {
        label: 'Farmer & Buyer Applications',
        scope: 'Core Area',
        detail: 'Dedicated workflows for listing produce batches and browsing available perishable lots.',
      },
      {
        label: 'Cold Storage & Shelf-Life Tracking',
        scope: 'Core Area',
        detail: 'Structured around recording storage conditions and monitoring freshness windows.',
      },
      {
        label: 'Product Traceability',
        scope: 'Core Area',
        detail: 'Connects produce batch records to maintain clear lot origin visibility.',
      },
      {
        label: 'AI-Powered Listing Assistant',
        scope: 'Core Area',
        detail: 'Uses Generative AI, LLM integration, and intelligent recommendations to simplify produce listings.',
      },
    ],
    githubUrl: null,
    liveDemoUrl: null,
    accent: 'cyan',
  },
  {
    id: 'prooflyx',
    index: '03',
    name: 'ProoflyX',
    category: 'College Group Project',
    tagline: 'Verify Trust. Detect Fraud.',
    summary:
      'A document-analysis and fraud-detection application designed to support document verification and administrative review.',
    description:
      'ProoflyX is a collaborative college group project built for document analysis, OCR text extraction, and fraud detection. It combines a user-facing interface for submitting documents with an administrative review system and intelligent verification workflows powered by OpenCV, Tesseract OCR, and machine learning.',
    technologies: [
      'React.js',
      'Python',
      'FastAPI',
      'PostgreSQL',
      'OpenCV',
      'Tesseract OCR',
      'Git',
      'GitHub',
    ],
    aiFocus: ['Document Analysis', 'OCR', 'Fraud Detection', 'Machine Learning'],
    keyAreas: [
      'Document analysis',
      'Fraud detection',
      'User-facing interface',
      'Administrative review system',
      'Intelligent document verification',
    ],
    featureBreakdown: [
      {
        label: 'Document Analysis & OCR',
        scope: 'Core Area',
        detail: 'Extracts and inspects document content using OpenCV and Tesseract OCR.',
      },
      {
        label: 'Fraud Detection',
        scope: 'Core Area',
        detail: 'Applies machine learning and verification checks to flag potential anomalies.',
      },
      {
        label: 'User-Facing Interface',
        scope: 'Core Area',
        detail: 'Entry point for users to upload documents and review verification results.',
      },
      {
        label: 'Administrative Review System',
        scope: 'Core Area',
        detail: 'Provides administrative oversight and intelligent document verification workflows.',
      },
    ],
    githubUrl: null,
    liveDemoUrl: null,
    accent: 'mixed',
  },
];

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    id: 'bca',
    degree: 'Bachelor of Computer Applications (BCA)',
    duration: '2024–2027',
    scoreLabel: 'Current CGPA',
    scoreValue: '6.0',
    summary:
      'Undergraduate program building core foundations in computer programming, web development, database management, and software engineering concepts.',
    focusAreas: [
      'Python & Programming Fundamentals',
      'Web Technologies & Full Stack Concepts',
      'Relational Databases & SQL',
      'Software Design & Academic Group Projects',
    ],
  },
  {
    id: 'puc',
    degree: 'PUC – Science',
    duration: '2022–2024',
    scoreLabel: 'Percentage',
    scoreValue: '73.17%',
  },
  {
    id: 'sslc',
    degree: 'SSLC (10th)',
    duration: '2021–2022',
    scoreLabel: 'Percentage',
    scoreValue: '81.12%',
  },
];

/**
 * Add verified certifications here as they are earned.
 * Kept intentionally empty so no certificates are ever fabricated.
 */
export const CERTIFICATIONS: CertificationItem[] = [];
