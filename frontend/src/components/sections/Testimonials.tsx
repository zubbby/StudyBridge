import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import useEmblaCarousel from 'embla-carousel-react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useTestimonials, SectionSkeleton } from '@/hooks/useDynamicContent';
import { cn } from '@/lib/utils';

const StarRating: React.FC<{ rating: number }> = ({ rating }) => (
  <div
    className="flex items-center gap-0.5"
    aria-label={`${rating} out of 5 stars`}
    role="img"
  >
    {Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={cn(
          'h-4 w-4',
          i < rating ? 'fill-brand-gold-500 text-brand-gold-500' : 'text-gray-200'
        )}
        aria-hidden="true"
      />
    ))}
  </div>
);

export const TestimonialsSection: React.FC = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { data: testimonials, isLoading, isError } = useTestimonials();
  
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'start',
    slidesToScroll: 1,
  });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => {
    if (emblaApi) {
      emblaApi.scrollPrev();
      setSelectedIndex(emblaApi.selectedScrollSnap());
    }
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) {
      emblaApi.scrollNext();
      setSelectedIndex(emblaApi.selectedScrollSnap());
    }
  }, [emblaApi]);

  if (isLoading) {
    return (
      <SectionSkeleton>
        <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="mb-4 inline-block rounded-full bg-brand-gold-50 px-4 py-1.5 text-label-md font-semibold uppercase tracking-widest text-brand-gold-600 border border-brand-gold-200">
              Student Stories
            </span>
            <h2
              id="testimonials-heading"
              className="text-balance text-display-md font-bold text-brand-navy-500"
            >
              Real Students. Real Results.
            </h2>
            <p className="mt-3 max-w-lg text-body-lg text-gray-600">
              These are the journeys we are most proud of - students from around the world who are now living
              and thriving in their study destinations.
            </p>
          </div>

          {/* Navigation */}
          <div className="flex items-center gap-3" aria-label="Testimonial slider controls">
            <button
              type="button"
              onClick={scrollPrev}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 text-gray-600 transition-all hover:border-brand-navy-500 hover:bg-brand-navy-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy-500/30"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={scrollNext}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 text-gray-600 transition-all hover:border-brand-navy-500 hover:bg-brand-navy-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy-500/30"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div className="overflow-hidden">
          <div className="flex gap-6">
            {[1, 2, 3].map((_, index) => (
              <article
                key={index}
                className="min-w-0 flex-shrink-0 basis-full md:basis-1/2 lg:basis-1/3"
                aria-roledescription="slide"
              >
                <div className="card-base h-full flex flex-col gap-4 border border-gray-100">
                  {/* Quote mark */}
                  <Quote
                    className="h-8 w-8 text-brand-red-100 flex-shrink-0"
                    aria-hidden="true"
                  />

                  {/* Rating */}
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((_, i) => (
                      <Star
                        key={i}
                        className={cn(
                          'h-4 w-4',
                          'text-gray-200'
                        )}
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  {/* Quote text */}
                  <blockquote className="flex-1">
                    <p className="text-body-md italic leading-relaxed text-gray-700">
                      &ldquo;&rdquo;
                    </p>
                  </blockquote>

                  {/* Outcome pill */}
                  <div className="rounded-xl bg-brand-navy-50 px-3 py-2">
                    <p className="text-body-xs font-semibold text-brand-navy-500">
                      Outcome:
                    </p>
                  </div>

                  {/* Student info */}
                  <footer className="flex items-center gap-3 border-t border-gray-100 pt-4">
                    {/* Avatar placeholder - initials */}
                    <div
                      className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-brand-navy-500 text-sm font-bold text-white"
                      aria-hidden="true"
                    >
                      A
                    </div>
                    <div>
                      <p className="text-body-sm font-semibold text-gray-900">
                        Name
                      </p>
                      <p className="text-body-xs text-gray-500">
                        Origin to Destination &middot; Year
                      </p>
                    </div>
                  </footer>
                </div>
              </article>
            ))}
          </div>
        </div>
      </SectionSkeleton>
    );
  }

  if (isError) {
    return (
      <div className="container-site">
        <p className="text-body-lg text-gray-600">
          An error occurred while loading testimonials.
        </p>
      </div>
    );
  }

  return (
    <section
      id="testimonials"
      ref={ref}
      className="section-py bg-white"
      aria-labelledby="testimonials-heading"
    >
      <div className="container-site">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <span className="mb-4 inline-block rounded-full bg-brand-gold-50 px-4 py-1.5 text-label-md font-semibold uppercase tracking-widest text-brand-gold-600 border border-brand-gold-200">
              Student Stories
            </span>
            <h2
              id="testimonials-heading"
              className="text-balance text-display-md font-bold text-brand-navy-500"
            >
              Real Students. Real Results.
            </h2>
            <p className="mt-3 max-w-lg text-body-lg text-gray-600">
              These are the journeys we are most proud of - students from around the world who are now living
              and thriving in their study destinations.
            </p>
          </div>

          {/* Navigation */}
          <div className="flex items-center gap-3" aria-label="Testimonial slider controls">
            <button
              type="button"
              onClick={scrollPrev}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 text-gray-600 transition-all hover:border-brand-navy-500 hover:bg-brand-navy-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy-500/30"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={scrollNext}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 text-gray-600 transition-all hover:border-brand-navy-500 hover:bg-brand-navy-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy-500/30"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </motion.div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div ref={emblaRef} className="overflow-hidden" aria-live="polite" aria-atomic="false">
            <div className="flex gap-6">
              {testimonials?.map((testimonial, index) => (
                <article
                  key={testimonial.id}
                  className="min-w-0 flex-shrink-0 basis-full md:basis-1/2 lg:basis-1/3"
                  aria-roledescription="slide"
                  aria-label={`Slide ${index + 1} of ${testimonials.length}: ${testimonial.name}`}
                >
                  <div className="card-base h-full flex flex-col gap-4 border border-gray-100">
                    {/* Quote mark */}
                    <Quote
                      className="h-8 w-8 text-brand-red-100 flex-shrink-0"
                      aria-hidden="true"
                    />

                    {/* Rating */}
                    <StarRating rating={testimonial.rating} />

                    {/* Quote text */}
                    <blockquote className="flex-1">
                      <p className="text-body-md italic leading-relaxed text-gray-700">
                        &ldquo;{testimonial.quote}&rdquo;
                      </p>
                    </blockquote>

                    {/* Outcome pill */}
                    <div className="rounded-xl bg-brand-navy-50 px-3 py-2">
                      <p className="text-body-xs font-semibold text-brand-navy-500">
                        Outcome: {testimonial.outcome}
                      </p>
                    </div>

                    {/* Student info */}
                    <footer className="flex items-center gap-3 border-t border-gray-100 pt-4">
                      {/* Avatar placeholder - initials */}
                      <div
                        className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-brand-navy-500 text-sm font-bold text-white"
                        aria-hidden="true"
                      >
                        {testimonial.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-body-sm font-semibold text-gray-900">
                          {testimonial.name}
                        </p>
                        <p className="text-body-xs text-gray-500">
                          {testimonial.origin} to {testimonial.destination} &middot; {testimonial.year}
                        </p>
                      </div>
                    </footer>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Note: Testimonials are dynamically loaded from the CMS */}
      </div>
    </section>
  );
};