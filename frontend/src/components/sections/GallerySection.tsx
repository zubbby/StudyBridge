import React from 'react';
import { motion } from 'framer-motion';
import { Camera, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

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

// Gallery images - Company Achievements
const GALLERY_IMAGES = [
  {
    id: '1',
    src: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=800&q=80',
    alt: 'Graduation ceremony celebration',
    title: 'Graduation Ceremony 2024',
    category: 'Milestones',
  },
  {
    id: '2',
    src: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
    alt: 'Student receiving certificate',
    title: 'Certificate Presentation',
    category: 'Achievements',
  },
  {
    id: '3',
    src: 'https://images.unsplash.com/photo-1544531586-fde5298cdd40?auto=format&fit=crop&w=800&q=80',
    alt: 'Team workshop session',
    title: 'Student Workshop Event',
    category: 'Events',
  },
  {
    id: '4',
    src: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80',
    alt: 'Business partnership signing',
    title: 'University Partnership',
    category: 'Partnerships',
  },
  {
    id: '5',
    src: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80',
    alt: 'Group of successful students',
    title: 'Success Stories',
    category: 'Students',
  },
  {
    id: '6',
    src: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80',
    alt: 'Team meeting and planning',
    title: 'Advisory Team',
    category: 'Team',
  },
];

export const GallerySection: React.FC = () => {
  return (
    <section className="section-py bg-brand-cream" aria-labelledby="gallery-heading">
      <div className="container-site">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <span className="mb-4 inline-block rounded-full bg-brand-red-100 px-4 py-1.5 text-label-md font-semibold uppercase tracking-widest text-brand-red-500">
            <Camera className="inline h-4 w-4 mr-2" />
            Our Journey
          </span>
          <h2
            id="gallery-heading"
            className="text-balance text-display-md font-bold text-brand-navy-500"
          >
            Company Achievements & Milestones
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-body-lg text-gray-600">
            Celebrating our students' success stories, partnerships, and milestones that define our commitment to excellence.
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {GALLERY_IMAGES.map((image) => (
            <motion.div
              key={image.id}
              variants={fadeUp}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-card transition-all hover:shadow-card-hover"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full transition-transform duration-300 group-hover:translate-y-0">
                <span className="mb-1 inline-block rounded-full bg-brand-red-500 px-2 py-0.5 text-label-xs font-semibold uppercase tracking-wider text-white">
                  {image.category}
                </span>
                <h3 className="text-body-lg font-bold text-white">{image.title}</h3>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View More CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <Button
            as="a"
            href="/gallery"
            variant="outline"
            size="lg"
            rightIcon={<ArrowRight className="h-5 w-5" />}
          >
            View Full Gallery
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
