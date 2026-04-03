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

// Static Blog Categories
const CATEGORIES = [
  { id: 'all', label: 'All Posts', icon: BookOpen },
  { id: 'visa', label: 'Visa & Immigration', icon: FileText },
  { id: 'language', label: 'Language Learning', icon: BookOpen },
  { id: 'finance', label: 'Financial Planning', icon: Wallet },
  { id: 'scholarships', label: 'Scholarships', icon: GraduationCap },
  { id: 'life', label: 'Student Life', icon: Home },
];

// Static Blog Posts
const BLOG_POSTS = [
  {
    id: '1',
    slug: 'complete-guide-japan-student-visa',
    title: 'Complete Guide to Japan Student Visa for Nigerians',
    excerpt: 'Everything you need to know about applying for a Japanese student visa from Nigeria, including required documents, processing times, and common pitfalls to avoid.',
    category: 'visa',
    readTime: '8 min read',
    publishedAt: '2024-01-15',
    image: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '2',
    slug: 'mastering-jlpt-n5-tips',
    title: 'Mastering JLPT N5: Essential Tips for Beginners',
    excerpt: 'Learn effective strategies to pass the Japanese Language Proficiency Test N5 level. Study tips, recommended resources, and practice techniques.',
    category: 'language',
    readTime: '6 min read',
    publishedAt: '2024-01-10',
    image: 'https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '3',
    slug: 'cost-of-living-tokyo-students',
    title: 'Cost of Living in Tokyo for International Students',
    excerpt: 'A detailed breakdown of monthly expenses in Tokyo including accommodation, food, transportation, and entertainment budgets for students.',
    category: 'finance',
    readTime: '7 min read',
    publishedAt: '2024-01-05',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '4',
    slug: 'scholarships-japan-nigerian-students',
    title: 'Scholarships Available for Nigerian Students in Japan',
    excerpt: 'Comprehensive list of scholarships, grants, and financial aid opportunities available to Nigerian students pursuing education in Japan.',
    category: 'scholarships',
    readTime: '10 min read',
    publishedAt: '2023-12-20',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '5',
    slug: 'first-month-japan-arrival-guide',
    title: 'Your First Month in Japan: Arrival Guide',
    excerpt: 'What to expect during your first 30 days in Japan - from airport arrival to setting up your residence card, bank account, and phone number.',
    category: 'life',
    readTime: '9 min read',
    publishedAt: '2023-12-15',
    image: 'https://images.unsplash.com/photo-1480796927426-f609979314bd?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '6',
    slug: 'coe-certificate-eligibility-explained',
    title: 'Certificate of Eligibility (COE) Explained',
    excerpt: 'Understanding the most important document for your Japan study journey - what it is, how to get it, and why schools apply on your behalf.',
    category: 'visa',
    readTime: '5 min read',
    publishedAt: '2023-12-10',
    image: 'https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&w=800&q=80',
  },
];

const Blog: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredPosts = activeCategory === 'all'
    ? BLOG_POSTS
    : BLOG_POSTS.filter(post => post.category === activeCategory);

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

          {filteredPosts.length === 0 && (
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
