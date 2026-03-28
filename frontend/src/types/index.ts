// ============================================================
// STUDY BRIDGE CONSULTING - Global TypeScript Types
// ============================================================

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
  isExternal?: boolean;
  badge?: string;
}

export interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
  benefits: string[];
  cta: string;
  href: string;
  isHighlighted?: boolean;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  duration?: string;
  icon: string;
  details?: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  origin: string;
  destination: string;
  program: string;
  school: string;
  quote: string;
  rating: number;
  avatar?: string;
  year: string;
  outcome: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatar?: string;
  credentials?: string[];
  linkedIn?: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  publishedAt: string;
  readingTime: number;
  coverImage?: string;
  author: string;
}

export interface University {
  id: string;
  name: string;
  city: string;
  prefecture: string;
  type: 'language-school' | 'university' | 'vocational';
  programs: string[];
  tuitionRange: string;
  intakeMonths: string[];
  logo?: string;
  website?: string;
  isPartner: boolean;
  features: string[];
  ranking?: string;
}

export interface Scholarship {
  id: string;
  name: string;
  provider: string;
  amount: string;
  deadline: string;
  eligibility: string[];
  benefits: string[];
  applicationLink?: string;
  isGovernment: boolean;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  country: string;
  educationLevel: string;
  programInterest: string;
  intakeYear: string;
  message: string;
  agreeToTerms: boolean;
  subscribeNewsletter: boolean;
}

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
  errors?: Record<string, string[]>;
}

export interface SeoProps {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: string;
  ogType?: string;
  noIndex?: boolean;
  structuredData?: Record<string, unknown>;
}

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'gold';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'xl';

export interface CityGuide {
  city: string;
  prefecture: string;
  description: string;
  highlights: string[];
  studentCost: string;
  climate: string;
  image?: string;
}