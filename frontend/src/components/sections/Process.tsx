import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowRight } from 'lucide-react';
import { PROCESS_STEPS } from '@/data/process';
import { Button } from '@/components/ui/Button';

// Show only first 4 steps on homepage - link to full process page
const PREVIEW_STEPS = PROCESS_STEPS.slice(0, 4);

export const ProcessPreview: React.FC = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section
      id="how-it-works"
      ref={ref}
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
          {PREVIEW_STEPS.map((step, index) => (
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

              {/* Connector line - hidden on last card */}
              {index < PREVIEW_STEPS.length - 1 && (
                <div
                  className="absolute right-0 top-10 hidden h-0.5 w-6 bg-white/20 lg:block"
                  aria-hidden="true"
                  style={{ right: '-1.5rem' }}
                />
              )}

              <h3 className="mb-2 text-body-lg font-semibold text-white">{step.title}</h3>
              <p className="text-body-sm leading-relaxed text-white/65">{step.description}</p>

              {step.duration && (
                <p className="mt-3 text-label-md font-semibold uppercase tracking-widest text-brand-red-300">
                  Timeline: {step.duration}
                </p>
              )}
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