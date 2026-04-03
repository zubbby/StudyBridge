export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  readTime: string;
  publishedAt: string;
  image: string;
  author?: string;
  isPublished: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  origin: string;
  destination: string;
  year: string;
  rating: number;
  quote: string;
  outcome: string;
  isActive: boolean;
}

export interface University {
  id: string;
  name: string;
  location: string;
  type: 'Language School' | 'University';
  isPartner: boolean;
  tags: string[];
  tags_display: string[];
  description: string;
  tuition: string;
  website?: string;
  isActive: boolean;
}

export interface ProcessStep {
  id: string;
  step: number;
  title: string;
  description: string;
  details: string[];
  icon: string;
  isActive: boolean;
}

export interface TeamMember {
  id: string;
  initials: string;
  name: string;
  role: string;
  desc: string;
  badges: string[];
  color: string;
  order: number;
  isActive: boolean;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}
