export interface NavItem {
  id: string;
  label: string;
}

export interface SocialLinks {
  email: string;
  phone: string;
  phoneHref: string;
  githubUrl: string | null;
  linkedinUrl: string | null;
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  description: string;
  items: string[];
  emphasis?: 'core' | 'learning';
}

export interface ProjectFeatureNote {
  label: string;
  scope: 'Core Area' | 'Core Concept' | 'Planned Feature';
  detail: string;
}

export interface Project {
  id: 'sambhrama' | 'freshlot' | 'prooflyx';
  index: string;
  name: string;
  category: 'Personal Project' | 'College Group Project';
  tagline?: string;
  summary: string;
  description: string;
  technologies: string[];
  aiFocus?: string[];
  technologyNote?: string;
  keyAreas: string[];
  featureBreakdown: ProjectFeatureNote[];
  statusNote?: string;
  githubUrl: string | null;
  liveDemoUrl: string | null;
  accent: 'purple' | 'cyan' | 'mixed';
}

export interface EducationItem {
  id: string;
  degree: string;
  duration?: string;
  scoreLabel: string;
  scoreValue: string;
  summary?: string;
  focusAreas?: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
}
