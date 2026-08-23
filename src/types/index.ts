export interface NavItem {
  name: string;
  href: string;
}

export interface StatItem {
  label: string;
  value: string;
  suffix?: string;
  description: string;
  iconName: string;
}

export interface SkillItem {
  name: string;
  level: number; // Skala 1-100 atau tingkat kemahiran
  tag: string;
  isPopular?: boolean;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  skills: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: 'web' | 'data' | 'system' | 'fullstack';
  tags: string[];
  image: string;
  demoUrl?: string;
  githubUrl?: string;
  highlights: string[];
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  location: string;
  period: string;
  type: 'internship' | 'education' | 'academic' | 'organization';
  description: string;
  responsibilities: string[];
  technologies?: string[];
}

export interface SocialLink {
  platform: string;
  url: string;
  username: string;
  icon: string;
}
