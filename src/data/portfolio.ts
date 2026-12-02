export type ProjectCategory = "All" | "Full-Stack & AI" | "Backend & IoT";

export interface NavItem {
  id: string;
  label: string;
}

export interface EngineeringHighlight {
  id: string;
  title: string;
  description: string;
  metric: string;
  iconName: "layers" | "cpu" | "sparkles" | "shield";
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  priorityLabel: string;
  skills: string[];
  iconName: "code" | "globe" | "database" | "brain" | "terminal" | "shield";
}

export interface ProjectArchitecture {
  overview: string;
  systemComponents: {
    layer: string;
    technology: string;
    responsibility: string;
  }[];
  apiEndpoints: {
    method: "GET" | "POST" | "PUT" | "WS";
    path: string;
    description: string;
  }[];
  databaseSchema: {
    table: string;
    columns: string;
    purpose: string;
  }[];
  engineeringOutcomes: string[];
}

export interface Project {
  id: string;
  title: string;
  badge: string;
  category: Exclude<ProjectCategory, "All">;
  tags: string[];
  summary: string;
  bullets: string[];
  githubUrl: string;
  architecture: ProjectArchitecture;
}

export interface Achievement {
  id: string;
  title: string;
  event: string;
  organization: string;
  category: string;
  highlight: string;
}

export interface EducationItem {
  id: string;
  period: string;
  degree: string;
  institution: string;
  score: string;
  details: string;
}

export const PROFILE = {
  name: "Pramoth B",
  availability: "Open to Software Engineer & Full-Stack Developer Roles",
  headline: "Hi, I'm Pramoth B",
  subheadline: "Software Engineer | Full-Stack Web & AI Systems Developer",
  bio: "Computer Science undergraduate specializing in building scalable web applications, RESTful backend architectures, and AI-powered software solutions. Strong foundation in Data Structures & Algorithms (C++), relational/NoSQL databases, and clean production code.",
  email: "pramothbalu12@gmail.com",
  phone: "+91 9585322738",
  location: "Coimbatore, Tamil Nadu, India",
  resumePath: "/Pramoth_B_Software_Developer_Resume.pdf",
  githubUrl: "https://github.com/Pramoth162",
  linkedinUrl: "https://www.linkedin.com/in/pramoth-balakrishnan-a4090532b",
  // TODO: Add LeetCode/AtCoder profile URL
  competitiveCodingUrl: "#",
};

export const NAV_ITEMS: NavItem[] = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "engineering-dsa", label: "Engineering & DSA" },
  { id: "achievements", label: "Achievements" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const ENGINEERING_HIGHLIGHTS: EngineeringHighlight[] = [
  {
    id: "dsa",
    title: "Software Engineering & C++ DSA (1st Focus)",
    description: "C++17 / STL Problem Solving (Trees, DP, Greedy, Graphs, Hashing)",
    metric: "01 / C++ DSA",
    iconName: "cpu",
  },
  {
    id: "full-stack",
    title: "Java, OOP & Full-Stack Systems",
    description: "Java OOP, React.js, Node.js, FastAPI, Flask & REST APIs",
    metric: "02 / Java + Web",
    iconName: "layers",
  },
  {
    id: "ai-data",
    title: "AI & Data Systems",
    description: "Local LLMs (Ollama), ML Pipelines, SQL & MongoDB",
    metric: "03 / AI + Data",
    iconName: "sparkles",
  },
  {
    id: "security",
    title: "Security-Aware Coding",
    description: "JWT Auth, RBAC & SHA-256 Best Practices",
    metric: "04 / AppSec",
    iconName: "shield",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages-cs",
    title: "Languages & Core CS (C++ DSA Priority)",
    subtitle: "1st Preference: C++ & DSA problem-solving, followed by Java OOP & Python",
    priorityLabel: "01 / C++ & CORE CS",
    iconName: "code",
    skills: [
      "C++ (DSA Priority)",
      "Data Structures & Algorithms",
      "Java (OOP)",
      "Python",
      "SQL",
      "Object-Oriented Programming (OOP)",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
  {
    id: "frontend-backend",
    title: "Frontend & Backend Development",
    subtitle: "Modern web interfaces & high-throughput API services",
    priorityLabel: "02 / FULL-STACK",
    iconName: "globe",
    skills: [
      "React.js",
      "Node.js",
      "FastAPI",
      "Flask",
      "REST APIs",
      "HTML5",
      "CSS3",
    ],
  },
  {
    id: "databases-orm",
    title: "Databases & ORM",
    subtitle: "Relational schema modeling, NoSQL stores & query layers",
    priorityLabel: "03 / DATA LAYER",
    iconName: "database",
    skills: ["MySQL", "SQLite", "MongoDB", "SQLAlchemy"],
  },
  {
    id: "ai-ml",
    title: "AI & Machine Learning Integration",
    subtitle: "Local LLM orchestration & anomaly detection pipelines",
    priorityLabel: "04 / AI SYSTEMS",
    iconName: "brain",
    skills: [
      "Ollama (Local LLMs)",
      "Random Forest",
      "Isolation Forest",
      "Data Processing Pipelines",
    ],
  },
  {
    id: "tools-devops",
    title: "Developer Tools & DevOps Basics",
    subtitle: "Version control, IDE tooling & lightweight IoT messaging",
    priorityLabel: "05 / TOOLING",
    iconName: "terminal",
    skills: ["Git", "GitHub", "VS Code", "Eclipse", "MQTT"],
  },
  {
    id: "app-security",
    title: "Application Security (Supporting Skill)",
    subtitle: "Hardened authentication, access control & integrity checks",
    priorityLabel: "06 / SUPPORTING",
    iconName: "shield",
    skills: [
      "JWT Authentication",
      "Role-Based Access Control (RBAC)",
      "SHA-256 Hashing",
      "Intrusion Detection",
    ],
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Full-Stack & AI",
  "Backend & IoT",
];

export const PROJECTS: Project[] = [
  {
    id: "ai-knowledge-assistant",
    title: "AI Personal Knowledge Assistant",
    badge: "Featured AI & Backend Showcase",
    category: "Full-Stack & AI",
    tags: ["Python", "FastAPI", "SQLAlchemy", "SQLite", "Ollama", "REST API"],
    summary:
      "A local-first AI software application designed for structured knowledge storage, semantic retrieval, and natural-language conversational querying.",
    bullets: [
      "Architected a modular, high-performance REST backend using FastAPI with clean request/response validation.",
      "Designed structured relational database schemas and ORM models using SQLAlchemy and SQLite for reliable persistence and fast querying.",
      "Integrated Ollama for local LLM inference, enabling low-latency, privacy-preserving conversational knowledge retrieval.",
    ],
    githubUrl: "https://github.com/Pramoth162",
    architecture: {
      overview:
        "Built on a decoupled three-tier architecture separating FastAPI HTTP routing, service-layer retrieval logic, SQLAlchemy persistence, and local Ollama LLM inference so personal notes remain 100% private and offline-capable.",
      systemComponents: [
        {
          layer: "API & Validation Layer",
          technology: "FastAPI + Pydantic v2",
          responsibility:
            "Exposes typed REST endpoints, validates payloads at runtime, and generates OpenAPI documentation automatically.",
        },
        {
          layer: "Persistence & ORM",
          technology: "SQLAlchemy + SQLite",
          responsibility:
            "Manages normalized note entities, tags, embeddings metadata, and conversational session history with transactional safety.",
        },
        {
          layer: "Local Inference Engine",
          technology: "Ollama Runtime",
          responsibility:
            "Streams grounded natural-language responses from local LLM weights using retrieved context chunks without external cloud calls.",
        },
      ],
      apiEndpoints: [
        {
          method: "POST",
          path: "/api/v1/notes",
          description: "Ingests structured notes, extracts tags, and persists records via SQLAlchemy.",
        },
        {
          method: "GET",
          path: "/api/v1/notes/search",
          description: "Performs indexed keyword and semantic context lookup across stored entries.",
        },
        {
          method: "POST",
          path: "/api/v1/chat/query",
          description: "Retrieves top relevant knowledge snippets and prompts local Ollama inference.",
        },
      ],
      databaseSchema: [
        {
          table: "knowledge_items",
          columns: "id (PK), title, content, source_type, created_at, updated_at",
          purpose: "Primary normalized store for structured personal documents and notes.",
        },
        {
          table: "tags & item_tags",
          columns: "id (PK), name (UNIQUE), item_id (FK), tag_id (FK)",
          purpose: "Many-to-many relational indexing for rapid topic filtering.",
        },
        {
          table: "chat_messages",
          columns: "id (PK), session_id, role, message, context_refs, timestamp",
          purpose: "Maintains conversational history with traceable source citations.",
        },
      ],
      engineeringOutcomes: [
        "Zero external API dependency — complete data privacy via local Ollama execution.",
        "Clean separation of routers, schemas, models, and LLM services for unit testability.",
        "Sub-second structured retrieval across local SQLite indexes prior to LLM synthesis.",
      ],
    },
  },
  {
    id: "industrial-safety-system",
    title: "AI-Powered Industrial Safety & Predictive Maintenance System",
    badge: "Real-Time Telemetry & ML Pipeline",
    category: "Backend & IoT",
    tags: ["Python", "Flask", "MQTT", "ESP32", "Machine Learning", "SQLite", "JWT"],
    summary:
      "An end-to-end real-time monitoring platform and analytics dashboard ingesting live IoT telemetry for predictive maintenance and risk detection.",
    bullets: [
      "Engineered an event-driven data ingestion pipeline using MQTT and ESP32 microcontrollers to stream real-time environmental telemetry.",
      "Built a full-stack Flask web dashboard visualizing live sensor metrics, historical logs, anomaly alerts, and risk classifications.",
      "Integrated Random Forest classification and Isolation Forest anomaly detection models to automate predictive maintenance alerts.",
      "Implemented production-grade access controls using JWT authentication, RBAC, and SHA-256 password hashing.",
    ],
    githubUrl: "https://github.com/Pramoth162",
    architecture: {
      overview:
        "An event-driven telemetry and predictive analytics platform connecting ESP32 edge nodes over MQTT to a Python ingestion worker, dual-model ML inference pipeline, SQLite time-series storage, and a RBAC-protected Flask dashboard.",
      systemComponents: [
        {
          layer: "Edge & Event Broker",
          technology: "ESP32 + MQTT Broker",
          responsibility:
            "Publishes environmental readings (temperature, gas, vibration) at fixed intervals to partitioned MQTT topics.",
        },
        {
          layer: "ML Scoring Pipeline",
          technology: "Random Forest + Isolation Forest",
          responsibility:
            "Evaluates incoming telemetry vectors to classify equipment risk states and flag out-of-distribution anomalies.",
        },
        {
          layer: "Backend & Security",
          technology: "Flask + SQLite + JWT/RBAC",
          responsibility:
            "Serves live telemetry APIs and dashboard views guarded by stateless JWT tokens, role checks, and SHA-256 credentials.",
        },
      ],
      apiEndpoints: [
        {
          method: "POST",
          path: "/api/auth/login",
          description: "Validates SHA-256 hashed credentials and issues role-scoped JWT access tokens.",
        },
        {
          method: "GET",
          path: "/api/telemetry/live",
          description: "Returns latest sensor snapshots, risk classification labels, and anomaly scores.",
        },
        {
          method: "GET",
          path: "/api/alerts/history",
          description: "Fetches paginated predictive maintenance events filtered by severity and role.",
        },
      ],
      databaseSchema: [
        {
          table: "sensor_telemetry",
          columns: "id (PK), device_id, metrics_json, risk_level, anomaly_flag, recorded_at",
          purpose: "Persists ingested MQTT frames alongside real-time ML classification outputs.",
        },
        {
          table: "maintenance_alerts",
          columns: "id (PK), telemetry_id (FK), severity, status, acknowledged_by",
          purpose: "Tracks automated risk alerts and operator resolution workflows.",
        },
        {
          table: "users",
          columns: "id (PK), username, password_sha256, role (admin/operator)",
          purpose: "Stores hashed credentials and RBAC role assignments for dashboard access.",
        },
      ],
      engineeringOutcomes: [
        "Decoupled edge telemetry ingestion from dashboard rendering using asynchronous MQTT pub/sub.",
        "Combined supervised risk classification (Random Forest) with unsupervised outlier detection (Isolation Forest).",
        "Enforced least-privilege access control across operator and administrator dashboard routes.",
      ],
    },
  },
];

export const DSA_CORE_STRUCTURES: string[] = [
  "Arrays",
  "Strings",
  "Hashing",
  "Linked Lists",
  "Stacks",
  "Queues",
  "Binary Trees",
  "BSTs",
];

export const DSA_PARADIGMS: string[] = [
  "Recursion",
  "Greedy Algorithms",
  "Dynamic Programming",
  "Two-Pointers",
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "srishti-vidyut",
    title: "Second Runner-Up — SRISHTI-VIDYUT'25 Innovation Hackathon",
    event: "SRISHTI-VIDYUT'25",
    organization: "Karpagam College of Engineering",
    category: "Software & System Innovation",
    highlight:
      "Recognized for designing and delivering an end-to-end engineering solution under competitive hackathon constraints.",
  },
  {
    id: "threads-ctf",
    title: "1st Prize — Threads 2025 Capture The Flag (CTF)",
    event: "Threads 2025",
    organization: "Team Participation",
    category: "Applied Systems & Security Problem Solving",
    highlight:
      "Secured 1st place by solving multi-domain systems analysis, algorithmic, and security challenges as a team.",
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "be-cse",
    period: "2024 – 2028",
    degree: "B.E. Computer Science and Engineering (Cyber Security)",
    institution: "Karpagam College of Engineering, Coimbatore, India",
    score: "CGPA: 7.8",
    details:
      "Core coursework in Data Structures & Algorithms, Object-Oriented Programming, DBMS, Operating Systems, Computer Networks, and Application Security.",
  },
  {
    id: "hsc",
    period: "2023 – 2024",
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Green Park International School, Dharmapuri, India",
    score: "Percentage: 71.2%",
    details: "Focused on Mathematics, Physics, and Computer Science fundamentals.",
  },
  {
    id: "sslc",
    period: "2021 – 2022",
    degree: "Secondary School Leaving Certificate (SSLC)",
    institution: "Green Park International School, Dharmapuri, India",
    score: "Percentage: 71.8%",
    details: "Completed secondary education with strong analytical foundations.",
  },
];
