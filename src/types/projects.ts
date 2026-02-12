export interface ProjectImage {
  id: string;
  url: string;
  alt: string;
  caption?: string;
}

export interface ProjectTag {
  id: string;
  name: string;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  industry: string;
  keyImplementation?: string[];
  images: ProjectImage[];
  galleryImages: ProjectImage[];
  tags: ProjectTag[];
  client?: string;
  duration?: string;
  location?: string;
  challenge?: string;
  solution?: string;
  results?: string[];
  technologies?: string[];
  featured: boolean;
  createdAt: string;
}

export interface ProjectFilter {
  industry: string | null;
}

export type IndustryType = 
  | "oil-gas"
  | "petrochemical"
  | "power"
  | "water-treatment"
  | "food-beverage"
  | "pharmaceutical"
  | "manufacturing"
  | "other";
