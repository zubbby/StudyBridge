import React from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen,
  FileText,
  Mic,
  ShieldCheck,
  FileCheck,
  Home,
  Check,
  ArrowRight,
  Building,
  Users,
  Hotel,
  DoorOpen,
} from 'lucide-react';
import { SEOHead } from '@/components/common/SEOHead';
import { Button } from '@/components/ui/Button';
import { SITE_CONFIG } from '@/lib/constants';
import { useHashScroll } from '@/hooks/useHashScroll';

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

// Hero background image - professional services
const HERO_BG_IMAGE =
  'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1920&q=80';

const Services: React.FC = () => {
  useHashScroll(80);
  
  return (
    <>
      <SEOHead
        title="Our Services - Complete Study Abroad Support"
        description="Comprehensive services covering every stage of your study abroad journey. Language preparation, school applications, visa guidance, and accommodation support."
        canonical={`${SITE_CONFIG.url}/services`}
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
              What We Offer
            </span>
            <h1 className="text-balance text-display-lg font-bold leading-tight text-white">
              Complete Study Abroad
              <span className="text-brand-red-400"> Support</span>
            </h1>
            <p className="mt-6 text-body-xl text-white/80">
              Integrated services that cover every stage of your study abroad journey. Seamless, transparent, and focused on your success.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Services */}
      <section id="services" className="section-py bg-brand-cream">
        <div className="container-site">
          {/* Featured Service - N5 Language */}
          <motion.div
            id="language"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8 rounded-3xl border-2 border-brand-red-500 bg-white p-8 shadow-card"
          >
            <div className="mb-4 inline-block rounded-full bg-brand-red-500 px-3 py-1 text-label-xs font-bold uppercase tracking-wider text-white">
              Most Popular Bundle
            </div>
            <div className="grid gap-8 lg:grid-cols-2">
              <div>
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-red-100">
                  <BookOpen className="h-7 w-7 text-brand-red-500" />
                </div>
                <h2 className="mb-3 text-display-sm font-bold text-brand-navy-500">
                  N5 Language Preparation + 150-Hour Certification
                </h2>
                <p className="mb-6 text-body-md text-gray-600">
                  Our flagship service. Start with zero Japanese and complete our structured
                  150-hour program covering hiragana, katakana, basic kanji, grammar, and
                  conversational Japanese. Upon completion, we issue your official 150-hour
                  language certificate - a mandatory document for your COE application.
                </p>
                <div className="space-y-2">
                  {[
                    'Hiragana, Katakana, and basic Kanji covered',
                    'Conversational Japanese for daily life in Japan',
                    'Small group and individual session options',
                    'Structured 8-12 week curriculum',
                    'Official 150-hour certificate issued on completion',
                    'Recognized by Japanese language schools',
                  ].map((benefit) => (
                    <div key={benefit} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-red-500" />
                      <span className="text-body-sm text-gray-600">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-brand-cream p-6">
                <h3 className="mb-4 text-body-md font-bold text-brand-navy-500">
                  Program Overview
                </h3>
                <div className="space-y-4">
                  {[
                    { label: 'Hiragana & Katakana', hours: '30 hrs', percent: 60 },
                    { label: 'Basic Kanji (N5 Level)', hours: '40 hrs', percent: 80 },
                    { label: 'Grammar & Sentence Structure', hours: '50 hrs', percent: 100 },
                    { label: 'Conversational Practice', hours: '30 hrs', percent: 60 },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="mb-1 flex justify-between text-body-xs">
                        <span className="font-medium text-gray-700">{item.label}</span>
                        <span className="text-brand-red-500">{item.hours}</span>
                      </div>
                      <div className="h-2 rounded-full bg-gray-200">
                        <div
                          className="h-2 rounded-full bg-brand-red-500"
                          style={{ width: `${item.percent}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 rounded-xl bg-brand-navy-500 py-3 text-center text-body-sm font-semibold text-white">
                  Total: 150 Hours Certificate Issued
                </div>
                <Button as="a" href="/contact" variant="primary" fullWidth className="!text-white mt-4">
                  Start Learning
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Service Grid */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid gap-6 md:grid-cols-2"
          >
            {/* Language School Application */}
            <motion.div
              id="applications"
              variants={fadeUp}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card transition-all hover:border-brand-navy-500"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-navy-100">
                <FileText className="h-6 w-6 text-brand-navy-500" />
              </div>
              <h3 className="mb-2 text-body-lg font-bold text-brand-navy-500">
                Language School Application
              </h3>
              <p className="mb-4 text-body-sm text-gray-600">
                We handle the complete application process to our partner Japanese language school
                on your behalf. Every document, every form, every follow-up.
              </p>
              <div className="space-y-1">
                {[
                  'Document review and preparation assistance',
                  'School selection and fit assessment',
                  'Application form completion',
                  'Direct submission to school admissions',
                  'All school correspondence managed',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-red-500" />
                    <span className="text-body-xs text-gray-600">{item}</span>
                  </div>
                ))}
              </div>
              <Button as="a" href="/contact" variant="ghost" className="mt-4">
                Start Application
                <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </motion.div>

            {/* Interview Preparation */}
            <motion.div
              id="interview"
              variants={fadeUp}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card transition-all hover:border-brand-gold-500"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gold-100">
                <Mic className="h-6 w-6 text-brand-gold-600" />
              </div>
              <h3 className="mb-2 text-body-lg font-bold text-brand-navy-500">
                Interview Preparation
              </h3>
              <p className="mb-4 text-body-sm text-gray-600">
                Japanese language schools and immigration officials conduct interviews in Japanese.
                Our coaches prepare you thoroughly with structured mock sessions.
              </p>
              <div className="space-y-1">
                {[
                  'One-on-one coaching with experienced advisor',
                  'Full mock interview simulations',
                  'Common question scripts and frameworks',
                  'Japanese cultural etiquette guidance',
                  'Confidence-building techniques',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-red-500" />
                    <span className="text-body-xs text-gray-600">{item}</span>
                  </div>
                ))}
              </div>
              <Button as="a" href="/contact" variant="ghost" className="mt-4">
                Book Coaching
                <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </motion.div>

            {/* COE */}
            <motion.div
              id="coe"
              variants={fadeUp}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card transition-all hover:border-brand-red-500"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-red-100">
                <ShieldCheck className="h-6 w-6 text-brand-red-500" />
              </div>
              <h3 className="mb-2 text-body-lg font-bold text-brand-navy-500">
                Certificate of Eligibility (COE)
              </h3>
              <p className="mb-4 text-body-sm text-gray-600">
                The COE is the most critical document in your Japan student journey. Issued by
                Japanese Immigration, it is required before your visa application.
              </p>
              <div className="space-y-1">
                {[
                  'Complete document checklist and verification',
                  'School-side COE application coordination',
                  'Immigration progress tracking',
                  'Query and issue resolution',
                  'COE receipt and forwarding',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-red-500" />
                    <span className="text-body-xs text-gray-600">{item}</span>
                  </div>
                ))}
              </div>
              <Button as="a" href="/contact" variant="ghost" className="mt-4">
                Get COE Help
                <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </motion.div>

            {/* Visa Application Support */}
            <motion.div
              id="visa"
              variants={fadeUp}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card transition-all hover:border-brand-navy-500"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-navy-100">
                <FileCheck className="h-6 w-6 text-brand-navy-500" />
              </div>
              <h3 className="mb-2 text-body-lg font-bold text-brand-navy-500">
                Visa Application Support
              </h3>
              <p className="mb-4 text-body-sm text-gray-600">
                With your COE in hand, we guide your student visa application at the Japanese
                Embassy in Abuja or Consulate in Lagos. No guesswork, no missing documents.
              </p>
              <div className="space-y-1">
                {[
                  'Embassy appointment preparation',
                  'Visa application document checklist',
                  'Financial document guidance',
                  'Form completion support',
                  'Follow-up and query resolution',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-red-500" />
                    <span className="text-body-xs text-gray-600">{item}</span>
                  </div>
                ))}
              </div>
              <Button as="a" href="/contact" variant="ghost" className="mt-4">
                Visa Support
                <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </motion.div>
          </motion.div>

          {/* Accommodation Service */}
          <motion.div
            id="accommodation"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-8 rounded-2xl bg-brand-navy-50 p-8"
          >
            <div className="grid gap-8 lg:grid-cols-2">
              <div>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-navy-100">
                  <Home className="h-6 w-6 text-brand-navy-500" />
                </div>
                <h3 className="mb-2 text-body-lg font-bold text-brand-navy-500">
                  Accommodation in Japan
                </h3>
                <p className="mb-4 text-body-sm text-gray-600">
                  Arriving in Japan without secured housing is one of the most stressful scenarios
                  for new students. We help you arrange suitable accommodation before you board
                  your flight.
                </p>
                <div className="space-y-1">
                  {[
                    'School dormitory application assistance',
                    'Private share house options',
                    'Guesthouse and monthly apartment guidance',
                    'Area and commute advisory',
                    'Pre-arrival setup checklist',
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-red-500" />
                      <span className="text-body-xs text-gray-600">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-center">
                <div className="rounded-2xl bg-white p-6">
                  <h4 className="mb-4 text-body-md font-bold text-brand-navy-500">
                    Accommodation Types We Help With
                  </h4>
                  <div className="mb-4 grid grid-cols-2 gap-3">
                    {[
                      { icon: Building, label: 'School Dorm' },
                      { icon: Users, label: 'Share House' },
                      { icon: Hotel, label: 'Guesthouse' },
                      { icon: DoorOpen, label: 'Monthly Apt' },
                    ].map((type) => (
                      <div
                        key={type.label}
                        className="flex flex-col items-center gap-2 rounded-xl bg-brand-cream p-3 text-center"
                      >
                        <type.icon className="h-5 w-5 text-brand-navy-500" />
                        <span className="text-label-xs font-semibold text-brand-navy-500">
                          {type.label}
                        </span>
                      </div>
                    ))}
                  </div>
                  <Button as="a" href="/contact" variant="secondary" fullWidth className="!text-white">
                    Find My Accommodation
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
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
              Not Sure Which Services You Need?
            </h2>
            <p className="mx-auto mb-6 max-w-xl text-body-md text-white/70">
              Book a free 30-minute consultation. We will assess your profile and recommend the
              exact services your situation requires.
            </p>
            <Button as="a" href="/contact" variant="primary" size="lg" className="!text-white">
              Book Free Consultation
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Services;
