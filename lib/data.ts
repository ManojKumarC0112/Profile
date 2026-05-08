export const siteConfig = {
  name: "Manoj Kumar C",
  title: "AI Systems Engineer",
  tagline: "Engineering Intelligent Systems for the Future",
  subtagline: "AI Systems • Backend Infrastructure • Machine Learning • Zero-Trust Architecture • Intelligent Automation",
  intro:
    "AI systems engineer and backend developer focused on building intelligent infrastructure, privacy-first AI systems, scalable backend architectures, and real-world automation platforms.",
  email: "manojkchandrashekar@gmail.com",
  linkedin: "https://www.linkedin.com/in/manoj-kumar-c-9164a3338/",
  github: "https://github.com/ManojKumarC0112",
};

export const techStack = [
  { name: "Python", category: "Core Language", icon: "🐍" },
  { name: "FastAPI", category: "Backend", icon: "⚡" },
  { name: "Django", category: "Backend", icon: "🎯" },
  { name: "Flask", category: "Backend", icon: "🔥" },
  { name: "REST APIs", category: "Architecture", icon: "🔗" },
  { name: "Machine Learning", category: "AI/ML", icon: "🧠" },
  { name: "AI Systems", category: "AI/ML", icon: "🤖" },
  { name: "RAG Systems", category: "AI/ML", icon: "📡" },
  { name: "LLMs", category: "AI/ML", icon: "💡" },
  { name: "Zero-Trust Security", category: "Security", icon: "🔐" },
  { name: "IoT Systems", category: "Hardware", icon: "📟" },
  { name: "SQLite", category: "Database", icon: "🗃️" },
  { name: "ChromaDB", category: "Database", icon: "🔵" },
  { name: "Next.js", category: "Frontend", icon: "▲" },
  { name: "JavaScript", category: "Frontend", icon: "⚡" },
  { name: "Git & GitHub", category: "Tools", icon: "🌿" },
  { name: "Backend Architecture", category: "Architecture", icon: "🏗️" },
  { name: "Automation", category: "Systems", icon: "⚙️" },
  { name: "Ollama", category: "AI/ML", icon: "🦙" },
  { name: "Celery & Redis", category: "Backend", icon: "🔄" },
];

export const projects = [
  {
    id: "rag",
    number: "01",
    title: "Secure Enterprise RAG",
    subtitle: "Zero-Trust Data Intelligence",
    tagline: "Enterprise-grade AI retrieval system with mathematically enforced security boundaries.",
    description:
      "A production-ready Retrieval-Augmented Generation platform implementing hierarchical zero-trust security architecture for enterprise environments. Every chunk of data carries its own security clearance — enforced at retrieval time, not access time.",
    features: [
      "Chunk-level clearance security",
      "Dynamic security policy engine",
      "Explainable AI with source citations",
      "Role-based secure retrieval",
      "AI-powered classification system",
      "Real-time admin analytics dashboard",
      "PII sanitization pipeline",
      "FastAPI + ChromaDB architecture",
    ],
    tech: ["FastAPI", "ChromaDB", "Next.js", "SQLite", "Ollama", "Qwen2-0.5b"],
    accentColor: "#3b82f6",
    glowColor: "rgba(59, 130, 246, 0.3)",
    github: "https://github.com/ManojKumarC0112/Secure_enterprise_rag",
    mockupType: "rag" as const,
  },
  {
    id: "zenith",
    number: "02",
    title: "Zenith Intelligence",
    subtitle: "Personal Intelligence Engine",
    tagline: "An AI-native productivity intelligence system that learns human cognitive behaviour locally.",
    description:
      "A privacy-first intelligent productivity engine that observes computer behaviour, models cognitive patterns using machine learning, and proactively recommends optimal work strategies — entirely on-device with zero cloud dependency.",
    features: [
      "ML-driven behavioural modelling",
      "Schedule optimisation engine",
      "Contextual AI decision system",
      "Habit influence graph",
      "Time-series forecasting (Prophet)",
      "UCB1 contextual bandit system",
      "Local LLM integration (Ollama)",
      "Offline-first architecture",
    ],
    tech: ["Django", "Celery", "Redis", "Prophet", "Ollama", "Next.js", "SQLite"],
    accentColor: "#a855f7",
    glowColor: "rgba(168, 85, 247, 0.3)",
    github: "https://github.com/ManojKumarC0112/Zenith-Intelligence",
    mockupType: "zenith" as const,
  },
  {
    id: "smartcane",
    number: "03",
    title: "Smart Cane AI System",
    subtitle: "Assistive Intelligence for Safer Navigation",
    tagline: "Assistive Intelligence for Safer Navigation — real-world IoT meets AI.",
    description:
      "An AI-powered assistive device integrating obstacle detection, GPS emergency response, and voice assistance into a smart cane for visually impaired individuals. Ranked 3rd Place among 650 competing teams at Innovation Expo.",
    features: [
      "Real-time obstacle detection",
      "GPS emergency response system",
      "Voice assistance interface",
      "IoT sensor integration",
      "Smart safety monitoring",
      "Award-winning design",
    ],
    tech: ["Python", "IoT", "GPS", "Voice AI", "Embedded Systems"],
    badge: "🏆 3rd Place — 650 Teams",
    accentColor: "#22d3ee",
    glowColor: "rgba(34, 211, 238, 0.3)",
    github: "",
    mockupType: "smartcane" as const,
  },
  {
    id: "krishi",
    number: "04",
    title: "Krishi Sakhi",
    subtitle: "AI-Powered Smart Agriculture",
    tagline: "AI-Powered Smart Agriculture Assistant empowering rural farmers with intelligent insights.",
    description:
      "A smart agriculture intelligence system providing crop disease prediction, AI advisory, and weather analysis to empower farmers with data-driven decision making for higher yields and reduced losses. Won 2nd Place at Mini SIH 2026 against 80 teams.",
    features: [
      "Crop disease prediction",
      "AI advisory system",
      "Real-time weather analysis",
      "Smart farming recommendations",
      "Agricultural intelligence engine",
    ],
    tech: ["Python", "Machine Learning", "AI Systems", "Agricultural Data"],
    badge: "🏆 2nd Place — Mini SIH",
    accentColor: "#10b981",
    glowColor: "rgba(16, 185, 129, 0.3)",
    github: "https://github.com/ManojKumarC0112/krishi_sakhi",
    mockupType: "krishi" as const,
  },
];

export const achievements = [
  {
    year: "April 2026",
    title: "2nd Place — Mini SIH Hackathon",
    description:
      "Competed against 80 teams with the Krishi Sakhi AI agriculture platform and secured 2nd place with an intelligent crop advisory system.",
    icon: "🏆",
    highlight: true,
  },
  {
    year: "May 2024",
    title: "3rd Place — Innovation Expo",
    description:
      "Smart Cane AI System ranked among the top projects out of 650 participating teams — combining IoT hardware with real-time AI inference.",
    icon: "🏆",
    highlight: true,
  },
  {
    year: "2024",
    title: "Meta Backend Developer Certificate",
    description:
      "Completed the Meta Backend Developer Professional Certificate on Coursera — covering APIs, Django, backend systems, databases, and REST architecture.",
    icon: "🎓",
    highlight: false,
  },
  {
    year: "2024",
    title: "Enterprise AI Systems Engineering",
    description:
      "Built advanced Zero-Trust RAG infrastructure and privacy-first AI systems — production-grade engineering from architecture to deployment.",
    icon: "🔐",
    highlight: false,
  },
  {
    year: "2024",
    title: "Zenith Intelligence Engine",
    description:
      "Developed a fully local-first AI productivity intelligence system using behavioural ML pipelines, contextual bandits, and intelligent automation.",
    icon: "🧠",
    highlight: false,
  },
];

export const aboutCards = [
  {
    title: "AI Systems Engineering",
    description: "Designing intelligent systems that think, adapt, and solve — from RAG pipelines to ML inference engines.",
    icon: "🤖",
  },
  {
    title: "Backend Architecture",
    description: "Scalable, production-grade backend systems with FastAPI, Django, and modern API-first design patterns.",
    icon: "🏗️",
  },
  {
    title: "Privacy-First AI",
    description: "Building AI that keeps data local, enforces zero-trust boundaries, and never compromises on privacy.",
    icon: "🔐",
  },
  {
    title: "Intelligent Automation",
    description: "Creating autonomous systems that reduce friction, optimize decisions, and work without human intervention.",
    icon: "⚙️",
  },
];

export const visionStatements = [
  "Building AI that respects human privacy",
  "Creating systems that solve real problems",
  "Engineering infrastructure for the next decade",
  "Designing intelligent systems, not just software",
];
