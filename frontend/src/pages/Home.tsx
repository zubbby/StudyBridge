import React from 'react';
import { Hero } from '@/components/sections/Hero';
import { ServicesSection } from '@/components/sections/Services';
import { GallerySection } from '@/components/sections/GallerySection';
import { TestimonialsSection } from '@/components/sections/Testimonials';
import { SEOHead } from '@/components/common/SEOHead';
import { FinalCTA } from '@/components/sections/FinalCTA';
import { SITE_CONFIG } from '@/lib/constants';

const Home: React.FC = () => (
  <>
    <SEOHead
      title={`${SITE_CONFIG.name} - Study Abroad Consultancy`}
      description="Study Bridge Consulting provides comprehensive study abroad support. We guide students through language school applications, visa processes, and accommodation assistance."
      canonical={SITE_CONFIG.url}
      structuredData={{
        '@context': 'https://schema.org',
        '@type': 'EducationalOrganization',
        name:        SITE_CONFIG.legalName,
        url:         SITE_CONFIG.url,
        description: 'Premier study abroad consulting firm.',
        address: {
          '@type':           'PostalAddress',
          streetAddress:     '1-3-202 Sakae',
          addressLocality:   'Satte City',
          addressRegion:     'Saitama Prefecture',
          addressCountry:    'JP',
        },
        contactPoint: {
          '@type':       'ContactPoint',
          telephone:     SITE_CONFIG.phone.primary,
          email:         SITE_CONFIG.email.primary,
          contactType:   'customer service',
        },
        sameAs: Object.values(SITE_CONFIG.social).filter(Boolean),
      }}
    />

    <Hero />
    <ServicesSection />
    <GallerySection />
    <TestimonialsSection />
    <FinalCTA />
  </>
);

export default Home;