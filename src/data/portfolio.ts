/** Central portfolio content for Mudam Vignesh. Keep factual claims aligned with the supplied resume. */
export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'MUDAM VIGNESH',
  displayName: 'MUDAM VIGNESH',
  firstName: 'VIGNESH',
  seriesTag: 'THE SERIES',
  originalLabel: 'A VIGNESH ORIGINAL',
  role: 'Java Backend Developer',
  tagline: ['Java Backend Developer', 'Spring Boot', 'REST APIs'],
  intro: 'Computer Science graduate and aspiring Java Backend Developer with hands-on experience building backend applications using Java and Spring Boot. Skilled in REST API development, Spring Security, JWT authentication, Spring Data JPA, Hibernate, JDBC and SQL databases. Familiar with layered architecture and React.js fundamentals, while currently developing practical knowledge of Microservices architecture and AI application concepts.',
  location: 'Hyderabad, India',
  email: 'vigneshpatelmudam074@gmail.com',
  phone: '+91-9398798300',
  links: {
    linkedin: 'https://www.linkedin.com/in/vigneshpatel45/',
    github: 'https://github.com/Vignesh-530',
    leetcode: 'https://leetcode.com/u/vigneshpatel_45/',
  },
  resumePdf: '/assets/Mudam_Vignesh_Resume.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Professional portrait of Mudam Vignesh',
  },
  interests: ['Microservices Architecture', 'AI / LLM Fundamentals', 'RAG Concepts', 'Backend Engineering'],
};

export const education = [{
  school: 'Jayamukhi Institute of Technology and Science',
  place: '',
  degree: 'B.Tech — Computer Science and Engineering',
  period: 'Graduated 2026',
  score: 'CGPA 8.13/10',
}];

export const experience: { company: string; role: string; place: string; period: string; points: string[] }[] = [];
export type Metric = { value: string; label: string };
export type Project = {
  id: string; title: string; year: string; genre: string; logline: string; stack: string[];
  build: string[]; features: string[]; metrics: Metric[]; github?: string; frontend?: string;
  palette: Palette; motif: 'shield' | 'flow' | 'tenants';
};
const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const projects: Project[] = [
  {
    id: 'vignesh-pay', title: 'Vignesh-Pay', year: 'Featured Project', genre: 'Backend • Fintech • Full-Stack',
    logline: 'A full-stack digital banking application designed to provide secure banking operations through REST APIs and a React-based interface.',
    stack: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'Spring Data JPA', 'Hibernate', 'MySQL', 'React.js', 'REST APIs', 'Swagger/OpenAPI'],
    build: [
      'Built a full-stack digital banking application using Java, Spring Boot, React.js and MySQL following a layered Controller-Service-Repository architecture.',
      'Implemented secure user registration, login, JWT-based authentication and Spring Security for protected REST APIs.',
      'Developed banking operations including account creation, deposits, withdrawals, fund transfers and transaction history.',
      'Integrated Spring Data JPA and Hibernate for database persistence, entity mapping and data access.',
      'Implemented input validation, exception handling and structured API responses for banking operations.',
      'Documented and tested REST APIs using Swagger/OpenAPI and Postman; integrated an AI-powered banking assistant.',
    ],
    features: ['User registration and login', 'JWT authentication and authorization', 'Bank account creation', 'Deposits and withdrawals', 'Fund transfers', 'Transaction history', 'JPA / Hibernate persistence', 'Validation and exception handling', 'Postman and Swagger/OpenAPI testing', 'AI-powered banking assistant'],
    metrics: [], github: 'https://github.com/Vignesh-530/vigneshpay-digital-banking',
    frontend: 'https://github.com/Vignesh-530/vigneshpay-digital-banking/tree/main/frontend', palette: crimson, motif: 'flow',
  },
  {
    id: 'ecommerce-app', title: 'E-Commerce Application', year: 'Featured Project', genre: 'Backend • E-Commerce • Full-Stack',
    logline: 'A full-stack e-commerce application developed using Spring Boot and React.js with secure authentication and database integration.',
    stack: ['Java', 'Spring Boot', 'React.js', 'MySQL', 'Spring Security', 'JWT', 'Hibernate', 'Spring Data JPA', 'Maven'],
    build: [
      'Developed an e-commerce application using Java, Spring Boot, REST APIs, React.js and MySQL.',
      'Implemented product and order management with CRUD operations using Spring Data JPA.',
      'Integrated MySQL with JPA and Hibernate for database persistence and entity mapping.',
      'Implemented JWT-based authentication and Spring Security to secure REST APIs.',
      'Applied Controller-Service-Repository architecture to separate presentation, business and data-access layers.',
      'Developed React.js UI components, tested REST APIs using Postman and implemented validation and exception handling.',
      'Managed project dependencies using Maven and maintained source code using Git and GitHub.',
    ],
    features: ['Product management', 'Product and order CRUD operations', 'JWT-based authentication', 'JPA / Hibernate database integration', 'React frontend integration', 'Postman API testing', 'Validation and exception handling', 'Maven project management'],
    metrics: [], github: 'https://github.com/Vignesh-530/Ecom-project', palette: ocean, motif: 'tenants',
  },
];

export type Achievement = { id: string; title: string; org: string; detail: string; laurel: string; link?: string };
export const achievements: Achievement[] = [
  { id: 'leetcode', title: '80+ Problems Solved', org: 'LeetCode', detail: 'Continuing to practice Java programming, data structures and algorithms.', laurel: 'Problem Solving' },
  { id: 'java-practice', title: 'Java Programming', org: 'Continuous Practice', detail: 'Strengthening Java programming and problem-solving skills.', laurel: 'Learning Journey' },
  { id: 'backend-projects', title: 'Backend Applications', org: 'Java & Spring Boot', detail: 'Building backend applications with REST APIs, authentication and database integration.', laurel: 'Project Building' },
];
export type Certification = { issuer: string; name: string; link?: string };
export const certifications: Certification[] = [
  { issuer: 'Infosys Springboard', name: 'Java Programming (2024)' },
  { issuer: 'Cisco Networking Academy', name: 'Introduction to Cybersecurity (2025)' },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };
const skills = (names: [string, string, string?][]): Skill[] => names.map(([name, mono, note]) => ({ name, mono, ...(note ? { note } : {}) }));
export const skillCategories: SkillCategory[] = [
  { id: 'programming', title: 'Programming', subtitle: 'Core languages', skills: skills([['Java', 'Jv', 'Primary'], ['SQL', 'Sq']]) },
  { id: 'backend', title: 'Backend Engineering', subtitle: 'Java application development', skills: skills([['Spring Boot', 'SB', 'Primary'], ['Spring MVC', 'SM'], ['Spring Security', 'SS'], ['Hibernate', 'Hb'], ['Spring Data JPA', 'Jp'], ['JDBC', 'Jd']]) },
  { id: 'api', title: 'API Development', subtitle: 'Design, security & testing', skills: skills([['REST APIs', 'AP'], ['JSON', 'Js'], ['CRUD Operations', 'Cr'], ['JWT', 'Jw'], ['API Security', 'As'], ['Postman', 'Pm'], ['Swagger / OpenAPI', 'Sw']]) },
  { id: 'databases', title: 'Databases', subtitle: 'Relational data stores', skills: skills([['MySQL', 'My'], ['PostgreSQL', 'Pg'], ['H2', 'H2']]) },
  { id: 'frontend', title: 'Frontend', subtitle: 'Fundamentals & integration', skills: skills([['React.js', 'Re', 'Fundamentals'], ['HTML', 'Ht'], ['CSS3', 'Cs']]) },
  { id: 'microservices', title: 'Microservices', subtitle: 'Currently learning', skills: skills([['Microservices Architecture', 'Ms', 'Learning'], ['Eureka', 'Eu', 'Learning'], ['OpenFeign', 'Of', 'Learning'], ['RestClient', 'Rc', 'Learning'], ['API Gateway', 'Ag', 'Fundamentals'], ['Circuit Breaker', 'Cb', 'Fundamentals'], ['Resilience4j', 'R4', 'Fundamentals']]) },
  { id: 'ai', title: 'AI & LLM', subtitle: 'Currently learning', skills: skills([['AI Fundamentals', 'AI', 'Learning'], ['LLM Fundamentals', 'LL', 'Learning'], ['Prompt Engineering', 'Pe', 'Learning'], ['Embeddings', 'Em', 'Learning'], ['Semantic Search', 'Ss', 'Learning'], ['AI Chatbots', 'Ac', 'Learning'], ['RAG Fundamentals', 'Rg', 'Learning']]) },
  { id: 'tools', title: 'Tools & Platforms', subtitle: 'Development workflow', skills: skills([['IntelliJ IDEA', 'Ij'], ['Maven', 'Mv'], ['Git', 'Gt'], ['GitHub', 'Gh'], ['MySQL Workbench', 'Mw'], ['VS Code', 'Vs']]) },
];
export const skillEvidence: Record<string, string[]> = {
  Java: ['Vignesh-Pay', 'E-Commerce Application', 'Infosys Springboard — Java Programming'],
  'Spring Boot': ['Vignesh-Pay', 'E-Commerce Application'],
  'Spring Security': ['Vignesh-Pay', 'E-Commerce Application'],
  'REST APIs': ['Vignesh-Pay', 'E-Commerce Application'],
  'React.js': ['Vignesh-Pay', 'E-Commerce Application'],
  MySQL: ['Vignesh-Pay', 'E-Commerce Application'],
  JWT: ['Vignesh-Pay', 'E-Commerce Application'],
};

export type Episode = { code: string; title: string; description: string; tags: string[]; runtime: string; palette: Palette };
export type Season = { number: number; title: string; period: string; synopsis: string; episodes: Episode[] };
export const seasons: Season[] = [
  { number: 1, title: 'The Foundation', period: 'B.Tech · 2026', synopsis: 'Computer Science and Engineering at Jayamukhi Institute of Technology and Science.', episodes: [
    { code: 'S01 E01', title: 'The Engineer', description: 'B.Tech in Computer Science and Engineering, graduated in 2026 with a CGPA of 8.13/10.', tags: ['B.Tech', 'Computer Science', 'CGPA 8.13/10'], runtime: 'Graduated 2026', palette: violet },
  ] },
  { number: 2, title: 'Building with Java', period: 'Projects', synopsis: 'Applying Java and Spring Boot to backend and full-stack applications.', episodes: [
    { code: 'S02 E01', title: 'Digital Banking', description: 'Vignesh-Pay — secure banking operations through Spring Boot REST APIs and a React interface.', tags: ['Java', 'Spring Boot', 'JWT', 'MySQL'], runtime: 'Vignesh-Pay', palette: crimson },
    { code: 'S02 E02', title: 'E-Commerce', description: 'A Spring Boot and React application with product and order management, JWT authentication and MySQL integration.', tags: ['Spring Boot', 'React.js', 'Hibernate'], runtime: 'E-Commerce Application', palette: ocean },
  ] },
  { number: 3, title: 'What Comes Next', period: 'Currently learning', synopsis: 'Expanding backend knowledge into Microservices architecture and AI / LLM concepts.', episodes: [
    { code: 'S03 E01', title: 'The Next Chapter', description: 'Strengthening knowledge of Microservices architecture, AI / LLM fundamentals and RAG concepts.', tags: ['Microservices', 'AI / LLM', 'RAG'], runtime: 'In progress', palette: jade },
  ] },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };
export const topPicks: TopPick[] = [
  { label: 'Primary language', title: 'Java', detail: 'Core programming language', palette: amber },
  { label: 'Backend framework', title: 'Spring Boot', detail: 'Building RESTful backend applications', palette: crimson },
  { label: 'Featured project', title: 'Vignesh-Pay', detail: 'Digital banking application', palette: ocean },
  { label: 'Featured project', title: 'E-Commerce', detail: 'Product and order management', palette: violet },
  { label: 'Problem solving', title: '80+', detail: 'LeetCode problems solved', palette: jade },
  { label: 'Education', title: 'B.Tech CSE', detail: 'CGPA 8.13/10 · 2026', palette: amber },
];
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };
export const introSlides: IntroSlide[] = [
  { kicker: 'Education', title: 'B.Tech · CSE', lines: ['Jayamukhi Institute of Technology and Science', 'Graduated 2026'], chips: ['CGPA 8.13/10'] },
  { kicker: 'Backend', title: 'Java first.', lines: ['Spring Boot · Spring MVC · Spring Security', 'REST APIs · JWT · JPA · Hibernate · JDBC'], chips: ['Java', 'Spring Boot', 'REST APIs', 'MySQL'] },
  { kicker: 'Projects', title: 'Two Originals', lines: ['Vignesh-Pay — Digital Banking Application', 'E-Commerce Application — product and order management'] },
  { kicker: 'Problem solving', title: '80+ Problems', lines: ['LeetCode problem solving', 'Practicing Java, data structures and algorithms'] },
  { kicker: 'Certified', title: 'Two Certifications', lines: ['Java Programming — Infosys Springboard (2024)', 'Introduction to Cybersecurity — Cisco Networking Academy (2025)'] },
  { kicker: 'Current mission', title: 'Now learning', lines: ['Microservices Architecture · AI / LLM Fundamentals · RAG Concepts'] },
];
export type ProfileId = 'vignesh' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';
export const viewerProfiles: { id: ProfileId; name: string; blurb: string; color: string; order: SectionId[] }[] = [
  { id: 'vignesh', name: 'Vignesh', blurb: 'The full series, in order', color: '#e5132b', order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'] },
  { id: 'recruiter', name: 'Recruiter', blurb: 'Resume, skills & projects first', color: '#4cc9ff', order: ['story', 'skills', 'originals', 'moments', 'about', 'journey', 'picks'] },
  { id: 'developer', name: 'Developer', blurb: 'Projects, backend stack & GitHub first', color: '#46e3a8', order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'] },
  { id: 'creative', name: 'Highlights', blurb: 'The story arc & highlights first', color: '#ffb547', order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'] },
];
export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Education & profile', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals`, palette: crimson },
  picks: { nav: 'Highlights', card: 'Highlights', meta: 'Selected profile highlights', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Credentials', card: 'Credentials', meta: `${achievements.length} Highlights • ${certifications.length} Certifications`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};
