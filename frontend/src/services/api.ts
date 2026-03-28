// API Service Layer - Connects React Frontend to Django Backend

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

// Helper for API requests
async function fetchAPI(endpoint: string, options?: RequestInit) {
  const url = `${API_BASE_URL}${endpoint}`;
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
    },
    ...options,
  });
  
  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }
  
  return response.json();
}

// Site Configuration API
export const siteConfigAPI = {
  getPublicConfig: () => fetchAPI('/config/'),
  getTrustBadges: () => fetchAPI('/trust-badges/'),
  getIntakeInfo: () => fetchAPI('/intake-info/'),
  getRequiredDocuments: () => fetchAPI('/required-documents/'),
};

// Pages API
export const pagesAPI = {
  getAllPages: () => fetchAPI('/pages/'),
  getPage: (slug: string) => fetchAPI(`/pages/${slug}/`),
};

// Services API
export const servicesAPI = {
  getAll: () => fetchAPI('/services/'),
  getBySlug: (slug: string) => fetchAPI(`/services/${slug}/`),
};

// Universities API
export const universitiesAPI = {
  getCities: () => fetchAPI('/cities/'),
  getAll: (params?: Record<string, string>) => {
    const query = params ? '?' + new URLSearchParams(params).toString() : '';
    return fetchAPI(`/institutions/${query}`);
  },
  getBySlug: (slug: string) => fetchAPI(`/institutions/${slug}/`),
};

// Testimonials API
export const testimonialsAPI = {
  getAll: () => fetchAPI('/testimonials/'),
  getFeatured: () => fetchAPI('/testimonials/featured/'),
};

// Blog API
export const blogAPI = {
  getCategories: () => fetchAPI('/blog/categories/'),
  getPosts: (category?: string) => {
    const query = category ? `?category__slug=${category}` : '';
    return fetchAPI(`/blog/posts/${query}`);
  },
  getFeaturedPost: () => fetchAPI('/blog/posts/featured/'),
  getPost: (slug: string) => fetchAPI(`/blog/posts/${slug}/`),
  getResources: () => fetchAPI('/blog/resources/'),
};

// Scholarships API
export const scholarshipsAPI = {
  getAll: () => fetchAPI('/scholarships/'),
  getFeatured: () => fetchAPI('/scholarships/featured/'),
  getBySlug: (slug: string) => fetchAPI(`/scholarships/${slug}/`),
};

// Navigation API
export const navigationAPI = {
  getMenu: () => fetchAPI('/navigation/'),
};

// Contact Form API
export const contactAPI = {
  submit: (data: Record<string, unknown>) => fetchAPI('/contact/', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
};

// Re-export all APIs
export const api = {
  siteConfig: siteConfigAPI,
  pages: pagesAPI,
  services: servicesAPI,
  universities: universitiesAPI,
  testimonials: testimonialsAPI,
  blog: blogAPI,
  scholarships: scholarshipsAPI,
  navigation: navigationAPI,
  contact: contactAPI,
};

export default api;
