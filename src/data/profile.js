export const profile = {
  name: 'Devendra Pratap Singh',
  shortName: 'Devendra',
  role: 'AI/ML Engineer',
  tagline: 'I build AI systems that make it out of the notebook and into production.',
  summary:
    'AI/ML Engineer with 2 years of experience turning machine learning, LLM and RAG ideas into reliable products — from model and prompt design to the FastAPI services and React interfaces around them.',
  location: 'Gurugram, India',
  email: 'idevendrasingh5@gmail.com',
  phone: '+91 9260938528',
  phoneHref: '+919260938528',
  github: 'https://github.com/Devendra1221',
  linkedin: 'https://www.linkedin.com/in/devendrasingh541',
  resume: './resume/Devendra_Pratap_Singh_Resume.pdf',
  photoHero: './images/portrait-hero.jpg',
  photoAbout: './images/portrait-about.jpg',
  currentCompany: 'AIONOS',
}

export const stats = [
  { value: 2, suffix: '+', label: 'Years building production software' },
  { value: 20, suffix: '+', label: 'REST APIs designed and documented' },
  { value: 500, suffix: 'K+', label: 'Learners reached through services built at Magic EdTech' },
  { value: 4, suffix: '', label: 'Featured AI and ML projects' },
]

export const aboutHighlights = [
  {
    icon: 'brain',
    title: 'AI & ML systems',
    text: 'Machine learning models, LLM features and retrieval-augmented pipelines designed for real workloads — not demos.',
  },
  {
    icon: 'server',
    title: 'Backend engineering',
    text: 'Production APIs with FastAPI, Flask and Django, documented with OpenAPI and containerized with Docker.',
  },
  {
    icon: 'layout',
    title: 'Product interfaces',
    text: 'React and React Native interfaces that make complex AI workflows feel simple for the people using them.',
  },
]

export const experience = [
  {
    company: 'AIONOS',
    role: 'AI/ML Engineer',
    period: 'Dec 2025 – Present',
    location: 'Gurugram, India',
    current: true,
    summary:
      'Building production AI features and the backend services behind them for enterprise-scale workloads.',
    bullets: [
      'Engineered and documented 20+ RESTful APIs using Python and Swagger/OpenAPI, supporting seamless frontend-backend integration and scalable application workflows.',
      'Integrated OpenAI and Gemini APIs into production backend services with custom prompt engineering and retrieval-augmented logic for enterprise-scale workloads.',
      'Containerized backend services with Docker to standardize deployment across development and production.',
      'Built and integrated reusable frontend components using React.js and Next.js, focusing on responsive UI and API-driven functionality.',
    ],
    tags: ['Python', 'LLMs', 'RAG', 'OpenAI API', 'Gemini API', 'Docker', 'React.js', 'Next.js'],
  },
  {
    company: 'Magic EdTech',
    role: 'Software Test Engineer / Python Developer',
    period: 'Dec 2024 – Dec 2025',
    location: 'Noida, India',
    current: false,
    summary:
      'Built Python services and test automation for EdTech products serving learners at scale.',
    bullets: [
      'Built and maintained Python backend services and REST APIs using Django and Flask, powering content delivery for 500K+ learners across 10+ EdTech products.',
      'Implemented CI/CD pipelines with Jenkins and TestNG, enabling daily zero-downtime deployments across 100+ validated API endpoints.',
      'Developed Selenium and Cypress test automation frameworks, reducing manual testing effort by 60% and production defects by 40%.',
      'Built automated Python ETL and data-processing pipelines, reducing manual reporting effort by 45% and improving analytics accuracy.',
    ],
    tags: ['Python', 'Django', 'Flask', 'Selenium', 'TestNG', 'Cypress', 'Jenkins', 'CI/CD'],
  },
  {
    company: 'RajYug IT Solutions',
    role: 'Python Developer Intern',
    period: 'Jan 2024 – May 2024',
    location: 'Pune, India',
    current: false,
    summary: 'First production run: Python modules, REST APIs and automation for client applications.',
    bullets: [
      'Developed Python backend modules and REST APIs for internal tools and client-facing applications.',
      'Automated recurring data-processing workflows using Python, improving team efficiency on manual tasks.',
      'Collaborated in an Agile environment using Git version control, contributing to API design and development best practices.',
    ],
    tags: ['Python', 'REST APIs', 'Git', 'Agile/Scrum'],
  },
]

export const skillGroups = [
  {
    id: 'ai',
    label: 'AI/ML & GenAI',
    icon: 'brain',
    blurb:
      'From classical machine learning to retrieval-augmented LLM applications and agent workflows.',
    skills: ['Machine Learning', 'Generative AI', 'LLMs', 'RAG', 'LangChain', 'LangGraph', 'XGBoost'],
  },
  {
    id: 'languages',
    label: 'Languages',
    icon: 'code',
    blurb: 'The languages I reach for across backend services, data work and interfaces.',
    skills: ['Python', 'Java', 'JavaScript', 'SQL'],
  },
  {
    id: 'backend',
    label: 'Backend & APIs',
    icon: 'server',
    blurb: 'REST API design and server-side applications, built for integration and scale.',
    skills: ['FastAPI', 'Flask', 'Django', 'REST APIs'],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    icon: 'layout',
    blurb: 'Responsive web and mobile interfaces that pair cleanly with API-driven backends.',
    skills: ['React', 'React Native', 'HTML', 'CSS'],
  },
  {
    id: 'data',
    label: 'Data & Vector Stores',
    icon: 'database',
    blurb: 'Relational storage and vector databases for application data and semantic retrieval.',
    skills: ['MySQL', 'PostgreSQL', 'Vector Databases', 'ChromaDB'],
  },
  {
    id: 'cloud',
    label: 'Cloud & Tools',
    icon: 'cloud',
    blurb: 'Deployment, version control and the protocol layer that connects AI tools to systems.',
    skills: ['AWS', 'Microsoft Azure', 'Git', 'MCP', 'Docker'],
  },
  {
    id: 'testing',
    label: 'Testing & Quality',
    icon: 'shield',
    blurb: 'Automation and accessibility testing that keeps releases dependable and usable.',
    skills: [
      'Selenium',
      'TestNG',
      'Manual Testing',
      'Automation Testing',
      'WCAG Accessibility Testing',
    ],
  },
]

export const projects = [
  {
    title: 'Flight Cancellation Prediction',
    category: 'Machine Learning',
    visual: 'prediction',
    description:
      'An AI/ML forecasting project that predicts flight cancellations with XGBoost, turning historical flight data into an early signal for disruption.',
    stack: ['Python', 'XGBoost', 'Machine Learning', 'Forecasting'],
    links: [],
    accent: 'from-[#1B2364] via-[#2E4BFF] to-[#6D3FD8]',
  },
  {
    title: 'Flight Disruption MCP',
    category: 'AI Agents & MCP',
    visual: 'mcp',
    description:
      'An MCP server for flight disruption workflows, built with FastMCP and Python — connecting AI agents to tools with short-term memory across a conversation.',
    stack: ['FastMCP', 'Python', 'AI Agents', 'Short-term Memory'],
    links: [],
    accent: 'from-[#0E3A46] via-[#0E7490] to-[#4C1D95]',
  },
  {
    title: 'Flight Verification Hub',
    category: 'Mobile',
    visual: 'mobile',
    description:
      'A React Native mobile app for flight verification — a clean, focused interface for checking flight details on the go.',
    stack: ['React Native', 'JavaScript', 'Mobile UI'],
    links: [],
    accent: 'from-[#59202F] via-[#B8325E] to-[#F455A8]',
  },
  {
    title: 'AI Agent & RAG Applications',
    category: 'Generative AI',
    visual: 'rag',
    description:
      'Retrieval-augmented AI agent applications built with LLMs, LangChain, LangGraph and FastAPI, combining document retrieval with multi-step agent reasoning.',
    stack: ['LLMs', 'LangChain', 'LangGraph', 'FastAPI', 'RAG'],
    links: [],
    accent: 'from-[#3A1C6E] via-[#7C5CFF] to-[#F455A8]',
  },
]

export const education = [
  {
    degree: 'Master of Computer Applications (MCA)',
    school: 'Savitribai Phule Pune University',
    period: '2022 – 2024',
    note: 'CGPA 8.1/10',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    school: 'Allahabad University',
    period: '2018 – 2021',
    note: 'CGPA 7.2/10',
  },
]

export const certifications = [
  {
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    icon: 'cloud',
  },
  {
    title: 'Oracle Certified Java Programmer (OCJP)',
    issuer: 'Oracle',
    icon: 'coffee',
  },
]

export const marqueeItems = [
  'Python',
  'Machine Learning',
  'Generative AI',
  'LLMs',
  'RAG',
  'LangChain',
  'LangGraph',
  'XGBoost',
  'FastAPI',
  'React',
  'React Native',
  'AWS',
  'Azure',
  'MCP',
  'Selenium',
  'WCAG Accessibility',
]
