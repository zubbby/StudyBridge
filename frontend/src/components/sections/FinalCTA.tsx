import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowRight, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { INTAKE_INFO, WHATSAPP_URL } from '@/lib/constants';

// Background image - Unsplash
// Photo: Japanese university campus cherry blossoms
// By Su San Lee: https://unsplash.com/photos/wWBDOAI3PNg
// License: Unsplash Free License
// Admin note: Replace with client-approved imagery

const CTA_BG = 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=1200&q=80';

export const FinalCTA: React.FC = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section
      ref={ref}
      className="section-py relative overflow-hidden bg-brand-navy-900"
      aria-labelledby="final-cta-heading"
    >
      {/* Background */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <img
          src={CTA_BG}
          alt=""
          className="h-full w-full object-cover object-center opacity-15"
          loading="lazy"
          width={1200}
          height={600}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-navy-900/95 via-brand-navy-800/90 to-brand-red-900/80" />
      </div>

      <div className="container-site relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl"
        >
          {/* Intake alert */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-red-500/30 bg-brand-red-500/10 px-5 py-2">
            <Calendar className="h-4 w-4 text-brand-red-400" aria-hidden="true" />
            <span className="text-label-md font-semibold uppercase tracking-widest text-brand-red-300">
              Next Intake: {INTAKE_INFO.nextIntake} - Applications Open
            </span>
          </div>

          <h2
            id="final-cta-heading"
            className="text-balance text-display-md font-bold text-white md:text-display-lg"
          >
            Ready to Start Your Japan Journey?
          </h2>

          <p className="mt-6 text-body-xl leading-relaxed text-white/75">
            Spaces for the October 2026 intake are filling. The earlier you start your N5
            preparation, the smoother your application will be. Book your free consultation today.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              as="a"
              href="/contact"
              variant="primary"
              size="xl"
              rightIcon={<ArrowRight className="h-5 w-5" aria-hidden="true" />}
              className="!text-white"
              aria-label="Book your free Japan study abroad consultation"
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
              aria-label="Ask us a question on WhatsApp - opens in new tab"
            >
              Ask Us on WhatsApp
            </Button>
          </div>

          <p className="mt-6 text-body-sm text-white/45">
            Free 30-minute consultation. No commitment required. Bilingual support available.
          </p>
        </motion.div>
      </div>
    </section>
  );
};