export const PERSONAL_INFO = {
  brandLeft: "PP",
  brandRight: "PORTFOLIO",
  name: "Pushkar Prakash",
  role: "Full-Stack React & Python Security Engineer",
  headlineTag: "OPEN FOR SOFTWARE & SECURITY ROLES",
  tagline:
    "Engineering resilient real-time web systems, full-stack messaging platforms, and automated phishing threat defenses.",
  location: "Roorkee, Uttarakhand · Chandigarh, India",
  address: "# 216, Old Tehsil Vishwakarma Chowk, Roorkee, UK (247667)",
  email: "pushkarprakash4545@gmail.com",
  phone: "+91 8534076097",
  phoneHref: "tel:+918534076097",
  github: "https://github.com/pushkarprakash4545-dev",
  resumePath: "/resume.pdf",
  availability: "Open for Full-Time SDE / Security & Freelance Roles",
  languages: ["English", "Hindi"],
  interests: ["Cyber Security", "System Architecture", "Cricket", "Travelling"],
};

export const HERO_METRICS = [
  { value: "02", label: "Live Systems Deployed" },
  { value: "99%", label: "Compliance Accuracy @ Concentrix" },
  { value: "MCA '27", label: "Chandigarh University" },
];

export const FEATURED_SYSTEMS = [
  {
    id: "chatsphere",
    index: "SYSTEM 01",
    title: "ChatSphere",
    subtitle: "Real-Time Social Messaging & Mesh WebRTC Platform",
    status: "LIVE ON RENDER",
    liveUrl: "https://chatsphere-nzol.onrender.com",
    repoUrl: "https://github.com/pushkarprakash4545-dev/ChatSphere",
    summary:
      "Production full-stack communication & social platform uniting low-latency Socket.IO messaging, 1-to-1 and group mesh WebRTC calls, Stories, Discover feed, interactive Leaflet Explore map, Camera Studio, and JWT + Email OTP security.",
    insiderFeatures: [
      "1-to-1 & Group Mesh WebRTC Calls",
      "JWT Socket.IO Auth & Email OTP",
      "Edit, Forward, Pin & View-Once",
      "24h Stories, Discover & Memories",
      "Leaflet Explore Map & QR Sharing",
      "Camera Studio & Voice Notes",
      "Cloudinary Upload & Chat Themes",
      "Group Admin, Block & Privacy Mode",
    ],
    featureModules: [
      {
        title: "Real-Time Messaging Core",
        detail:
          "Socket.IO rooms with JWT handshake auth, typing indicators, emoji reactions, message editing, forwarding, pinning, starring, view-once messages, voice notes, and paginated history.",
      },
      {
        title: "1-to-1 & Group Mesh WebRTC",
        detail:
          "Dynamic /api/ice-config STUN+TURN negotiation, live audio/video toggle signaling, incoming ring state, offline detection, and multi-peer group call room mesh management.",
      },
      {
        title: "Social Suite & Interactive Map",
        detail:
          "5-view navigation spanning Instagram-inspired Home Feed, 24-hour Stories/Status, Discover & saved Memories, Leaflet interactive Explore Map, Camera Studio, and Profile Hub.",
      },
      {
        title: "Security, Storage & Group Governance",
        detail:
          "Express 5 hardened with Helmet, rate limiting, bcrypt, Email OTP, privacy online-status visibility, user blocking, admin promotions, and Cloudinary streaming uploads.",
      },
    ],
    architectureHighlights: [
      "Authenticated Socket.IO transport verifying Bearer/auth JWT tokens directly during WebSocket handshake (`socket.authenticatedUserId`).",
      "Scalable Server-to-Peer mesh rooms (`groupCallRooms`) tracking active peers per call and cleaning disconnected sockets automatically.",
      "Dedicated REST microservices across 11 Express route modules (`/auth`, `/users`, `/chats`, `/groups`, `/messages`, `/upload`, `/stories`, `/discover`, `/memories`, `/notifications`, `/calls`).",
      "Single-origin production serving on Render: Express 5 serves the Vite React 19 bundle alongside API & WebSocket endpoints.",
    ],
    stack: [
      "React 19",
      "Vite",
      "Express 5",
      "MongoDB Atlas",
      "Socket.IO",
      "WebRTC",
      "JWT + OTP",
      "Cloudinary",
      "Leaflet",
      "Helmet",
      "Docker",
      "Render",
    ],
    previewType: "chatsphere",
  },
  {
    id: "phishguard",
    index: "SYSTEM 02",
    title: "PhishGuard",
    subtitle: "Automated Phishing URL & Threat Detection Engine",
    status: "LIVE ON RENDER",
    liveUrl: "https://phishguard-gws4.onrender.com",
    repoUrl: null,
    summary:
      "Python & FastAPI cybersecurity web application engineered to inspect URLs in real time, detect deceptive domains and phishing indicators, and surface actionable threat classifications with clear risk telemetry.",
    insiderFeatures: [
      "Real-Time URL Phishing Scan",
      "FastAPI Detection Backend",
      "Deceptive Domain Inspection",
      "Threat & Risk Classification",
      "Lexical Structure Checks",
      "Live Cloud Hosting on Render",
    ],
    featureModules: [
      {
        title: "FastAPI Threat Inspection API",
        detail:
          "High-speed Python backend accepting target URLs for automated structural validation and phishing indicator evaluation.",
      },
      {
        title: "URL & Domain Anomaly Screening",
        detail:
          "Inspects suspicious link structure, deceptive host patterns, and common social-engineering URL red flags.",
      },
      {
        title: "Security Classification Output",
        detail:
          "Returns clear threat verdicts and risk feedback so users can judge suspicious links before interacting with them.",
      },
      {
        title: "Production Web Deployment",
        detail:
          "Hosted live on Render (`phishguard-gws4.onrender.com`) for instant browser-based URL verification anytime.",
      },
    ],
    architectureHighlights: [
      "Python + FastAPI backend delivering deterministic JSON threat screening with low response latency.",
      "Focused single-purpose security interface built for zero-friction phishing link verification in the browser.",
      "Continuously accessible cloud deployment hosted live on Render.",
    ],
    stack: [
      "Python",
      "FastAPI",
      "Cyber Security",
      "URL Analysis",
      "REST API",
      "Render",
    ],
    previewType: "phishguard",
  },
];

export const EXPERIENCE = [
  {
    role: "Document Verification Executive",
    company: "Concentrix",
    location: "Chandigarh, India",
    period: "Nov 2025 — May 2026",
    clientScope: "Uber Regulatory Compliance (Spain & Portugal)",
    metrics: ["360 Daily Audits", "99% Accuracy Rate", "9-Hour Shift SLAs"],
    highlights: [
      "Executed high-volume identity and regulatory document compliance verification for Uber driver and partner onboarding across Spain and Portugal.",
      "Consistently achieved the 360-document daily verification benchmark across 9-hour production shifts while sustaining 99% quality accuracy.",
      "Developed forensic attention to fraud signals, forged records, and strict policy verification workflows — directly informing my focus on security tooling like PhishGuard.",
    ],
  },
];

export const SKILL_CATEGORIES = [
  {
    index: "01",
    title: "Frontend & Interactive UI",
    description: "Component architecture, responsive systems, and 3D motion interfaces.",
    skills: [
      "React 19",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "Framer Motion",
      "Bootstrap",
      "Vite",
      "UI/UX Architecture",
    ],
  },
  {
    index: "02",
    title: "Backend & Real-Time Systems",
    description: "Event-driven APIs, WebSockets, peer media, and Python services.",
    skills: [
      "Python",
      "FastAPI",
      "Node.js",
      "Express 5",
      "Socket.IO",
      "WebRTC",
      "REST APIs",
      "Core Java",
      "PHP",
    ],
  },
  {
    index: "03",
    title: "Data, Cloud & Deployment",
    description: "Persistent data modeling, object storage, and containerized hosting.",
    skills: [
      "MongoDB Atlas",
      "Mongoose",
      "MySQL",
      "Cloudinary",
      "Docker",
      "Render",
      "Matplotlib",
    ],
  },
  {
    index: "04",
    title: "Security & Engineering Workflow",
    description: "Application hardening, threat analysis, and disciplined delivery.",
    skills: [
      "JWT & Email OTP",
      "Helmet & Rate Limiting",
      "Phishing Threat Analysis",
      "Git & GitHub",
      "VS Code",
      "AI-Assisted Engineering",
    ],
  },
];

export const EDUCATION = [
  {
    level: "POSTGRADUATE",
    degree: "Master of Computer Applications (MCA)",
    institution: "Chandigarh University",
    location: "Chandigarh, India",
    period: "Jul 2025 — Jul 2027",
    status: "Currently Pursuing",
    summary:
      "Specializing in full-stack software engineering, distributed backend architecture, databases, cloud deployment, and practical application security.",
  },
  {
    level: "UNDERGRADUATE",
    degree: "Bachelor of Science in Computer Science (B.Sc. CS)",
    institution: "Motherhood University",
    location: "Roorkee, Uttarakhand",
    period: "Sep 2022 — May 2025",
    status: "Completed",
    summary:
      "Built core foundations across algorithms, OOP, operating systems, DBMS, web development, and software engineering principles.",
  },
  {
    level: "HIGHER SECONDARY",
    degree: "Intermediate — Physics, Chemistry & Mathematics (PCM)",
    institution: "Doon Public Senior Secondary School",
    location: "Roorkee, Uttarakhand",
    period: "2021 — 2022",
    status: "Completed",
    summary:
      "Focused on quantitative problem solving, logical reasoning, and foundational physical sciences.",
  },
  {
    level: "MATRICULATION",
    degree: "Secondary School (Class X)",
    institution: "Doon Public Senior Secondary School",
    location: "Roorkee, Uttarakhand",
    period: "2020 — 2021",
    status: "Completed",
    summary:
      "Built early discipline in computing and technical curiosity that led directly into computer science.",
  },
];
