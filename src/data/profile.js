// src/data/profile.js

export const profileData = {
  personal: {
    name: "Sleeva Kumar Goli",
    title: "Software Engineer | Full Stack Developer | AI Enthusiast",
    tagline: "Building intelligent software that solves real-world problems through AI and modern full-stack development.",
    email: "sleevakumargoli@gmail.com",
    phone: "+91 8317501525",
    location: "Andhra Pradesh, India",
    profileImage: "/src/assets/images/profile.jpeg",
    resumeUrl: "/resume.pdf",
  },
  socials: {
    github: "https://github.com/Sleeva1525",
    linkedin: "https://linkedin.com/in/sleeva-k-a1188128a",
  },
  about: {
    story: "I am a passionate Software Engineer focused on crafting high-performance web applications and integrating intelligent solutions. With a strong foundation in computer science and modern full-stack architectures, I design clean, maintainable codebases.",
    pillars: [
      {
        title: "Software Engineering",
        description: "Applying rigorous software life-cycle methodologies, clean architectural patterns, and robust data structures to build highly scalable and reliable applications."
      },
      {
        title: "Full Stack Development",
        description: "Developing seamless end-to-end web experiences utilizing high-performance frameworks like FastAPI and React."
      },
      {
        title: "Artificial Intelligence",
        description: "Leveraging intelligent system modeling, advanced APIs, and agentic workflows to build context-aware, assistive software."
      }
    ]
  },
  skills: {
    frontend: {
      title: "Frontend Engineering",
      description: "Developing highly responsive, interactive, and visually polished user interfaces with smooth, intuitive transitions.",
      technologies: ["React", "JavaScript (ES6+)", "HTML5", "CSS3", "Framer Motion", "Vite"]
    },
    backend: {
      title: "Backend & Systems",
      description: "Designing reliable, high-throughput backend APIs and database schemas built with security and speed in mind.",
      technologies: ["FastAPI", "Python", "MongoDB", "PostgreSQL", "REST APIs", "Node.js"]
    },
    programming: {
      title: "Computer Science Core",
      description: "Writing optimal code grounded in rigorous computer science principles, algorithms, and logical problem solving.",
      technologies: ["Java", "SQL", "Data Structures", "Algorithms", "Object-Oriented Programming"]
    }
  },
  featuredProject: {
    title: "AI-Powered College Chat Assistant",
    tagline: "An intelligent context-aware assistant developed during my Cantilever Labs Proternship Training on AIML.",
    problem: "Students and prospective applicants frequently experience delays navigating scattered institutional resources, looking up course curricula, or trying to find quick answers regarding campus schedules and admissions.",
    solution: "A high-performance assistant using custom Natural Language Processing and LLM pipelines integrated with institutional data. The system interprets complex user queries to offer dynamic, context-specific answers instantly.",
    features: [
      "Contextual Q&A: Interprets college-specific databases to resolve complex natural language user queries.",
      "Smart Course & Curriculum Lookup: Provides instant lookups for branch schedules and syllabus modules.",
      "Admissions & FAQs: Seamlessly processes routine enrollment questions, reducing manual administration load.",
      "Optimized Data Pipeline: Built with structured schemas for quick responses and scalable context loading."
    ],
    techStack: ["React", "Python", "FastAPI", "MongoDB", "REST APIs", "Framer Motion"],
    links: {
      github: "https://github.com/Sleeva1525/ai-college-chat-assistant",
      demo: "#"
    }
  },
  education: [
    {
      degree: "Bachelor of Technology in Computer Science and Engineering (Core)",
      institution: "Geethanjali College of Engineering and Technology",
      duration: "2023 — 2027",
      details: "Focusing on advanced computer science foundations, algorithms, distributed systems, and network communication protocols. Actively working on software engineering team structures and building modern practical projects."
    },
    {
      degree: "Intermediate Education (MPC)",
      institution: "Bhashyam Junior College",
      duration: "2021 — 2023",
      details: "Completed academic coursework in Mathematics, Physics, and Chemistry (MPC) to establish robust analytical, mathematical, and logical problem-solving abilities."
    },
    {
      degree: "Secondary School Education (ICSE)",
      institution: "Loyola Public School",
      duration: "2011 — 2021",
      details: "Acquired a strong foundational base under the Council for the Indian School Certificate Examinations, focusing on critical communication, scientific methodology, and fundamental sciences."
    }
  ],
  internships: [
    {
      role: "AIML Proternship Intern",
      company: "Cantilever Labs",
      collab: "in collaboration with Geethanjali College of Engineering and Technology",
      duration: "2025",
      details: "Successfully completed hands-on project architecture training focused on Artificial Intelligence and Machine Learning implementation. Developed, optimized, and deployed the AI-Powered College Chat Assistant utilizing highly structured data retrieval schemas."
    }
  ],
  certifications: [
    {
      title: "MongoDB Certified Associate Developer (Global Credential)",
      issuer: "MongoDB, Inc.",
      issueDate: "May 27, 2025",
      license: "MDBiujwo2p1w8",
      verifyUrl: "https://university.mongodb.com/",
      badge: "🍃"
    }
  ]
};