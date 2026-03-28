import React from 'react';
import { Hero } from '@/components/sections/Hero';
import { TrustIndicators } from '@/components/sections/TrustIndicators';
import { ServicesSection } from '@/components/sections/Services';
import { ProcessPreview } from '@/components/sections/Process';
import { TestimonialsSection } from '@/components/sections/Testimonials';
import { SEOHead } from '@/components/common/SEOHead';
import { FinalCTA } from '@/components/sections/FinalCTA';
import { SITE_CONFIG } from '@/lib/constants';

const Home: React.FC = () => (
  <>
    <SEOHead
      title={`${SITE_CONFIG.name} - Study in Japan | Nigeria's Japan Study Abroad Specialists`}
      description="Study Bridge Consulting is Nigeria's only Japan-exclusive study abroad consultancy. We guide students through language school applications, N5 preparation, COE, visa, and accommodation in Japan. Next intake: October 2026."
      canonical={SITE_CONFIG.url}
      structuredData={{
        '@context': 'https://schema.org',
        '@type': 'EducationalOrganization',
        name:        SITE_CONFIG.legalName,
        url:         SITE_CONFIG.url,
        description: "Nigeria's premier Japan-exclusive study abroad consulting firm.",
        address: {
          '@type':           'PostalAddress',
          streetAddress:     'No. 5 Nwafor Uruagu',
          addressLocality:   'Nnewi',
          addressRegion:     'Anambra State',
          addressCountry:    'NG',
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
    <TrustIndicators />
    <ServicesSection />
    <ProcessPreview />
    <TestimonialsSection />
    <FinalCTA />
  </>
);

export default Home;