import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './useApi';

// Types matching backend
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

// Blog hooks
export const useBlogPosts = (category?: string) => {
  return useQuery({
    queryKey: ['blogPosts', category],
    queryFn: () => api.get<BlogPost[]>('/blog', category ? { category } : undefined),
    select: (response) => response.data,
  });
};

export const useBlogPost = (slug: string) => {
  return useQuery({
    queryKey: ['blogPost', slug],
    queryFn: () => api.get<BlogPost>(`/blog/${slug}`),
    select: (response) => response.data,
    enabled: !!slug,
  });
};

// Testimonials hooks
export const useTestimonials = () => {
  return useQuery({
    queryKey: ['testimonials'],
    queryFn: () => api.get<Testimonial[]>('/testimonials'),
    select: (response) => response.data,
  });
};

// Universities hooks
export const useUniversities = (partnerOnly?: boolean) => {
  return useQuery({
    queryKey: ['universities', partnerOnly],
    queryFn: () => api.get<University[]>('/universities', partnerOnly ? { partner: 'true' } : undefined),
    select: (response) => response.data,
  });
};

// Process hooks
export const useProcessSteps = () => {
  return useQuery({
    queryKey: ['processSteps'],
    queryFn: () => api.get<ProcessStep[]>('/process'),
    select: (response) => response.data,
  });
};

// Team hooks
export const useTeamMembers = () => {
  return useQuery({
    queryKey: ['teamMembers'],
    queryFn: () => api.get<TeamMember[]>('/team'),
    select: (response) => response.data,
  });
};

// Loading spinner component for suspense
export const LoadingSpinner: React.FC<{ size?: 'sm' | 'md' | 'lg' }> = ({ size = 'md' }) => {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
  };

  return (
    <div className={`${sizeClasses[size]} animate-spin rounded-full border-4 border-brand-red-100 border-t-brand-red-500`} />
  );
};

// Section skeleton for loading states
export const SectionSkeleton: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  return (
    <div className="animate-pulse">
      <div className="h-8 w-48 bg-gray-200 rounded mb-4" />
      <div className="h-4 w-full bg-gray-200 rounded mb-2" />
      <div className="h-4 w-2/3 bg-gray-200 rounded mb-6" />
      {children}
    </div>
  );
};
