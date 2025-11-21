export interface Experience {
  role: string;
  company: string;
  description: string;
  duration?: string;
}

export interface Project {
  title: string;
  tech: string[];
  description: string;
  icon?: string;
  githubUrl?: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}