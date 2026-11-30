import type { Portfolio } from "./types";

export const portfolio: Portfolio = {
  profile: {
    name: "Zamokuhle Masondo",
    title: "Software Engineer | AI Engineer | Python Developer",
    location: "South Africa",
    availability: "Open to remote opportunities worldwide.",
    email: "zamokuhlemasondo6@gmail.com",
    github: "https://github.com/Zamokuhle23",
    githubUsername: "Zamokuhle23",
    linkedin: "https://www.linkedin.com/in/zamokuhlemasondo/",
    summary: [
      "I'm a Software Engineer and AI Engineer with 4+ years of experience building backend systems, AI-powered applications and full-stack software.",
      "My strongest areas are Python backend engineering, machine learning, generative AI, LLM applications, agentic systems and software architecture.",
      "I enjoy building practical products, exploring difficult engineering problems and turning ideas into working software.",
      "I hold a BSc in Software Engineering from Kazan Federal University, Russia, graduating with a 91.6% GPA.",
      "Currently working remotely with an international engineering team at Talenteam.",
    ],
    resumeSummary:
      "Software Engineer with 4+ years of experience building backend systems, AI-powered applications and full-stack software. Strong expertise in Python, API development, distributed systems and generative AI, with additional experience in TypeScript and modern web technologies. Experienced in building LLM applications, RAG pipelines, AI agents and data-driven systems. Open-source contributor with experience working in remote international engineering teams.",
    currently:
      "AI Engineer at Talenteam · remote, international engineering team",
    focus: "Python · LLMs · backend systems",
    wallpaper: "/media/wallpaper.jpg",
    resumeFile: "/resume.pdf",
  },
  projects: [
    {
      id: "autonomous-job-search",
      name: "Autonomous Job Search Platform",
      tagline: "AI-assisted job discovery and application workflows",
      description: [
        "An AI-assisted platform for discovering relevant job opportunities and automating parts of the job application workflow.",
        "Includes scheduled job discovery, external integrations, persistent application state and browser-based workflows.",
        "Designed with safeguards and tracking for autonomous actions. The architecture is relevant to autonomous agent platforms such as Hermes Agent.",
      ],
      technologies: [
        "Python",
        "Django",
        "AI agents",
        "APIs",
        "Browser automation",
      ],
      status: "Ongoing",
      statusTone: "active",
      links: [],
      accent: "from-[#0ea5e9] via-[#6366f1] to-[#8b5cf6]",
    },
    {
      id: "llm-job-architecture",
      name: "Fine-tuning LLM for Job Architecture",
      tagline: "Domain-specific LLM adaptation for job architecture",
      description: [
        "Fine-tuning large language models for job architecture tasks.",
      ],
      technologies: ["LLMs", "Fine-tuning", "NLP"],
      status: "Ongoing",
      statusTone: "active",
      links: [],
      accent: "from-[#8b5cf6] via-[#6366f1] to-[#0ea5e9]",
    },
    {
      id: "self-driving-car",
      name: "Self-Driving Car",
      tagline: "Camera-based autonomous steering on a Raspberry Pi",
      description: [
        "Self-driving RC car prototype built with a Raspberry Pi, camera input and a Keras end-to-end steering model.",
        "Includes webcam frame capture, manual driving data collection, image preprocessing and GPIO motor control for real-time inference.",
      ],
      technologies: [
        "Python",
        "TensorFlow / Keras",
        "OpenCV",
        "Raspberry Pi GPIO",
        "NumPy",
      ],
      status: "Public prototype",
      statusTone: "prototype",
      links: [
        {
          label: "Repository",
          url: "https://github.com/Zamokuhle23/self_navigating",
        },
      ],
      accent: "from-[#22d3ee] via-[#3b82f6] to-[#1e40af]",
    },
    {
      id: "recommendation-engine",
      name: "Recommendation Engine",
      tagline: "Private recommendation systems project",
      description: [
        "A private recommendation engine project.",
        "Details are available on request.",
      ],
      technologies: ["Recommendation systems", "Machine learning"],
      status: "Private",
      statusTone: "private",
      links: [],
      accent: "from-[#a855f7] via-[#7c3aed] to-[#312e81]",
    },
    {
      id: "fundzaai",
      name: "FundzaAI",
      tagline: "AI-powered EGCSE and IGCSE exam preparation",
      description: [
        "AI-powered educational technology focused on EGCSE and IGCSE preparation.",
        "Works with educational document ingestion, retrieval-augmented generation and adaptive learning.",
        "Includes work involving Bayesian Knowledge Tracing and learner progress tracking.",
      ],
      technologies: [
        "Python",
        "Django",
        "PostgreSQL",
        "pgvector",
        "RAG",
        "AI",
      ],
      status: "Ongoing",
      statusTone: "active",
      links: [],
      accent: "from-[#22c55e] via-[#0d9488] to-[#0f766e]",
    },
    {
      id: "smartadapter",
      name: "SmartAdapter",
      tagline: "AI-assisted adaptive learning platform",
      description: [
        "AI-assisted adaptive learning platform with a modern web frontend and an AI-oriented backend.",
        "Frontend built with Next.js, TypeScript and Tailwind CSS.",
        "Backend work includes Django REST Framework, Django Channels, Celery, Redis, PostgreSQL and pgvector.",
        "Includes RAG-based tutoring and adaptive learning concepts.",
      ],
      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Django REST Framework",
        "Django Channels",
        "Celery",
        "Redis",
        "PostgreSQL",
        "pgvector",
        "RAG",
      ],
      status: "Public repositories",
      statusTone: "public",
      links: [
        {
          label: "Frontend",
          url: "https://github.com/Zamokuhle23/smartadapter",
        },
        {
          label: "Backend",
          url: "https://github.com/Zamokuhle23/smartadapterBackend",
        },
      ],
      accent: "from-[#f59e0b] via-[#f97316] to-[#ef4444]",
    },
    {
      id: "qinance",
      name: "Qinance",
      tagline: "Interoperable payment infrastructure",
      description: [
        "Founder-led interoperable payment infrastructure initiative.",
        "Focused on API-driven integration and payment interoperability.",
        "Built to prototype infrastructure for financial institutions and payment service providers.",
        "Controlled prototype, not yet production-integrated with banks.",
      ],
      technologies: [
        "Python",
        "Django",
        "APIs",
        "Payment infrastructure",
      ],
      status: "Controlled prototype",
      statusTone: "prototype",
      links: [
        {
          label: "Backend",
          url: "https://github.com/Zamokuhle23/Qinance-Backend",
        },
      ],
      accent: "from-[#64748b] via-[#334155] to-[#0f172a]",
    },
    {
      id: "hospital-management-api",
      name: "Hospital Management API",
      tagline: "Django REST API for doctors, patients and appointments",
      description: [
        "Django REST API for managing doctors, patients and appointments.",
        "Includes model serializers, viewsets and unit tests for doctor signup, patient creation and appointment booking.",
      ],
      technologies: ["Python", "Django", "Django REST Framework", "SQLite"],
      status: "Public repository",
      statusTone: "public",
      links: [
        {
          label: "Repository",
          url: "https://github.com/Zamokuhle23/Ayulla",
        },
      ],
      accent: "from-[#fb7185] via-[#e11d48] to-[#881337]",
    },
  ],
  skills: [
    {
      name: "Programming",
      items: ["Python", "TypeScript", "JavaScript", "Java", "C++", "Go", "SQL"],
    },
    {
      name: "Backend",
      items: [
        "Django",
        "Django REST Framework",
        "FastAPI",
        "REST APIs",
        "Asynchronous processing",
      ],
    },
    {
      name: "AI / ML",
      items: [
        "Machine Learning",
        "LLMs",
        "RAG",
        "NLP",
        "Embeddings",
        "Semantic search",
        "AI agents",
        "Tool-calling workflows",
        "Model evaluation",
      ],
    },
    {
      name: "Frontend",
      items: ["React", "Next.js", "HTML", "CSS", "Tailwind CSS"],
    },
    {
      name: "Databases",
      items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "pgvector"],
    },
    {
      name: "Infrastructure",
      items: [
        "Docker",
        "Kubernetes",
        "AWS",
        "GCP",
        "Linux",
        "Terraform",
        "Ansible",
        "CI/CD",
      ],
    },
    {
      name: "Engineering",
      items: [
        "Git",
        "GitHub Actions",
        "Pytest",
        "JUnit",
        "API integration testing",
        "System design",
      ],
    },
  ],
  experience: [
    {
      role: "AI Engineer",
      company: "Talenteam",
      period: "March 2024 – Present",
      location: "Remote · UK-headquartered company",
      bullets: [
        "Build Python-based backend services and AI-powered applications in a distributed international engineering team.",
        "Develop LLM and NLP workflows for processing unstructured information and generating structured insights.",
        "Implement semantic search, embeddings and retrieval-based capabilities.",
        "Design and maintain APIs and supporting data-processing components.",
        "Test, evaluate and improve AI-powered functionality through iterative development.",
        "Contribute to engineering quality, responsible AI practices and maintainable software.",
      ],
    },
    {
      role: "Founder & Lead AI Engineer",
      company: "Qinance",
      period: "2025 – Present",
      location: "South Africa",
      bullets: [
        "Lead technical development of an interoperable payment infrastructure initiative.",
        "Develop Python backend services and API components using Django and related technologies.",
        "Work on backend architecture, data handling and secure service integration.",
        "Build and test prototype functionality, taking ownership of technical implementation and problem-solving.",
      ],
    },
    {
      role: "Software Engineer",
      company: "Kazan Federal University",
      period: "2020 – 2023",
      location: "Russia",
      bullets: [
        "Developed software engineering skills through academic and practical software development projects.",
        "Applied programming, algorithms, data structures and software design principles to engineering problems.",
        "Built a foundation in backend development, databases and systematic problem-solving.",
      ],
    },
  ],
  education: {
    degree: "BSc Software Engineering",
    school: "Kazan Federal University",
    location: "Russia",
    period: "2019 – 2023",
    gpa: "91.6%",
    note: "Scholarship awarded based on Cambridge examination results, ranking among the top four nationally.",
  },
  certifications: [
    {
      issuer: "MIT Open Learning",
      items: [
        "Foundations of Data Analytics and Machine Learning",
        "Supervised and Unsupervised Learning",
        "Foundations of Neural Networks",
        "Hands-on Deep Learning",
        "Large Language Models",
        "Multimodal AI",
        "Generative AI and AI in Finance",
      ],
    },
  ],
  openSource: {
    project: "Unify AI / Ivy",
    summary:
      "Designed and implemented functionality in the Unify AI open-source ecosystem, with contributions accepted into the project.",
    details: [
      "Contributed code to Ivy, the unified AI framework in the Unify AI ecosystem.",
      "Designed and implemented functionality through the upstream review and merge process.",
    ],
    pullRequests: [
      {
        number: 19870,
        url: "https://github.com/unifyai/ivy/pull/19870",
        merged: "18 Aug 2023",
      },
      {
        number: 21310,
        url: "https://github.com/unifyai/ivy/pull/21310",
        merged: "4 Aug 2023",
      },
    ],
  },
  notifications: [
    {
      id: "contact",
      app: "contact",
      appName: "Contact",
      time: "now",
      title: "Open to remote opportunities worldwide",
      body: "Software Engineer · AI Engineer · available worldwide.",
    },
    {
      id: "projects",
      app: "projects",
      appName: "Projects",
      time: "1h ago",
      title: "Selected work",
      body: "AI platforms, backend systems and payment infrastructure.",
    },
    {
      id: "resume",
      app: "resume",
      appName: "Resume",
      time: "Today",
      title: "Résumé ready",
      body: "Experience, skills and a downloadable CV.",
    },
  ],
};

export function mailtoHref(email: string, subject: string): string {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
}
