export const profile = {
  name: 'Hanyao Zhang',
  chineseName: '张瀚垚',
  github: 'https://github.com/BlackDuomu',
  githubHandle: 'BlackDuomu',
  headline: 'AI Engineering & Software Development',
  intro: 'I build machine learning systems and software, from collecting the data to putting the model behind a usable interface.',
  about: 'I study software engineering at Beijing University of Technology. My work spans wearable sensing, scientific machine learning, and application development. I enjoy projects where I can follow a problem from the data and model through to the interface people use.',
  education: {
    school: 'Beijing University of Technology',
    degree: 'BEng in Software Engineering',
    date: '2023–2027 (expected)',
    details: 'Coursework in databases, software architecture, computer vision, and machine learning.',
  },
  experience: [
    {
      organization: 'Lenovo',
      role: 'Software Engineering Intern',
      date: 'Sep–Nov 2026',
      details: 'Maintained Java backend features for a consumer community platform and worked with teammates to reproduce issues, review changes, and verify fixes.',
    },
    {
      organization: 'Beijing Shoutong Ronghui Big Data Technology',
      role: 'Data & AI Engineering Intern',
      date: 'Sep 2026',
      details: 'Helped clean and validate image records and tested agent workflows for duplicate tool calls, cancellations, and timeouts.',
    },
    {
      organization: 'LimaAI',
      role: 'AI Product Intern',
      date: 'Jul–Oct 2025',
      details: 'Refined the chat interface and prompts for an AI education product and contributed to conversation persistence and Redis caching.',
    },
  ],
  skills: [
    { label: 'Machine learning', items: ['Python', 'PyTorch', 'Time-series modeling', 'Computer vision', 'Multimodal fusion'] },
    { label: 'Application development', items: ['Java', 'Spring Boot', 'FastAPI', 'Kotlin', 'ArkTS', 'C++', 'Qt'] },
    { label: 'Data & tooling', items: ['MySQL', 'Redis', 'SQLite', 'Git', 'MATLAB / Simulink'] },
  ],
  awards: [
    { label: 'Huawei ICT Competition', details: 'Campus First Prize, Innovation Track' },
    { label: 'Academic Excellence Award', details: 'School-level recognition, Beijing University of Technology' },
  ],
  intellectualProperty: [
    {
      label: 'Software copyright registration applications (2)',
      details: 'Personal Health Consultation Software v1.0 and Personal Health Consultation Data Management System v1.0. Both applications were accepted for processing.',
    },
  ],
} as const;
