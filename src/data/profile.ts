export const profile = {
  name: 'Hanyao Zhang',
  github: 'https://github.com/BlackDuomu',
  githubHandle: 'BlackDuomu',
  headline: 'AI Engineering & Software Development',
  intro: 'I build machine learning applications. Two of my projects analyze tennis swings and reconstruct missing ocean measurements.',
  about: 'I study software engineering at Beijing University of Technology. In MySport, I worked on both the watch that recorded each swing and the service that returned an analysis. That experience made me curious about how well a model works for someone it has never seen before.',
  education: {
    school: 'Beijing University of Technology',
    degree: 'BEng in Software Engineering · Minor in Finance',
    date: '2023–2027 (expected)',
    details: 'Coursework in databases, software architecture, computer vision, and machine learning.',
  },
  experience: [
    {
      organization: 'Lenovo',
      role: 'Software Engineering Intern',
      date: 'Sep–Nov 2026',
      details: 'I maintained Java services for a community platform. I tested authentication edge cases and checked that search results and drafts respected account permissions.',
    },
    {
      organization: 'Shoutong',
      role: 'Data & AI Engineering Intern',
      date: '2026',
      details: 'I processed over 50,000 field photos and checked more than 10,000 records using OCR and location data. I also added cancellation and timeout controls to an AI agent.',
    },
    {
      organization: 'LimaAI',
      role: 'AI Product Intern',
      date: 'Jul–Oct 2025',
      details: 'I refined the chat interface and prompts for an AI education product and contributed to conversation persistence and Redis caching.',
    },
  ],
  skills: [
    { label: 'Machine learning', items: ['Python', 'PyTorch', 'Time-series modeling', 'Computer vision', 'Multimodal fusion'] },
    { label: 'Application development', items: ['Java', 'Spring Boot', 'FastAPI', 'Kotlin', 'ArkTS', 'C++', 'Qt'] },
    { label: 'Data & tooling', items: ['SQL', 'MySQL', 'Redis', 'SQLite', 'Git', 'Linux', 'Optuna', 'MATLAB / Simulink'] },
  ],
  awards: [
    {
      year: '2026', label: 'National College Student Statistical Modeling Competition',
      details: 'Second Prize · Beijing Division, Undergraduate Group',
      project: 'aquasim', name: 'AquaSim',
    },
    {
      year: '2025', label: 'Huawei ICT Competition',
      details: 'First Prize · BJUT campus selection, Innovation Track',
      project: 'mysport', name: 'MySport',
    },
    {
      year: '2025', label: 'Learning Excellence Award',
      details: 'Beijing University of Technology',
    },
    {
      year: '2024', label: 'BJUT Undergraduate Physics Experiment Competition',
      details: 'First Prize · University level',
    },
  ],
  research: [
    {
      year: '2025–2026', label: 'BJUT Spark Fund',
      details: 'I led a funded project on image processing and machine learning for tongue health assessment. Our team completed the project in March 2026.',
      project: 'tonguelens', name: 'TongueLens',
    },
    {
      year: '2025', label: 'BenCao · Research assistant and co-author',
      details: 'I cleaned a collection of traditional Chinese medicine texts and wrote Python scripts to compare model responses with reference answers.',
      project: 'bencao', name: 'Research and preprint',
    },
  ],
  activities: [
    {
      label: 'Department Head · BJUT Computer Science Student Union',
      details: 'I led a 30-member science and innovation team that checked submissions, coordinated judges and organized student project defenses.',
    },
    {
      label: 'WFUNA International Model United Nations · 2025',
      details: 'As a delegate in the General Assembly’s Sixth Committee, I worked with other delegations to merge overlapping clauses in draft resolutions.',
    },
  ],
  intellectualProperty: [
    {
      label: 'Intelligent Sports Posture Recognition and Correction System Based on Multimodal Fusion',
      details: 'Invention patent application accepted for processing. Patent pending.',
    },
    {
      label: 'Personal Health Consultation Software v1.0',
      details: 'Registered software copyright',
    },
    {
      label: 'Personal Health Consultation Data Management System v1.0',
      details: 'Registered software copyright',
    },
  ],
} as const;
