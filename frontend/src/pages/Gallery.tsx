import React from 'react';
import { motion } from 'framer-motion';
import { Camera, ArrowRight } from 'lucide-react';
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

// Hero background image - Company celebration
const HERO_BG_IMAGE =
  'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1920&q=80';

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
    title: 'University Partnership Signing',
    category: 'Partnerships',
  },
  {
    id: '5',
    src: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80',
    alt: 'Group of successful students',
    title: 'Student Success Stories',
    category: 'Students',
  },
  {
    id: '6',
    src: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80',
    alt: 'Team meeting and planning',
    title: 'Our Advisory Team',
    category: 'Team',
  },
  {
    id: '7',
    src: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80',
    alt: 'Career fair event',
    title: 'Annual Career Fair 2024',
    category: 'Events',
  },
  {
    id: '8',
    src: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80',
    alt: 'Award ceremony',
    title: 'Excellence Award Ceremony',
    category: 'Milestones',
  },
  {
    id: '9',
    src: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=800&q=80',
    alt: 'Networking event',
    title: 'Alumni Networking Night',
    category: 'Events',
  },
];

const Gallery: React.FC = () => {
  return (
    <>
      <SEOHead
        title="Gallery - Our Achievements & Milestones"
        description="Explore our journey through photos. Celebrating student successes, partnerships, graduation ceremonies, and company milestones."
        canonical={`${SITE_CONFIG.url}/gallery`}
      />

      {/* Page Hero */}
      <section className="relative flex min-h-[50vh] items-center overflow-hidden bg-brand-navy-900">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src={HERO_BG_IMAGE}
            alt=""
            className="h-full w-full object-cover object-center"
            loading="eager"
            decoding="async"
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
              <Camera className="inline h-4 w-4 mr-2" />
              Our Journey
            </span>
            <h1 className="text-balance text-display-lg font-bold leading-tight text-white">
              Company Achievements
              <span className="text-brand-red-400"> & Milestones</span>
            </h1>
            <p className="mt-6 text-body-xl text-white/80">
              Celebrating student successes, university partnerships, and the milestones that define our commitment to excellence in education consulting.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="section-py bg-brand-cream">
        <div className="container-site">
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
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-py bg-brand-navy-500">
        <div className="container-site text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl bg-white/5 p-8 text-center md:p-12"
          >
            <h2 className="mb-3 text-display-sm font-bold text-white">
              Join Our Success Stories
            </h2>
            <p className="mx-auto mb-6 max-w-xl text-body-md text-white/70">
              Your achievement could be our next milestone. Let us guide you toward your educational and career goals.
            </p>
            <Button
              as="a"
              href="/contact"
              variant="primary"
              size="lg"
              className="!text-white"
              rightIcon={<ArrowRight className="h-5 w-5" />}
            >
              Start Your Journey
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Gallery;
