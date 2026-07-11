export interface Skill {
  name: string;
  category: "language" | "framework" | "tool" | "other";
  level: number; // percentage 1-100
  glowColor: string;
}

export interface Experience {
  company: string;
  role: string;
  duration: string;
  responsibilities: string[];
  techUsed: string[];
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  image: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  achievements: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  year: string;
  color: string;
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  text: string;
  avatar: string;
}
