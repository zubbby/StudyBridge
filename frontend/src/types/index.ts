// ============================================================
// STUDY BRIDGE CONSULTING - Global TypeScript Types
// ============================================================

// Backend API Response Types
export interface BackendNavItem {
  id: number;
  label: string;
  href: string;
  icon?: string;
  badge?: string;
  order: number;
  is_active: boolean;
  show_in_main_nav: boolean;
  show_in_footer: boolean;
  children?: BackendNavItem[];
}

export interface BackendService {
  id: number;
  slug: string;
  icon: string;
  title: string;
  description: string;
  benefits: string[];
  cta_text: string;
  is_highlighted: boolean;
  is_active: boolean;
  order: number;
  created_at: string;
  updated_at: string;
}

export interface BackendTestimonial {
  id: number;
  name: string;
  origin: string;
  destination: string;
  program: string;
  school: string;
  quote: string;
  rating: number;
  year: string;
  outcome: string;
  avatar?: string;
  is_active: boolean;
  is_featured: boolean;
  order: number;
}

export interface BackendProcessStep {
  id: number;
  step_number: number;
  icon: string;
  title: string;
  description: string;
  duration?: string;
  details: string[];
  is_active: boolean;
  order: number;
}

export interface BackendHeroSlide {
  id: number;
  image: string;
  headline: string;
  subline: string;
  cta_text?: string;
  cta_link?: string;
  is_active: boolean;
  order: number;
}

export interface BackendSiteConfig {
  site: {
    name: string;
    tagline: string;
    description: string;
    url: string;
  };
  contact: {
    email: string;
    phone: {
      display: string;
      primary: string;
      secondary: string;
    };
    whatsapp: {
      number: string;
      message: string;
    };
    addresses: {
      nigeria: string;
      japan: string;
    };
  };
  intake: {
    id: number;
    next_intake: string;
    application_deadline: string;
    preparation_start: string;
    is_active: boolean;
  } | null;
  required_documents: Array<{
    name: string;
    description: string;
    is_required: boolean;
  }>;
  trust_badges: Array<{
    icon: string;
    value: string;
    suffix: string;
    label: string;
    is_verified: boolean;
  }>;
}

// Frontend Types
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