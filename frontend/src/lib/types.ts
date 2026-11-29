export interface Project {
  id: number;
  slug: string;
  title: string;
  category: string;
  desc: string;
  cover: string;
  images: string[];
  technologies: string[];
  repoUrl: string;
  liveUrl: string;
  featured: boolean;
  createdAt?: string | null;
}

export interface Certificate {
  id: number;
  title: string;
  subtitle: string;
  image: string;
  color: string;
  gradient: string;
  date: string;
  description?: string;
  credentialUrl: string;
}

export interface Experience {
  id: number;
  slug: string;
  title: string;
  text: string;
  description?: string;
  image: string;
  images?: string[];
  alt?: string;
  date?: string;
  category?: string;
}

export interface LeadershipItem {
  id: number;
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  image: string;
  images: string[];
  objectPosition?: string;
  imagePositions?: Record<string, string>;
  competencies: string[];
}
