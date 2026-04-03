import React from 'react';
import { motion } from 'framer-motion';
import { 
  Target, Handshake, Trophy, Globe, Shield, Briefcase, 
  Banknote, FileText, GraduationCap, MapPin, Building,
  ArrowRight
} from 'lucide-react';
import { SEOHead } from '@/components/common/SEOHead';
import { Button } from '@/components/ui/Button';
import { SITE_CONFIG } from '@/lib/constants';
import { usePageContent } from '@/hooks/useDynamicContent';
import { useHashScroll } from '@/hooks/useHashScroll';
import { cn } from '@/lib/utils';

// Icon mapping for dynamic content
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Target,
  Handshake,
  Trophy,
  Globe,
  Shield,
  Briefcase,
  Banknote,
  FileText,
  GraduationCap,
  MapPin,
  Building,
  ArrowRight,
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

// Default fallback content
const fallbackContent = {
  title: 'About Us',
  seo_title: "About Us - Nigeria's Japan Study Specialists",
  seo_description: "Study Bridge Consulting is Nigeria's only Japan-exclusive study abroad consultancy.",
  sections: [
    {
      section_type: 'hero',
      title: 'Building Bridges to Japan',
      subtitle: "We are Nigeria's premier Japan-exclusive study abroad consultancy.",
      hero_badge: 'Who We Are',
      hero_cta_text: 'Book a Consultation',
      hero_cta_link: '/contact',
    },
    {
      section_type: 'stats',
      title: 'Key Facts',
      items: [
        { title: 'Proven Track Record', description: 'Successfully guided numerous students to Japan' },
        { title: 'Specialized Focus', description: 'Deep expertise in Japanese education pathways' },
        { title: 'Dual Presence', description: 'Operations in both Nigeria and Japan' },
        { title: 'Fully Registered', description: 'Officially registered Nigerian company' },
      ],
    },
    {
      section_type: 'content',
      id: 'story',
      title: 'Our Story',
      subtitle: 'Japan-First, Globally Ready',
      content: `Study Bridge Consulting was founded with a singular mission: to be the most trusted bridge between Nigerian students and Japanese education. Our CEO, Agbodike Onyekachukwu Richard, identified a critical gap — students were relying on generalist agencies that lacked the deep Japan-specific knowledge needed to navigate COE applications, immigration requirements, and school standards.

Our Japan office in Saitama Prefecture gives us direct access to schools, institutions, and immigration insights that no Nigeria-only agency can replicate.`,
    },
    {
      section_type: 'cards',
      title: 'Mission & Values',
      subtitle: 'What We Stand For',
      content: 'Three principles guide every student interaction.',
      items: [
        { 
          title: 'Radical Specialization', 
          description: 'We refuse to dilute our expertise. Japan is our one destination because it deserves dedicated mastery.',
          icon: 'Target'
        },
        { 
          title: 'Transparent Partnership', 
          description: 'No hidden steps, no vague promises. We walk alongside you with full visibility.',
          icon: 'Handshake'
        },
        { 
          title: 'Excellence Under Pressure', 
          description: 'When issues arise, we do not retreat. We resolve. That commitment sets us apart.',
          icon: 'Trophy'
        },
      ],
    },
  ],
};

interface SectionItem {
  id?: number;
  title: string;
  subtitle?: string;
  description?: string;
  icon?: string;
  value?: string;
  link_text?: string;
  link_url?: string;
}

interface PageSection {
  id?: string;
  section_type: string;
  title: string;
  subtitle?: string;
  content?: string;
  hero_badge?: string;
  hero_cta_text?: string;
  hero_cta_link?: string;
  background_color?: string;
  accent_color?: string;
  items?: SectionItem[];
}

// Render a section based on its type
const renderSection = (section: PageSection, index: number) => {
  const sectionId = section.id || `section-${index}`;
  
  switch (section.section_type) {
    case 'hero':
      return (
        <section key={sectionId} className="relative flex min-h-[60vh] items-center overflow-hidden bg-brand-navy-900">
          <div className="absolute inset-0 z-0">
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(135deg, rgba(11,16,48,0.95) 0%, rgba(30,42,94,0.88) 40%, rgba(11,16,48,0.85) 100%)',
              }}
            />
            <div className="japan-dot-pattern absolute inset-0 opacity-20" />
          </div>
          
          <div className="container-site relative z-10 pt-32 pb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl"
            >
              {section.hero_badge && (
                <span className="mb-4 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-label-md font-semibold uppercase tracking-widest text-brand-gold-300">
                  {section.hero_badge}
                </span>
              )}
              <h1 className="text-balance text-display-lg font-bold leading-tight text-white">
                {section.title}
              </h1>
              {section.subtitle && (
                <p className="mt-6 text-body-xl leading-relaxed text-white/80">
                  {section.subtitle}
                </p>
              )}
              {section.hero_cta_text && (
                <div className="mt-8">
                  <Button as="a" href={section.hero_cta_link || '/contact'} variant="primary" className="!text-white">
                    {section.hero_cta_text}
                  </Button>
                </div>
              )}
            </motion.div>
          </div>
        </section>
      );
      
    case 'stats':
      return (
        <section key={sectionId} className="border-b border-gray-200 bg-white py-8">
          <div className="container-site">
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-8 md:grid-cols-4"
            >
              {section.items?.map((stat: SectionItem, i: number) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  className="text-center"
                >
                  <div className="text-body-sm font-semibold text-gray-600">{stat.title}</div>
                  <div className="text-label-xs text-gray-500 mt-1">{stat.description}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      );
      
    case 'content':
      return (
        <section 
          key={sectionId} 
          id={sectionId}
          className={cn(
            "section-py",
            section.background_color || "bg-brand-cream"
          )}
        >
          <div className="container-site">
            <div className="max-w-3xl mx-auto">
              {section.subtitle && (
                <span className="mb-3 inline-block rounded-full bg-brand-navy-100 px-3 py-1 text-label-sm font-semibold uppercase tracking-wider text-brand-navy-500">
                  {section.subtitle}
                </span>
              )}
              <h2 className="mb-6 text-display-sm font-bold text-brand-navy-500">
                {section.title}
              </h2>
              {section.content && (
                <div className="prose prose-lg text-gray-600 whitespace-pre-line">
                  {section.content}
                </div>
              )}
            </div>
          </div>
        </section>
      );
      
    case 'cards':
      return (
        <section 
          key={sectionId} 
          id={sectionId}
          className={cn(
            "section-py",
            section.background_color || "bg-white"
          )}
        >
          <div className="container-site">
            {(section.title || section.subtitle) && (
              <div className="mb-12 text-center">
                {section.subtitle && (
                  <span className="mb-3 inline-block rounded-full bg-brand-gold-100 px-3 py-1 text-label-sm font-semibold uppercase tracking-wider text-brand-gold-600">
                    {section.subtitle}
                  </span>
                )}
                <h2 className="mb-3 text-display-sm font-bold text-brand-navy-500">
                  {section.title}
                </h2>
                {section.content && (
                  <p className="mx-auto max-w-xl text-body-md text-gray-600">
                    {section.content}
                  </p>
                )}
              </div>
            )}
            
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="grid gap-6 md:grid-cols-3"
            >
              {section.items?.map((item: SectionItem, i: number) => {
                const IconComponent = item.icon ? iconMap[item.icon] : null;
                return (
                  <motion.div
                    key={i}
                    variants={fadeUp}
                    className="rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-card"
                  >
                    {IconComponent && (
                      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-brand-red-100 text-brand-red-500">
                        <IconComponent className="h-6 w-6" />
                      </div>
                    )}
                    <h3 className="mb-2 text-body-lg font-bold text-brand-navy-500">{item.title}</h3>
                    <p className="text-body-sm text-gray-600">{item.description}</p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>
      );
      
    case 'team':
      return (
        <section 
          key={sectionId} 
          id="team"
          className={cn(
            "section-py",
            section.background_color || "bg-white"
          )}
        >
          <div className="container-site">
            <div className="mb-12 text-center">
              {section.subtitle && (
                <span className="mb-3 inline-block rounded-full bg-brand-navy-100 px-3 py-1 text-label-sm font-semibold uppercase tracking-wider text-brand-navy-500">
                  {section.subtitle}
                </span>
              )}
              <h2 className="mb-3 text-display-sm font-bold text-brand-navy-500">
                {section.title}
              </h2>
              {section.content && (
                <p className="mx-auto max-w-xl text-body-md text-gray-600">
                  {section.content}
                </p>
              )}
            </div>
            
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="grid gap-6 md:grid-cols-3"
            >
              {section.items?.map((member: SectionItem, i: number) => {
                const initials = member.title.split(' ').map(n => n[0]).join('').slice(0, 2);
                return (
                  <motion.div
                    key={i}
                    variants={fadeUp}
                    className="rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-card"
                  >
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand-navy-500 text-white text-xl font-bold">
                      {initials}
                    </div>
                    <h3 className="mb-1 text-body-lg font-bold text-brand-navy-500">{member.title}</h3>
                    {member.subtitle && (
                      <div className="mb-3 text-label-sm font-semibold uppercase tracking-wider text-brand-red-500">
                        {member.subtitle}
                      </div>
                    )}
                    <p className="mb-4 text-body-sm text-gray-600">{member.description}</p>
                    {member.value && (
                      <div className="flex flex-wrap justify-center gap-2">
                        {member.value.split(',').map((badge: string, idx: number) => (
                          <span
                            key={idx}
                            className="rounded-md bg-brand-navy-100 px-2 py-1 text-label-xs font-semibold text-brand-navy-500"
                          >
                            {badge.trim()}
                          </span>
                        ))}
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>
      );
      
    default:
      return null;
  }
};

const DynamicAbout: React.FC = () => {
  useHashScroll(80);
  
  // Fetch content from backend
  const { data: pageData, isLoading } = usePageContent('about');
  
  // Use backend data if available, otherwise use fallback
  const content = pageData || fallbackContent;
  
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-brand-navy-500 mx-auto" />
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }
  
  return (
    <>
      <SEOHead
        title={content.seo_title || content.title}
        description={content.seo_description}
        canonical={`${SITE_CONFIG.url}/about`}
      />
      
      {content.sections?.map((section: PageSection, index: number) => (
        renderSection(section, index)
      ))}
    </>
  );
};

export default DynamicAbout;
