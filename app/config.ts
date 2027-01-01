// Portfolio content transcribed and summarized from Isabel Antony's resume.
// Contact details are centralized here; no phone number or public resume is included.
export const ME = {
  firstName: 'Isabel',
  lastName: 'Antony',
  role: 'Computer Science and Engineering Student at UCLA',
  email: 'isabelantony@ucla.edu',
  github: 'isabelmariaantony',
  linkedin: 'isabelmariaantony',
};

const GITHUB_URL = `https://github.com/${ME.github}`;
const LINKEDIN_URL = `https://linkedin.com/in/${ME.linkedin}`;
const EMAIL_HREF = `mailto:${ME.email}`;
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000');

export const PERSON = {
  firstName: ME.firstName,
  lastName: ME.lastName,
  fullName: `${ME.firstName} ${ME.lastName}`,
  role: ME.role,
};

export const SITE = {
  url: SITE_URL,
  title: `${PERSON.fullName} — ${PERSON.role}`,
  titleSuffix: `| ${PERSON.fullName}`,
  description: 'Portfolio of Isabel Antony, a UCLA Computer Science and Engineering student with work in machine learning, healthcare applications, robotics, and biological modeling.',
};

export const NAV_LINKS = [
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const HERO = {
  greeting: "Hi, I'm",
  bio: "I'm a Computer Science and Engineering student at UCLA. My work spans applied machine learning, autonomous robotics, cloud architecture, and software development. I've authored peer-reviewed research, presented at SPIE Optics + Photonics, and developed AI-powered healthcare applications.",
  ctas: [
    { label: 'View my projects →', href: '#projects', primary: true },
    { label: 'Get in touch', href: '#contact', primary: false },
  ],
};

export interface EducationEntry {
  school: string;
  degree: string;
  graduation: string;
  courses: string[];
}
export const EDUCATION: EducationEntry[] = [{
  school: 'University of California, Los Angeles',
  degree: 'B.S. Computer Science and Engineering',
  graduation: 'June 2029',
  courses: ['Multivariable Calculus (MATH 32B)', 'Introduction to Computer Science I (COM SCI 31)'],
}];

export const HIGH_SCHOOL_ACHIEVEMENTS = [
  'High school GPA: 4.71 weighted / 4.0 unweighted',
  'SAT: 1510',
];


export const TECHNICAL_SKILLS = [
  {
    label: 'Languages',
    items: ['Python', 'C++', 'Java', 'TypeScript', 'JavaScript', 'MATLAB', 'R', 'HTML/CSS'],
  },
  {
    label: 'ML / Data',
    items: ['TensorFlow', 'scikit-learn', 'pandas', 'NumPy', 'FAISS', 'Amazon SageMaker'],
  },
  {
    label: 'Cloud / Backend',
    items: ['AWS Lambda', 'Amazon S3', 'API Gateway', 'Amazon Bedrock', 'REST APIs', 'SQLite'],
  },
  {
    label: 'Web Development',
    items: ['Svelte', 'Streamlit'],
  },
  {
    label: 'Tools',
    items: ['Git/GitHub', 'Figma', 'VS Code'],
  },
];

export const HONORS = [
  { name: 'SPIE Optics + Photonics — International Speaker & Published Author', year: '2025' },
  { name: 'National Merit $2,500 Scholarship Winner', year: '2026' },
  { name: 'NCWIT Aspirations in Computing — Honorable Mention', year: '2025' },
  { name: 'FIRST Tech Challenge — 1st Place Inspire, 2× Connect, Innovate', year: '2024' },
  { name: 'ASEI Emerging Technology Award', year: '2024' },
];

export interface PortfolioLink { label: string; href: string }
export interface ExperienceEntry {
  company: string;
  role: string;
  location?: string;
  date: string;
  bullets: string[];
  tech: string[];
  links?: PortfolioLink[];
}
export const EXPERIENCE: ExperienceEntry[] = [
  
  {
    company: 'OpenBK — DataRes Consulting at UCLA',
    role: 'Data Science Consultant',
    date: '2026–Present',
    bullets: [
      'Conduct technical research and comparative analysis of AI-assisted grading platforms to inform modeling approaches for a confidential client.',
      'Developed an NLP-based regression proof of concept using Amazon SageMaker to explore automated assessment approaches.',
      'Collaborate with a student consulting team and participate in weekly client meetings to evaluate technical requirements and potential solutions.',
    ],
    tech: ['Python', 'NLP', 'Amazon SageMaker', 'Machine Learning'],
  },

  {
    company: 'SPIE Optics + Photonics Conference — Applications of Machine Learning Symposium',
    role: 'Research Speaker & Author',
    location: 'San Diego, CA',
    date: '2025',
    bullets: [
      "Designed and trained convolutional neural networks (CNNs) to investigate early-stage Alzheimer's detection from brain MRI data, combining machine learning with neuroimaging research.",
      'Authored peer-reviewed research accepted into SPIE Proceedings and presented findings at SPIE Optics + Photonics.',
    ],
    tech: ['Convolutional Neural Networks', 'Neuroimaging', 'Machine Learning'],
    links: [
      { label: 'Research paper', href: 'https://www.spiedigitallibrary.org/conference-proceedings-of-spie/13606/1360616/Alzheimers-unveiled--harnessing-deep-neural-networks-to-decode-Alzheimers/10.1117/12.3063388.full' },
      { label: 'Research material 1', href: 'https://drive.google.com/file/d/1FhlVCsK02uXJ6CNch5w4V5JDeJX1DrfV/view?usp=sharing' },
      { label: 'Research material 2', href: 'https://drive.google.com/file/d/1r6kaLoj0qGB37l3aiqu4WmkcJ_3ubfba/view?usp=sharing' },
    ],
  },
  {
    company: 'Team IRIS', role: 'Founder', date: '2025–Present',
    bullets: [
      'Collaborate with Good Samaritan Hospital nurses, patients, and leadership to identify gaps in patient care and translate clinical feedback into actionable product requirements.',
      'Spearhead development and prototyping of Calm Kits, securing hospital support for a planned two-week pilot distributing 500 kits to patients in the ER. The deployment is planned, not completed.',
    ],
    tech: ['Product Requirements', 'Prototyping'],
  },
  {
    company: 'The Stemistry Project', role: 'Tech and Program Director', date: '2023–2025',
    bullets: [
      'Directed a student development team through weekly sprints, code reviews, and issue tracking to launch web-based STEM education resources.',
      'Managed intern recruitment and onboarding, coordinating project assignments and development workflows across the team.',
    ],
    tech: ['Web Development', 'Code Reviews', 'Issue Tracking'],
  },
  {
    company: 'FTC', role: 'Software Lead / Outreach Team', date: '2022–2026',
    bullets: [
      'Engineered a modular Java codebase and custom odometry system for autonomous robot localization and path planning; directed code reviews, debugging, and hardware integration.',
      'Secured sponsorships from SOLIDWORKS, Duolingo Automation, and the 49ers Chevron Foundation; helped expand STEM outreach to approximately 7,000 learners across 44 states and 7 countries.',
    ],
    tech: ['Java', 'Odometry', 'Autonomous Robotics', 'Hardware Integration'],
  },
];

export interface ProjectEntry {
  name: string;
  date: string;
  description: string[];
  tech: string[];
  links: PortfolioLink[];
}
export const PROJECTS: ProjectEntry[] = [
  
  {
    name: 'Bruin Rideshare',
    date: '2026–Present',
    description: [
      'Designed a serverless backend for a UCLA student rideshare platform connecting students traveling to LAX at similar times.',
      'Integrated Amazon Bedrock to extract flight information from ticket screenshots and AeroDataBox to independently verify flight details.',
      'Implemented secure file uploads using presigned S3 URLs and tested validation logic to accommodate flight schedule discrepancies.',
    ],
    tech: ['Python', 'AWS Lambda', 'S3', 'API Gateway', 'Amazon Bedrock'],
    links: [
  {
    label: 'GitHub',
    href: 'https://github.com/isabelmariaantony/BruinRides-Showcase',
  },
],
  },

  {
    name: 'QWER Hacks',
    date: '2026–Present',
    description: [
      'Developed landing and about sections for a UCLA hackathon website using Svelte and TypeScript.',
      'Translated Figma designs into web components, implementing dynamic countdowns and animated visual elements while collaborating with design and development teams through GitHub.',
    ],
    tech: ['Svelte', 'TypeScript', 'CSS', 'Figma', 'Git'],
    links: [
  {
    label: 'GitHub',
    href: 'https://github.com/qwerhacks/main-2026',
  },
],
  },

  {
    name: 'MindSage', date: '2025',
    description: [
      'Developed a dementia-screening application using Streamlit and SQLite to integrate ML-based cognitive assessments into an interactive user interface.',
      'Integrated FAISS for context-aware resource retrieval and the OpenAI API to generate personalized recommendations and follow-up guidance based on assessment results.',
    ],
    tech: ['Streamlit', 'SQLite', 'FAISS', 'OpenAI API'],
    links: [{ label: 'GitHub', href: `${GITHUB_URL}/mindsage` }],
  },
  {
    name: 'PhonoCare', date: '2023–2024',
    description: [
      'Built an end-to-end heart-sound classification platform, engineering 271 wavelet features from PCG recordings across standardized PhysioNet/CinC and CirCor datasets and training MATLAB classifiers.',
      'Optimized model evaluation using cross-validation, confusion matrices, and weighted misclassification costs to address class imbalance, incorporating feedback from a Stanford cardiologist.',
      'Developed prediction and data services connecting the frontend to model inference, labeled-recording storage, and a retraining pipeline. Earned the ASEI Emerging Technology Award.',
    ],
    tech: ['MATLAB', 'Wavelet Features', 'Cross-validation', 'Model Inference'],
    links: [
      { label: 'GitHub: Frontend', href: `${GITHUB_URL}/harmonic_frontend` },
      { label: 'GitHub: Backend', href: `${GITHUB_URL}/harmonic_backend` },
    ],
  },
  {
    name: 'UC Davis Research Internship', date: 'Summer 2025',
    description: [
      'Mathematical Modeling of Biological Systems: used R for biological computation and simulation, implementing FitzHugh–Nagumo equations, half-center oscillators, and the Skinner 4-oscillator model to analyze rhythmic behavior in neural systems.',
      'Designed computational experiments, analyzed model behavior across varying parameters, and presented findings at a UC Davis research symposium.',
    ],
    tech: ['R', 'Biological Modeling', 'Simulation'],
    links: [],
  },
  {
    name: 'Automated Pill Dispenser', date: '2024',
    description: [
      'Developed a medication scheduling and dispensing system integrating a web application, backend service, and Arduino-based hardware.',
      'Built a React interface for managing medication schedules and a Node.js backend for pill-to-compartment associations and scheduled dispensing.',
      'Integrated Arduino firmware with the backend to coordinate automated medication dispensing.',
    ],
    tech: ['React', 'JavaScript', 'Node.js', 'C++', 'Arduino'],
    links: [
      { label: 'GitHub: Frontend', href: `${GITHUB_URL}/pill-scheduler-frontend` },
      { label: 'GitHub: Backend', href: `${GITHUB_URL}/pill-scheduler-backend` },
      { label: 'GitHub: Arduino', href: `${GITHUB_URL}/pill-scheduler-arduino` },
    ],
  },
];


export const SOCIAL_LINKS = [
  { label: 'GitHub', href: GITHUB_URL },
  { label: 'LinkedIn', href: LINKEDIN_URL },
  { label: 'Email', href: EMAIL_HREF },
];
export const CONTACT = {
  email: ME.email,
  blurb: 'Get in touch by email, or connect with me on LinkedIn and GitHub.',
  links: [
    { label: 'Email', href: EMAIL_HREF, display: ME.email },
    { label: 'GitHub', href: GITHUB_URL, display: `github.com/${ME.github}` },
    { label: 'LinkedIn', href: LINKEDIN_URL, display: `linkedin.com/in/${ME.linkedin}` },
  ],
};
export const FOOTER = {
  tagline: 'UCLA Computer Science and Engineering student working in machine learning, healthcare applications, robotics, and biological modeling.',
  columns: [
    { heading: 'Portfolio', links: [
      { label: 'Experience', href: '#experience' },
      { label: 'Projects', href: '#projects' },
      { label: 'Education', href: '#education' },
      { label: 'Contact', href: '#contact' },
    ] },
    { heading: 'Connect', links: SOCIAL_LINKS },
  ],
};


export interface InvolvementEntry {
  organization: string;
  role: string;
  date: string;
  description: string;
  tech: string[];
}

export const INVOLVEMENT: InvolvementEntry[] = [
  {
    organization: 'AWS at UCLA',
    role: 'Cloud Architect',
    date: '2026–Present',
    description: 'Develop serverless cloud infrastructure and integrate AI services into student-led software projects.',
    tech: ['AWS', 'Cloud Computing', 'Backend Development'],
  },
  {
    organization: 'DataRes at UCLA',
    role: 'Data Science Consultant',
    date: '2026–Present',
    description: 'Collaborate with clients and student consulting teams to research, prototype, and evaluate data-driven solutions.',
    tech: ['Data Science', 'Machine Learning', 'Consulting'],
  },
  {
    organization: 'ACM Dev',
    role: 'Development Intern',
    date: '2026–Present',
    description: 'Contribute to collaborative web development projects, translating Figma designs into functional interfaces.',
    tech: ['Web Development', 'Git', 'UI Implementation'],
  },
  {
    organization: 'BSE Fellowship',
    role: 'Cybersecurity Fellow',
    date: '2026–Present',
    description: 'Explore cybersecurity fundamentals and application security through hands-on learning.',
    tech: ['Cybersecurity', 'Application Security'],
  },
  {
    organization: 'Society of Women Engineers',
    role: 'Technical Member',
    date: '2026–Present',
    description: 'Participate in technical and professional development initiatives within the UCLA engineering community.',
    tech: ['Engineering', 'Collaboration'],
  },
];

