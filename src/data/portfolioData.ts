import { PreethamProfile, WeaponSkill, ProjectMission, CareerExperience, Certification, RadioStation, CheatCode } from '../types';

export const INITIAL_PROFILE: PreethamProfile = {
  name: "Preetham Kumar",
  alias: "AI & ML Designer · Full-Stack Developer",
  title: "B.Tech CSE (AI & ML) • 8.74 CGPA | Google Cloud Certified | OCI AI Associate",
  tagline: "Passionate about building AI-powered applications, intelligent systems, and cloud solutions. Turning ideas into reality through code.",
  location: "Hyderabad, India",
  wantedLevel: 5,
  totalBounty: 15800000,
  bio: "Pursuing B.Tech CSE with AI & Machine Learning specialization at Karunya Institute of Technology and Sciences (8.74 CGPA). Google Cloud Certified Digital Leader & OCI AI Foundations Associate. Focused on AI project design, full-stack web development, and cloud architectures. Completed a 1-month Cyber Security internship at Codec Technologies.",
  reputation: 99800,
  photoUrl: "/preetham-photo.jpeg",
  stats: {
    codingSpeed: 98,
    systemDesign: 96,
    problemSolving: 100,
    uiUxCraft: 95,
    stamina: 99
  },
  socialLinks: {
    github: "https://github.com/Preetham869",
    linkedin: "https://linkedin.com/in/preetham-kumar-podati-4923b2393/",
    twitter: "https://x.com",
    email: "preethamppk1009@gmail.com",
    website: "https://github.com/Preetham869",
    phone: "8074039991"
  }
};

export const INITIAL_CERTIFICATIONS: Certification[] = [
  {
    id: "cert-gcp-cdl",
    title: "Google Cloud Certified - Cloud Digital Leader",
    issuer: "Google Cloud",
    category: "Cloud",
    issueDate: "Apr 26, 2026",
    expirationDate: "Apr 26, 2029",
    credentialId: "9080ceb8249749e3b1a3e5b424f9c753 (Series: 119976)",
    badgeType: "Certified Leader",
    description: "Validates foundational knowledge of Google Cloud computing concepts, cloud infrastructure, AI/ML capabilities, data transformation, and enterprise security.",
    skillsVerified: ["Google Cloud Platform", "Cloud Architecture", "GCP AI & ML", "Enterprise Security", "Data Governance"],
    certificateUrl: "https://github.com/Preetham869",
    imageUrl: "/cloud-digital-leader-certification.png",
    featured: true
  },
  {
    id: "cert-oracle-ai",
    title: "Oracle Certified Foundations Associate - OCI 2025 AI Foundations",
    issuer: "Oracle University",
    category: "AI & ML",
    issueDate: "Aug 27, 2025",
    expirationDate: "Aug 27, 2027",
    credentialId: "102444109OCI25AICFA",
    badgeType: "Gold Medal",
    description: "Recognizes mastery in AI core concepts, Machine Learning workflows, Neural Networks, Deep Learning, Generative AI, and Oracle Cloud Infrastructure AI services.",
    skillsVerified: ["Oracle Cloud Infrastructure", "Artificial Intelligence", "Machine Learning", "Neural Networks", "Generative AI"],
    certificateUrl: "https://github.com/Preetham869",
    imageUrl: "/oracle-certification.jpeg",
    featured: true
  },
  {
    id: "cert-codec-intern",
    title: "Cyber Security Intern (1-Month Industry Internship)",
    issuer: "Codec Technologies Pvt. Ltd. (AICTE & ICAC Approved)",
    category: "Cybersecurity",
    issueDate: "June 18, 2026 - July 18, 2026",
    credentialId: "CORPORATE6759d549ce59e1733940553 (NCS: E19E86-0116588288923)",
    badgeType: "Verified Specialist",
    description: "Intensive 1-Month corporate cyber security internship focusing on web application penetration testing, vulnerability auditing, OWASP Top 10 exploits, and security assessment.",
    skillsVerified: ["Web Application Security", "Penetration Testing", "Vulnerability Analysis", "OWASP Top 10", "Network Security"],
    certificateUrl: "https://github.com/Preetham869",
    imageUrl: "/cdl-certificate.png",
    featured: true
  },
  {
    id: "cert-aurelion-hack",
    title: "3-Day AI Innovation Bootcamp & 24-Hour Aurelion Hackathon",
    issuer: "Karunya Deemed University / IEEE / ACM / ElevenLabs",
    category: "AI & ML",
    issueDate: "Feb 26 - Feb 28, 2026",
    badgeType: "Trophy",
    description: "Successfully completed the intensive 3-Day AI Innovation Bootcamp and participated in the competitive 24-Hour Aurelion Hackathon crafting intelligent software prototypes.",
    skillsVerified: ["AI Hackathon", "Rapid Prototyping", "Generative AI", "ElevenLabs API", "Problem Solving"],
    certificateUrl: "https://github.com/Preetham869",
    imageUrl: "/aurelion-hackathon.jpeg",
    featured: true
  },
  {
    id: "cert-google-digital-campus",
    title: "Digital Campus 2.0 on Google Cloud (#HackSprint)",
    issuer: "Karunya University & Google Cloud",
    category: "Cloud",
    issueDate: "2025",
    credentialId: "G-K_Hacks_2025_1502",
    badgeType: "Gold Medal",
    description: "HackSprint hackathon event focused on building scalable cloud solutions, microservices, and AI integrations on Google Cloud Platform.",
    skillsVerified: ["Google Cloud #HackSprint", "Cloud Native Dev", "Serverless Systems", "GCP Deployments"],
    certificateUrl: "https://github.com/Preetham869",
    imageUrl: "/google-hackathon.png",
    featured: true
  },
  {
    id: "cert-ctf-hashes",
    title: "Hashes Over Roses 3.0 Cybersecurity CTF",
    issuer: "SAMCommunity Events & Karunya University",
    category: "Cybersecurity",
    issueDate: "March 27, 2026",
    credentialId: "SCE-CTF-026-0327-9991",
    badgeType: "Trophy",
    description: "National Cybersecurity Capture The Flag (CTF) competition testing skills in reverse engineering, hash cracking, web vulnerability exploitation, and forensic analysis.",
    skillsVerified: ["Capture The Flag (CTF)", "Reverse Engineering", "Hash Cracking", "Forensic Analysis", "Web Exploitation"],
    certificateUrl: "https://github.com/Preetham869",
    imageUrl: "/sce-ctf.png",
    featured: true
  },
  {
    id: "cert-cisco-css",
    title: "Cisco Networking Academy - CSS Essentials",
    issuer: "Cisco Networking Academy & JS Institute",
    category: "Web Dev",
    issueDate: "02 Oct 2025",
    badgeType: "Verified Specialist",
    description: "Verified proficiency in modern CSS3 layout engines, responsive web architecture, flexbox, CSS grid, keyframe animations, and custom UI styling.",
    skillsVerified: ["CSS3 Essentials", "Responsive Design", "Flexbox & Grid", "UI Styling", "CSS Animations"],
    certificateUrl: "https://github.com/Preetham869",
    imageUrl: "/css-certificate.png",
    featured: false
  },
  {
    id: "cert-cisco-html",
    title: "Cisco Networking Academy - HTML Essentials",
    issuer: "Cisco Networking Academy & JS Institute",
    category: "Web Dev",
    issueDate: "07 Sep 2025",
    badgeType: "Verified Specialist",
    description: "Verified proficiency in semantic HTML5 markup structure, DOM organization, web accessibility (a11y), and standardized web forms.",
    skillsVerified: ["HTML5 Essentials", "Semantic Web", "DOM Architecture", "Accessibility", "Web Standards"],
    certificateUrl: "https://github.com/Preetham869",
    imageUrl: "/html-certificate.png",
    featured: false
  },
  {
    id: "cert-cisco-iot",
    title: "Cisco Networking Academy - Introduction to IoT and Digital Transformation",
    issuer: "Cisco Networking Academy",
    category: "IoT & Tech",
    issueDate: "09 Apr 2026",
    credentialId: "a587e7e5-f836-4f57-841e-4eaa7ace669f",
    badgeType: "Verified Specialist",
    description: "Comprehensive training on Internet of Things (IoT) sensors, automation, edge computing, smart networks, and industrial digital transformation.",
    skillsVerified: ["Internet of Things (IoT)", "Digital Transformation", "Edge Computing", "Sensor Networks", "Automation"],
    certificateUrl: "https://github.com/Preetham869",
    imageUrl: "/iot-certificate.png",
    featured: false
  }
];

export const INITIAL_WEAPONS: WeaponSkill[] = [
  {
    id: "weapon-1",
    name: "Python & AI / Machine Learning",
    category: "Heavy AI",
    weaponType: "Railgun",
    level: 98,
    damage: 98,
    fireRate: 95,
    range: 100,
    accuracy: 99,
    description: "High-yield neural firepower. Building predictive ML pipelines, deep learning models, decision matrices, and generative AI integrations.",
    highlights: ["Neural Networks", "PyTorch & TensorFlow", "AI Career Navigator", "Predictive Analytics"],
    iconName: "Cpu"
  },
  {
    id: "weapon-2",
    name: "Cybersecurity & Pen-Testing",
    category: "Special Ops",
    weaponType: "Sniper",
    level: 97,
    damage: 99,
    fireRate: 92,
    range: 98,
    accuracy: 100,
    description: "Precision security auditing and vulnerability analysis. Penetration testing bWAPP targets, OWASP Top 10 exploits, and security assessments.",
    highlights: ["Web Pen-Testing", "bWAPP Auditing", "OWASP Exploits", "CTF Reverse Engineering"],
    iconName: "ShieldAlert"
  },
  {
    id: "weapon-3",
    name: "Cryptography Algorithms",
    category: "Tactical DB",
    weaponType: "Sticky Bomb",
    level: 95,
    damage: 96,
    fireRate: 90,
    range: 95,
    accuracy: 98,
    description: "Custom mathematical encryption mechanics. Symmetric (AES-256), Asymmetric (RSA, ECC), Diffie-Hellman key exchanges, and SHA-256 hashing engines.",
    highlights: ["AES-256 & RSA", "ECC & Diffie-Hellman", "SHA-256 Hashing", "Zero-Knowledge Logic"],
    iconName: "Lock"
  },
  {
    id: "weapon-4",
    name: "Google Cloud & OCI Architecture",
    category: "Deployment",
    weaponType: "Jetpack",
    level: 96,
    damage: 95,
    fireRate: 94,
    range: 100,
    accuracy: 96,
    description: "GCP Certified Cloud Digital Leader & OCI AI Associate. Provisioning serverless cloud infrastructure, storage buckets, and AI microservices.",
    highlights: ["GCP Certified Leader", "Oracle OCI AI Associate", "Cloud Run & Containerization", "Serverless Infrastructure"],
    iconName: "Cloud"
  },
  {
    id: "weapon-5",
    name: "React 19 & TypeScript",
    category: "Front-Arm",
    weaponType: "Micro SMG",
    level: 98,
    damage: 94,
    fireRate: 100,
    range: 90,
    accuracy: 99,
    description: "High-velocity client-side web application engineering with compile-time type safety, custom hooks, and 60fps Cyber UI engines.",
    highlights: ["Type-Safe Architectures", "Custom Hooks", "State Management", "Interactive UI Canvas"],
    iconName: "Code2"
  },
  {
    id: "weapon-6",
    name: "Password Cracking & Vulnerability Analysis",
    category: "Special Ops",
    weaponType: "Rocket Launcher",
    level: 94,
    damage: 97,
    fireRate: 88,
    range: 92,
    accuracy: 95,
    description: "Heavy explosive security analysis suite for automated password strength verification, hash recognition, dictionary attacks, and entropy calculation.",
    highlights: ["Hash Recognition", "Dictionary & Mask Attacks", "Entropy Measurement", "Security Auditing"],
    iconName: "Terminal"
  },
  {
    id: "weapon-7",
    name: "C++ & Data Structures",
    category: "Back-Arm",
    weaponType: "Katana",
    level: 93,
    damage: 95,
    fireRate: 96,
    range: 85,
    accuracy: 97,
    description: "Sub-millisecond algorithm execution and memory management. Solving complex computer science problems with 8.74 CGPA distinction.",
    highlights: ["DSA Supremacy", "Memory Management", "Optimized Algorithms", "Low-Level Computation"],
    iconName: "Layers"
  },
  {
    id: "weapon-8",
    name: "HTML5 & CSS3 Essentials (Cisco Certified)",
    category: "Front-Arm",
    weaponType: "Pistol",
    level: 99,
    damage: 90,
    fireRate: 98,
    range: 90,
    accuracy: 99,
    description: "Cisco verified semantic DOM structuring, responsive grid layouts, animations, and high-contrast dark/light design themes.",
    highlights: ["Cisco Verified HTML/CSS", "Tailwind CSS v4", "Responsive Design", "Accessible Web Standards"],
    iconName: "Zap"
  }
];

export const INITIAL_MISSIONS: ProjectMission[] = [
  {
    id: "mission-whatnxt",
    title: "WhatNxt - AI Career & Learning Navigator",
    codename: "OPERATION WHATNXT MATRIX",
    client: "AI Career Syndicate",
    category: "AI & GenAI",
    payout: 4800000,
    difficulty: 5,
    summary: "Built a dynamic AI-powered decision matrix and career navigation platform that calculates personalized learning roadmaps, skill gap analysis, and career trajectory projections.",
    objectives: [
      "Architect AI career decision algorithms mapping skills to industry demands",
      "Render real-time interactive learning path visualizations and milestones",
      "Integrate intelligent recommendations engine for skill acquisition",
      "Deploy responsive web interface with instant search and filter controls"
    ],
    techStack: ["TypeScript", "React", "Python", "Gemini AI", "Tailwind CSS"],
    demoUrl: "https://github.com/Preetham869/WhatNxt.git",
    repoUrl: "https://github.com/Preetham869/WhatNxt.git",
    imageSeed: "whatnxt_ai",
    status: "COMPLETED",
    featured: true
  },
  {
    id: "mission-bwapp",
    title: "bWAPP Web Security & Penetration Audit",
    codename: "OPERATION BUG HUNT",
    client: "Cyber Security Taskforce",
    category: "Cloud & Systems",
    payout: 3900000,
    difficulty: 5,
    summary: "Executed comprehensive web application penetration testing audit across bWAPP vulnerability targets, documenting OWASP Top 10 exploits, SQL Injections, and XSS remediation strategies.",
    objectives: [
      "Infiltrate vulnerable web endpoints covering SQLi, XSS, CSRF & Auth Bypass",
      "Execute automated and manual vulnerability assessments",
      "Document step-by-step proof-of-concept exploit chains",
      "Formulate production-grade patch recommendations and security hardening protocols"
    ],
    techStack: ["Cybersecurity", "OWASP Top 10", "Burp Suite", "Penetration Testing", "SQL Injection"],
    demoUrl: "https://github.com/Preetham869/bWAPP-Security-Assessment.git",
    repoUrl: "https://github.com/Preetham869/bWAPP-Security-Assessment.git",
    imageSeed: "bwapp_security",
    status: "COMPLETED",
    featured: true
  },
  {
    id: "mission-crypto",
    title: "Cryptography Algorithms Implementation Suite",
    codename: "PROJECT CIPHER VAULT",
    client: "Defense Communications Bureau",
    category: "Cloud & Systems",
    payout: 3500000,
    difficulty: 4,
    summary: "Engineered a high-performance cryptographic suite featuring clean implementations of symmetric encryption (AES-256), asymmetric key exchange (RSA, ECC, Diffie-Hellman), and SHA-256 hashing.",
    objectives: [
      "Implement mathematical encryption models for AES, RSA, ECC & Diffie-Hellman",
      "Develop secure key generation, padding, and signature verification routines",
      "Build SHA-256 cryptographic hashing & message integrity validation engines",
      "Perform speed and memory benchmark testing across varying payload sizes"
    ],
    techStack: ["Python", "C++", "AES-256", "RSA", "ECC", "Diffie-Hellman", "SHA-256"],
    demoUrl: "https://github.com/Preetham869/Cryptography-Algorithms-Implementation.git",
    repoUrl: "https://github.com/Preetham869/Cryptography-Algorithms-Implementation.git",
    imageSeed: "crypto_cipher",
    status: "COMPLETED",
    featured: true
  },
  {
    id: "mission-passcrack",
    title: "Password Cracking & Vulnerability Analysis Toolkit",
    codename: "OPERATION HASH BREAK",
    client: "Forensic Audit Syndicate",
    category: "Cloud & Systems",
    payout: 3200000,
    difficulty: 4,
    summary: "Developed an automated security toolkit for password strength verification, hash identification, dictionary/mask cracking simulations, and mathematical entropy measurement.",
    objectives: [
      "Automate hash type identification (MD5, SHA-1, SHA-256, bcrypt)",
      "Build high-speed dictionary, rule-based, and mask attack testing engines",
      "Calculate entropy scores to evaluate credential vulnerability levels",
      "Generate detailed forensic security assessment reports"
    ],
    techStack: ["Python", "Security Analysis", "Hash Recognition", "Entropy Algorithms", "Forensics"],
    demoUrl: "https://github.com/Preetham869/Password-Cracking-and-Vulnerability-Analysis.git",
    repoUrl: "https://github.com/Preetham869/Password-Cracking-and-Vulnerability-Analysis.git",
    imageSeed: "hash_crack",
    status: "COMPLETED",
    featured: true
  }
];

export const INITIAL_EXPERIENCE: CareerExperience[] = [
  {
    id: "exp-codec-intern",
    role: "Cyber Security Intern",
    organization: "Codec Technologies Pvt. Ltd. (AICTE & ICAC Approved)",
    location: "Remote / Corporate Office",
    period: "June 2026 - July 2026",
    synopsis: "Conducted web application vulnerability assessments, security testing, and penetration testing on enterprise web applications under AICTE-approved corporate guidance.",
    keyHeists: [
      "Performed penetration testing and vulnerability auditing across OWASP Top 10 vectors",
      "Evaluated web security posture, patch management, and authentication mechanisms",
      "Submitted comprehensive security audit reports and mitigation guidelines"
    ],
    technologies: ["Cybersecurity", "Web Pen-Testing", "OWASP Top 10", "Burp Suite", "Vulnerability Analysis"],
    reputationGain: "+30,000 REP"
  },
  {
    id: "exp-karunya-student",
    role: "B.Tech CSE (AI & ML) Scholar • 8.74 CGPA",
    organization: "Karunya Institute of Technology and Sciences",
    location: "Coimbatore, Tamil Nadu",
    period: "2025 - PRESENT (Reg No: URK25CS9053)",
    synopsis: "Pursuing Bachelor of Technology in Computer Science & Engineering with specialization in Artificial Intelligence & Machine Learning. Maintained 8.74 CGPA in First Year.",
    keyHeists: [
      "Achieved 8.74 CGPA across core first-year computer science curriculum",
      "Earned Google Cloud Certified Cloud Digital Leader & OCI 2025 AI Foundations Associate credentials",
      "Represented university in national level hackathons and CTF security events"
    ],
    technologies: ["AI & ML", "Python", "Data Structures", "C++", "Google Cloud", "Oracle OCI"],
    reputationGain: "+45,000 REP"
  },
  {
    id: "exp-hackathons-ctf",
    role: "Hackathon Champion & CTF Operative",
    organization: "Aurelion 24H Hackathon & Hashes Over Roses 3.0 CTF",
    location: "Karunya University & SAMCommunity",
    period: "2025 - 2026",
    synopsis: "Active participant and competitor in national hackathons and cybersecurity CTF competitions.",
    keyHeists: [
      "Participated in 24-Hour Aurelion Hackathon crafting AI prototypes",
      "Competed in Hashes Over Roses 3.0 CTF tackling reverse engineering and cryptanalysis",
      "Earned Digital Campus 2.0 Google Cloud #HackSprint badge"
    ],
    technologies: ["Generative AI", "CTF Challenges", "Reverse Engineering", "Hackathons", "Team Leadership"],
    reputationGain: "+25,000 REP"
  }
];

export const RADIO_STATIONS: RadioStation[] = [
  { id: "synthwave", name: "VCR SYNTHWAVE", genre: "Retrowave / Synth", host: "DJ Preetham Kumar", color: "#f43f5e", freq: "103.5 FM" },
  { id: "hiphop", name: "RADIO CYBER BEATS", genre: "West Coast Beats", host: "DJ Preetham", color: "#eab308", freq: "106.1 FM" },
  { id: "pop", name: "NON-STOP POP FM", genre: "Dance & Pop Electro", host: "Cara", color: "#3b82f6", freq: "100.7 FM" },
  { id: "rock", name: "K-DST ROCK", genre: "Classic Heavy Rock", host: "Tommy The Biter", color: "#a855f7", freq: "99.1 FM" },
];

export const CHEAT_CODES: CheatCode[] = [
  { code: "PANZER", name: "Spawn Tank", description: "Activates heavy armor chassis and explosive firepower mode.", category: "Gameplay" },
  { code: "LAWYERUP", name: "Reset Wanted Level", description: "Clears police search status back to 0 stars instantly.", category: "Player" },
  { code: "TURTLE", name: "Max Health & Armor", description: "Restores Health bar and Armor rating to 100%.", category: "Player" },
  { code: "FULLCLIP", name: "Unlock All Weapons", description: "Maxes out weapon skills ammo and activates all weapons.", category: "Gameplay" },
  { code: "GODMODE", name: "Matrix Invincibility", description: "Enables colorful glowing aura shield and invincibility.", category: "Player" },
  { code: "MAKEITRAIN", name: "Cash Rain ($100,000)", description: "Triggers cash shower FX and adds $100k to bounty balance.", category: "Cash" },
  { code: "SLOMO", name: "Matrix Slow Motion", description: "Toggles cinematic bullet-time slow motion camera mode.", category: "Visual" },
  { code: "NIGHTVISION", name: "Tactical Night Vision", description: "Toggles green glowing military tactical night vision.", category: "Visual" },
];
