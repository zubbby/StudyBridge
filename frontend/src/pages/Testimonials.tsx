import React from 'react';
import { motion } from 'framer-motion';
import {
  Star,
  Quote,
  ArrowLeftRight,
  MapPin,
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

// Hero background image - students/community
const HERO_BG_IMAGE =
  'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1920&q=80';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      quote:
        "I was terrified about the COE process. Study Bridge held my hand through every single step. I received my COE in 6 weeks and my visa the following week. I am now living in Tokyo and it still feels surreal.",
      outcome: 'Now enrolled in Tokyo language school',
      initials: 'CO',
      name: 'Chidera Okonkwo',
      location: 'Enugu → Tokyo · 2025',
    },
    {
      quote:
        "The N5 preparation was the best investment I made. I went into my school interview confident and it showed. The interviewers even complimented my pronunciation. Study Bridge is the real deal.",
      outcome: 'Secured admission and accommodation',
      initials: 'AN',
      name: 'Adaeze Nwosu',
      location: 'Lagos → Osaka · 2025',
      color: 'bg-brand-red-500',
    },
    {
      quote:
        "What sets Study Bridge apart is that they only work with Japan. That specialization is a huge advantage. My entire process took about 5 months from first call to boarding my flight.",
      outcome: 'Departed April 2025, settled in Saitama',
      initials: 'EE',
      name: 'Emeka Eze',
      location: 'Nnewi → Saitama · 2024',
      color: 'bg-brand-gold-500',
    },
    {
      quote:
        "I almost gave up when my first application hit a document issue. The Study Bridge team worked overtime to resolve it. That is the kind of support you cannot get from a general consultancy. They fought for me.",
      outcome: 'Studying Japanese, planning university pathway',
      initials: 'BO',
      name: 'Blessing Okorie',
      location: 'Port Harcourt → Fukuoka · 2025',
      color: 'bg-green-500',
    },
    {
      quote:
        "My parents were skeptical about Japan but Study Bridge put together a detailed breakdown of costs, timelines, and what to expect. That transparency won my parents over completely.",
      outcome: 'Parents fully supportive, now in Kyoto',
      initials: 'OI',
      name: 'Obinna Ikechukwu',
      location: 'Onitsha → Kyoto · 2025',
      color: 'bg-purple-500',
    },
  ];

  const journeys = [
    {
      title: "Chidera's Tokyo Journey",
      subtitle: 'Complete 5-month case study',
      before: 'Zero Japanese. No plan.',
      after: 'Studying in Tokyo',
      stats: [
        { label: 'Time from first call to departure', value: '5 months' },
        { label: 'N5 preparation duration', value: '10 weeks' },
        { label: 'COE processing time', value: '6 weeks' },
        { label: 'Visa processing time', value: '5 days' },
        { label: 'Outcome', value: 'Enrolled in Tokyo' },
      ],
    },
    {
      title: "Blessing's Fukuoka Journey",
      subtitle: 'Overcoming a document setback',
      before: 'Document rejection',
      after: 'Thriving in Fukuoka',
      stats: [
        { label: 'Issue encountered', value: 'Bank statement query' },
        { label: 'Resolution time', value: '4 days' },
        { label: 'Intake missed due to issue', value: 'None' },
        { label: 'Total process duration', value: '6 months' },
        { label: 'Current status', value: 'University planning' },
      ],
    },
  ];

  return (
    <>
      <SEOHead
        title="Student Testimonials - Real Stories from Japan"
        description="Real students. Real Japan. Real Results. Read success stories from Nigerian students who trusted Study Bridge and are now thriving in Japan."
        canonical={`${SITE_CONFIG.url}/testimonials`}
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
              Real Students
            </span>
            <h1 className="text-balance text-display-lg font-bold leading-tight text-white">
              Real Stories. Real
              <span className="text-brand-gold-400"> Results</span>
            </h1>
            <p className="mt-6 text-body-xl text-white/80">
              These are the journeys we are most proud of. Students from Nigeria who trusted us
              and are now living and thriving in Japan.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="section-py bg-brand-cream">
        <div className="container-site">
          <div className="mb-12 text-center">
            <span className="mb-2 inline-block rounded-full bg-brand-red-100 px-3 py-1 text-label-sm font-semibold uppercase tracking-wider text-brand-red-500">
              Student Testimonials
            </span>
            <h2 className="mb-3 text-display-sm font-bold text-brand-navy-500">
              What Our Students Say
            </h2>
          </div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {testimonials.map((t) => (
              <motion.div
                key={t.name}
                variants={fadeUp}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card"
              >
                <div className="mb-4 flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-brand-gold-400 text-brand-gold-400" />
                  ))}
                </div>

                <blockquote className="mb-4 text-body-sm italic leading-relaxed text-gray-600">
                  "{t.quote}"
                </blockquote>

                <div className="mb-4 rounded-lg bg-brand-navy-100 px-3 py-2">
                  <span className="text-label-xs font-semibold text-brand-navy-500">
                    {t.outcome}
                  </span>
                </div>

                <div className="flex items-center gap-3 border-t border-gray-100 pt-4">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white ${
                      t.color || 'bg-brand-navy-500'
                    }`}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <div className="text-body-sm font-semibold text-brand-navy-500">
                      {t.name}
                    </div>
                    <div className="flex items-center gap-1 text-body-xs text-gray-500">
                      <MapPin className="h-3 w-3" />
                      {t.location}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Submit Story Card */}
            <motion.div
              variants={fadeUp}
              className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-white p-6 text-center"
            >
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-cream">
                <Quote className="h-6 w-6 text-brand-navy-500" />
              </div>
              <h3 className="mb-2 text-body-md font-bold text-brand-navy-500">
                Share Your Story
              </h3>
              <p className="mb-4 text-body-sm text-gray-600">
                Are you a Study Bridge alumni now studying in Japan? We would love to feature your
                journey.
              </p>
              <Button as="a" href="/contact" variant="outline">
                Submit Your Story
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Journey Deep Dives */}
      <section className="section-py bg-white">
        <div className="container-site">
          <div className="mb-12 text-center">
            <span className="mb-2 inline-block rounded-full bg-brand-navy-100 px-3 py-1 text-label-sm font-semibold uppercase tracking-wider text-brand-navy-500">
              Journey Deep Dives
            </span>
            <h2 className="mb-3 text-display-sm font-bold text-brand-navy-500">
              Before & After: Student Journeys
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {journeys.map((journey) => (
              <div
                key={journey.title}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-card"
              >
                <div className="bg-brand-navy-500 p-5">
                  <h3 className="text-body-lg font-bold text-white">{journey.title}</h3>
                  <p className="text-body-xs text-white/60">{journey.subtitle}</p>
                </div>
                <div className="p-5">
                  <div className="mb-5 flex items-center gap-3">
                    <div className="flex-1 rounded-lg bg-brand-red-100 p-3 text-center">
                      <div className="text-label-xs text-gray-500">BEFORE</div>
                      <div className="text-body-sm font-semibold text-brand-red-500">
                        {journey.before}
                      </div>
                    </div>
                    <ArrowLeftRight className="h-5 w-5 text-gray-400" />
                    <div className="flex-1 rounded-lg bg-green-100 p-3 text-center">
                      <div className="text-label-xs text-gray-500">AFTER</div>
                      <div className="text-body-sm font-semibold text-green-600">
                        {journey.after}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {journey.stats.map((stat) => (
                      <div
                        key={stat.label}
                        className="flex justify-between border-b border-gray-100 py-2 last:border-0"
                      >
                        <span className="text-body-xs text-gray-600">{stat.label}</span>
                        <span className="text-body-xs font-semibold text-brand-navy-500">
                          {stat.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-py bg-brand-navy-500">
        <div className="container-site">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl bg-white/5 p-8 text-center md:p-12"
          >
            <h2 className="mb-3 text-display-sm font-bold text-white">
              Your Success Story Starts Here
            </h2>
            <p className="mx-auto mb-6 max-w-xl text-body-md text-white/70">
              The next intake is October 2026. The students who will share their success stories a
              year from now are the ones starting their preparation today.
            </p>
            <Button as="a" href="/contact" variant="primary" size="lg" className="!text-white">
              Start My Japan Journey
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Testimonials;
