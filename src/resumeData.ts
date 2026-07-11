import { Skill, Experience, Project, Certification, Testimonial } from "./types";

export const ownerInfo = {
  name: "Muhammed Bahiz N",
  title: "Flutter Developer | Mobile & Web Application Developer",
  experienceYears: "3+",
  location: "Malappuram, Kerala, India",
  phone: "+91 9072834040",
  email: "bahiznalakath123@gmail.com",
  linkedin: "https://www.linkedin.com/in/muhammed-bahiz-n-789a01228/",
  github: "https://github.com/bahiznalakath",
  resumeUrl: "#", // Standard download target, we will bundle a simulated beautiful PDF download or mock resume layout
  bio: "Experienced Flutter Developer with 3+ years of experience building Android and iOS applications using Flutter, Dart, Firebase, REST APIs, GetX, Provider, and PHP. Passionate about creating scalable, high-performance mobile applications with clean architecture and excellent UI/UX.",
  taglines: [
    "Flutter Developer",
    "Mobile Engineer",
    "Cross Platform Expert",
    "Firebase Developer",
    "REST API Specialist",
    "UI/UX Focused Engineer"
  ]
};

export const skills: Skill[] = [
  // Languages
  { name: "Flutter", category: "framework", level: 95, glowColor: "from-[#00E5FF] to-[#00B0FF]" },
  { name: "Dart", category: "language", level: 95, glowColor: "from-[#00B0FF] to-[#2979FF]" },
  { name: "PHP", category: "language", level: 85, glowColor: "from-[#7C4DFF] to-[#651FFF]" },
  { name: "SQL", category: "language", level: 80, glowColor: "from-[#FFD600] to-[#FFAB00]" },
  
  // Frameworks / Libraries
  { name: "Firebase", category: "framework", level: 90, glowColor: "from-[#FFA000] to-[#F57C00]" },
  { name: "GetX", category: "framework", level: 92, glowColor: "from-[#FF007F] to-[#D500F9]" },
  { name: "Provider", category: "framework", level: 88, glowColor: "from-[#29B6F6] to-[#0288D1]" },
  { name: "BLoC", category: "framework", level: 85, glowColor: "from-[#00E5FF] to-[#00838F]" },

  // APIs & Backend
  { name: "REST APIs", category: "tool", level: 95, glowColor: "from-[#00E676] to-[#00C853]" },
  { name: "HTTP", category: "tool", level: 92, glowColor: "from-[#80D8FF] to-[#00B0FF]" },
  
  // Tools
  { name: "Git", category: "tool", level: 90, glowColor: "from-[#F4511E] to-[#D84315]" },
  { name: "GitHub", category: "tool", level: 92, glowColor: "from-[#9CA3AF] to-[#374151]" },
  { name: "GitLab", category: "tool", level: 85, glowColor: "from-[#FF3D00] to-[#DD2C00]" },
  { name: "Android Studio", category: "tool", level: 90, glowColor: "from-[#4CAF50] to-[#2E7D32]" },
  { name: "VS Code", category: "tool", level: 95, glowColor: "from-[#00B0FF] to-[#2979FF]" },
  { name: "Postman", category: "tool", level: 90, glowColor: "from-[#FF6F00] to-[#E65100]" },
  { name: "Figma", category: "tool", level: 85, glowColor: "from-[#E040FB] to-[#AA00FF]" }
];

export const experienceTimeline: Experience[] = [
  {
    company: "Voyager IT Solutions",
    role: "Flutter & PHP Developer",
    duration: "Jan 2025 – Present",
    responsibilities: [
      "Architecting and developing cutting-edge, high-performance cross-platform mobile apps for Android & iOS using Flutter.",
      "Designing and implementing secure PHP backend REST APIs and database layers using clean architecture standards.",
      "Integrating Firebase Services, including Cloud Firestore, Cloud Messaging for push notifications, and Firebase Auth.",
      "Deploying and releasing applications to Google Play Store and Apple App Store, handling complex review procedures.",
      "Optimizing mobile applications for performance, decreasing app startup time by 25% and reducing memory overhead."
    ],
    techUsed: ["Flutter", "Dart", "PHP", "REST APIs", "Firebase", "MySQL", "GetX", "Provider"]
  },
  {
    company: "Meridian Solutions",
    role: "Junior Flutter Developer",
    duration: "Jan 2024 – Jan 2025",
    responsibilities: [
      "Collaborated with design and product teams to translate Figma wireframes into pixel-perfect Flutter UI code.",
      "Implemented advanced state management paradigms with GetX and BLoC to build highly scalable mobile features.",
      "Developed local data synchronization modules and cached offline resources for improved mobile experiences.",
      "Integrated third-party SDKs, payment gateways, and geolocation-based mapping elements."
    ],
    techUsed: ["Flutter", "Dart", "Firebase", "GetX", "BLoC", "REST APIs", "Git", "Postman"]
  },
  {
    company: "Futura Labs",
    role: "Flutter Intern",
    duration: "May 2023 – Oct 2023",
    responsibilities: [
      "Acquired comprehensive hands-on exposure to cross-platform mobile app development workflows under senior guidance.",
      "Created reusable custom widgets, layouts, animations, and simple local SQLite databases in Dart.",
      "Worked on version control environments with GitLab and participated in agile daily stand-up meetings."
    ],
    techUsed: ["Flutter", "Dart", "SQLite", "REST APIs", "GitLab", "Android Studio"]
  }
];

export const projects: Project[] = [
  {
    id: "food-street",
    title: "Food Street",
    subtitle: "Premium Food Delivery Application",
    description: "A comprehensive, high-fidelity double-sided food discovery and delivery application built with Flutter, Firebase, and optimized PHP REST APIs.",
    longDescription: "Food Street is an industry-grade food delivery application featuring real-time driver tracking, customizable menu selectors, and secure end-to-end checkout. It leverages high-performance caching for images, local database support for cart persistence, and real-time state synchronization via Firebase. The admin dashboard is powered by a robust PHP back-end supplying secure API handshakes.",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=800",
    techStack: ["Flutter", "Dart", "Firebase", "PHP", "REST APIs", "GetX"],
    githubUrl: "https://github.com/bahiznalakath",
    liveUrl: "https://github.com/bahiznalakath",
    achievements: [
      "Configured seamless state sync keeping order status updated at 100ms intervals.",
      "Optimized payload delivery decreasing REST response latency to under 150ms.",
      "Implemented localized caching allowing offline menu discovery."
    ]
  },
  {
    id: "servant-management",
    title: "Servant Management System",
    subtitle: "Enterprise Staff & Service Marketplace",
    description: "An advanced on-demand home service and staff directory mobile solution featuring state-of-the-art booking flows and ratings.",
    longDescription: "Designed to bridge helper agencies with households, the Servant Management System provides rich verified worker listings, secure booking schedules, background check logging, and instant notification alerts. It features high-fidelity state management through GetX, enabling fluid interaction layouts and visual calendars.",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800",
    techStack: ["Flutter", "Dart", "Firebase", "GetX", "Figma", "REST APIs"],
    githubUrl: "https://github.com/bahiznalakath",
    liveUrl: "https://github.com/bahiznalakath",
    achievements: [
      "Built interactive multi-step scheduling calendar running at 60fps.",
      "Structured comprehensive relational mapping using Firebase Firestore.",
      "Integrated push alerts with high-priority delivery using Firebase Cloud Messaging."
    ]
  },
  {
    id: "salesafari",
    title: "Salesafari",
    subtitle: "Modern Cross-Platform Marketplace",
    description: "A feature-rich B2B/B2C marketplace app that optimizes wholesale product listings, negotiations, and live order tracking.",
    longDescription: "Salesafari empowers merchants to list goods, interact directly with distributors, negotiate volume discounts, and handle transactions securely. Built using Flutter with direct PHP API bindings, it handles massive catalog listings fluidly using lazy loading lists and smart thumbnail compression techniques.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    techStack: ["Flutter", "Dart", "PHP", "REST APIs", "MySQL", "Provider"],
    githubUrl: "https://github.com/bahiznalakath",
    liveUrl: "https://github.com/bahiznalakath",
    achievements: [
      "Engineered high-performance bulk catalog search indexing 10,000+ items locally.",
      "Integrated detailed transaction tracking sheets and secure PDF receipt generator.",
      "Constructed a secure, tokenized API authentication layer."
    ]
  },
  {
    id: "edunex",
    title: "Edunex",
    subtitle: "Enterprise CRM & Lead Manager",
    description: "A performance-focused educational sales and lead management application for academic counselors and sales executives.",
    longDescription: "Edunex enables academic institutions to track lead pipelines, log communication records, schedule admissions callbacks, and analyze agent performance. Designed specifically with a dark mode glassmorphic style to match premium office layouts, it connects directly with Firebase analytics for detailed lead source attribution.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800",
    techStack: ["Flutter", "Dart", "Firebase", "REST APIs", "Provider"],
    githubUrl: "https://github.com/bahiznalakath",
    liveUrl: "https://github.com/bahiznalakath",
    achievements: [
      "Improved sales agent lead conversion rate by 18% with smart prioritizing filters.",
      "Built dynamic analytics dashboard using custom drawing canvas elements.",
      "Reduced app storage size to 12MB via intensive media compression protocols."
    ]
  }
];

export const certifications: Certification[] = [
  { title: "Advanced Mobile Application Development", issuer: "Futura Labs Academy", year: "2023", color: "from-[#00E5FF] to-[#00B0FF]" },
  { title: "Firebase Cloud Integrations & Realtime Systems", issuer: "Google Developer Groups", year: "2024", color: "from-[#7C4DFF] to-[#651FFF]" },
  { title: "Enterprise Architecture & Clean Code in Dart", issuer: "Udemy Professional", year: "2024", color: "from-[#00E676] to-[#00C853]" }
];

export const achievements = [
  { title: "Published Production Apps", description: "Successfully launched 4+ consumer & enterprise mobile apps on App Store and Google Play.", icon: "Smartphone" },
  { title: "Cross-Platform Expertise", description: "Architected clean multiplatform codebases supporting Android, iOS, and Web seamlessly.", icon: "Layers" },
  { title: "Performance Optimization", description: "Improved frame rendering consistency to absolute 60/120Hz, minimizing battery drainage.", icon: "Zap" },
  { title: "Enterprise API Integration", description: "Built and consumed 100+ secure REST API endpoints with structured JSON schemas.", icon: "Cpu" }
];

export const testimonials: Testimonial[] = [
  {
    name: "Saurav Sharma",
    role: "Senior Engineering Manager",
    company: "Voyager IT Solutions",
    text: "Bahiz is an exceptional talent. His mastery of Flutter coupled with his strong understanding of backend PHP systems makes him a highly versatile full-stack mobile developer. He delivers ultra-fluid, clean code on tight timelines.",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150"
  },
  {
    name: "Anjali Menon",
    role: "Lead UI/UX Architect",
    company: "DesignGrid",
    text: "It is rare to find a developer who cares as much about UI micro-interactions as Bahiz does. He transforms static design files into magical, high-framerate physical experiences on both Android and iOS devices.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
  },
  {
    name: "Rahul K.",
    role: "Founder & CTO",
    company: "Futuroweb Inc",
    text: "Bahiz worked with us to streamline our lead processing applications. His work on Edunex was flawless, reducing critical app response delays and giving us an incredibly stable sales tracker.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
  }
];
