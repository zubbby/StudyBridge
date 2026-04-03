import { useQuery } from '@tanstack/react-query';
import { api } from '@/services/api';

// Site Config Hook
export const useSiteConfig = () => {
  return useQuery({
    queryKey: ['siteConfig'],
    queryFn: api.siteConfig.getPublicConfig,
    staleTime: 30 * 1000, // 30 seconds - faster updates for admin changes
  });
};

// Services Hooks
export const useServices = () => {
  return useQuery({
    queryKey: ['services'],
    queryFn: api.services.getAll,
    staleTime: 30 * 1000, // 30 seconds - faster updates for admin changes
  });
};

export const useService = (slug: string) => {
  return useQuery({
    queryKey: ['services', slug],
    queryFn: () => api.services.getBySlug(slug),
    enabled: !!slug,
    staleTime: 30 * 1000, // 30 seconds - faster updates for admin changes
  });
};

// Pages Hooks
export const usePages = () => {
  return useQuery({
    queryKey: ['pages'],
    queryFn: api.pages.getAllPages,
    staleTime: 30 * 1000, // 30 seconds - faster updates for admin changes
  });
};

export const usePage = (slug: string) => {
  return useQuery({
    queryKey: ['pages', slug],
    queryFn: () => api.pages.getPage(slug),
    enabled: !!slug,
    staleTime: 30 * 1000, // 30 seconds - faster updates for admin changes
  });
};

// Testimonials Hooks
export const useTestimonials = () => {
  return useQuery({
    queryKey: ['testimonials'],
    queryFn: api.testimonials.getAll,
    staleTime: 30 * 1000, // 30 seconds - faster updates for admin changes
  });
};

export const useFeaturedTestimonials = () => {
  return useQuery({
    queryKey: ['testimonials', 'featured'],
    queryFn: api.testimonials.getFeatured,
    staleTime: 30 * 1000, // 30 seconds - faster updates for admin changes
  });
};

// Universities Hooks
export const useUniversities = (params?: Record<string, string>) => {
  return useQuery({
    queryKey: ['universities', params],
    queryFn: () => api.universities.getAll(params),
    staleTime: 30 * 1000, // 30 seconds - faster updates for admin changes
  });
};

export const useCities = () => {
  return useQuery({
    queryKey: ['cities'],
    queryFn: api.universities.getCities,
    staleTime: 30 * 1000, // 30 seconds - faster updates for admin changes
  });
};

// Blog Hooks
export const useBlogPosts = (category?: string) => {
  return useQuery({
    queryKey: ['blogPosts', category],
    queryFn: () => api.blog.getPosts(category),
    staleTime: 30 * 1000, // 30 seconds - faster updates for admin changes
  });
};

export const useFeaturedPost = () => {
  return useQuery({
    queryKey: ['blogPosts', 'featured'],
    queryFn: api.blog.getFeaturedPost,
    staleTime: 30 * 1000, // 30 seconds - faster updates for admin changes
  });
};

export const useBlogCategories = () => {
  return useQuery({
    queryKey: ['blogCategories'],
    queryFn: api.blog.getCategories,
    staleTime: 30 * 1000, // 30 seconds - faster updates for admin changes
  });
};

// Scholarships Hooks
export const useScholarships = () => {
  return useQuery({
    queryKey: ['scholarships'],
    queryFn: api.scholarships.getAll,
    staleTime: 30 * 1000, // 30 seconds - faster updates for admin changes
  });
};

export const useFeaturedScholarships = () => {
  return useQuery({
    queryKey: ['scholarships', 'featured'],
    queryFn: api.scholarships.getFeatured,
    staleTime: 30 * 1000, // 30 seconds - faster updates for admin changes
  });
};

// Navigation Hook
export const useNavigation = () => {
  return useQuery({
    queryKey: ['navigation'],
    queryFn: api.navigation.getMenu,
    staleTime: 30 * 1000, // 30 seconds - faster updates for admin changes
  });
};
