import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  ArrowRight,
  GraduationCap,
  Building2,
} from 'lucide-react';
import { SEOHead } from '@/components/common/SEOHead';
import { Button } from '@/components/ui/Button';
import { SITE_CONFIG } from '@/lib/constants';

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

// Hero background image - university campus
const HERO_BG_IMAGE =
  'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1920&q=80';

type FilterType = 'all' | 'partner';

// Static Universities Data
const UNIVERSITIES = [
  {
    name: 'ISI Language School',
    location: 'Tokyo (Multiple Campuses)',
    type: 'Language School',
    isPartner: true,
    tags: ['partner'],
    tags_display: ['April Intake', 'October Intake', 'JLPT Prep', 'University Pathway'],
    description:
      'ISI Japanese Language School is one of Japans most established and reputable language institutions, with campuses across Tokyo. Known for structured curriculum and strong visa approval record.',
    tuition: 'Contact for details',
  },
  {
    name: 'Kyoto University of Foreign Studies',
    location: 'Kyoto',
    type: 'University',
    isPartner: false,
    tags: ['university'],
    tags_display: ['Undergraduate', 'Graduate', 'International Programs'],
    description:
      'One of Japans premier foreign studies universities, offering comprehensive Japanese language programs alongside degree courses in international studies.',
    tuition: 'Contact for details',
  },
  {
    name: 'Waseda University',
    location: 'Tokyo',
    type: 'University',
    isPartner: false,
    tags: ['university'],
    tags_display: ['Top Tier', 'International Programs', 'Scholarships'],
    description:
      'One of Japans most prestigious private universities, known for its strong international community and English-taught programs.',
    tuition: 'Contact for details',
  },
  {
    name: 'ARC Academy',
    location: 'Tokyo, Osaka',
    type: 'Language School',
    isPartner: true,
    tags: ['partner'],
    tags_display: ['Business Japanese', 'JLPT Prep', 'Career Support'],
    description:
      'ARC Academy specializes in business Japanese and career preparation, making it ideal for students seeking professional opportunities in Japan.',
    tuition: 'Contact for details',
  },
  {
    name: 'Kansai University',
    location: 'Osaka',
    type: 'University',
    isPartner: false,
    tags: ['university'],
    tags_display: ['Comprehensive Programs', 'International Exchange'],
    description:
      'A leading private university in Western Japan with strong programs in business, law, and international studies.',
    tuition: 'Contact for details',
  },
  {
    name: 'Manabi Japanese Language School',
    location: 'Tokyo, Nagano',
    type: 'Language School',
    isPartner: true,
    tags: ['partner'],
    tags_display: ['Small Classes', 'Personalized Support', 'Cultural Activities'],
    description:
      'Manabi offers small class sizes and personalized attention, perfect for students who prefer a more intimate learning environment.',
    tuition: 'Contact for details',
  },
];

const Universities: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  const filters = [
    { id: 'all' as FilterType, label: 'All Institutions' },
    { id: 'partner' as FilterType, label: 'Partner Schools' },
  ];

  const filteredUniversities = activeFilter === 'all'
    ? UNIVERSITIES
    : UNIVERSITIES.filter(u => u.isPartner);

  return (
    <>
      <SEOHead
        title="Partner Schools & Universities in Japan"
        description="Explore our partner Japanese language schools and universities. Find the perfect institution for your study abroad journey."
        canonical={`${SITE_CONFIG.url}/universities`}
      />

      {/* Hero */}
      <section className="relative flex min-h-[50vh] items-center overflow-hidden bg-brand-navy-900">
        <div className="absolute inset-0 z-0">
          <img
            src={HERO_BG_IMAGE}
            alt=""
            className="h-full w-full object-cover object-center"
            loading="eager"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(135deg, rgba(11,16,48,0.95) 0%, rgba(30,42,94,0.90) 100%)',
            }}
          />
        </div>

        <div className="container-site relative z-10 pt-32 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="mb-4 inline-block rounded-full border border-brand-red-300/30 bg-brand-red-500/10 px-4 py-1.5 text-label-md font-semibold uppercase tracking-widest text-brand-red-300">
              Education Partners
            </span>
            <h1 className="text-balance text-display-lg font-bold leading-tight text-white">
              Japanese Language Schools & Universities
            </h1>
            <p className="mt-6 text-body-xl text-white/80">
              Explore our network of partner institutions and find the perfect school for your Japanese education journey.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter */}
      <section className="border-b border-gray-100 bg-white py-6">
        <div className="container-site">
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`rounded-full px-6 py-2 text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-brand-navy-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Universities Grid */}
      <section className="section-py bg-gray-50">
        <div className="container-site">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredUniversities.map((uni) => (
              <motion.div
                key={uni.name}
                variants={fadeUp}
                className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-card transition-all hover:shadow-card-hover"
              >
                {uni.isPartner && (
                  <span className="absolute right-4 top-4 rounded-full bg-brand-red-500 px-3 py-1 text-xs font-bold text-white">
                    Partner
                  </span>
                )}

                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-navy-100">
                  {uni.type === 'University' ? (
                    <GraduationCap className="h-6 w-6 text-brand-navy-500" />
                  ) : (
                    <Building2 className="h-6 w-6 text-brand-navy-500" />
                  )}
                </div>

                <h3 className="mb-2 text-xl font-bold text-brand-navy-500">
                  {uni.name}
                </h3>

                <div className="mb-4 flex items-center gap-2 text-sm text-gray-500">
                  <MapPin className="h-4 w-4" />
                  {uni.location}
                </div>

                <p className="mb-4 text-sm text-gray-600">
                  {uni.description}
                </p>

                <div className="mb-4 flex flex-wrap gap-2">
                  {uni.tags_display.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-brand-navy-50 px-2 py-1 text-xs font-medium text-brand-navy-500"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                  <span className="text-sm text-gray-500">{uni.tuition}</span>
                  <Button
                    as="a"
                    href="/contact"
                    variant="ghost"
                    size="sm"
                    className="text-brand-red-500 hover:text-brand-red-600"
                    rightIcon={<ArrowRight className="h-4 w-4" />}
                  >
                    Inquire
                  </Button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-py bg-brand-navy-500">
        <div className="container-site text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-4 text-display-md font-bold text-white">
              Not Sure Which School is Right for You?
            </h2>
            <p className="mb-8 text-body-lg text-white/70">
              Our counselors can help you find the perfect match based on your goals, budget, and preferences.
            </p>
            <Button
              as="a"
              href="/contact"
              variant="primary"
              size="lg"
              className="!text-white"
              rightIcon={<ArrowRight className="h-5 w-5" />}
            >
              Get School Recommendations
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Universities;
