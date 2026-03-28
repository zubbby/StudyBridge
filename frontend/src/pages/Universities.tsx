import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Star,
  Check,
  ArrowRight,
  GraduationCap,
  Calendar,
  Banknote,
  Building,
  School,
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

type FilterType = 'all' | 'partner' | 'tokyo' | 'osaka' | 'saitama' | 'kyoto' | 'fukuoka';

const Universities: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  const filters = [
    { id: 'all' as FilterType, label: 'All Institutions' },
    { id: 'partner' as FilterType, label: 'Partner Schools' },
    { id: 'tokyo' as FilterType, label: 'Tokyo' },
    { id: 'osaka' as FilterType, label: 'Osaka' },
    { id: 'saitama' as FilterType, label: 'Saitama' },
    { id: 'kyoto' as FilterType, label: 'Kyoto' },
    { id: 'fukuoka' as FilterType, label: 'Fukuoka' },
  ];

  const universities = [
    {
      name: 'Partner Language School',
      location: 'Saitama Prefecture, Japan',
      type: 'Language School',
      isPartner: true,
      tags: ['partner', 'saitama'],
      tags_display: ['April Intake', 'October Intake', 'COE Support', 'Dorm Available'],
      description:
        'Our primary partner school. An accredited Japanese language school with a strong record of international student support.',
      tuition: 'Contact for details',
      enrollment: 'Contact for details',
    },
    {
      name: 'ISI Language School',
      location: 'Tokyo (Multiple Campuses)',
      type: 'Language School',
      isPartner: false,
      tags: ['tokyo'],
      tags_display: ['April Intake', 'October Intake', 'JLPT Prep', 'University Pathway'],
      description:
        'ISI Japanese Language School is one of Japans most established and reputable language institutions, with campuses across Tokyo. Known for structured curriculum and strong visa approval record.',
      tuition: '¥780,000 - ¥960,000',
      enrollment: '¥55,000',
    },
    {
      name: 'Osaka Language School',
      location: 'Osaka, Kansai',
      type: 'Language School',
      isPartner: false,
      tags: ['osaka'],
      tags_display: ['April Intake', 'October Intake', 'Affordable'],
      description:
        'A well-regarded Osaka language school with strong ties to local university pathway programs. Popular with students seeking a more affordable alternative to Tokyo.',
      tuition: '¥700,000 - ¥850,000',
      enrollment: '¥50,000',
    },
    {
      name: 'Fukuoka Language Academy',
      location: 'Fukuoka, Kyushu',
      type: 'Language School',
      isPartner: false,
      tags: ['fukuoka'],
      tags_display: ['October Intake', 'Most Affordable', 'Growing'],
      description:
        'Located in Japans most affordable major city. Excellent choice for students seeking quality education with lower overall living costs and a growing international community.',
      tuition: '¥680,000 - ¥800,000',
      enrollment: '¥45,000',
    },
  ];

  const filteredUniversities =
    activeFilter === 'all'
      ? universities
      : universities.filter((u) => u.tags.includes(activeFilter));

  return (
    <>
      <SEOHead
        title="Partner Universities - Japanese Language Schools & Institutions"
        description="We work with carefully vetted, accredited Japanese language schools. Filter by city, type, or intake to find the right fit for your Japan study journey."
        canonical={`${SITE_CONFIG.url}/universities`}
      />

      {/* Page Hero */}
      <section className="relative flex min-h-[55vh] items-center overflow-hidden bg-brand-navy-900">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src={HERO_BG_IMAGE}
            alt=""
            className="h-full w-full object-cover object-center"
            loading="eager"
            decoding="async"
            width={1920}
            height={1080}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(135deg, rgba(11,16,48,0.95) 0%, rgba(30,42,94,0.88) 40%, rgba(11,16,48,0.85) 100%)',
            }}
          />
          <div className="japan-dot-pattern absolute inset-0 opacity-20" />
        </div>

        <div className="container-site relative z-10 pt-32 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="mb-4 inline-block rounded-full border border-brand-navy-300/30 bg-brand-navy-300/10 px-4 py-1.5 text-label-md font-semibold uppercase tracking-widest text-brand-navy-300">
              Partner Institutions
            </span>
            <h1 className="text-balance text-display-lg font-bold leading-tight text-white">
              Japanese Language
              <span className="text-brand-red-400"> Schools</span>
            </h1>
            <p className="mt-6 text-body-xl text-white/80">
              We work with carefully vetted, accredited Japanese language schools.
              Filter by city, type, or intake to find the right fit.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-py bg-brand-cream">
        <div className="container-site">
          <div className="flex flex-col gap-8 lg:flex-row">
            {/* University Grid */}
            <div className="flex-1">
              {/* Filters */}
              <div className="mb-6 flex flex-wrap gap-2">
                {filters.map((filter) => (
                  <button
                    key={filter.id}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`rounded-lg border px-4 py-2 text-body-sm font-semibold transition-all ${
                      activeFilter === filter.id
                        ? 'border-brand-navy-500 bg-brand-navy-500 text-white'
                        : 'border-gray-200 bg-white text-gray-600 hover:border-brand-navy-500 hover:bg-brand-navy-50'
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>

              {/* Grid */}
              <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="grid gap-4 md:grid-cols-2"
              >
                {filteredUniversities.map((uni) => (
                  <motion.div
                    key={uni.name}
                    variants={fadeUp}
                    className={`rounded-2xl border bg-white p-5 shadow-card transition-all hover:shadow-lg ${
                      uni.isPartner ? 'border-brand-gold-500' : 'border-gray-200'
                    }`}
                  >
                    <div className="mb-3 flex items-start justify-between">
                      <div>
                        {uni.isPartner && (
                          <span className="mb-1 inline-block rounded-full bg-brand-gold-100 px-2 py-0.5 text-label-xs font-semibold text-brand-gold-600">
                            Primary Partner
                          </span>
                        )}
                        <h3 className="text-body-md font-bold text-brand-navy-500">
                          {uni.name}
                        </h3>
                        <div className="flex items-center gap-1 text-body-xs text-gray-500">
                          <MapPin className="h-3 w-3" />
                          {uni.location}
                        </div>
                      </div>
                      <span className="rounded-md bg-brand-navy-500 px-2 py-1 text-label-xs font-semibold text-white">
                        {uni.type}
                      </span>
                    </div>

                    <p className="mb-3 text-body-xs text-gray-600">{uni.description}</p>

                    <div className="mb-3 flex flex-wrap gap-1">
                      {uni.tags_display.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-brand-navy-100 px-2 py-0.5 text-label-xs font-semibold text-brand-navy-500"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="rounded-lg bg-brand-cream p-3">
                      <div className="flex justify-between border-b border-gray-200 py-1 last:border-0">
                        <span className="text-body-xs text-gray-600">Tuition (annual)</span>
                        <span className="text-body-xs font-semibold text-brand-navy-500">
                          {uni.tuition}
                        </span>
                      </div>
                      <div className="flex justify-between py-1">
                        <span className="text-body-xs text-gray-600">Enrollment Fee</span>
                        <span className="text-body-xs font-semibold text-brand-navy-500">
                          {uni.enrollment}
                        </span>
                      </div>
                    </div>

                    <Button
                      as="a"
                      href="/contact"
                      variant={uni.isPartner ? 'primary' : 'outline'}
                      fullWidth
                      className="mt-3"
                    >
                      {uni.isPartner ? 'Apply to This School' : 'Enquire'}
                    </Button>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="w-full lg:w-72 lg:flex-shrink-0">
              <div className="sticky top-24 rounded-2xl bg-white p-5 shadow-card">
                <h3 className="mb-3 text-body-md font-bold text-brand-navy-500">
                  Get Personalized Matching
                </h3>
                <p className="mb-4 text-body-xs text-gray-600">
                  Not sure which school fits your profile, budget, and goals? Let us match you.
                </p>

                <div className="mb-3">
                  <label className="mb-1 block text-body-xs font-semibold text-gray-700">
                    Your budget range:
                  </label>
                  <select className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-body-xs">
                    <option>Under ¥800,000/year</option>
                    <option>¥800,000 - ¥1,000,000</option>
                    <option>Over ¥1,000,000</option>
                  </select>
                </div>

                <div className="mb-4">
                  <label className="mb-1 block text-body-xs font-semibold text-gray-700">
                    Preferred city:
                  </label>
                  <select className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-body-xs">
                    <option>No preference</option>
                    <option>Tokyo</option>
                    <option>Osaka</option>
                    <option>Kyoto</option>
                    <option>Fukuoka</option>
                    <option>Saitama</option>
                  </select>
                </div>

                <Button as="a" href="/contact" variant="primary" fullWidth>
                  Get My School Match
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Universities;
