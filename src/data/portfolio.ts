/**
 * Central portfolio data — Meenal Patro.
 * Every fact on the site comes from this file. Update it here and the whole site follows.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Meenal Patro',
  displayName: 'Meenal Patro',
  firstName: 'MEENAL',
  seriesTag: 'THE SERIES',
  /** Fictional studio card shown at the very start of the opening sequence. */
  originalLabel: 'A PATRO ORIGINAL',
  role: 'BCA Batch Topper · Full-Stack Developer',
  tagline: ['BCA Batch Topper (9.60 CGPA)', 'Full-Stack Developer', 'Gold Medalist Track'],
  intro:
    'A 6th-semester BCA student and highest scorer in the entire batch (9.60 CGPA — on track for the Gold Medal) at Marwadi University, Rajkot, building web, application, and database projects with React, Next.js, Node.js, Express.js, Python, and PHP.',
  location: 'Rajkot, Gujarat',
  email: 'meenalpatro@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/meenal-patro-1b607032b/',
    github: 'https://github.com/MeenalPatro',
  },
  resumePdf: '/assets/Meenal_Patro_Resume.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Meenal Patro',
  },
  interests: [
    'Web Development',
    'Frontend (React & Next.js)',
    'Backend (Node.js & Express.js)',
    'Application Development',
    'Database Management',
  ],
};

export const education = [
  {
    school: 'Marwadi University',
    place: 'Rajkot, Gujarat',
    degree: 'Bachelor of Computer Applications (BCA) — Semester 6',
    period: '2024 – 2027',
    score: '9.60 CGPA · Batch Topper',
  },
];

export const experience = [
  {
    company: 'Marwadi University · Rajkot, Gujarat',
    role: 'BCA Batch Topper · Sem 6 (9.60 CGPA)',
    place: 'Rajkot, Gujarat',
    period: '2024 – 2027',
    points: [
      'Highest scorer in the entire BCA batch with a 9.60 CGPA through Semester 6; on track to receive the Gold Medal upon completion.',
      'Building full-stack academic, campus, and personal projects across React, Next.js, Node.js, Express.js, Python, Flask, PHP, Laravel, and SQL databases.',
      'Exploring mobile application development with Flutter and Kotlin alongside modern full-stack web workflows.',
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  /** Omit when the repository isn't explicitly linked — the GitHub button is hidden instead of linking to a wrong URL. */
  github?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'expense-tracker',
    title: 'Expense Tracker',
    year: 'Academic',
    genre: 'Python • Web • SQLite3',
    logline: 'A study planner for organizing subjects, schedules, and daily learning activities.',
    stack: ['Python', 'HTML', 'CSS', 'JavaScript', 'SQLite3'],
    build: [
      'Built an academic project that organizes subjects by course, study schedules, and daily learning activities.',
      'Implemented local data persistence using SQLite3 alongside Python backend logic and an HTML, CSS, and JavaScript interface.',
    ],
    features: [
      'Subjects organized by course',
      'Schedules for study sessions',
      'Daily learning activity tracking',
      'Local SQLite3 data storage',
    ],
    metrics: [
      { value: 'Subjects', label: 'organized by course' },
      { value: 'Schedules', label: 'for study sessions' },
      { value: 'SQLite3', label: 'local data storage' },
    ],
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'shield',
  },
  {
    id: 'examvision',
    title: 'ExamVision',
    year: 'Academic',
    genre: 'Python • Assessment • MySQL',
    logline: 'MCQ practice and online assessments for students, built with Python and MySQL.',
    stack: ['Python', 'JavaScript', 'HTML', 'CSS', 'MySQL'],
    build: [
      'Developed an academic assessment platform providing MCQ practice and online assessments for students.',
      'Connected Python and JavaScript workflows with a MySQL database to manage questions, practice flows, and reviews.',
    ],
    features: [
      'MCQ practice questions for students',
      'Online student assessment flows',
      'MySQL database storage',
      'Interactive web interface',
    ],
    metrics: [
      { value: 'MCQ', label: 'practice questions' },
      { value: 'Online', label: 'student assessments' },
      { value: 'MySQL', label: 'database' },
    ],
    palette: { from: '#1a0d02', via: '#8a4a07', to: '#0a0806', accent: '#ffb547' },
    motif: 'flow',
  },
  {
    id: 'asmeera-lifeline',
    title: 'Asmeera Lifeline',
    year: 'Personal',
    genre: 'PHP • MySQL • Maps',
    logline: 'A personal project connecting people seeking help with volunteers and NGOs.',
    stack: ['PHP', 'MySQL', 'JavaScript', 'Maps'],
    build: [
      'Built a community-focused web platform that connects people seeking help with volunteers and NGOs.',
      'Integrated map-related functionality with PHP, JavaScript, and MySQL to support request, locate, and follow-up workflows.',
    ],
    features: [
      'Connects people seeking help with volunteers and NGOs',
      'Map-related location functionality',
      'PHP & MySQL backend workflow',
      'Community support coordination',
    ],
    metrics: [
      { value: 'People', label: 'requesting help' },
      { value: 'Volunteers', label: 'ready to support' },
      { value: 'NGOs', label: 'community connection' },
    ],
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'tenants',
  },
  {
    id: 'academic-record-system',
    title: 'Academic Record System',
    year: 'Academic',
    genre: 'Web • JavaScript • Files',
    logline: 'A web project for managing academic information using browser technologies and file handling.',
    stack: ['HTML', 'CSS', 'JavaScript', 'File Handling'],
    build: [
      'Created a web-based academic record system to organize student records, course details, and academic data.',
      'Implemented application logic in JavaScript paired with file handling for structured record storage.',
    ],
    features: [
      'Student & academic record management',
      'Course details organization',
      'Client-side JavaScript application logic',
      'File handling for record storage',
    ],
    metrics: [
      { value: 'Academic', label: 'records' },
      { value: 'JavaScript', label: 'application logic' },
      { value: 'Files', label: 'record handling' },
    ],
    palette: { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' },
    motif: 'tenants',
  },
  {
    id: 'mu-lost-and-found',
    title: 'MU Lost & Found',
    year: 'Campus',
    genre: 'Web Development • JavaScript',
    logline: 'A campus project for reporting and finding lost belongings at Marwadi University.',
    stack: ['Web Development', 'JavaScript'],
    build: [
      'Designed and built a campus-focused web utility allowing students to report and search for lost belongings.',
      'Structured clean frontend workflows with JavaScript for quick campus item discovery.',
    ],
    features: [
      'Report lost belongings on campus',
      'Find and match recovered items',
      'Built for Marwadi University students',
    ],
    metrics: [
      { value: 'Campus', label: 'lost & found utility' },
      { value: 'JavaScript', label: 'interactive web UI' },
      { value: 'MU', label: 'Marwadi University' },
    ],
    palette: { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' },
    motif: 'shield',
  },
  {
    id: 'mu-event-hub',
    title: 'MU Event Hub',
    year: 'Academic',
    genre: 'Web • JavaScript • Database',
    logline: 'A university event platform for sharing and managing event information.',
    stack: ['Web Development', 'JavaScript', 'Database'],
    build: [
      'Built a university event platform to publish, share, and manage campus event information in one place.',
      'Combined web frontend technologies with database storage for organized event listings.',
    ],
    features: [
      'Share university event announcements',
      'Manage event schedules and details',
      'Database-backed event storage',
    ],
    metrics: [
      { value: 'Events', label: 'centralized hub' },
      { value: 'Database', label: 'event management' },
      { value: 'Web', label: 'JavaScript interface' },
    ],
    palette: { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' },
    motif: 'flow',
  },
  {
    id: 'ashmeera-empoweres',
    title: 'Ashmeera Empoweres',
    year: 'Personal',
    genre: 'Python • Flask • Web',
    logline: 'A Python web application built with the Flask framework.',
    stack: ['Python', 'Flask', 'HTML', 'CSS'],
    build: [
      'Developed a personal Python web application powered by the Flask framework.',
      'Styled templates and views using HTML and CSS to deliver a clean web experience.',
    ],
    features: [
      'Flask routing and template rendering',
      'Python server-side logic',
      'HTML & CSS web interface',
    ],
    metrics: [
      { value: 'Flask', label: 'Python micro-framework' },
      { value: 'Python', label: 'backend logic' },
      { value: 'HTML/CSS', label: 'frontend views' },
    ],
    palette: { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' },
    motif: 'shield',
  },
  {
    id: 'domain-management',
    title: 'Domain Management',
    year: 'Academic',
    genre: 'PHP • Laravel • MySQL',
    logline: 'A campus cleaning management project built using Laravel and MySQL database functionality.',
    stack: ['PHP', 'Laravel', 'MySQL'],
    build: [
      'Built an academic campus cleaning management system using the Laravel PHP framework.',
      'Integrated MySQL database functionality to structure and manage campus maintenance workflows.',
    ],
    features: [
      'Campus cleaning management workflow',
      'Laravel MVC PHP architecture',
      'MySQL database integration',
    ],
    metrics: [
      { value: 'Laravel', label: 'PHP framework' },
      { value: 'MySQL', label: 'relational database' },
      { value: 'Campus', label: 'operations workflow' },
    ],
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'tenants',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'batch-topper',
    title: '9.60 CGPA',
    org: 'BCA Batch High Scorer',
    detail: 'Highest scorer across the entire BCA batch at Marwadi University, Rajkot through Semester 6.',
    laurel: 'Batch Topper',
  },
  {
    id: 'gold-medalist',
    title: 'Gold Medalist Track',
    org: 'Marwadi University · Sem 6',
    detail: 'Ranked #1 in the BCA batch; in line to receive the Gold Medal upon completing the 6th semester.',
    laurel: 'Gold Medal Track',
  },
  {
    id: 'eight-projects',
    title: 'Eight Projects Built',
    org: 'Academic & Personal Work',
    detail: 'Built eight academic, campus, and personal projects across web, application, and database systems.',
    laurel: '08 Projects',
  },
  {
    id: 'full-stack',
    title: 'Full-Stack Toolkit',
    org: 'React · Next.js · Express.js',
    detail: 'Building modern interfaces and APIs with React, Next.js, Node.js, Express.js, Python, Flask, PHP, and Laravel.',
    laurel: 'Web & Apps',
  },
  {
    id: 'github-activity',
    title: '307+ Contributions',
    org: 'GitHub · @MeenalPatro',
    detail: 'Consistent coding activity across 19 public repositories in Python, PHP, ASP.NET, C#, Mobile Computing, and ML.',
    laurel: 'Open Source',
    link: 'https://github.com/MeenalPatro',
  },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Modern UI & component architecture',
    skills: [
      { name: 'React', mono: 'Re' },
      { name: 'Next.js', mono: 'Nx' },
      { name: 'TypeScript', mono: 'Ts' },
      { name: 'JavaScript', mono: 'Js' },
      { name: 'Tailwind CSS', mono: 'Tw' },
      { name: 'HTML', mono: 'Ht' },
      { name: 'CSS', mono: 'Cs' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'Server-side runtimes, APIs & frameworks',
    skills: [
      { name: 'Node.js', mono: 'No' },
      { name: 'Express.js', mono: 'Ex' },
      { name: 'Next.js', mono: 'Nx' },
      { name: 'Flask', mono: 'Fl' },
      { name: 'Laravel', mono: 'Lv' },
      { name: 'REST APIs', mono: 'Ap' },
    ],
  },
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Explored through study and projects',
    skills: [
      { name: 'Python', mono: 'Py' },
      { name: 'JavaScript', mono: 'Js' },
      { name: 'TypeScript', mono: 'Ts' },
      { name: 'Java', mono: 'Jv' },
      { name: 'PHP', mono: 'Ph' },
      { name: 'C#', mono: 'C#' },
      { name: 'C', mono: 'C' },
    ],
  },
  {
    id: 'mobile',
    title: 'Application Dev',
    subtitle: 'Mobile application development',
    skills: [
      { name: 'Flutter', mono: 'Ft' },
      { name: 'Kotlin', mono: 'Kt' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Database design & project data',
    skills: [
      { name: 'MySQL', mono: 'My' },
      { name: 'SQLite3', mono: 'Sq' },
      { name: 'MongoDB', mono: 'Mg' },
      { name: 'DBMS', mono: 'Db' },
    ],
  },
  {
    id: 'work',
    title: 'Project Work',
    subtitle: 'Eight projects completed or explored',
    skills: [
      { name: 'Academic Projects', mono: 'Ac' },
      { name: 'Personal Projects', mono: 'Pr' },
      { name: 'Campus Projects', mono: 'Cp' },
      { name: 'File Handling', mono: 'Fh' },
      { name: 'Maps Integration', mono: 'Mp' },
    ],
  },
  {
    id: 'interests',
    title: 'Areas of Interest',
    subtitle: 'Building practical full-stack skills',
    skills: [
      { name: 'Web Development', mono: 'Wd' },
      { name: 'Frontend', mono: 'Fe' },
      { name: 'Backend', mono: 'Be' },
      { name: 'Application Development', mono: 'Ap' },
      { name: 'Database Management', mono: 'Dm' },
    ],
  },
];

/**
 * Factual cross-references shown when a skill card is hovered/tapped:
 * where the skill appears in projects or coursework.
 */
export const skillEvidence: Record<string, string[]> = {
  React: ['Frontend UI & SPAs', 'Component-driven web development'],
  'Next.js': ['Full-stack React framework', 'SSR & API routes'],
  TypeScript: ['Typed React & Node.js applications'],
  'Tailwind CSS': ['Modern responsive UI styling'],
  'Node.js': ['Server-side JavaScript & backend services'],
  'Express.js': ['REST APIs & backend routing'],
  'REST APIs': ['Backend integration & JSON services'],
  Python: ['Expense Tracker', 'ExamVision', 'Ashmeera Empoweres'],
  Java: ['Programming Coursework & OOP'],
  PHP: ['Asmeera Lifeline', 'Domain Management'],
  'C#': ['ASP.NET & C# Labwork'],
  C: ['Core Programming Foundations'],
  HTML: ['Expense Tracker', 'ExamVision', 'Academic Record System', 'Ashmeera Empoweres'],
  CSS: ['Expense Tracker', 'ExamVision', 'Academic Record System', 'Ashmeera Empoweres'],
  JavaScript: ['Expense Tracker', 'ExamVision', 'Asmeera Lifeline', 'Academic Record System', 'MU Lost & Found', 'MU Event Hub'],
  Flask: ['Ashmeera Empoweres'],
  Laravel: ['Domain Management'],
  Flutter: ['Mobile Application Development'],
  Kotlin: ['Android Application Development'],
  MySQL: ['ExamVision', 'Asmeera Lifeline', 'Domain Management'],
  SQLite3: ['Expense Tracker'],
  MongoDB: ['NoSQL & Node.js/Express backends'],
  DBMS: ['Relational Database Design'],
  'File Handling': ['Academic Record System'],
  'Maps Integration': ['Asmeera Lifeline'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Beginning',
    period: '2024 – 2025',
    synopsis: 'Began Bachelor of Computer Applications (BCA) at Marwadi University, Rajkot — setting the pace early with strong programming and database fundamentals.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'Marwadi University',
        description: 'Started BCA studies at Marwadi University, Rajkot (2024–2027) and quickly rose to the top of the batch.',
        tags: ['BCA', 'Marwadi University', 'Rajkot'],
        runtime: '2024',
        palette: amber,
      },
      {
        code: 'S01 E02',
        title: 'Foundations & Data',
        description: 'Mastered core C, DBMS, HTML, CSS, and JavaScript while building early academic projects.',
        tags: ['DBMS', 'C', 'HTML', 'CSS'],
        runtime: '2025',
        palette: violet,
      },
    ],
  },
  {
    number: 2,
    title: 'Across the Stack',
    period: '2025 – 2026',
    synopsis: 'Expanded into Python, Java, PHP, C# .NET, and built data-backed academic web projects.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'Academic Builds',
        description: 'Built Expense Tracker (Python & SQLite3), ExamVision (Python & MySQL), and Academic Record System (JavaScript & File Handling).',
        tags: ['Expense Tracker', 'ExamVision', 'SQLite3', 'MySQL'],
        runtime: 'Academic',
        palette: crimson,
      },
      {
        code: 'S02 E02',
        title: 'Frameworks in Action',
        description: 'Built Ashmeera Empoweres using Python & Flask and Domain Management using PHP, Laravel, and MySQL.',
        tags: ['Flask', 'Laravel', 'PHP', 'MySQL'],
        runtime: '2026',
        palette: ocean,
      },
      {
        code: 'S02 E03',
        title: 'Campus & Community',
        description: 'Created Asmeera Lifeline to connect people with volunteers and NGOs, alongside MU Lost & Found and MU Event Hub.',
        tags: ['Asmeera Lifeline', 'MU Lost & Found', 'MU Event Hub'],
        runtime: 'Personal & Campus',
        palette: jade,
      },
    ],
  },
  {
    number: 3,
    title: 'Full-Stack & Top Rank',
    period: 'Semester 6 · 2026',
    synopsis: 'Leading the entire BCA batch with a 9.60 CGPA in Semester 6 while building modern full-stack web apps with React, Next.js, Node.js, and Express.js.',
    episodes: [
      {
        code: 'S03 E01',
        title: '9.60 CGPA · Batch Topper',
        description: 'Highest scorer in the entire BCA batch at 9.60 CGPA in Semester 6 — on track for the Gold Medal upon completing the semester.',
        tags: ['9.60 CGPA', 'Batch Topper', 'Gold Medal Track'],
        runtime: 'Semester 6',
        palette: amber,
      },
      {
        code: 'S03 E02',
        title: 'React & Next.js',
        description: 'Building component-driven interfaces, server-rendered routes, and full-stack web workflows with React, Next.js, TypeScript, and Tailwind CSS.',
        tags: ['React', 'Next.js', 'TypeScript', 'Tailwind'],
        runtime: 'Frontend',
        palette: ocean,
      },
      {
        code: 'S03 E03',
        title: 'Node.js & Express.js',
        description: 'Designing RESTful APIs, server logic, and database integrations with Node.js, Express.js, MongoDB, and MySQL.',
        tags: ['Node.js', 'Express.js', 'REST API', 'MongoDB'],
        runtime: 'Backend',
        palette: violet,
      },
    ],
  },
  {
    number: 4,
    title: "What's Next",
    period: '2026 – 2027',
    synopsis: 'Finishing Semester 6 strong for the Gold Medal and continuing across full-stack web, mobile apps, and scalable systems.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'The Gold Finale',
        description: 'Completing the final stretch of BCA (9.60 CGPA, Gold Medalist track) while shipping production-ready full-stack web and mobile apps.',
        tags: ['Gold Medal', 'Next.js', 'Express.js', 'Flutter'],
        runtime: 'In progress',
        palette: crimson,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Batch High Scorer', title: '9.60 CGPA', detail: 'Highest in entire BCA batch · Sem 6', palette: amber },
  { label: 'Academic Honor', title: 'Gold Medalist', detail: 'On track upon Sem 6 completion', palette: crimson },
  { label: 'Modern Frontend', title: 'React & Next.js', detail: 'TypeScript · Tailwind · SSR', palette: ocean },
  { label: 'Backend & APIs', title: 'Express & Node.js', detail: 'Next.js · REST APIs · Flask · Laravel', palette: violet },
  { label: 'Academic Build', title: 'Expense Tracker', detail: 'Python · HTML · CSS · JS · SQLite3', palette: jade },
  { label: 'Assessment App', title: 'ExamVision', detail: 'MCQ practice & assessments · MySQL', palette: amber },
  { label: 'Community Project', title: 'Asmeera Lifeline', detail: 'PHP · MySQL · JS · Maps', palette: crimson },
  { label: 'Campus Utility', title: 'MU Lost & Found', detail: 'Reporting & finding campus belongings', palette: ocean },
  { label: 'Campus Platform', title: 'MU Event Hub', detail: 'University event sharing & management', palette: jade },
  { label: 'PHP & Python Apps', title: 'Laravel & Flask', detail: 'Domain Management · Ashmeera Empoweres', palette: violet },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Academic Standing',
    title: '9.60 CGPA · Sem 6',
    lines: ['Highest scorer in the entire BCA batch at Marwadi University, Rajkot', 'On track for the Gold Medal upon completing Semester 6'],
    chips: ['Batch Topper', 'Gold Medalist Track'],
  },
  {
    kicker: 'Frontend & Backend',
    title: 'Full-Stack Toolkit',
    lines: ['Frontend: React, Next.js, TypeScript, Tailwind CSS, HTML, CSS, JavaScript', 'Backend: Node.js, Express.js, Next.js, Flask, Laravel, REST APIs'],
    chips: ['React', 'Next.js', 'Node.js', 'Express.js', 'Python', 'PHP'],
  },
  {
    kicker: 'Selected Work',
    title: 'Eight Projects',
    lines: ['Expense Tracker · ExamVision · Asmeera Lifeline', 'Academic Record System · MU Lost & Found · MU Event Hub'],
  },
  {
    kicker: 'Frameworks & Apps',
    title: 'Web & Mobile',
    lines: ['Ashmeera Empoweres (Flask) · Domain Management (Laravel & MySQL)', 'Mobile application development with Flutter & Kotlin'],
  },
  {
    kicker: 'GitHub',
    title: '@MeenalPatro',
    lines: ['19 public repositories · 307+ yearly contributions', 'Learning and shipping one project at a time'],
  },
  {
    kicker: 'Focus Areas',
    title: 'Learning by Building',
    lines: ['Frontend · Backend · Application Development · Database Management'],
  },
];

export type ProfileId = 'meenal' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'meenal',
    name: 'Meenal',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, 9.60 CGPA & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, React/Next/Express & GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • 9.60 CGPA & focus', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Projects • Web & Apps`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Top 10 • Gold track & stack', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories • React to Express`, palette: ocean },
  moments: { nav: 'Moments', card: 'Milestones', meta: `${achievements.length} Moments • 9.60 CGPA`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};
