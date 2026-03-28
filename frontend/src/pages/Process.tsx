import React from 'react';
import { motion } from 'framer-motion';
import {
  Phone,
  BookOpen,
  FileText,
  Send,
  ShieldCheck,
  CreditCard,
  Home,
  Plane,
  Check,
  ArrowRight,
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

// Hero background image - journey/path
const HERO_BG_IMAGE =
  'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1920&q=80';

const Process: React.FC = () => {
  const steps = [
    {
      num: '1',
      title: 'Free Consultation',
      duration: '30 minutes',
      desc: 'Book a free 30-minute call with our advisor. We assess your profile, answer every question, and map out your personalised Japan study pathway. No commitment, no pressure.',
      details: ['Eligibility assessment', 'Program recommendations', 'Cost and timeline overview', 'No commitment required'],
      icon: Phone,
      done: true,
    },
    {
      num: '2',
      title: 'Enroll in N5 Preparation Program',
      duration: '8-12 weeks',
      desc: 'Begin your 150-hour N5 Japanese language program immediately. Our structured curriculum runs online and can be combined with in-person sessions. Receive your certificate upon completion.',
      details: ['N5 classes begin immediately', 'Interview coaching starts', 'Study materials provided', '150-hour tracking begins'],
      icon: BookOpen,
      done: true,
    },
    {
      num: '3',
      title: 'Document Collection',
      duration: '2-4 weeks',
      desc: 'We provide a precise document checklist and guide you through gathering every required document. No scrambling at the last minute.',
      details: ['International passport', 'WAEC or degree certificate', 'Sponsor bank statement', 'Language certificate from us'],
      icon: FileText,
      done: false,
    },
    {
      num: '4',
      title: 'School Application Submission',
      duration: '4-8 weeks',
      desc: 'We submit your complete, verified application package to the Japanese language school. We manage all correspondence and confirm your acceptance.',
      details: ['Form completion by us', 'Document submission', 'School correspondence', 'Acceptance letter'],
      icon: Send,
      done: false,
    },
    {
      num: '5',
      title: 'Certificate of Eligibility (COE)',
      duration: '4-8 weeks',
      desc: 'The school applies to Japanese Immigration for your COE. This is the most critical step. We monitor progress and resolve any queries that arise until you receive your COE.',
      details: ['School submits to immigration', 'Progress tracking', 'Query resolution', 'COE received and forwarded'],
      icon: ShieldCheck,
      done: false,
    },
    {
      num: '6',
      title: 'Student Visa Application',
      duration: '1-2 weeks',
      desc: 'With your COE in hand, we guide your student visa application at the Japanese Embassy in Abuja or Consulate in Lagos. Full document review before your visit.',
      details: ['Embassy appointment prep', 'Visa form preparation', 'Document final review', 'Visa collection'],
      icon: CreditCard,
      done: false,
    },
    {
      num: '7',
      title: 'Accommodation & Arrival Preparation',
      duration: '2-3 weeks',
      desc: 'We help you secure accommodation in Japan before your departure and provide a comprehensive arrival guide so you land with full confidence.',
      details: ['Accommodation options', 'Pre-departure briefing', 'Japan arrival guide', 'Emergency contacts provided'],
      icon: Home,
      done: false,
    },
    {
      num: '8',
      title: 'Departure & Life in Japan Begins',
      duration: 'Your new life begins',
      desc: 'You depart for Japan fully prepared. Our support continues post-arrival - check-ins, community connections, and guidance as you settle into your new home.',
      details: ['Flight guidance and tips', 'Airport walkthrough', 'Post-arrival check-in', 'Ongoing community'],
      icon: Plane,
      done: false,
      highlight: true,
    },
  ];

  const timeline = [
    { weeks: '8-12', label: 'Weeks N5 Prep', color: 'text-brand-red-400' },
    { weeks: '4-8', label: 'Weeks Application', color: 'text-brand-gold-400' },
    { weeks: '4-8', label: 'Weeks COE', color: 'text-green-400' },
    { weeks: '5-7', label: 'Months Total', color: 'text-white' },
  ];

  return (
    <>
      <SEOHead
        title="Our Process - Your 8-Step Journey to Japan"
        description="A transparent, fully guided 8-step process designed to remove uncertainty at every stage. From consultation to arrival in Japan."
        canonical={`${SITE_CONFIG.url}/process`}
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
            <span className="mb-4 inline-block rounded-full border border-brand-red-300/30 bg-brand-red-500/10 px-4 py-1.5 text-label-md font-semibold uppercase tracking-widest text-brand-red-300">
              No Surprises
            </span>
            <h1 className="text-balance text-display-lg font-bold leading-tight text-white">
              Your 8-Step Journey
              <span className="text-brand-red-400"> to Japan</span>
            </h1>
            <p className="mt-6 text-body-xl text-white/80">
              A transparent, fully guided process designed to remove uncertainty at every stage.
              Know exactly what happens and when.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="section-py bg-brand-cream">
        <div className="container-site">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Left Column */}
            <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }}>
              {steps.slice(0, 4).map((step, idx) => (
                <motion.div
                  key={step.num}
                  variants={fadeUp}
                  className="relative mb-8 flex gap-5 last:mb-0"
                >
                  {/* Connector Line */}
                  {idx < 3 && (
                    <div className="absolute left-5 top-14 h-[calc(100%-20px)] w-0.5 bg-gray-200" />
                  )}

                  {/* Step Number */}
                  <div
                    className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-sm font-bold text-white ${
                      step.done ? 'bg-brand-red-500' : 'bg-brand-navy-500'
                    }`}
                  >
                    {step.done ? <Check className="h-5 w-5" /> : step.num}
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="mb-1 text-body-md font-bold text-brand-navy-500">
                      {step.title}
                    </h3>
                    <span
                      className={`mb-2 inline-block rounded-full px-2 py-0.5 text-label-xs font-semibold ${
                        step.highlight
                          ? 'bg-green-100 text-green-600'
                          : 'bg-brand-red-100 text-brand-red-500'
                      }`}
                    >
                      {step.duration}
                    </span>
                    <p className="mb-3 text-body-sm text-gray-600">{step.desc}</p>
                    <div className="grid grid-cols-2 gap-1">
                      {step.details.map((detail) => (
                        <div key={detail} className="flex items-center gap-1">
                          <ArrowRight className="h-3 w-3 text-brand-navy-500" />
                          <span className="text-body-xs text-gray-500">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Right Column */}
            <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }}>
              {steps.slice(4).map((step, idx) => (
                <motion.div
                  key={step.num}
                  variants={fadeUp}
                  className="relative mb-8 flex gap-5 last:mb-0"
                >
                  {/* Connector Line */}
                  {idx < 3 && (
                    <div className="absolute left-5 top-14 h-[calc(100%-20px)] w-0.5 bg-gray-200" />
                  )}

                  {/* Step Number */}
                  <div
                    className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-sm font-bold text-white ${
                      step.done
                        ? 'bg-brand-red-500'
                        : step.highlight
                          ? 'bg-green-500'
                          : 'bg-brand-navy-500'
                    }`}
                  >
                    {step.done ? (
                      <Check className="h-5 w-5" />
                    ) : step.highlight ? (
                      <Plane className="h-5 w-5" />
                    ) : (
                      step.num
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="mb-1 text-body-md font-bold text-brand-navy-500">
                      {step.title}
                    </h3>
                    <span
                      className={`mb-2 inline-block rounded-full px-2 py-0.5 text-label-xs font-semibold ${
                        step.highlight
                          ? 'bg-green-100 text-green-600'
                          : 'bg-brand-red-100 text-brand-red-500'
                      }`}
                    >
                      {step.duration}
                    </span>
                    <p className="mb-3 text-body-sm text-gray-600">{step.desc}</p>
                    <div className="grid grid-cols-2 gap-1">
                      {step.details.map((detail) => (
                        <div key={detail} className="flex items-center gap-1">
                          <ArrowRight className="h-3 w-3 text-brand-navy-500" />
                          <span className="text-body-xs text-gray-500">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Timeline Summary */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-16 rounded-3xl bg-brand-navy-500 p-8"
          >
            <h3 className="mb-6 text-center text-body-lg font-bold text-white">
              Total Timeline to Japan
            </h3>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {timeline.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl bg-white/10 p-4 text-center"
                >
                  <div className={`text-display-sm font-bold ${item.color}`}>{item.weeks}</div>
                  <div className="text-body-xs text-white/60">{item.label}</div>
                </div>
              ))}
            </div>
            <div className="mt-6 text-center">
              <Button as="a" href="/contact" variant="primary" size="lg">
                Start My 5-Month Journey
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Process;
