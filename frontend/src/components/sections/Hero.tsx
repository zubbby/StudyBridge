import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Star, Users, Award, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { SITE_CONFIG, WHATSAPP_URL, INTAKE_INFO } from '@/lib/constants';
import { cn } from '@/lib/utils';

// ------------------------------------
// IMAGE SOURCES
// Hero background: Unsplash - Tokyo skyline at dusk, premium editorial
// Photo by Arto Marttinen: https://unsplash.com/photos/a-view-of-a-city-at-night-fHXP17AxOEk
// License: Unsplash Free License - https://unsplash.com/license
// Admin note: Replace with licensed photo from approved vendor or client photography
// Recommended size: 1920x1080px WebP, max 200KB
// ------------------------------------

const HERO_BG_IMAGE =
  'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1920&q=80';

// ------------------------------------
// Animated counter component
// ------------------------------------
interface CounterProps {
  target: number;
  suffix?: string;
  label: string;
}

const Counter: React.FC<CounterProps> = ({ target, suffix = '', label }) => {
  const [count, setCount] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) {
      setCount(target);
      return;
    }
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [target, shouldReduceMotion]);

  return (
    <div className="flex flex-col items-center text-center">
      <span className="text-display-sm font-bold text-white">
        {count}
        {suffix}
      </span>
      <span className="mt-1 text-body-sm font-medium text-white/70">{label}</span>
    </div>
  );
};

// ------------------------------------
// Trust badge strip
// ------------------------------------
const TRUST_BADGES = [
  { icon: Users,  value: '200+',    suffix: '', label: 'Students Guided' },  // TODO: Verify actual number
  { icon: Star,   value: '98',      suffix: '%', label: 'Satisfaction Rate' }, // TODO: Verify actual rate
  { icon: Award,  value: '5',       suffix: '+', label: 'Years Japan Focus' }, // TODO: Verify
  { icon: MapPin, value: 'Japan',   suffix: '', label: 'Only Destination' },
] as const;

// ------------------------------------
// Hero Component
// ------------------------------------
export const Hero: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 32 },
    show:   { opacity: 1, y: 0 },
  };

  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  return (
    <section
      id="hero"
      role="banner"
      className="relative flex min-h-screen items-center overflow-hidden bg-brand-navy-900"
      aria-label="Study Bridge Consulting - Your gateway to studying in Japan"
    >
      {/* Background Image with lazy loading and gradient overlay */}
      <div className="absolute inset-0 z-0">
        <img
          /* Tokyo cityscape image - Unsplash Free License
             Photo by Arto Marttinen
             https://unsplash.com/photos/fHXP17AxOEk
             Admin note: Replace with client-approved or licensed image */
          src={HERO_BG_IMAGE}
          alt="" // Decorative - described by section heading
          className="h-full w-full object-cover object-center"
          loading="eager" // Hero image - no lazy loading
          //fetchPriority="high"
          decoding="async"
          width={1920}
          height={1080}
        />
        {/* Multi-layer gradient for readability and premium feel */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, rgba(11,16,48,0.96) 0%, rgba(30,42,94,0.85) 40%, rgba(11,16,48,0.75) 70%, rgba(11,16,48,0.9) 100%)',
          }}
          aria-hidden="true"
        />
        {/* Japan dot pattern overlay for brand identity */}
        <div
          className="absolute inset-0 japan-dot-pattern opacity-30"
          aria-hidden="true"
        />
      </div>

      {/* Red circle - Japan flag motif - decorative */}
      <div
        className="absolute -right-40 top-1/2 z-0 h-[600px] w-[600px] -translate-y-1/2 rounded-full bg-brand-red-500 opacity-5 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -left-20 bottom-20 z-0 h-[400px] w-[400px] rounded-full bg-brand-navy-300 opacity-10 blur-3xl"
        aria-hidden="true"
      />

      {/* Main Content */}
      <div className="container-site relative z-10 py-32 lg:py-40">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-4xl"
        >
          {/* Intake Banner */}
          <motion.div variants={fadeUp} transition={{ duration: 0.6 }}>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-sm">
              <span
                className="h-2 w-2 rounded-full bg-brand-red-400 animate-pulse"
                aria-hidden="true"
              />
              <span className="text-label-md font-semibold uppercase tracking-widest text-brand-red-300">
                Next Intake: {INTAKE_INFO.nextIntake}
              </span>
              <span className="text-body-xs text-white/60">
                - Applications Open Now
              </span>
            </div>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className="text-balance text-display-lg font-bold leading-tight text-white md:text-display-xl"
          >
            Your Journey to{' '}
            <span className="relative inline-block">
              <span className="relative z-10 text-brand-red-400">Japan</span>
              {/* Underline accent */}
              <motion.span
                className="absolute -bottom-1 left-0 h-1 w-full rounded-full bg-brand-red-500"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.8, duration: 0.5, ease: 'easeOut' }}
                aria-hidden="true"
              />
            </span>{' '}
            Starts Here
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className="mt-6 max-w-2xl text-body-xl leading-relaxed text-white/80"
          >
            We are Nigeria's only Japan-exclusive study abroad consultancy. From N5 language
            preparation and school applications to your Certificate of Eligibility, visa, and
            accommodation - we guide you through every step.
          </motion.p>

          {/* Japan specialization note */}
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className="mt-4 flex items-center gap-2"
          >
            <Badge variant="japan">
              {/* Japanese flag emoji - decorative context */}
              <span aria-hidden="true">🇯🇵</span>
              Japan Specialists Only
            </Badge>
            <span className="text-body-sm text-white/50">
              We do not consult for any other destination
            </span>
          </motion.div>

          {/* CTA Group */}
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <Button
              as="a"
              href="/contact"
              variant="primary"
              size="xl"
              rightIcon={<ArrowRight className="h-5 w-5" aria-hidden="true" />}
              aria-label="Book your free Japan study consultation"
            >
              Book Free Consultation
            </Button>

            <Button
              as="a"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              variant="ghost"
              size="xl"
              className="border border-white/20 text-white hover:bg-white/10 hover:text-white"
              leftIcon={
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              }
              aria-label="Chat with us on WhatsApp - opens in new tab"
            >
              WhatsApp Us
            </Button>
          </motion.div>

          {/* Social proof micro-text */}
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className="mt-5 text-body-sm text-white/50"
          >
            Free 30-minute call. No commitment. No pressure.
          </motion.p>
        </motion.div>

        {/* Trust indicators strip */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-20 grid grid-cols-2 gap-6 border-t border-white/10 pt-10 md:grid-cols-4"
          aria-label="Trust statistics"
        >
          {TRUST_BADGES.map(({ icon: Icon, value, suffix, label }) => (
            <div key={label} className="flex flex-col items-center text-center">
              <Icon className="mb-2 h-5 w-5 text-brand-red-400" aria-hidden="true" />
              <span className="text-display-sm font-bold text-white">
                {value}
                {suffix}
              </span>
              <span className="mt-1 text-body-sm font-medium text-white/60">{label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
        aria-hidden="true"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-body-xs font-medium uppercase tracking-widest text-white/40">
            Scroll
          </span>
          <div className="h-8 w-5 rounded-full border border-white/20 flex items-start justify-center pt-1.5">
            <div className="h-1.5 w-1.5 rounded-full bg-white/50" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};