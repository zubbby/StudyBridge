import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen,
  GraduationCap,
  Wrench,
  FlaskConical,
  CheckCircle,
  ArrowRight,
  MapPin,
  Calendar,
  Clock,
  Wallet,
  Briefcase,
  ChevronDown,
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

// Hero background image - Japan temple/shrine
const HERO_BG_IMAGE =
  'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1920&q=80';

type TabId = 'programs' | 'visa' | 'costs' | 'cities' | 'timeline' | 'faq';

const StudyInJapan: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>('programs');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const tabs = [
    { id: 'programs' as TabId, label: 'Programs' },
    { id: 'visa' as TabId, label: 'Visa Guide' },
    { id: 'costs' as TabId, label: 'Costs' },
    { id: 'cities' as TabId, label: 'City Guides' },
    { id: 'timeline' as TabId, label: 'Timeline' },
    { id: 'faq' as TabId, label: 'FAQ' },
  ];

  const programs = [
    {
      icon: BookOpen,
      title: 'Japanese Language Schools',
      badge: 'Primary Track',
      badgeColor: 'bg-brand-red-100 text-brand-red-500',
      desc: 'Intensive Japanese language programs typically lasting 1-2 years. The primary entry pathway for most Nigerian students. Leads to university admission or vocational college pathways.',
      details: [
        { label: 'Duration', value: '6 months - 2 years' },
        { label: 'Tuition (per year)', value: '¥700,000 - ¥1,000,000' },
        { label: 'Intakes', value: 'April & October' },
        { label: 'Entry Requirement', value: 'N5 Level + 150hrs Cert' },
      ],
    },
    {
      icon: GraduationCap,
      title: 'University (Undergraduate)',
      badge: 'Advanced Track',
      badgeColor: 'bg-brand-navy-100 text-brand-navy-500',
      desc: 'Full 4-year undergraduate degrees at Japanese national or private universities. Typically requires language school completion first and N2 or higher Japanese proficiency.',
      details: [
        { label: 'Duration', value: '4 years' },
        { label: 'Tuition (per year)', value: '¥500,000 - ¥2,000,000' },
        { label: 'Intakes', value: 'April (primary)' },
        { label: 'Entry Requirement', value: 'N2/N1 + Language School' },
      ],
    },
    {
      icon: Wrench,
      title: 'Vocational Colleges (Senmon Gakko)',
      badge: 'Skills Track',
      badgeColor: 'bg-brand-gold-100 text-brand-gold-600',
      desc: 'Specialized vocational programs in IT, business, culinary arts, fashion, and more. Shorter than universities with strong industry connections and job placement rates.',
      details: [
        { label: 'Duration', value: '2 years' },
        { label: 'Tuition (per year)', value: '¥600,000 - ¥1,200,000' },
        { label: 'Intakes', value: 'April & October' },
        { label: 'Entry Requirement', value: 'N2 + Language School' },
      ],
    },
    {
      icon: FlaskConical,
      title: 'Graduate Programs (Masters / PhD)',
      badge: 'Research Track',
      badgeColor: 'bg-green-100 text-green-600',
      desc: 'Postgraduate research degrees at Japanese universities. Many programs available in English. Strong MEXT scholarship opportunities available at this level.',
      details: [
        { label: 'Duration', value: '2-5 years' },
        { label: 'Tuition (per year)', value: '¥520,000 - ¥800,000' },
        { label: 'Intakes', value: 'April & October' },
        { label: 'Entry Requirement', value: "Bachelor's Degree + N2" },
      ],
    },
  ];

  const visaSteps = [
    {
      num: '1',
      title: 'Complete Language Preparation',
      desc: 'Complete our 150-hour N5 program and receive your language certificate. This is required before any school application.',
    },
    {
      num: '2',
      title: 'School Application & Acceptance',
      desc: 'We submit your full application package to the school. Upon acceptance, you receive an acceptance letter and proceed to COE.',
    },
    {
      num: '3',
      title: 'COE Application by School',
      desc: 'Your school applies to Japan Immigration Bureau for your Certificate of Eligibility. This typically takes 4-8 weeks. We track it.',
    },
    {
      num: '4',
      title: 'Receive COE',
      desc: 'Japanese Immigration approves your COE and sends it to the school, who forwards it to you. Valid for 3 months from issue date.',
    },
    {
      num: '5',
      title: 'Apply for Student Visa',
      desc: 'With COE in hand, visit the Japanese Embassy in Abuja or Consulate in Lagos with your full document set. Visa issued in 5-7 working days.',
      color: 'bg-brand-gold-500',
    },
    {
      num: '6',
      title: 'Depart for Japan',
      desc: 'With your visa stamped, book your flight and depart for Japan. Ensure you arrive before your COE expires.',
      color: 'bg-green-500',
    },
  ];

  const visaDocs = [
    'Valid International Passport',
    'Certificate of Eligibility (COE)',
    'WAEC/Degree Certificate',
    'Sponsor Bank Statement (30M NGN)',
    '150-Hour Language Certificate',
    'School Acceptance Letter',
    'Evidence of Tuition Fee Payment',
  ];

  const cities = [
    {
      name: 'Tokyo',
      region: 'Kanto Region',
      tagline: "Japan's Capital",
      desc: "The world's largest metropolitan area. Unrivalled in opportunities, cultural exposure, and school options. Most international students choose Tokyo for the experience and career prospects.",
      cost: '¥100,000 - ¥155,000',
      tags: ['Most Expensive', 'Best Nightlife', 'Most Jobs'],
      tagColors: ['bg-brand-navy-100 text-brand-navy-500', 'bg-brand-red-100 text-brand-red-500', 'bg-brand-gold-100 text-brand-gold-600'],
    },
    {
      name: 'Osaka',
      region: 'Kansai Region',
      tagline: "Japan's Kitchen",
      desc: "Japan's second city and arguably its most vibrant. Known for incredible food, friendly locals (Osakans have a reputation for warmth), and lower costs than Tokyo.",
      cost: '¥80,000 - ¥130,000',
      tags: ['Food Capital', 'Friendly Locals', 'Affordable'],
      tagColors: ['bg-brand-navy-100 text-brand-navy-500', 'bg-brand-red-100 text-brand-red-500', 'bg-green-100 text-green-600'],
    },
    {
      name: 'Kyoto',
      region: 'Kansai Region',
      tagline: 'Cultural Heart',
      desc: "Japan's ancient capital. Slower-paced, deeply cultural, and surrounded by temples, shrines, and natural beauty. Ideal for students seeking a more traditional Japanese immersion.",
      cost: '¥75,000 - ¥120,000',
      tags: ['UNESCO Sites', 'Cultural Deep Dive', 'Peaceful'],
      tagColors: ['bg-brand-navy-100 text-brand-navy-500', 'bg-brand-gold-100 text-brand-gold-600', 'bg-green-100 text-green-600'],
    },
    {
      name: 'Fukuoka',
      region: 'Kyushu Region',
      tagline: 'Gateway City',
      desc: "Japan's fastest-growing major city. The closest Japanese city to Korea and China, making it a true international hub. Compact, navigable, and significantly more affordable than Tokyo.",
      cost: '¥70,000 - ¥110,000',
      tags: ['Most Affordable', 'Fast Growing', 'International Hub'],
      tagColors: ['bg-green-100 text-green-600', 'bg-brand-red-100 text-brand-red-500', 'bg-brand-navy-100 text-brand-navy-500'],
    },
  ];

  const timeline = [
    { month: 'Mar-Apr', title: 'March - April 2026', desc: 'Book free consultation. Assess eligibility. Enroll in N5 language preparation program immediately. Begin document checklist.' },
    { month: 'Apr-Jun', title: 'April - June 2026', desc: 'Complete 150-hour N5 program. Receive language certificate. Gather all required documents: passport, WAEC/degree, sponsor statement. Interview coaching begins.' },
    { month: 'Jun-Jul', title: 'June - July 2026', desc: 'We submit your complete application to the Japanese language school. School admissions review. School interview (coached by us). Application accepted.' },
    { month: 'Jul-Aug', title: 'July - August 2026', desc: 'School submits your COE application to Japanese Immigration. 4-8 week processing window. We track and communicate updates throughout.' },
    { month: 'Sep', title: 'September 2026', desc: 'COE received. Visa application submitted at Japanese Embassy in Abuja. 5-7 day processing. Visa collected. Accommodation confirmed.' },
    { month: 'Oct', title: 'October 2026', desc: 'Departure for Japan. Arrive, check into accommodation, attend school orientation. Your Japanese journey begins.', highlight: true },
  ];

  const faqs = [
    {
      q: 'Do I need to already speak Japanese to apply?',
      a: 'No prior Japanese knowledge is required. That is exactly why we offer our N5 Japanese language preparation program. We build your language skills from zero and issue your 150-hour certification, which is required for your school application and COE.',
    },
    {
      q: 'What is a Certificate of Eligibility (COE) and why does it matter?',
      a: 'The COE is issued by Japanese Immigration and confirms you are eligible to enter Japan as a student. It is issued at the request of your Japanese school after your application is approved. Without the COE, you cannot apply for a student visa. It is the single most important document in your Japan student journey.',
    },
    {
      q: 'What bank balance does my sponsor need to show?',
      a: 'Japanese Immigration requires evidence that your sponsor has sufficient funds to support your studies. The requirement is a bank statement showing a balance of at least 30 million Naira printed at the time of application. This must be an authentic statement from a registered Nigerian bank.',
    },
    {
      q: 'Can I work part-time while studying in Japan?',
      a: 'Yes. Japanese student visa holders are permitted to work up to 28 hours per week during the school term and full-time during official vacation periods. This can significantly offset living costs for diligent students.',
    },
    {
      q: 'How long does the entire process take?',
      a: 'From your first consultation to departing for Japan, the process typically takes 4 to 7 months depending on when you start and the intake you are targeting. Our next intake is October 2026, making March/April 2026 the ideal time to start.',
    },
    {
      q: 'Why choose Study Bridge over a general consultancy?',
      a: "We only work with Japan. That exclusive focus means our knowledge of Japanese immigration requirements, school standards, and the COE process is unmatched. You are not getting advice from someone who handles 20 countries. You are getting Japan specialists who have built relationships with schools and understand the system deeply.",
    },
  ];

  return (
    <>
      <SEOHead
        title="Study in Japan - Complete Guide for Nigerian Students"
        description="The authoritative guide for Nigerian students studying in Japan. Programs, visas, costs, scholarships, and city guides - all in one place."
        canonical={`${SITE_CONFIG.url}/study-in-japan`}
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
              Complete Guide
            </span>
            <h1 className="text-balance text-display-lg font-bold leading-tight text-white">
              Your Guide to
              <span className="text-brand-red-400"> Studying in Japan</span>
            </h1>
            <p className="mt-6 text-body-xl text-white/80">
              The authoritative guide for Nigerian students. Programs, visas, costs, scholarships,
              and city guides - all in one place.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Tabs Navigation */}
      <section className="border-b border-gray-200 bg-white">
        <div className="container-site">
          <div className="flex gap-1 overflow-x-auto py-4">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`whitespace-nowrap rounded-lg px-4 py-2 text-body-sm font-semibold transition-all ${
                  activeTab === tab.id
                    ? 'bg-brand-navy-500 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Tab Content */}
      <section className="section-py bg-brand-cream">
        <div className="container-site">
          {/* Programs Tab */}
          {activeTab === 'programs' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="mb-8">
                <span className="mb-2 inline-block rounded-full bg-brand-navy-100 px-3 py-1 text-label-sm font-semibold uppercase tracking-wider text-brand-navy-500">
                  Study Programs
                </span>
                <h2 className="mb-4 text-display-sm font-bold text-brand-navy-500">
                  Program Types Available in Japan
                </h2>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                {programs.map((program) => (
                  <div
                    key={program.title}
                    className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card"
                  >
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-red-100">
                      <program.icon className="h-6 w-6 text-brand-red-500" />
                    </div>
                    <h3 className="mb-1 text-body-lg font-bold text-brand-navy-500">
                      {program.title}
                    </h3>
                    <span
                      className={`mb-3 inline-block rounded-full px-2 py-0.5 text-label-xs font-semibold ${program.badgeColor}`}
                    >
                      {program.badge}
                    </span>
                    <p className="mb-4 text-body-sm text-gray-600">{program.desc}</p>
                    <div className="rounded-xl bg-brand-cream p-4">
                      {program.details.map((detail) => (
                        <div
                          key={detail.label}
                          className="flex justify-between border-b border-gray-200 py-2 last:border-0 last:pb-0 first:pt-0"
                        >
                          <span className="text-body-xs text-gray-600">{detail.label}</span>
                          <span className="text-body-xs font-semibold text-brand-navy-500">
                            {detail.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 text-center">
                <p className="mb-4 text-body-md text-gray-600">
                  Not sure which program fits your background? Let us assess your profile.
                </p>
                <Button as="a" href="/contact" variant="primary">
                  Get Program Recommendation
                </Button>
              </div>
            </motion.div>
          )}

          {/* Visa Tab */}
          {activeTab === 'visa' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="grid gap-8 lg:grid-cols-2"
            >
              <div>
                <span className="mb-2 inline-block rounded-full bg-brand-red-100 px-3 py-1 text-label-sm font-semibold uppercase tracking-wider text-brand-red-500">
                  Student Visa Guide
                </span>
                <h2 className="mb-4 text-display-sm font-bold text-brand-navy-500">
                  Japan Student Visa: Step by Step
                </h2>
                <p className="mb-6 text-body-md text-gray-600">
                  Japan's student visa is COE-based. Understanding the sequence is critical to a
                  smooth application.
                </p>

                <div className="space-y-4">
                  {visaSteps.map((step) => (
                    <div key={step.num} className="flex gap-4">
                      <div
                        className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-sm font-bold text-white ${
                          step.color || 'bg-brand-red-500'
                        }`}
                      >
                        {step.num}
                      </div>
                      <div>
                        <h4 className="text-body-sm font-bold text-brand-navy-500">
                          {step.title}
                        </h4>
                        <p className="text-body-xs text-gray-600">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="rounded-2xl bg-white p-6 shadow-card">
                  <h3 className="mb-4 text-body-md font-bold text-brand-navy-500">
                    Required Visa Documents
                  </h3>
                  <div className="space-y-2">
                    {visaDocs.map((doc) => (
                      <div key={doc} className="flex items-center gap-2 border-b border-gray-100 py-2 last:border-0">
                        <CheckCircle className="h-4 w-4 text-brand-red-500" />
                        <span className="text-body-sm text-gray-700">{doc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-brand-navy-500 p-6 text-white">
                  <h4 className="mb-2 text-body-md font-bold">Sponsor Bank Statement Note</h4>
                  <p className="text-body-sm text-white/80">
                    Japanese Immigration requires the sponsor's bank statement to show a minimum
                    balance of <strong className="text-white">30 million Naira</strong> at the
                    time of printing. This is a hard requirement and must be an authentic statement
                    from a registered Nigerian bank.
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Costs Tab */}
          {activeTab === 'costs' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="mb-8">
                <span className="mb-2 inline-block rounded-full bg-brand-gold-100 px-3 py-1 text-label-sm font-semibold uppercase tracking-wider text-brand-gold-600">
                  Financial Planning
                </span>
                <h2 className="mb-4 text-display-sm font-bold text-brand-navy-500">
                  Cost of Studying in Japan
                </h2>
                <p className="text-body-md text-gray-600">
                  A realistic, honest breakdown of what studying in Japan costs. All amounts in
                  Japanese Yen (¥). 1 USD ≈ 155 JPY as of 2025.
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-2xl bg-white p-6 shadow-card">
                  <h3 className="mb-4 text-body-md font-bold text-brand-navy-500">
                    Tuition Fees (Per Year)
                  </h3>
                  {[
                    { label: 'Language School', value: '¥700,000 - ¥1,000,000' },
                    { label: 'National University', value: '¥535,800 (fixed)' },
                    { label: 'Private University', value: '¥1,000,000 - ¥2,000,000' },
                    { label: 'Vocational College', value: '¥600,000 - ¥1,200,000' },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex justify-between border-b border-gray-100 py-3 last:border-0"
                    >
                      <span className="text-body-sm text-gray-600">{item.label}</span>
                      <span className="text-body-sm font-semibold text-brand-navy-500">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl bg-white p-6 shadow-card">
                  <h3 className="mb-4 text-body-md font-bold text-brand-navy-500">
                    Monthly Living Costs
                  </h3>
                  {[
                    { label: 'Accommodation (shared)', value: '¥30,000 - ¥70,000' },
                    { label: 'Food (cooking at home)', value: '¥20,000 - ¥35,000' },
                    { label: 'Transport (IC card)', value: '¥5,000 - ¥15,000' },
                    { label: 'Utilities + Phone', value: '¥8,000 - ¥15,000' },
                    { label: 'Personal / Misc', value: '¥10,000 - ¥20,000' },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex justify-between border-b border-gray-100 py-2 last:border-0"
                    >
                      <span className="text-body-xs text-gray-600">{item.label}</span>
                      <span className="text-body-xs font-semibold text-brand-navy-500">
                        {item.value}
                      </span>
                    </div>
                  ))}
                  <div className="mt-3 flex justify-between border-t-2 border-brand-navy-500 pt-3">
                    <span className="text-body-sm font-bold text-gray-700">Total Monthly</span>
                    <span className="text-body-sm font-bold text-brand-red-500">
                      ¥73,000 - ¥155,000
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl bg-white p-6 shadow-card">
                  <h3 className="mb-4 text-body-md font-bold text-brand-navy-500">
                    One-Time Initial Costs
                  </h3>
                  {[
                    { label: 'School Admission Fee', value: '¥50,000 - ¥100,000' },
                    { label: 'Housing Deposit', value: '¥60,000 - ¥150,000' },
                    { label: 'National Health Insurance', value: '¥20,000 - ¥30,000' },
                    { label: 'Airfare (Nigeria - Japan)', value: '¥200,000 - ¥350,000' },
                    { label: 'Initial Supplies & Setup', value: '¥50,000 - ¥100,000' },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex justify-between border-b border-gray-100 py-2 last:border-0"
                    >
                      <span className="text-body-xs text-gray-600">{item.label}</span>
                      <span className="text-body-xs font-semibold text-brand-navy-500">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl bg-brand-navy-50 p-6">
                  <div className="mb-3 flex items-center gap-2">
                    <Briefcase className="h-5 w-5 text-brand-navy-500" />
                    <h4 className="text-body-sm font-bold text-brand-navy-500">
                      Student Work Rights
                    </h4>
                  </div>
                  <p className="mb-3 text-body-xs text-gray-600">
                    Student visa holders can work up to{' '}
                    <strong className="text-brand-navy-500">28 hours per week</strong> during
                    the school term and full-time during official vacation periods.
                  </p>
                  <div className="rounded-xl bg-white p-3">
                    <div className="flex justify-between text-body-xs">
                      <span className="text-gray-600">Min. wage avg (2025)</span>
                      <span className="font-semibold text-brand-navy-500">¥1,000-¥1,200/hr</span>
                    </div>
                    <div className="flex justify-between text-body-xs">
                      <span className="text-gray-600">Monthly earnings (20hrs)</span>
                      <span className="font-semibold text-brand-navy-500">≈ ¥80,000 - ¥96,000</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Cities Tab */}
          {activeTab === 'cities' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="mb-8">
                <span className="mb-2 inline-block rounded-full bg-brand-navy-100 px-3 py-1 text-label-sm font-semibold uppercase tracking-wider text-brand-navy-500">
                  City Guides
                </span>
                <h2 className="mb-4 text-display-sm font-bold text-brand-navy-500">
                  Where Will You Study in Japan?
                </h2>
                <p className="text-body-md text-gray-600">
                  Four major student cities, each with a distinct character. Understanding where
                  you will live is as important as where you will study.
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                {cities.map((city) => (
                  <div
                    key={city.name}
                    className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-card"
                  >
                    <div className="bg-brand-navy-500 p-4 text-white">
                      <h3 className="text-body-lg font-bold">{city.name}</h3>
                      <p className="text-body-xs text-white/70">
                        {city.region} · {city.tagline}
                      </p>
                    </div>
                    <div className="p-5">
                      <p className="mb-3 text-body-sm text-gray-600">{city.desc}</p>
                      <div className="flex justify-between border-b border-gray-100 py-2">
                        <span className="text-body-xs text-gray-600">Monthly cost estimate</span>
                        <span className="text-body-xs font-bold text-brand-red-500">
                          {city.cost}
                        </span>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {city.tags.map((tag, idx) => (
                          <span
                            key={tag}
                            className={`rounded-full px-2 py-1 text-label-xs font-semibold ${city.tagColors[idx]}`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Timeline Tab */}
          {activeTab === 'timeline' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="grid gap-8 lg:grid-cols-2"
            >
              <div>
                <span className="mb-2 inline-block rounded-full bg-brand-red-100 px-3 py-1 text-label-sm font-semibold uppercase tracking-wider text-brand-red-500">
                  Application Timeline
                </span>
                <h2 className="mb-4 text-display-sm font-bold text-brand-navy-500">
                  October 2026 Intake - Your Timeline
                </h2>
                <p className="mb-6 text-body-md text-gray-600">
                  A realistic month-by-month guide to meeting the October 2026 intake. Start
                  immediately to ensure comfortable margins.
                </p>

                <div className="space-y-4">
                  {timeline.map((item, idx) => (
                    <div key={item.month} className="flex gap-4">
                      <div
                        className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${
                          item.highlight ? 'bg-brand-red-500' : 'bg-brand-navy-500'
                        }`}
                      >
                        {idx + 1}
                      </div>
                      <div>
                        <h4 className="text-body-sm font-bold text-brand-navy-500">
                          {item.title}
                        </h4>
                        <p className="text-body-xs text-gray-600">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="rounded-2xl bg-brand-navy-500 p-6 text-white">
                  <h4 className="mb-3 text-body-md font-bold">Why Start Now?</h4>
                  <p className="mb-4 text-body-sm text-white/80">
                    The October 2026 intake is approximately 7 months away. The N5 program alone
                    takes 8-12 weeks. Delaying by even 4 weeks significantly tightens every
                    subsequent stage and increases risk of missing the intake entirely.
                  </p>
                  <Button as="a" href="/contact" variant="primary" fullWidth>
                    Start Preparation Now
                  </Button>
                </div>

                <div className="rounded-2xl bg-white p-6 shadow-card">
                  <h4 className="mb-4 text-body-md font-bold text-brand-navy-500">
                    Intake Calendar
                  </h4>
                  {[
                    { label: 'October 2026', status: 'Applications Open', color: 'text-green-600' },
                    { label: 'April 2027', status: 'Plan Ahead', color: 'text-brand-gold-600' },
                    { label: 'October 2027', status: 'Future Intake', color: 'text-brand-gold-600' },
                  ].map((intake) => (
                    <div
                      key={intake.label}
                      className="flex justify-between border-b border-gray-100 py-2 last:border-0"
                    >
                      <span className="text-body-sm text-gray-700">{intake.label}</span>
                      <span className={`text-body-sm font-semibold ${intake.color}`}>
                        {intake.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* FAQ Tab */}
          {activeTab === 'faq' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="mb-8">
                <span className="mb-2 inline-block rounded-full bg-brand-navy-100 px-3 py-1 text-label-sm font-semibold uppercase tracking-wider text-brand-navy-500">
                  Common Questions
                </span>
                <h2 className="mb-4 text-display-sm font-bold text-brand-navy-500">
                  Frequently Asked Questions
                </h2>
              </div>

              <div className="space-y-3">
                {faqs.map((faq, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-gray-200 bg-white shadow-card"
                  >
                    <button
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                      className="flex w-full items-center justify-between p-5 text-left"
                    >
                      <span className="text-body-md font-semibold text-brand-navy-500">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 text-gray-500 transition-transform ${
                          openFaq === idx ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {openFaq === idx && (
                      <div className="border-t border-gray-100 px-5 pb-5 pt-3">
                        <p className="text-body-sm text-gray-600">{faq.a}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </section>
    </>
  );
};

export default StudyInJapan;
