import React from 'react';
import { motion } from 'framer-motion';
import {
  Target,
  Handshake,
  Trophy,
  Briefcase,
  Banknote,
  Shield,
  Globe,
  MapPin,
  FileText,
  Building,
  ArrowRight,
  GraduationCap,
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

// Hero background image - team collaboration
const HERO_BG_IMAGE =
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1920&q=80';

const About: React.FC = () => {
  useHashScroll(80);
  
  return (
    <>
      <SEOHead
        title="About Us - Nigeria's Japan Study Specialists"
        description="Study Bridge Consulting is Nigeria's only Japan-exclusive study abroad consultancy. Learn about our story, mission, and the team behind your Japan journey."
        canonical={`${SITE_CONFIG.url}/about`}
      />

      {/* Page Hero */}
      <section className="relative flex min-h-[60vh] items-center overflow-hidden bg-brand-navy-900">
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
            className="max-w-3xl"
          >
            <span className="mb-4 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-label-md font-semibold uppercase tracking-widest text-brand-gold-300">
              Who We Are
            </span>
            <h1 className="text-balance text-display-lg font-bold leading-tight text-white">
              Building Bridges to
              <span className="text-brand-gold-400"> Japan</span>
            </h1>
            <p className="mt-6 text-body-xl leading-relaxed text-white/80">
              We are Nigeria's premier Japan-exclusive study abroad consultancy. Our mission is
              to simplify every step of your journey from Nigeria to Japan.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="border-b border-gray-200 bg-white py-8">
        <div className="container-site">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-8 md:grid-cols-4"
          >
            {[
              { label: 'Proven Track Record', desc: 'Successfully guided numerous students to Japan' },
              { label: 'Specialized Focus', desc: 'Deep expertise in Japanese education pathways' },
              { label: 'Dual Presence', desc: 'Operations in both Nigeria and Japan' },
              { label: 'Fully Registered', desc: 'Officially registered Nigerian company' },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                variants={fadeUp}
                className="text-center"
              >
                <div className="text-body-sm font-semibold text-gray-600">{stat.label}</div>
                <div className="text-label-xs text-gray-500 mt-1">{stat.desc}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section id="story" className="section-py bg-brand-cream">
        <div className="container-site">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="mb-3 inline-block rounded-full bg-brand-navy-100 px-3 py-1 text-label-sm font-semibold uppercase tracking-wider text-brand-navy-500">
                Our Story
              </span>
              <h2 className="mb-4 text-display-sm font-bold text-brand-navy-500">
                Japan-First, Globally Ready
              </h2>
              <p className="mb-4 text-body-md text-gray-600">
                Study Bridge Consulting was founded with a singular mission: to be the most
                trusted bridge between Nigerian students and Japanese education. Our CEO,{' '}
                <strong className="text-brand-navy-500">Agbodike Onyekachukwu Richard</strong>,
                identified a critical gap — students were relying on generalist agencies that
                lacked the deep Japan-specific knowledge needed to navigate COE applications,
                immigration requirements, and school standards.
              </p>
              <p className="mb-6 text-body-md text-gray-600">
                Our Japan office in Saitama Prefecture gives us direct access to schools,
                institutions, and immigration insights that no Nigeria-only agency can replicate.
                While Japan remains our sole focus today, our vision extends toward opening pathways
                to other premier Asian education destinations in the future.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button as="a" href="/contact" variant="primary" rightIcon={<ArrowRight className="h-4 w-4" />} className="!text-white">
                  Book a Consultation
                </Button>
                <Button as="a" href="/process" variant="outline">
                  See Our Process
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="rounded-3xl bg-brand-navy-500 p-8 text-white">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-red-500">
                  <Globe className="h-8 w-8" />
                </div>
                <h3 className="mb-3 text-body-xl font-bold">Japan-First, Globally Ready</h3>
                <p className="mb-6 text-body-md text-white/70">
                  While other consultancies spread themselves across dozens of destinations, we have
                  concentrated our expertise, relationships, and energy on Japan. That depth of
                  specialization is your competitive advantage in the application process. Our vision
                  extends toward expanding to other premier Asian education destinations in the future.
                </p>
                <div className="border-t border-white/20 pt-4">
                  <div className="text-label-sm uppercase tracking-wider text-white/50">
                    Officially Registered in Nigeria
                  </div>
                  <div className="mt-1 text-body-sm font-semibold">
                    Corporate Affairs Commission · Nnewi, Anambra, Nigeria
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="section-py bg-white">
        <div className="container-site">
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block rounded-full bg-brand-gold-100 px-3 py-1 text-label-sm font-semibold uppercase tracking-wider text-brand-gold-600">
              Mission & Values
            </span>
            <h2 className="mb-3 text-display-sm font-bold text-brand-navy-500">
              What We Stand For
            </h2>
            <p className="mx-auto max-w-xl text-body-md text-gray-600">
              Three principles guide every student interaction and every decision we make.
            </p>
          </div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid gap-6 md:grid-cols-3"
          >
            {[
              {
                icon: Target,
                title: 'Radical Specialization',
                desc: 'We refuse to dilute our expertise. Japan is our one destination because it deserves dedicated mastery, not divided attention.',
                color: 'bg-brand-red-100 text-brand-red-500',
              },
              {
                icon: Handshake,
                title: 'Transparent Partnership',
                desc: 'No hidden steps, no vague promises. We walk alongside you with full visibility into every stage of your application journey.',
                color: 'bg-brand-navy-100 text-brand-navy-500',
              },
              {
                icon: Trophy,
                title: 'Excellence Under Pressure',
                desc: 'When immigration queries arise or documents hit issues, we do not retreat. We resolve. That commitment sets us apart.',
                color: 'bg-brand-gold-100 text-brand-gold-600',
              },
            ].map((value) => (
              <motion.div
                key={value.title}
                variants={fadeUp}
                className="rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-card"
              >
                <div
                  className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl ${value.color}`}
                >
                  <value.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-body-lg font-bold text-brand-navy-500">{value.title}</h3>
                <p className="text-body-sm text-gray-600">{value.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Japan */}
      <section id="why-japan" className="section-py bg-brand-cream">
        <div className="container-site">
          <span className="mb-3 inline-block rounded-full bg-brand-red-100 px-3 py-1 text-label-sm font-semibold uppercase tracking-wider text-brand-red-500">
            Why Japan?
          </span>
          <h2 className="mb-8 text-display-sm font-bold text-brand-navy-500">
            The Case for Japan as Your Study Destination
          </h2>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid gap-4 md:grid-cols-2"
          >
            {[
              {
                icon: GraduationCap,
                title: 'World-Class Education Quality',
                desc: 'Japan consistently ranks among the world\'s top education systems. Japanese language schools maintain rigorous academic standards that prepare students for university pathways.',
              },
              {
                icon: Briefcase,
                title: 'Part-Time Work While Studying',
                desc: 'Student visa holders can legally work up to 28 hours per week during term and full-time during holidays, substantially offsetting living costs.',
              },
              {
                icon: Shield,
                title: 'Low Crime, High Quality of Life',
                desc: 'Japan is one of the safest countries in the world. Students and parents can have peace of mind about daily safety and environment.',
              },
              {
                icon: Globe,
                title: "Gateway to Asia's Largest Economy",
                desc: 'A Japanese education opens doors across Asia-Pacific. Japanese language proficiency is a major career differentiator globally.',
              },
              {
                icon: Banknote,
                title: 'Generous Scholarship Options',
                desc: 'MEXT government scholarships, private university grants, and school-level bursaries make Japan more affordable than many perceive.',
              },
              {
                icon: FileText,
                title: 'Clear, Structured Immigration Pathway',
                desc: 'Japan\'s COE-based student visa system is transparent and well-structured. When you work with specialists who know the process, approvals are predictable.',
              },
            ].map((item) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                className="rounded-xl border-l-4 border-brand-red-500 bg-white p-5 shadow-card"
              >
                <div className="mb-2 flex items-center gap-2">
                  <item.icon className="h-5 w-5 text-brand-red-500" />
                  <h3 className="text-body-md font-bold text-brand-navy-500">{item.title}</h3>
                </div>
                <p className="text-body-sm text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="section-py bg-white">
        <div className="container-site">
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block rounded-full bg-brand-navy-100 px-3 py-1 text-label-sm font-semibold uppercase tracking-wider text-brand-navy-500">
              Our Team
            </span>
            <h2 className="mb-3 text-display-sm font-bold text-brand-navy-500">
              The People Behind Your Journey
            </h2>
            <p className="mx-auto max-w-xl text-body-md text-gray-600">
              A dedicated team with on-the-ground Japan experience and deep immigration knowledge.
            </p>
          </div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid gap-6 md:grid-cols-3"
          >
            {[
              {
                initials: 'AO',
                name: 'Agbodike Onyekachukwu Richard',
                role: 'Chief Executive Officer',
                desc: 'Authorized representative and lead consultant. Oversees all institutional partnerships, official correspondence, and strategic direction.',
                badges: ['Japan Immigration Specialist', 'COE Expert', 'Company Signatory'],
                color: 'bg-brand-navy-500',
              },
              {
                initials: 'AC',
                name: 'Admissions Consultant',
                role: 'School Relations Lead',
                desc: 'Manages direct relationships with partner schools in Japan. Oversees all application submissions and school-side correspondence.',
                badges: ['Japan Resident', 'School Network Manager'],
                color: 'bg-brand-red-500',
              },
              {
                initials: 'LC',
                name: 'Language Coach',
                role: 'N5 Program Lead',
                desc: 'Leads the N5 Japanese language preparation curriculum. Issues 150-hour certifications and prepares students for school interviews.',
                badges: ['JLPT N2 Certified', 'Language Instructor'],
                color: 'bg-brand-gold-500',
              },
            ].map((member) => (
              <motion.div
                key={member.name}
                variants={fadeUp}
                className="rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-card"
              >
                <div
                  className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full text-white ${member.color}`}
                >
                  <span className="text-xl font-bold">{member.initials}</span>
                </div>
                <h3 className="mb-1 text-body-lg font-bold text-brand-navy-500">{member.name}</h3>
                <div className="mb-3 text-label-sm font-semibold uppercase tracking-wider text-brand-red-500">
                  {member.role}
                </div>
                <p className="mb-4 text-body-sm text-gray-600">{member.desc}</p>
                <div className="flex flex-wrap justify-center gap-2">
                  {member.badges.map((badge) => (
                    <span
                      key={badge}
                      className="rounded-md bg-brand-navy-100 px-2 py-1 text-label-xs font-semibold text-brand-navy-500"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Credentials */}
      <section id="credentials" className="section-py bg-brand-navy-500">
        <div className="container-site text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-3 text-display-sm font-bold text-white">Our Official Credentials</h2>
            <p className="mx-auto mb-10 max-w-xl text-body-md text-white/60">
              Full transparency on our legal registration and contact details. We are a
              verifiable, accountable company.
            </p>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid gap-6 md:grid-cols-3"
          >
            {[{
                icon: MapPin,
                title: 'Japan Office',
                value: 'Satte City, Saitama Prefecture, Japan',
              },
              {
                icon: MapPin,
                title: 'Nigeria Office',
                value: 'No. 5 Nwafor Uruagu, Nnewi, Anambra State, Nigeria',
              },
              {
                icon: Building,
                title: 'Company Name',
                value: 'STUDYBRIDGE CONSULTING LTD.',
              },
            ].map((cred) => (
              <motion.div
                key={cred.title}
                variants={fadeUp}
                className="rounded-2xl border border-white/10 bg-white/5 p-6"
              >
                <cred.icon className="mx-auto mb-3 h-8 w-8 text-brand-red-400" />
                <h3 className="mb-2 text-body-md font-bold text-white">{cred.title}</h3>
                <p className="whitespace-pre-line text-body-sm text-white/70">{cred.value}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default About;
