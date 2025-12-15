export interface Publication {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  year: number;
  abstract: string;
  tags: string[];
  link?: string;
  pdf?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  role: string;
  technologies: string[];
  status: 'Ongoing' | 'Completed';
  markdownFile?: string; // Path to .md file in public/content/projects/
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  type: 'Tutorial' | 'Tool' | 'Hack';
  tags: string[];
  link?: string; // External link if applicable
  markdownFile?: string; // Path to .md file in public/content/resources/
}

export interface NewsItem {
  id: string;
  date: string;
  title: string;
  summary: string; // Short text for the list view
  markdownFile?: string; // Path to .md file in public/content/posts/
  images?: string[];    // Array of image URLs
}

export interface ProfileConfig {
  name: string;
  title: string;
  affiliation: string;
  social: {
    scholar: string;
    github: string;
    orcid: string;
    email: string;
  }
}

export enum NavItem {
  HOME = 'Home',
  PUBLICATIONS = 'Publications',
  RESEARCH = 'Research',
  RESOURCES = 'Resources',
  CONTACT = 'Contact'
}