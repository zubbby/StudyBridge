import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ShieldCheck, Building2, GraduationCap, Globe, Clock, CheckCircle2 } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';
import { cn } from '@/lib/utils';

const TRUST_ITEMS = [
  {
    icon:        ShieldCheck,
    title:       'CAC Registered',
    description: `Officially registered with the Corporate Affairs Commission of Nigeria (CAC No. ${SITE_CONFIG.registration.number}).`,
    accent:      'text-brand-red-500',
    bg:          'bg-brand-red-50',
  },
  {
    icon:        Globe,
    title:       'Japan-Based Presence',
    description: 'We maintain an office in Saitama Prefecture, Japan, ensuring direct access to schools and institutions.',
    accent:      'text-brand-navy-500',
    bg:          'bg-brand-navy-50',
  },
  {
    icon:        GraduationCap,
    title:       'Accredited School Partners',
    description: 'We work with recognized Japanese language schools registered with the Japan Association for the Promotion of International Education.',
    accent:      'text-brand-gold-600',
    bg:          'bg-brand-gold-50',
  },
  {
    icon:        Clock,
    title:       'End-to-End Support',
    description: 'From your first consultation to your arrival in Japan, we are with you at every stage without exception.',
    accent:      'text-green-600',
    bg:          'bg-green-50',
  },
  {
    icon:        CheckCircle2,
    title:       'Official Certification',
    description: 'We issue the 150-hour Japanese language certificate required by Japanese Immigration for your COE application.',
    accent:      'text-brand-red-500',
    bg:          'bg-brand-red-50',
  },
  {
    icon:        Building2,
    title:       'Exclusive Japan Focus',
    description: 'Unlike general consultancies, Japan is our only destination. Our depth of knowledge reflects that specialization.',
    accent:      'text-brand-navy-500',
    bg:          'bg-brand-navy-50',
  },
] as const;

export const TrustIndicators: React.FC = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section
      id="trust"
      ref={ref}
      className="section-py bg-brand-cream"
      aria-labelledby="trust-heading"
    >
      <div className="container-site">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block rounded-full bg-brand-red-50 px-4 py-1.5 text-label-md font-semibold uppercase tracking-widest text-brand-red-500 border border-brand-red-100">
            Why Trust Us
          </span>
          <h2
            id="trust-heading"
            className="text-balance text-display-md font-bold text-brand-navy-500"
          >
            Built for Your Peace of Mind
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-body-lg text-gray-600">
            Sending your child to Japan is a significant decision. We take that trust seriously.
            Here is why students and parents choose Study Bridge.
          </p>
        </motion.div>

        {/* Grid */}
        <div
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          role="list"
          aria-label="Trust signals"
        >
          {TRUST_ITEMS.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                role="listitem"
                initial={{ opacity: 0, y: 32 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="card-base group"
              >
                <div
                  className={cn(
                    'mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110',
                    item.bg
                  )}
                  aria-hidden="true"
                >
                  <Icon className={cn('h-6 w-6', item.accent)} />
                </div>
                <h3 className="mb-2 text-body-lg font-semibold text-gray-900">{item.title}</h3>
                <p className="text-body-sm leading-relaxed text-gray-600">{item.description}</p>
              </motion.article>
            );
          })}
        </div>

        {/* Registration badge */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 flex flex-col items-center justify-center gap-3 rounded-2xl border border-brand-navy-100 bg-white p-6 text-center sm:flex-row sm:gap-6 sm:text-left"
          aria-label="Company registration details"
        >
          <ShieldCheck
            className="h-10 w-10 flex-shrink-0 text-brand-red-500"
            aria-hidden="true"
          />
          <div>
            <p className="text-body-sm font-semibold text-gray-900">
              {SITE_CONFIG.legalName}
            </p>
            <p className="text-body-sm text-gray-500">
              Registered with the{' '}
              <strong className="font-semibold text-gray-700">
                Corporate Affairs Commission (CAC), Nigeria
              </strong>
              . Registration No.{' '}
              <strong className="font-mono font-semibold text-brand-navy-500">
                {SITE_CONFIG.registration.number}
              </strong>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};