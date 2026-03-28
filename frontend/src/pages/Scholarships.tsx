import React from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  GraduationCap,
  Wallet,
  Globe,
  Check,
  ArrowRight,
  Landmark,
  Medal,
  Star,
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

// Hero background image - graduation/achievement
const HERO_BG_IMAGE =
  'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1920&q=80';

const Scholarships: React.FC = () => {
  return (
    <>
      <SEOHead
        title="Scholarships - Financial Support for Studying in Japan"
        description="Japan offers more financial support for international students than most people realize. Complete overview of MEXT, JASSO, university scholarships, and more."
        canonical={`${SITE_CONFIG.url}/scholarships`}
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
            <span className="mb-4 inline-block rounded-full border border-brand-gold-300/30 bg-brand-gold-500/10 px-4 py-1.5 text-label-md font-semibold uppercase tracking-widest text-brand-gold-300">
              Financial Support
            </span>
            <h1 className="text-balance text-display-lg font-bold leading-tight text-white">
              Scholarships for
              <span className="text-brand-gold-400"> Studying in Japan</span>
            </h1>
            <p className="mt-6 text-body-xl text-white/80">
              Japan offers more financial support for international students than most people
              realize. Here is a complete overview of available scholarships.
            </p>
          </motion.div>
        </div>
      </section>

      {/* MEXT Scholarship - Featured */}
      <section className="section-py bg-brand-cream">
        <div className="container-site">
          <div className="mb-12 text-center">
            <span className="mb-2 inline-block rounded-full bg-brand-navy-100 px-3 py-1 text-label-sm font-semibold uppercase tracking-wider text-brand-navy-500">
              Government Scholarships
            </span>
            <h2 className="mb-3 text-display-sm font-bold text-brand-navy-500">
              MEXT Scholarship (Japanese Government)
            </h2>
            <p className="mx-auto max-w-xl text-body-md text-gray-600">
              The most prestigious and comprehensive scholarship available to international students
              in Japan.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12 rounded-3xl border-2 border-brand-gold-500 bg-white p-8 shadow-card"
          >
            <div className="mb-6 flex flex-col gap-4 border-b border-gray-100 pb-6 md:flex-row md:items-start md:justify-between">
              <div>
                <span className="mb-2 inline-block rounded-full bg-brand-gold-100 px-3 py-1 text-label-xs font-semibold text-brand-gold-600">
                  Most Prestigious
                </span>
                <h3 className="text-display-sm font-bold text-brand-navy-500">
                  MEXT (Monbukagakusho) Scholarship
                </h3>
                <p className="text-body-sm text-gray-500">
                  Japanese Ministry of Education, Culture, Sports, Science and Technology
                </p>
              </div>
              <div className="rounded-lg bg-brand-navy-500 px-4 py-2 text-center">
                <span className="text-body-md font-bold text-white">Full Scholarship</span>
              </div>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <h4 className="mb-3 text-body-md font-bold text-brand-navy-500">What It Covers</h4>
                <ul className="space-y-2">
                  {[
                    'Full university tuition fees',
                    'Monthly stipend (¥117,000 - ¥145,000)',
                    'Round-trip airfare',
                    'Medical insurance',
                    'Japanese language training before study begins',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-red-500" />
                      <span className="text-body-sm text-gray-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="mb-3 text-body-md font-bold text-brand-navy-500">
                  Eligibility Requirements
                </h4>
                <ul className="space-y-2">
                  {[
                    'Exceptional academic record',
                    'Under 35 years of age (most categories)',
                    'Nigerian citizenship',
                    'Good health condition',
                    'Application through Japanese Embassy in Nigeria',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-red-500" />
                      <span className="text-body-sm text-gray-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 rounded-xl bg-brand-cream p-4">
              <p className="text-body-sm text-gray-600">
                <strong className="text-brand-navy-500">Application Deadline:</strong> Varies by
                year. Typically April-May for Embassy recommendation. Check Japan Embassy Nigeria
                website annually.
              </p>
            </div>

            <Button as="a" href="/contact" variant="primary" className="mt-6">
              Get MEXT Guidance
            </Button>
          </motion.div>

          {/* Other Scholarships Grid */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid gap-6 md:grid-cols-2"
          >
            {/* University Private Scholarships */}
            <motion.div
              variants={fadeUp}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card"
            >
              <div className="mb-4 flex items-start justify-between">
                <div>
                  <span className="mb-1 inline-block rounded-full bg-brand-navy-100 px-2 py-0.5 text-label-xs font-semibold text-brand-navy-500">
                    University-Based
                  </span>
                  <h3 className="text-body-lg font-bold text-brand-navy-500">
                    University Private Scholarships
                  </h3>
                  <p className="text-body-xs text-gray-500">Varies by institution</p>
                </div>
                <div className="rounded-lg bg-brand-navy-500 px-3 py-1">
                  <span className="text-label-xs font-bold text-white">Partial - Full</span>
                </div>
              </div>

              <ul className="mb-4 space-y-1">
                {[
                  'Offered directly by Japanese universities',
                  'Based on academic merit or financial need',
                  'Usually requires enrollment confirmation first',
                  'Application through university admissions office',
                  'Amounts vary widely by school',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red-500" />
                    <span className="text-body-xs text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>

              <Button as="a" href="/contact" variant="outline" className="w-full">
                Learn More
              </Button>
            </motion.div>

            {/* JASSO */}
            <motion.div
              variants={fadeUp}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card"
            >
              <div className="mb-4 flex items-start justify-between">
                <div>
                  <span className="mb-1 inline-block rounded-full bg-green-100 px-2 py-0.5 text-label-xs font-semibold text-green-600">
                    JASSO
                  </span>
                  <h3 className="text-body-lg font-bold text-brand-navy-500">
                    JASSO Honors Scholarship
                  </h3>
                  <p className="text-body-xs text-gray-500">Japan Student Services Organization</p>
                </div>
                <div className="rounded-lg bg-green-500 px-3 py-1">
                  <span className="text-label-xs font-bold text-white">¥48,000/month</span>
                </div>
              </div>

              <ul className="mb-4 space-y-1">
                {[
                  'Available to language school and university students',
                  'Based on academic performance in Japan',
                  'Selected after arrival - not pre-departure',
                  'Applied for through your school in Japan',
                  'Non-repayable grant (not a loan)',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red-500" />
                    <span className="text-body-xs text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>

              <Button as="a" href="/contact" variant="outline" className="w-full">
                Learn More
              </Button>
            </motion.div>

            {/* Rotary Peace Fellowship */}
            <motion.div
              variants={fadeUp}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card"
            >
              <div className="mb-4 flex items-start justify-between">
                <div>
                  <span className="mb-1 inline-block rounded-full bg-brand-red-100 px-2 py-0.5 text-label-xs font-semibold text-brand-red-500">
                    Private Foundations
                  </span>
                  <h3 className="text-body-lg font-bold text-brand-navy-500">
                    Rotary Peace Fellowship
                  </h3>
                  <p className="text-body-xs text-gray-500">Rotary International</p>
                </div>
                <div className="rounded-lg bg-brand-red-500 px-3 py-1">
                  <span className="text-label-xs font-bold text-white">Full Scholarship</span>
                </div>
              </div>

              <ul className="mb-4 space-y-1">
                {[
                  'Focus on peace and conflict resolution studies',
                  'Masters-level programs at select Japanese universities',
                  'Covers tuition, living, and travel',
                  'Requires strong community leadership record',
                  'Competitive global selection process',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red-500" />
                    <span className="text-body-xs text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>

              <Button as="a" href="/contact" variant="outline" className="w-full">
                Check Eligibility
              </Button>
            </motion.div>

            {/* AU-Japan Scholarships */}
            <motion.div
              variants={fadeUp}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card"
            >
              <div className="mb-4 flex items-start justify-between">
                <div>
                  <span className="mb-1 inline-block rounded-full bg-brand-gold-100 px-2 py-0.5 text-label-xs font-semibold text-brand-gold-600">
                    African Union
                  </span>
                  <h3 className="text-body-lg font-bold text-brand-navy-500">
                    AU-Japan Scholarships
                  </h3>
                  <p className="text-body-xs text-gray-500">African Union / TICAD Framework</p>
                </div>
                <div className="rounded-lg bg-brand-gold-500 px-3 py-1">
                  <span className="text-label-xs font-bold text-white">Varies</span>
                </div>
              </div>

              <ul className="mb-4 space-y-1">
                {[
                  'Bilateral scholarships under TICAD framework',
                  'For African students at Japanese institutions',
                  'Typically covers tuition and stipend',
                  'Application through Nigerian government channels',
                  'Confirm current availability and deadlines',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red-500" />
                    <span className="text-body-xs text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>

              <Button as="a" href="/contact" variant="outline" className="w-full">
                Check Eligibility
              </Button>
            </motion.div>
          </motion.div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-12 rounded-3xl bg-brand-navy-500 p-8 text-center md:p-12"
          >
            <h2 className="mb-3 text-display-sm font-bold text-white">
              Need Help Identifying the Right Scholarship?
            </h2>
            <p className="mx-auto mb-6 max-w-xl text-body-md text-white/70">
              Scholarship eligibility depends on your profile, program, and target university.
              During your consultation, we identify which scholarships you have the best chance of
              winning.
            </p>
            <Button as="a" href="/contact" variant="primary" size="lg">
              Discuss Scholarships in My Consultation
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Scholarships;
