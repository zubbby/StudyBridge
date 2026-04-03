import { useQuery, useMutation, QueryClient } from '@tanstack/react-query';
import { api } from '@/services/api';
import type { 
  BackendService, 
  BackendTestimonial, 
  BackendProcessStep,
  BackendNavItem,
  BackendSiteConfig,
  Service,
  Testimonial,
  ProcessStep,
  NavItem
} from '@/types';

// Create a query client instance
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30 * 1000, // 30 seconds - faster updates for admin changes
      retry: 2,
      refetchOnWindowFocus: false,
    },
  },
});

// ============================================================================
// FALLBACK DATA - Used when API fails or returns empty
// ============================================================================

const FALLBACK_SERVICES: Service[] = [
  {
    id: 'application-processing',
    icon: 'FileText',
    title: 'Language School Application',
    description: 'We handle the complete application process to accredited language schools on your behalf, ensuring your documents meet every requirement.',
    benefits: [
      'Document review and preparation',
      'School selection guidance',
      'Application submission and follow-up',
      'Communication with school admissions',
      'Progress updates at every stage',
    ],
    cta: 'Start Your Application',
    href: '/contact',
    isHighlighted: false,
  },
  {
    id: 'interview-preparation',
    icon: 'MessageSquare',
    title: 'Interview Preparation',
    description: 'Schools and immigration officials conduct interviews. Our coaches prepare you for every question with structured mock sessions.',
    benefits: [
      'One-on-one coaching sessions',
      'Mock interview practice',
      'Common question frameworks',
      'Confidence-building techniques',
      'Cultural etiquette guidance',
    ],
    cta: 'Book Coaching Session',
    href: '/contact',
    isHighlighted: false,
  },
  {
    id: 'language-preparation',
    icon: 'BookOpen',
    title: 'Language Preparation',
    description: 'Our structured language preparation program covers all competencies needed for your study abroad journey.',
    benefits: [
      'Structured curriculum',
      'Small group and individual options',
      'Comprehensive language training',
      'Conversational practice',
      'Certification upon completion',
    ],
    cta: 'Start Learning',
    href: '/contact',
    isHighlighted: true,
  },
  {
    id: 'visa-support',
    icon: 'Stamp',
    title: 'Student Visa Application',
    description: 'We guide you through the student visa application process, ensuring all documentation is properly prepared.',
    benefits: [
      'Embassy appointment preparation',
      'Visa application document checklist',
      'Financial document guidance',
      'Form filling support',
      'Follow-up and query resolution',
    ],
    cta: 'Visa Help',
    href: '/contact',
    isHighlighted: false,
  },
  {
    id: 'accommodation',
    icon: 'Home',
    title: 'Accommodation Assistance',
    description: 'Arriving without housing secured is stressful. We help you identify and arrange suitable accommodation before you land.',
    benefits: [
      'School dormitory applications',
      'Private share house options',
      'Guesthouse recommendations',
      'Area and commute guidance',
      'Pre-arrival setup checklist',
    ],
    cta: 'Secure Your Room',
    href: '/contact',
    isHighlighted: false,
  },
];

const FALLBACK_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-001',
    name: 'Student Success Story',
    origin: 'International',
    destination: 'Study Abroad',
    program: 'Language Course',
    school: 'Partner Institution',
    quote: 'Study Bridge provided exceptional support throughout my entire journey. From application to arrival, they were there every step of the way.',
    rating: 5,
    year: '2025',
    outcome: 'Successfully enrolled abroad',
  },
  {
    id: 'test-002',
    name: 'Another Success',
    origin: 'International',
    destination: 'Study Destination',
    program: 'Language Program',
    school: 'Partner School',
    quote: 'The interview preparation and language training made all the difference. I felt confident and well-prepared throughout the process.',
    rating: 5,
    year: '2025',
    outcome: 'Secured admission and visa',
  },
  {
    id: 'test-003',
    name: 'Happy Student',
    origin: 'International',
    destination: 'Study Location',
    program: 'Language Studies',
    school: 'Partner Institution',
    quote: 'Professional, responsive, and genuinely invested in my success. Study Bridge made my study abroad dream a reality.',
    rating: 5,
    year: '2024',
    outcome: 'Now studying abroad',
  },
];

const FALLBACK_PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    icon: 'Phone',
    title: 'Free Consultation',
    description: 'Book a free consultation with our advisor. We assess your profile and outline your personalized study pathway.',
    duration: '30 minutes',
    details: ['Eligibility assessment', 'Program recommendations', 'Timeline overview', 'No pressure, no commitment'],
  },
  {
    step: 2,
    icon: 'BookOpen',
    title: 'Preparation Program',
    description: 'Begin your language preparation and interview coaching immediately with our comprehensive curriculum.',
    duration: '8-12 weeks',
    details: ['Language classes begin', 'Interview preparation', 'Study materials provided', 'Progress certification tracked'],
  },
  {
    step: 3,
    icon: 'FileText',
    title: 'Document Collection',
    description: 'We guide you through gathering every document: passport, academic certificates, and more.',
    duration: '2-4 weeks',
    details: ['Passport verification', 'Academic certificates', 'Financial documentation', 'Language certification'],
  },
  {
    step: 4,
    icon: 'Send',
    title: 'School Application',
    description: 'We submit your complete application package, manage all correspondence, and confirm acceptance.',
    duration: '4-8 weeks',
    details: ['Application completion', 'Document submission', 'Correspondence management', 'Acceptance letter receipt'],
  },
];

const FALLBACK_NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about', children: [
    { label: 'Our Story', href: '/about#story' },
    { label: 'Our Team', href: '/about#team' },
    { label: 'Credentials', href: '/about#credentials' },
  ]},
  { label: 'Services', href: '/services', children: [
    { label: 'Application Support', href: '/services#applications' },
    { label: 'Language Preparation', href: '/services#language' },
    { label: 'Visa Assistance', href: '/services#visa' },
    { label: 'Accommodation Help', href: '/services#accommodation' },
  ]},
  { label: 'Universities', href: '/universities' },
  { label: 'Process', href: '/process' },
  { label: 'Testimonials', href: '/testimonials' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

const FALLBACK_HERO_SLIDES = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1920&q=80',
    headline: 'Your Journey to Study Abroad Starts Here',
    subline: 'We provide comprehensive support for students seeking international education opportunities. From language preparation to visa guidance, we are with you every step.',
    cta_text: 'Book Free Consultation',
    cta_link: '/contact',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1920&q=80',
    headline: 'Expert Language School Applications',
    subline: 'Our team handles the entire application process, ensuring your documents meet all requirements for international language programs.',
    cta_text: 'Start Your Application',
    cta_link: '/contact',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1920&q=80',
    headline: 'Visa & Documentation Support',
    subline: 'Navigate complex visa requirements with expert guidance. We help you prepare all necessary documentation for a smooth application process.',
    cta_text: 'Get Visa Help',
    cta_link: '/contact',
  },
];

// ============================================================================
// DATA TRANSFORMERS - Convert backend data to frontend format
// ============================================================================

const transformService = (service: BackendService): Service => ({
  id: service.slug,
  icon: service.icon,
  title: service.title,
  description: service.description,
  benefits: service.benefits,
  cta: service.cta_text,
  href: `/services/${service.slug}`,
  isHighlighted: service.is_highlighted,
});

const transformTestimonial = (testimonial: BackendTestimonial): Testimonial => ({
  id: String(testimonial.id),
  name: testimonial.name,
  origin: testimonial.origin,
  destination: testimonial.destination,
  program: testimonial.program,
  school: testimonial.school,
  quote: testimonial.quote,
  rating: testimonial.rating,
  avatar: testimonial.avatar,
  year: testimonial.year,
  outcome: testimonial.outcome,
});

const transformProcessStep = (step: BackendProcessStep): ProcessStep => ({
  step: step.step_number,
  icon: step.icon,
  title: step.title,
  description: step.description,
  duration: step.duration,
  details: step.details,
});

const transformNavItem = (item: BackendNavItem): NavItem => ({
  label: item.label,
  href: item.href,
  badge: item.badge,
  children: item.children?.map(transformNavItem),
});

// ============================================================================
// ENHANCED HOOKS WITH FALLBACKS
// ============================================================================

// Site Config Hook (already existed, enhanced)
export const useSiteConfig = () => {
  return useQuery<BackendSiteConfig>({
    queryKey: ['siteConfig'],
    queryFn: api.siteConfig.getPublicConfig,
    staleTime: 5 * 60 * 1000,
  });
};

// Services Hook with Fallback
export const useServices = () => {
  return useQuery<Service[]>({
    queryKey: ['services'],
    queryFn: async () => {
      try {
        const data = await api.services.getAll();
        if (Array.isArray(data) && data.length > 0) {
          return data.map(transformService);
        }
        return FALLBACK_SERVICES;
      } catch {
        return FALLBACK_SERVICES;
      }
    },
    staleTime: 5 * 60 * 1000,
  });
};

// Testimonials Hook with Fallback
export const useTestimonials = () => {
  return useQuery<Testimonial[]>({
    queryKey: ['testimonials'],
    queryFn: async () => {
      try {
        const data = await api.testimonials.getAll();
        if (Array.isArray(data) && data.length > 0) {
          return data.map(transformTestimonial);
        }
        return FALLBACK_TESTIMONIALS;
      } catch {
        return FALLBACK_TESTIMONIALS;
      }
    },
    staleTime: 5 * 60 * 1000,
  });
};

// Process Steps Hook with Fallback
export const useProcessSteps = () => {
  return useQuery<ProcessStep[]>({
    queryKey: ['processSteps'],
    queryFn: async () => {
      try {
        // Try to fetch from pages API first (process page)
        const pageData = await api.pages.getPage('process');
        if (pageData?.sections?.steps?.length > 0) {
          return pageData.sections.steps.map(transformProcessStep);
        }
        return FALLBACK_PROCESS_STEPS;
      } catch {
        return FALLBACK_PROCESS_STEPS;
      }
    },
    staleTime: 5 * 60 * 1000,
  });
};

// Navigation Hook with Fallback
export const useNavigation = () => {
  return useQuery<{ main: NavItem[]; footer: NavItem[] }>({
    queryKey: ['navigation'],
    queryFn: async () => {
      try {
        const data = await api.navigation.getMenu();
        return {
          main: data.main?.length > 0 ? data.main.map(transformNavItem) : FALLBACK_NAV_ITEMS,
          footer: data.footer?.length > 0 ? data.footer.map(transformNavItem) : FALLBACK_NAV_ITEMS.slice(0, 4),
        };
      } catch {
        return {
          main: FALLBACK_NAV_ITEMS,
          footer: FALLBACK_NAV_ITEMS.slice(0, 4),
        };
      }
    },
    staleTime: 5 * 60 * 1000,
  });
};

// Hero Slides Hook with Fallback
export const useHeroSlides = () => {
  return useQuery({
    queryKey: ['heroSlides'],
    queryFn: async () => {
      try {
        const pageData = await api.pages.getPage('home');
        if (pageData?.sections?.hero?.slides?.length > 0) {
          return pageData.sections.hero.slides;
        }
        return FALLBACK_HERO_SLIDES;
      } catch {
        return FALLBACK_HERO_SLIDES;
      }
    },
    staleTime: 5 * 60 * 1000,
  });
};

// Universities Hook
export const useUniversities = (params?: Record<string, string>) => {
  return useQuery({
    queryKey: ['universities', params],
    queryFn: () => api.universities.getAll(params),
    staleTime: 5 * 60 * 1000,
  });
};

// Cities Hook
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

export const useBlogCategories = () => {
  return useQuery({
    queryKey: ['blogCategories'],
    queryFn: api.blog.getCategories,
    staleTime: 5 * 60 * 1000,
  });
};

// Scholarships Hook
export const useScholarships = () => {
  return useQuery({
    queryKey: ['scholarships'],
    queryFn: api.scholarships.getAll,
    staleTime: 5 * 60 * 1000,
  });
};

// Contact Form Mutation
export const useContactForm = () => {
  return useMutation({
    mutationFn: api.contact.submit,
  });
};

// ============================================================================
// LOADING & ERROR COMPONENTS
// ============================================================================

export const LoadingSpinner: React.FC<{ size?: 'sm' | 'md' | 'lg' }> = ({ size = 'md' }) => {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
  };
  
  return (
    <div className="flex items-center justify-center">
      <div className={`${sizeClasses[size]} animate-spin rounded-full border-2 border-gray-200 border-t-brand-navy-500`} />
    </div>
  );
};

export const ErrorFallback: React.FC<{ message?: string; onRetry?: () => void }> = ({ 
  message = 'Unable to load content', 
  onRetry 
}) => (
  <div className="flex flex-col items-center justify-center p-8 text-center">
    <p className="text-body-md text-gray-600 mb-4">{message}</p>
    {onRetry && (
      <button
        onClick={onRetry}
        className="text-body-sm font-semibold text-brand-red-500 hover:text-brand-red-600"
      >
        Try Again
      </button>
    )}
  </div>
);

export const usePageContent = (slug: string) => {
  return useQuery({
    queryKey: ['page', slug],
    queryFn: async () => {
      try {
        const data = await api.pages.getPage(slug);
        return data;
      } catch (error) {
        console.warn(`Failed to load page ${slug}:`, error);
        return null;
      }
    },
    staleTime: 5 * 60 * 1000,
  });
};

export const SectionSkeleton: React.FC = () => (
  <div className="animate-pulse space-y-4">
    <div className="h-8 w-1/3 rounded bg-gray-200" />
    <div className="h-4 w-2/3 rounded bg-gray-200" />
    <div className="h-4 w-1/2 rounded bg-gray-200" />
  </div>
);
