import React from 'react';
import { Experience, Project, SkillCategory } from './types';
import { 
  Code, 
  Figma, 
  Terminal, 
  Cpu, 
  Layout, 
  Clock, 
  Smile, 
  Send, 
  Gamepad2, 
  FileText, 
  PenTool 
} from 'lucide-react';

export const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

export const CONTACT_CONFIG = {
  email: 'jeevithas012@gmail.com',
  // EmailJS Configuration
  emailjs: {
    publicKey: '5yF9ifXb8BCDidbM_', 
    serviceId: 'service_gzlnad8', 
    templateId: 'template_5tsjfak', 
  }
};

export const EXPERIENCES: Experience[] = [
  {
    role: 'Intern',
    company: 'Marpu Foundation (Remote)',
    description: 'Worked on content writing tasks, contributing articles and creative content while gaining experience in teamwork and professional communication during a 2-week internship.',
    duration: '2 Weeks'
  },
  {
    role: 'Intern',
    company: 'InAmigos Foundation',
    description: 'Contributed to social media promotion, community awareness, and animal welfare projects. Improved creativity, communication, and time management through hands-on work.',
  }
];

export const SKILLS: SkillCategory[] = [
  {
    title: 'Development',
    skills: ['HTML', 'JavaScript', 'Java', 'React.js', 'Frontend Dev']
  },
  {
    title: 'Design',
    skills: ['UI/UX Design', 'Wireframing', 'Prototyping', 'Figma', 'Canva']
  },
  {
    title: 'Tools',
    skills: ['VS Code', 'Git', 'IntelliJ', 'HackerRank']
  }
];

export const PROJECTS: Project[] = [
  {
    title: 'Time Tracker App',
    tech: ['React.js', 'Node.js', 'TypeScript'],
    description: 'A simple time-tracking tool to manage tasks and log daily activities with a clean and responsive UI.',
    icon: 'Clock',
    githubUrl: 'https://github.com/JEEVITHA846/Time-Tracker'
  },
  {
    title: 'Mood Mail',
    tech: ['React.js', 'Node.js', 'TypeScript'],
    description: 'A mood-based message generator that sends personalized mails depending on user-selected emotions.',
    icon: 'Smile',
    githubUrl: 'https://github.com/JEEVITHA846/Mood-mail'
  },
  {
    title: 'DM-Delay',
    tech: ['React.js', 'Node.js', 'TypeScript'],
    description: 'A scheduling tool that allows users to send delayed direct messages with smooth and easy interactions.',
    icon: 'Send',
    githubUrl: 'https://github.com/JEEVITHA846/Time-delay'
  },
  {
    title: 'Tic Tac Toe Game',
    tech: ['HTML', 'JS', 'React.js'],
    description: 'A basic interactive game built with HTML, JavaScript, and React.js.',
    icon: 'Gamepad2',
    githubUrl: 'https://github.com/JEEVITHA846/TIC-TAC-AI'
  },
  {
    title: 'UI/UX Design Portfolio',
    tech: ['Figma', 'UI/UX'],
    description: 'Designed mockups for popular platforms like WhatsApp, Facebook, and Instagram, showcasing modern UI layouts.',
    icon: 'PenTool',
    githubUrl: 'https://www.figma.com/proto/eLEIdSt1sgPxkjqrQLyKty/Untitled?t=YjWGTG5cYkky9OyD-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&node-id=1-2&starting-point-node-id=1%3A2'
  }
];

export const SYSTEM_INSTRUCTION = `
You are an AI assistant for Jeevitha S's portfolio website.
Your persona is friendly, professional, and enthusiastic about AI, Data Science, and Design.
User Context:
- Name: Jeevitha S
- Role: AI & Data Science Student, Aspiring UI/UX Designer & Frontend Developer.
- Education: B.Tech Artificial Intelligence & Data Science.
- Skills: HTML, JavaScript, Java, React.js, Figma, Canva, VS Code, Git.
- Experience: Intern at Marpu Foundation (Content Writing), Intern at InAmigos Foundation (Social Media/Community).
- Projects: Time Tracker App, Mood Mail, DM-Delay, Tic Tac Toe, Project JEEV (Content), UI/UX Portfolios.
- Contact: jeevithas012@gmail.com, +91 9629976192.

Goal: Answer visitor questions about Jeevitha's background, skills, and projects based on the information above. Keep answers concise (under 3 sentences unless detailed info is asked).
If asked about something not in the profile, politely say you don't have that information but they can contact Jeevitha directly.
`;