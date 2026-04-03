import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

// Static Process Steps Data
const PROCESS_STEPS = [
  {
    step: 1,
    title: 'Free Consultation',
    description: 'Book a free 30-minute call. We assess your profile, answer questions, and map out your personalized Japan study pathway.',
  },
  {
    step: 2,
    title: 'N5 Language Program',
    description: 'Begin your 150-hour Japanese language preparation. Online and in-person options available with certified instructors.',
  },
  {
    step: 3,
    title: 'Document Collection',
    description: 'We guide you through gathering every required document with our precise checklist. No scrambling at the last minute.',
  },
  {
    step: 4,
    title: 'School Application',
    description: 'We submit your complete application to partner Japanese language schools and manage all correspondence.',
  },
  {
    step: 5,
    title: 'COE Processing',
    description: 'The school applies to Japanese Immigration for your Certificate of Eligibility. We monitor progress and resolve queries.',
  },
  {
    step: 6,
    title: 'Visa Application',
    description: 'With your COE in hand, we guide your student visa application at the Japanese Embassy.',
  },
  {
    step: 7,
    title: 'Accommodation Setup',
    description: 'We help you secure housing in Japan before departure - dorms, share houses, or private apartments.',
  },
  {
    step: 8,
    title: 'Arrival in Japan',
    description: 'Land with confidence. We provide arrival guides, emergency contacts, and ongoing support in Japan.',
  },
];

export const ProcessPreview: React.FC = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  // Show only first 4 steps on homepage
  const previewSteps = PROCESS_STEPS.slice(0, 4);

  return (
    <section
      id="how-it-works"
      className="section-py bg-brand-navy-500 relative overflow-hidden"
      aria-labelledby="process-heading"
    >
      {/* Background decoration */}
      <div
        className="absolute inset-0 japan-dot-pattern opacity-20"
        aria-hidden="true"
      />

      <div className="container-site relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-label-md font-semibold uppercase tracking-widest text-brand-red-300">
            The Process
          </span>
          <h2
            id="process-heading"
            className="text-balance text-display-md font-bold text-white"
          >
            How We Guide You Through Your Study Journey
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-body-lg text-white/70">
            A clear, proven process designed to remove uncertainty and anxiety at every
            stage of your study abroad journey.
          </p>
        </motion.div>

        {/* Steps */}
        <div
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
          role="list"
          aria-label="Process overview - first 4 steps"
        >
          {previewSteps.map((step, index) => (
            <motion.div
              key={step.step}
              role="listitem"
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all duration-300 hover:border-brand-red-400/50 hover:bg-white/10 hover:shadow-lg"
            >
              {/* Step number */}
              <div
                className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-brand-red-500 text-lg font-bold text-white"
                aria-label={`Step ${step.step}`}
              >
                {step.step}
              </div>

              <h3 className="mb-2 text-body-lg font-semibold text-white">{step.title}</h3>
              <p className="text-body-sm leading-relaxed text-white/65">{step.description}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA to full process page */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-12 text-center"
        >
          <p className="mb-4 text-body-md text-white/60">
            That is just the first half. See the complete 8-step journey.
          </p>
          <Button
            as="a"
            href="/process"
            variant="ghost"
            size="lg"
            className="border border-white/20 text-white hover:bg-white/10 hover:text-white"
            rightIcon={<ArrowRight className="h-5 w-5" aria-hidden="true" />}
            aria-label="View the complete study application process"
          >
            View Full Process
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
