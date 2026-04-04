import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { Layout } from '@/components/layout/Layout';
import { ScrollToTop } from '@/components/common/ScrollToTop';
import { SiteConfigProvider } from '@/contexts/SiteConfigContext';

// Code splitting - lazy load all pages
const Home         = lazy(() => import('@/pages/Home'));
const About        = lazy(() => import('@/pages/About'));
const Services     = lazy(() => import('@/pages/Services'));
const StudyInJapan = lazy(() => import('@/pages/StudyInJapan'));
const Universities = lazy(() => import('@/pages/Universities'));
const Scholarships = lazy(() => import('@/pages/Scholarships'));
const Process      = lazy(() => import('@/pages/Process'));
const Testimonials = lazy(() => import('@/pages/Testimonials'));
const Gallery      = lazy(() => import('@/pages/Gallery'));
const Blog         = lazy(() => import('@/pages/Blog'));
const BlogPost     = lazy(() => import('@/pages/BlogPost'));
const Contact      = lazy(() => import('@/pages/Contact'));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      retry: 2,
    },
  },
});

// Skip-to-content link for keyboard accessibility
const SkipToContent: React.FC = () => (
  <a
    href="#main-content"
    className="fixed -top-16 left-4 z-[100] rounded-xl bg-brand-red-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-transform focus:top-4"
    aria-label="Skip to main content"
  >
    Skip to main content
  </a>
);

// Page loading fallback
const PageLoader: React.FC = () => (
  <div
    className="flex min-h-screen items-center justify-center"
    role="status"
    aria-label="Loading page"
  >
    <div className="flex flex-col items-center gap-4">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-brand-red-100 border-t-brand-red-500" />
      <p className="text-body-sm text-gray-500">Loading...</p>
    </div>
  </div>
);

const App: React.FC = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <SiteConfigProvider>
        <BrowserRouter>
          <ScrollToTop />
          <SkipToContent />
          <Layout>
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/"              element={<Home />} />
                <Route path="/about"         element={<About />} />
                <Route path="/services"      element={<Services />} />
                <Route path="/study-in-japan" element={<StudyInJapan />} />
                <Route path="/universities"  element={<Universities />} />
                <Route path="/scholarships"  element={<Scholarships />} />
                <Route path="/process"       element={<Process />} />
                <Route path="/testimonials"  element={<Testimonials />} />
                <Route path="/gallery"        element={<Gallery />} />
                <Route path="/blog"          element={<Blog />} />
                <Route path="/blog/:slug"    element={<BlogPost />} />
                <Route path="/contact"       element={<Contact />} />
              </Routes>
            </Suspense>
          </Layout>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                fontFamily: 'Poppins, sans-serif',
                fontSize: '14px',
                borderRadius: '12px',
              },
            }}
          />
        </BrowserRouter>
      </SiteConfigProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;