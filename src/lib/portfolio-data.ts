export interface HeroData {
  name: string;
  title: string;
  description: string;
  image: string;
}

export interface ServiceItem {
  index: string;
  title: string;
  description: string;
}

export interface LanguageItem {
  language: string;
  level: string;
}

export interface EditorialData {
  brandCreditPrefix: string;
  brandFirstName: string;
  brandLastName: string;
  locationLine1: string;
  locationLine2: string;
  roleLine1: string;
  roleLine2: string;
  heroCutoutImage: string;
  introHeadline: string;
  introSubtext: string;
  workHeadline: string;
  aboutHeadline: string;
  aboutTagline: string;
  aboutImage: string;
  contactHeadline: string;
  resumeUrl: string;
  whatsappUrl: string;
  version: string;
  timezone: string;
  timezoneLabel: string;
  services: ServiceItem[];
  languages?: LanguageItem[];
}

export interface HardSkill {
  name: string;
  iconUrl: string;
}

export interface SoftSkill {
  name: string;
  icon: string;
}

export interface SkillsData {
  title: string;
  description: string;
  hardSkills: HardSkill[];
  softSkills: SoftSkill[];
}

export interface Project {
  title: string;
  category: string;
  description: string;
  technologies: string[];
  impact: string;
  github: string;
  demo: string;
  image: string;
}

export interface ProjectsData {
  title: string;
  description: string;
  projectList: Project[];
}

export interface ExperienceItem {
  title: string;
  company: string;
  location: string;
  period: string;
  logos?: string[];
  achievements: string[];
  technologies: string[];
}

export interface ExperienceData {
  title: string;
  description: string;
  experienceList: ExperienceItem[];
}

export interface EducationItem {
  degree: string;
  specialization: string;
  institution: string;
  location: string;
  period: string;
  gpa: string;
  highlights: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  credential?: string;
  link: string;
  icon?: string;
}

export interface Publication {
  title: string;
  journal: string;
  date: string;
  link: string;
}

export interface EducationData {
  title: string;
  description: string;
  educationList: EducationItem[];
  certifications: Certification[];
  publications: Publication[];
}

export interface ContactInfo {
  icon: string;
  title: string;
  value: string;
  link: string;
}

export interface SocialLink {
  icon: string;
  platform: string;
  url: string;
  username: string;
}

export interface ContactData {
  title: string;
  description: string;
  formTitle: string;
  connectTitle: string;
  connectDescription: string;
  followMeTitle: string;
  contactInfo: ContactInfo[];
  socialLinks: SocialLink[];
}

export interface PortfolioData {
  name: string;
  hero: HeroData;
  editorial: EditorialData;
  skills: SkillsData;
  projects: ProjectsData;
  experience: ExperienceData;
  education: EducationData;
  contact: ContactData;
}

import jsonData from "./portfolio-data.json";

export const portfolioData = jsonData as unknown as PortfolioData;

/**
 * Converts a project title to a clean, deterministic URL slug.
 */
export function slugifyProject(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Looks up a project and its index from a URL slug.
 */
export function getProjectBySlug(
  slug: string
): { project: Project; index: number } | null {
  const index = portfolioData.projects.projectList.findIndex(
    (p) => slugifyProject(p.title) === slug
  );
  if (index === -1) return null;
  return { project: portfolioData.projects.projectList[index], index };
}

/**
 * Returns the next project in cyclic order for case-study navigation.
 */
export function getNextProject(
  currentIndex: number
): { project: Project; slug: string } {
  const list = portfolioData.projects.projectList;
  const nextIndex = (currentIndex + 1) % list.length;
  const next = list[nextIndex];
  return { project: next, slug: slugifyProject(next.title) };
}

/**
 * Safely encodes public asset paths that may contain spaces or Unicode characters.
 */
export function safeAssetUrl(path: string): string {
  if (!path) return "";
  if (path.startsWith("http://") || path.startsWith("https://") || path.startsWith("data:")) {
    return path;
  }
  return encodeURI(path);
}
