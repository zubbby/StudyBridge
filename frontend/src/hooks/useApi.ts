import { useQuery } from '@tanstack/react-query';
import { api } from '@/services/api';

// Site Config Hook
export const useSiteConfig = () => {
  return useQuery({
    queryKey: ['siteConfig'],
    queryFn: api.siteConfig.getPublicConfig,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

// Services Hooks
export const useServices = () => {
  return useQuery({
    queryKey: ['services'],
    queryFn: api.services.getAll,
    staleTime: 5 * 60 * 1000,
  });
};

export const useService = (slug: string) => {
  return useQuery({
    queryKey: ['services', slug],
    queryFn: () => api.services.getBySlug(slug),
    enabled: !!slug,
    staleTime: 5 * 60 * 1000,
  });
};

// Pages Hooks
export const usePages = () => {
  return useQuery({
    queryKey: ['pages'],
    queryFn: api.pages.getAllPages,
    staleTime: 5 * 60 * 1000,
  });
};

export const usePage = (slug: string) => {
  return useQuery({
    queryKey: ['pages', slug],
    queryFn: () => api.pages.getPage(slug),
    enabled: !!slug,
    staleTime: 5 * 60 * 1000,
  });
};

// Testimonials Hooks
export const useTestimonials = () => {
  return useQuery({
    queryKey: ['testimonials'],
    queryFn: api.testimonials.getAll,
    staleTime: 5 * 60 * 1000,
  });
};

export const useFeaturedTestimonials = () => {
  return useQuery({
    queryKey: ['testimonials', 'featured'],
    queryFn: api.testimonials.getFeatured,
    staleTime: 5 * 60 * 1000,
  });
};

// Universities Hooks
export const useUniversities = (params?: Record<string, string>) => {
  return useQuery({
    queryKey: ['universities', params],
    queryFn: () => api.universities.getAll(params),
    staleTime: 5 * 60 * 1000,
  });
};

export const useCities = () => {
  return useQuery({
    queryKey: ['cities'],
    queryFn: api.universities.getCities,
    staleTime: 5 * 60 * 1000,
  });
};

// Blog Hooks
export const useBlogPosts = (category?: string) => {
  return useQuery({
    queryKey: ['blogPosts', category],
    queryFn: () => api.blog.getPosts(category),
    staleTime: 5 * 60 * 1000,
  });
};

export const useFeaturedPost = () => {
  return useQuery({
    queryKey: ['blogPosts', 'featured'],
    queryFn: api.blog.getFeaturedPost,
    staleTime: 5 * 60 * 1000,
  });
};

export const useBlogCategories = () => {
  return useQuery({
    queryKey: ['blogCategories'],
    queryFn: api.blog.getCategories,
    staleTime: 5 * 60 * 1000,
  });
};

// Scholarships Hooks
export const useScholarships = () => {
  return useQuery({
    queryKey: ['scholarships'],
    queryFn: api.scholarships.getAll,
    staleTime: 5 * 60 * 1000,
  });
};

export const useFeaturedScholarships = () => {
  return useQuery({
    queryKey: ['scholarships', 'featured'],
    queryFn: api.scholarships.getFeatured,
    staleTime: 5 * 60 * 1000,
  });
};

// Navigation Hook
export const useNavigation = () => {
  return useQuery({
    queryKey: ['navigation'],
    queryFn: api.navigation.getMenu,
    staleTime: 5 * 60 * 1000,
  });
};
