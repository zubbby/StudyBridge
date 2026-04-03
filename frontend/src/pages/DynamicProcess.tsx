import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, FileText, GraduationCap, Plane, ShieldCheck, Users, BookOpen, ArrowRight } from 'lucide-react';
import { SEOHead } from '@/components/common/SEOHead';
import { Button } from '@/components/ui/Button';
import { SITE_CONFIG } from '@/lib/constants';
import { usePageContent } from '@/hooks/useDynamicContent';
import { useHashScroll } from '@/hooks/useHashScroll';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Calendar, FileText, GraduationCap, Plane, ShieldCheck, Users, BookOpen, ArrowRight
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

// Fallback process steps
const fallbackSteps = [
  {
    step_number: 1,
    title: 'Free Consultation',
    subtitle: 'Book a free consultation with our advisor',
    description: 'We assess your profile and outline your personalized study pathway.',
    duration: '30 minutes',
    icon: 'Users',
  },
  {
    step_number: 2,
    title: 'Preparation Program',
    subtitle: 'Begin your language preparation and interview coaching',
    description: 'Start with our comprehensive curriculum immediately.',
    duration: '8-12 weeks',
    icon: 'BookOpen',
  },
  {
    step_number: 3,
    title: 'Document Collection',
    subtitle: 'We guide you through gathering every document',
    description: 'Passport, academic certificates, and more.',
    duration: '2-4 weeks',
    icon: 'FileText',
  },
  {
    step_number: 4,
    title: 'School Application',
    subtitle: 'We submit your complete application package',
    description: 'Manage all correspondence and confirm acceptance.',
    duration: '4-8 weeks',
    icon: 'GraduationCap',
  },
  {
    step_number: 5,
    title: 'COE Processing',
    subtitle: 'We coordinate your Certificate of Eligibility application',
    description: 'Work with the school and immigration to secure your COE.',
    duration: '1-3 months',
    icon: 'ShieldCheck',
  },
  {
    step_number: 6,
    title: 'Visa Application',
    subtitle: 'Guided visa application at the Japanese Embassy',
    description: 'Prepare all documents and schedule your appointment.',
    duration: '2-4 weeks',
    icon: 'Calendar',
  },
  {
    step_number: 7,
    title: 'Travel Preparation',
    subtitle: 'Final preparations for your departure',
    description: 'Accommodation confirmation, flight booking guidance, and pre-arrival checklist.',
    duration: '1-2 weeks',
    icon: 'Plane',
  },
];

const DynamicProcess: React.FC = () => {
  useHashScroll(80);
  
  const { data: pageData, isLoading } = usePageContent('process');
  
  const steps = pageData?.sections?.[0]?.items || fallbackSteps;
  
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-brand-navy-500 mx-auto" />
          <p className="mt-4 text-gray-600">Loading process...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <SEOHead
        title={pageData?.seo_title || "Our Process - Your Journey Step by Step"}
        description={pageData?.seo_description || "A clear, proven 7-step pathway from your first consultation to arriving in Japan."}
        canonical={`${SITE_CONFIG.url}/process`}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-brand-navy-900 py-20 lg:py-28">
        <div className="japan-dot-pattern absolute inset-0 opacity-10" />
        <div className="container-site relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="mb-4 inline-block rounded-full bg-brand-gold-500/20 px-4 py-1 text-label-md font-semibold uppercase tracking-widest text-brand-gold-300">
              How It Works
            </span>
            <h1 className="text-balance text-display-lg font-bold leading-tight text-white">
              From First Call to First Day in Japan
            </h1>
            <p className="mt-6 text-body-xl leading-relaxed text-white/80">
              A clear path forward. The study abroad journey has many moving parts. 
              Our structured process keeps everything on track.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="section-py bg-brand-cream">
        <div className="container-site">
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block rounded-full bg-brand-navy-100 px-3 py-1 text-label-sm font-semibold uppercase tracking-wider text-brand-navy-500">
              The Journey
            </span>
            <h2 className="text-display-sm font-bold text-brand-navy-500">
              7 Steps to Japan
            </h2>
          </div>
          
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="relative"
          >
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-brand-navy-200 md:left-1/2 md:-ml-0.5" />
            
            {steps.map((step: { 
              step_number?: number; 
              title: string; 
              subtitle?: string; 
              description?: string; 
              duration?: string; 
              icon?: string;
              value?: string;
            }, index: number) => {
              const IconComponent = step.icon ? iconMap[step.icon] : null;
              const isEven = index % 2 === 0;
              const stepNum = step.step_number || index + 1;
              
              return (
                <motion.div
                  key={index}
                  variants={fadeUp}
                  className={`relative mb-12 md:mb-16 ${isEven ? 'md:text-right' : ''}`}
                >
                  <div className={`flex items-start gap-6 md:gap-0 ${isEven ? 'md:flex-row-reverse' : ''}`}>
                    {/* Content */}
                    <div className={`flex-1 md:w-5/12 ${isEven ? 'md:pr-12' : 'md:pl-12'}`}>
                      <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-card">
                        <div className="mb-3 flex items-center gap-3">
                          {IconComponent && (
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-navy-100 text-brand-navy-500">
                              <IconComponent className="h-5 w-5" />
                            </div>
                          )}
                          <span className="rounded-full bg-brand-gold-100 px-3 py-1 text-label-xs font-bold text-brand-gold-600">
                            Step {stepNum}
                          </span>
                        </div>
                        
                        <h3 className="mb-2 text-body-lg font-bold text-brand-navy-500">
                          {step.title}
                        </h3>
                        {step.subtitle && (
                          <p className="mb-3 text-label-sm font-semibold uppercase tracking-wider text-brand-red-500">
                            {step.subtitle}
                          </p>
                        )}
                        <p className="mb-4 text-body-sm text-gray-600">
                          {step.description}
                        </p>
                        
                        <div className="flex items-center gap-2 text-body-xs text-gray-500">
                          <Calendar className="h-4 w-4" />
                          <span>Duration: {step.duration}</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Timeline Dot */}
                    <div className="absolute left-8 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-brand-red-500 text-white text-label-sm font-bold shadow-lg md:left-1/2">
                      {stepNum}
                    </div>
                    
                    {/* Spacer for alternating layout */}
                    <div className="hidden md:block md:w-5/12" />
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Timeline Summary */}
      <section className="section-py bg-white">
        <div className="container-site">
          <div className="rounded-3xl bg-brand-navy-50 p-8 lg:p-12">
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
              <div>
                <h2 className="mb-4 text-display-sm font-bold text-brand-navy-500">
                  Typical Timeline
                </h2>
                <p className="mb-6 text-body-md text-gray-600">
                  From your first consultation to landing in Japan, the complete journey typically takes 6-9 months. 
                  We work with you to plan ahead and meet all deadlines.
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between rounded-lg bg-white p-4 shadow-sm">
                    <span className="font-semibold text-brand-navy-500">Preparation Phase</span>
                    <span className="text-body-sm text-gray-600">2-3 months</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-white p-4 shadow-sm">
                    <span className="font-semibold text-brand-navy-500">Application Phase</span>
                    <span className="text-body-sm text-gray-600">1-2 months</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-white p-4 shadow-sm">
                    <span className="font-semibold text-brand-navy-500">COE & Visa Phase</span>
                    <span className="text-body-sm text-gray-600">2-4 months</span>
                  </div>
                </div>
              </div>
              
              <div className="rounded-2xl bg-gradient-to-br from-brand-red-500 to-brand-red-600 p-8 text-white">
                <h3 className="mb-4 text-body-xl font-bold">
                  Ready to start your journey?
                </h3>
                <p className="mb-6 text-body-md text-white/90">
                  Book your free consultation today and let's discuss your Japan study goals.
                </p>
                
                <ul className="mb-6 space-y-2 text-body-sm text-white/80">
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    Personalized pathway assessment
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    Document checklist review
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    Timeline and budget planning
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    No commitment required
                  </li>
                </ul>
                
                <Button as="a" href="/contact" variant="primary" className="w-full !bg-white !text-brand-red-500 hover:!bg-gray-100">
                  Book Free Consultation
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-py bg-brand-cream">
        <div className="container-site">
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block rounded-full bg-brand-gold-100 px-3 py-1 text-label-sm font-semibold uppercase tracking-wider text-brand-gold-600">
              Common Questions
            </span>
            <h2 className="text-display-sm font-bold text-brand-navy-500">
              Process FAQs
            </h2>
          </div>
          
          <div className="mx-auto max-w-3xl space-y-4">
            {[
              {
                q: "How long does the entire process take?",
                a: "Typically 6-9 months from first consultation to arrival in Japan. The preparation phase takes 2-3 months, application processing 1-2 months, and COE/visa 2-4 months."
              },
              {
                q: "Can I start the N5 program before applying to schools?",
                a: "Yes! In fact, we recommend it. Starting the language preparation early strengthens your school application and shows commitment."
              },
              {
                q: "What if my COE application gets rejected?",
                a: "We work to prevent this by thorough document review upfront. If issues arise, we handle queries and resubmissions. Our success rate is high because we don't submit incomplete applications."
              },
              {
                q: "Do you help with accommodation booking?",
                a: "Yes. Before your travel date, we assist with school dormitory applications, share house options, or temporary accommodation arrangements."
              },
            ].map((faq, index) => (
              <div key={index} className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                <h3 className="mb-2 text-body-md font-bold text-brand-navy-500">{faq.q}</h3>
                <p className="text-body-sm text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default DynamicProcess;
