import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  FileText, MessageSquare, BookOpen, Award, Shield, Stamp, Home, ArrowRight, CheckCircle2,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useServices, SectionSkeleton } from '@/hooks/useDynamicContent';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

// Map icon string names from data to Lucide components
const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  FileText, MessageSquare, BookOpen, Award, Shield, Stamp, Home,
};

export const ServicesSection: React.FC = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });
  const { data: services, isLoading, isError } = useServices();

  if (isLoading) {
    return (
      <section id="services" className="section-py bg-white" aria-labelledby="services-heading">
        <div className="container-site">
          <SectionSkeleton />
        </div>
      </section>
    );
  }

  if (isError || !services?.length) {
    return null;
  }

  return (
    <section
      id="services"
      ref={ref}
      className="section-py bg-white"
      aria-labelledby="services-heading"
    >
      <div className="container-site">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block rounded-full bg-brand-navy-50 px-4 py-1.5 text-label-md font-semibold uppercase tracking-widest text-brand-navy-500 border border-brand-navy-100">
            What We Do
          </span>
          <h2
            id="services-heading"
            className="text-balance text-display-md font-bold text-brand-navy-500"
          >
            Complete Japan Study Support
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-body-lg text-gray-600">
            We handle every step of your Japanese study abroad journey so you can focus on your
            future, not the paperwork.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          role="list"
          aria-label="Study Bridge services"
        >
          {services?.map((service, index) => {
            const Icon = ICON_MAP[service.icon] ?? FileText;

            return (
              <motion.article
                key={service.id}
                role="listitem"
                initial={{ opacity: 0, y: 32 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                className={cn(
                  'group relative flex flex-col rounded-2xl p-6 transition-all duration-300',
                  'hover:shadow-card-hover',
                  service.isHighlighted
                    ? 'bg-brand-navy-500 text-white shadow-navy ring-2 ring-brand-red-500'
                    : 'bg-white text-gray-900 shadow-card border border-gray-100'
                )}
                aria-label={`Service: ${service.title}`}
              >
                {/* Popular badge */}
                {service.isHighlighted && (
                  <span
                    className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-red-500 px-3 py-1 text-label-sm font-bold uppercase tracking-widest text-white"
                    aria-label="Most popular service"
                  >
                    Most Popular
                  </span>
                )}

                {/* Icon */}
                <div
                  className={cn(
                    'mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110',
                    service.isHighlighted
                      ? 'bg-white/10 text-brand-red-300'
                      : 'bg-brand-navy-50 text-brand-navy-500'
                  )}
                  aria-hidden="true"
                >
                  <Icon className="h-6 w-6" />
                </div>

                {/* Title and description */}
                <h3
                  className={cn(
                    'mb-2 text-body-lg font-semibold',
                    service.isHighlighted ? 'text-white' : 'text-gray-900'
                  )}
                >
                  {service.title}
                </h3>
                <p
                  className={cn(
                    'mb-4 text-body-sm leading-relaxed',
                    service.isHighlighted ? 'text-white/75' : 'text-gray-600'
                  )}
                >
                  {service.description}
                </p>

                {/* Benefits list */}
                <ul className="mb-6 flex-1 space-y-2" aria-label={`${service.title} benefits`}>
                  {service.benefits.slice(0, 3).map((benefit) => (
                    <li
                      key={benefit}
                      className={cn(
                        'flex items-start gap-2 text-body-sm',
                        service.isHighlighted ? 'text-white/80' : 'text-gray-600'
                      )}
                    >
                      <CheckCircle2
                        className={cn(
                          'mt-0.5 h-4 w-4 flex-shrink-0',
                          service.isHighlighted ? 'text-brand-red-300' : 'text-brand-red-500'
                        )}
                        aria-hidden="true"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA link */}
                <Link
                  to={service.href}
                  className={cn(
                    'mt-auto flex items-center gap-1.5 text-body-sm font-semibold transition-gap duration-200 group/link',
                    service.isHighlighted
                      ? 'text-brand-red-300 hover:text-white'
                      : 'text-brand-red-500 hover:text-brand-red-600'
                  )}
                  aria-label={`${service.cta} - ${service.title}`}
                >
                  {service.cta}
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-14 text-center"
        >
          <p className="mb-4 text-body-lg text-gray-600">
            Not sure which service applies to you?
          </p>
          <Button
            as="a"
            href="/contact"
            variant="primary"
            size="lg"
            rightIcon={<ArrowRight className="h-5 w-5" aria-hidden="true" />}
            className="!text-white"
            aria-label="Book a free consultation to find out which services you need"
          >
            Book Free Consultation
          </Button>
        </motion.div>
      </div>
    </section>
  );
};