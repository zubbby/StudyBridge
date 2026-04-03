import React from 'react';
import { motion } from 'framer-motion';
import { 
  BookOpen, FileText, Mic, ShieldCheck, FileCheck, Home, ArrowRight, Check
} from 'lucide-react';
import { SEOHead } from '@/components/common/SEOHead';
import { Button } from '@/components/ui/Button';
import { SITE_CONFIG } from '@/lib/constants';
import { useServices, usePageContent } from '@/hooks/useDynamicContent';
import { useHashScroll } from '@/hooks/useHashScroll';
import { cn } from '@/lib/utils';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  BookOpen, FileText, Mic, ShieldCheck, FileCheck, Home, ArrowRight, Check
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

// Fallback services data
const fallbackServices = [
  {
    id: 1,
    name: 'N5 Language Preparation + 150-Hour Certification',
    slug: 'n5-language',
    icon: 'BookOpen',
    short_description: 'Our flagship service. Start with zero Japanese and complete our structured 150-hour program.',
    full_description: 'Start with zero Japanese and complete our structured 150-hour program covering hiragana, katakana, basic kanji, grammar, and conversational Japanese.',
    is_featured: true,
    is_popular: true,
    color: 'red',
    features: [
      'Hiragana, Katakana, and basic Kanji covered',
      'Conversational Japanese for daily life',
      'Small group and individual sessions',
      'Official 150-hour certificate issued',
    ],
  },
  {
    id: 2,
    name: 'Language School Application',
    slug: 'school-application',
    icon: 'FileText',
    short_description: 'We handle the complete application process to our partner Japanese language school.',
    color: 'navy',
    features: [
      'Document review and preparation',
      'School selection and fit assessment',
      'Application form completion',
      'Direct submission to admissions',
    ],
  },
  {
    id: 3,
    name: 'Interview Preparation',
    slug: 'interview-prep',
    icon: 'Mic',
    short_description: 'Japanese schools conduct interviews in Japanese. Our coaches prepare you thoroughly.',
    color: 'gold',
    features: [
      'One-on-one coaching sessions',
      'Mock interview simulations',
      'Common question scripts',
      'Cultural etiquette guidance',
    ],
  },
  {
    id: 4,
    name: 'Certificate of Eligibility (COE)',
    slug: 'coe-support',
    icon: 'ShieldCheck',
    short_description: 'The most critical document for your Japan journey. We guide the entire process.',
    color: 'red',
    features: [
      'Complete document checklist',
      'School-side COE coordination',
      'Immigration progress tracking',
      'Query and issue resolution',
    ],
  },
  {
    id: 5,
    name: 'Visa Application Support',
    slug: 'visa-support',
    icon: 'FileCheck',
    short_description: 'Guided visa application at the Japanese Embassy. No guesswork.',
    color: 'navy',
    features: [
      'Embassy appointment preparation',
      'Document checklist guidance',
      'Financial document support',
      'Form completion assistance',
    ],
  },
  {
    id: 6,
    name: 'Accommodation in Japan',
    slug: 'accommodation',
    icon: 'Home',
    short_description: 'Arrange suitable accommodation before you land in Japan.',
    color: 'navy',
    features: [
      'School dormitory assistance',
      'Private share house options',
      'Guesthouse guidance',
      'Pre-arrival setup checklist',
    ],
  },
];

const DynamicServices: React.FC = () => {
  useHashScroll(80);
  
  const { data: apiServices, isLoading: servicesLoading } = useServices();
  const { data: pageData } = usePageContent('services');
  
  // Use any to handle both fallback and API data flexibly
  const displayServices = (apiServices as unknown as typeof fallbackServices | undefined) || fallbackServices;
  
  const featuredService = displayServices.find((s: typeof fallbackServices[0]) => s.is_featured);
  const otherServices = displayServices.filter((s: typeof fallbackServices[0]) => s.id !== featuredService?.id);
  
  if (servicesLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-brand-navy-500 mx-auto" />
          <p className="mt-4 text-gray-600">Loading services...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <SEOHead
        title={pageData?.seo_title || "Our Services - Complete Study Abroad Support"}
        description={pageData?.seo_description || "End-to-end services: language preparation, school applications, COE support, visa guidance, and accommodation in Japan."}
        canonical={`${SITE_CONFIG.url}/services`}
      />

      {/* Hero Section */}
      <section id="overview" className="relative overflow-hidden bg-brand-navy-900 py-20 lg:py-28">
        <div className="japan-dot-pattern absolute inset-0 opacity-10" />
        <div className="container-site relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="mb-4 inline-block rounded-full bg-brand-gold-500/20 px-4 py-1 text-label-md font-semibold uppercase tracking-widest text-brand-gold-300">
              What We Offer
            </span>
            <h1 className="text-balance text-display-lg font-bold leading-tight text-white">
              Complete Study Abroad Support
            </h1>
            <p className="mt-6 text-body-xl leading-relaxed text-white/80">
              From your first Japanese lesson to your first day in Japan, we handle every step.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Service */}
      {featuredService && (
        <section id="featured" className="section-py bg-brand-cream">
          <div className="container-site">
            <div className="mb-12 text-center">
              <span className="mb-3 inline-block rounded-full bg-brand-red-100 px-3 py-1 text-label-sm font-semibold uppercase tracking-wider text-brand-red-500">
                Flagship Program
              </span>
              <h2 className="text-display-sm font-bold text-brand-navy-500">
                {featuredService.name}
              </h2>
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-3xl border border-gray-100 bg-white p-8 shadow-card lg:p-12"
            >
              <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
                <div>
                  {featuredService.is_popular && (
                    <span className="mb-4 inline-block rounded-full bg-brand-red-500 px-3 py-1 text-label-xs font-semibold text-white">
                      Most Popular
                    </span>
                  )}
                  <p className="mb-6 text-body-lg text-gray-600">
                    {featuredService.full_description || featuredService.short_description}
                  </p>
                  
                  <ul className="space-y-3">
                    {featuredService.features?.map((feature: { text: string }, i: number) => (
                      <li key={i} className="flex items-start gap-3">
                        <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-red-500" />
                        <span className="text-body-sm text-gray-700">{feature.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="rounded-2xl bg-brand-navy-50 p-6">
                  <h3 className="mb-4 text-body-lg font-bold text-brand-navy-500">Program Structure</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-body-sm text-gray-600">Duration</span>
                      <span className="text-body-sm font-semibold text-brand-navy-500">8-12 weeks</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-body-sm text-gray-600">Hours</span>
                      <span className="text-body-sm font-semibold text-brand-navy-500">150 hours</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-body-sm text-gray-600">Certificate</span>
                      <span className="text-body-sm font-semibold text-brand-navy-500">Official 150hr</span>
                    </div>
                  </div>
                  
                  <Button as="a" href="/contact" variant="primary" className="mt-6 w-full !text-white">
                    Enroll Now
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* All Services Grid */}
      <section id="all-services" className="section-py bg-white">
        <div className="container-site">
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block rounded-full bg-brand-navy-100 px-3 py-1 text-label-sm font-semibold uppercase tracking-wider text-brand-navy-500">
              Full Service List
            </span>
            <h2 className="text-display-sm font-bold text-brand-navy-500">
              Every Step Covered
            </h2>
          </div>
          
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {otherServices.map((service: { 
              id: number; 
              name: string; 
              slug: string; 
              icon: string; 
              short_description: string; 
              color: string;
              features?: { text: string }[];
            }) => {
              const IconComponent = iconMap[service.icon] || BookOpen;
              const colorClasses: Record<string, string> = {
                red: 'bg-brand-red-100 text-brand-red-500',
                navy: 'bg-brand-navy-100 text-brand-navy-500',
                gold: 'bg-brand-gold-100 text-brand-gold-600',
              };
              
              return (
                <motion.div
                  key={service.id}
                  variants={fadeUp}
                  className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-card transition-all hover:shadow-card-hover"
                >
                  <div className={cn(
                    "mb-4 flex h-12 w-12 items-center justify-center rounded-xl",
                    colorClasses[service.color] || colorClasses.navy
                  )}>
                    <IconComponent className="h-6 w-6" />
                  </div>
                  
                  <h3 className="mb-2 text-body-lg font-bold text-brand-navy-500">
                    {service.name}
                  </h3>
                  <p className="mb-4 text-body-sm text-gray-600">
                    {service.short_description}
                  </p>
                  
                  <ul className="mb-4 space-y-2">
                    {service.features?.slice(0, 3).map((feature: { text: string }, i: number) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-gold-500" />
                        <span className="text-label-sm text-gray-600">{feature.text}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-py bg-brand-navy-500">
        <div className="container-site">
          <div className="rounded-2xl bg-gradient-to-r from-brand-navy-600 to-brand-navy-700 p-8 text-center lg:p-12">
            <h2 className="mb-4 text-display-sm font-bold text-white">
              Not sure which service you need?
            </h2>
            <p className="mb-6 text-body-lg text-white/80">
              Book a free consultation and we'll recommend the right pathway for your goals.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button as="a" href="/contact" variant="primary" className="!text-white">
                Book Free Consultation
              </Button>
              <Button as="a" href="/process" variant="outline" className="border-white/30 text-white hover:bg-white/10">
                See Full Process
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default DynamicServices;
