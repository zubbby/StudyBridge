import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BookOpen,
  FileText,
  Wallet,
  GraduationCap,
  Home,
  Calendar,
  ArrowRight,
} from 'lucide-react';
import { SEOHead } from '@/components/common/SEOHead';
import { Button } from '@/components/ui/Button';
import { SITE_CONFIG } from '@/lib/constants';
import { useBlogPosts, LoadingSpinner } from '@/hooks/useDynamicContent';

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

// Hero background image - books/reading
const HERO_BG_IMAGE =
  'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=1920&q=80';

// Static Blog Categories (these don't change often)
const CATEGORIES = [
  { id: 'all', label: 'All Posts', icon: BookOpen },
  { id: 'visa', label: 'Visa & Immigration', icon: FileText },
  { id: 'language', label: 'Language Learning', icon: BookOpen },
  { id: 'finance', label: 'Financial Planning', icon: Wallet },
  { id: 'scholarships', label: 'Scholarships', icon: GraduationCap },
  { id: 'life', label: 'Student Life', icon: Home },
];

const Blog: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const { data: posts, isLoading } = useBlogPosts(activeCategory === 'all' ? undefined : activeCategory);

  const filteredPosts = posts || [];

  return (
    <>
      <SEOHead
        title="Blog - Study Abroad Resources & Guides"
        description="Expert insights on studying in Japan, visa processes, language learning tips, scholarships, and student life guidance."
        canonical={`${SITE_CONFIG.url}/blog`}
      />

      {/* Hero */}
      <section className="relative flex min-h-[50vh] items-center overflow-hidden bg-brand-navy-900">
        <div className="absolute inset-0 z-0">
          <img
            src={HERO_BG_IMAGE}
            alt=""
            className="h-full w-full object-cover object-center"
            loading="eager"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(135deg, rgba(11,16,48,0.95) 0%, rgba(30,42,94,0.90) 100%)',
            }}
          />
        </div>

        <div className="container-site relative z-10 pt-32 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="mb-4 inline-block rounded-full border border-brand-red-300/30 bg-brand-red-500/10 px-4 py-1.5 text-label-md font-semibold uppercase tracking-widest text-brand-red-300">
              Resources & Guides
            </span>
            <h1 className="text-balance text-display-lg font-bold leading-tight text-white">
              Study Abroad Blog
            </h1>
            <p className="mt-6 text-body-xl text-white/80">
              Expert insights, tips, and guides for your Japanese education journey.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="border-b border-gray-100 bg-white py-6">
        <div className="container-site">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const Icon = category.icon;
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-brand-navy-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="section-py bg-gray-50">
        <div className="container-site">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <LoadingSpinner size="lg" />
              <p className="mt-4 text-gray-600">Loading articles...</p>
            </div>
          ) : (
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
            >
              {filteredPosts.map((post) => (
                <motion.article
                  key={post.id}
                  variants={fadeUp}
                  className="group overflow-hidden rounded-2xl bg-white shadow-card transition-all hover:shadow-card-hover"
                >
                  <Link to={`/blog/${post.slug}`} className="block">
                    <div className="aspect-video overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6">
                      <div className="mb-3 flex items-center gap-3 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {new Date(post.publishedAt).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </span>
                        <span>&middot;</span>
                        <span>{post.readTime}</span>
                      </div>
                      <h2 className="mb-3 text-lg font-bold text-brand-navy-500 group-hover:text-brand-red-500 transition-colors">
                        {post.title}
                      </h2>
                      <p className="mb-4 text-sm text-gray-600 line-clamp-3">
                        {post.excerpt}
                      </p>
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand-red-500">
                        Read More
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </motion.div>
          )}

          {!isLoading && filteredPosts.length === 0 && (
            <div className="py-20 text-center">
              <BookOpen className="mx-auto mb-4 h-12 w-12 text-gray-300" />
              <h3 className="text-lg font-semibold text-gray-900">No posts found</h3>
              <p className="text-gray-600">
                No posts available in this category yet.
              </p>
            </div>
          )}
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
          >
            <h2 className="mb-4 text-display-md font-bold text-white">
              Ready to Start Your Journey?
            </h2>
            <p className="mb-8 text-body-lg text-white/70">
              Get personalized guidance for your study abroad plans.
            </p>
            <Button
              as="a"
              href="/contact"
              variant="primary"
              size="lg"
              className="!text-white"
              rightIcon={<ArrowRight className="h-5 w-5" />}
            >
              Book Free Consultation
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Blog;
