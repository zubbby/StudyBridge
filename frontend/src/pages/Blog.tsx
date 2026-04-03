import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BookOpen,
  FileText,
  Wallet,
  GraduationCap,
  Home,
  MapPin,
  Calendar,
  Clock,
  Download,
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

const Blog: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Posts', icon: BookOpen },
    { id: 'visa', label: 'Visa & Immigration', icon: FileText },
    { id: 'language', label: 'Language Learning', icon: BookOpen },
    { id: 'finance', label: 'Financial Planning', icon: Wallet },
    { id: 'scholarships', label: 'Scholarships', icon: GraduationCap },
    { id: 'life', label: 'Student Life', icon: Home },
    { id: 'cities', label: 'City Guides', icon: MapPin },
  ];

  const featuredPost = {
    title: 'Complete Guide to Studying in Japan from Nigeria (2026)',
    category: 'Essential Reading',
    date: 'March 2026',
    readTime: '15 min read',
    author: 'Study Bridge Team',
    excerpt:
      'Everything a Nigerian student needs to know about studying in Japan - from choosing between Tokyo, Osaka, and Fukuoka to understanding the COE process, passing your school interview, and settling in. The most comprehensive guide available for Nigerian applicants.',
    tags: ['COE Guide', 'Language School', 'Visa'],
  };

  const posts = [
    {
      title: 'What is a COE and How Long Does It Take?',
      category: 'Visa & Immigration',
      date: 'Feb 2026',
      readTime: '8 min',
      excerpt:
        'The Certificate of Eligibility explained - timeline, process, and what to do if there are delays.',
    },
    {
      title: 'Realistic Cost of Living in Tokyo vs Osaka (2026)',
      category: 'Financial Planning',
      date: 'Feb 2026',
      readTime: '6 min',
      excerpt:
        'An honest, updated breakdown of monthly student costs in Japans two biggest cities.',
    },
    {
      title: 'How to Pass Your Japanese Language School Interview',
      category: 'Language Learning',
      date: 'Jan 2026',
      readTime: '7 min',
      excerpt:
        'The questions they always ask, the answers that always work, and the mistakes that will get you rejected.',
    },
    {
      title: 'MEXT Scholarship 2026: Complete Application Guide for Nigerian Students',
      category: 'Scholarships',
      date: 'Jan 2026',
      readTime: '10 min',
      excerpt:
        'Step-by-step guide to applying for Japans most prestigious government scholarship from Nigeria.',
    },
    {
      title: 'Working Part-Time in Japan as a Student: What You Need to Know',
      category: 'Student Life',
      date: 'Dec 2025',
      readTime: '5 min',
      excerpt:
        'Your legal rights, how to find jobs, and how much you can realistically earn as a student in Japan.',
    },
    {
      title: 'The 30 Million Naira Bank Statement: Everything You Need to Know',
      category: 'Financial Planning',
      date: 'Dec 2025',
      readTime: '5 min',
      excerpt:
        'Why Japan requires it, what banks accept it, and how to prepare your sponsors documentation correctly.',
    },
  ];

  const recentPosts = [
    { title: 'COE Timeline 2026', date: 'March 2026' },
    { title: 'Osaka Cost of Living', date: 'Feb 2026' },
    { title: 'N5 Prep Tips', date: 'Jan 2026' },
  ];

  const filteredPosts =
    activeCategory === 'all'
      ? posts
      : posts.filter((p) => p.category.toLowerCase().includes(activeCategory));

  return (
    <>
      <SEOHead
        title="Blog - Japan Study Abroad Resources & Guides"
        description="Authoritative articles, guides, and insider knowledge from Nigerias Japan study specialists. Updated regularly with visa guides, cost breakdowns, and scholarship information."
        canonical={`${SITE_CONFIG.url}/blog`}
      />

      {/* Page Hero */}
      <section className="relative flex min-h-[55vh] items-center overflow-hidden bg-brand-navy-900">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src={HERO_BG_IMAGE}
            alt=""
            className="h-full w-full object-cover object-center"
            loading="eager"
            decoding="async"
            width={1920}
            height={1080}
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
            <span className="mb-4 inline-block rounded-full border border-brand-navy-300/30 bg-brand-navy-300/10 px-4 py-1.5 text-label-md font-semibold uppercase tracking-widest text-brand-navy-300">
              Resources
            </span>
            <h1 className="text-balance text-display-lg font-bold leading-tight text-white">
              Japan Study
              <span className="text-brand-gold-400"> Resources</span>
            </h1>
            <p className="mt-6 text-body-xl text-white/80">
              Authoritative articles, guides, and insider knowledge from Nigerias Japan study
              specialists. Updated regularly.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog Content */}
      <section className="section-py bg-brand-cream">
        <div className="container-site">
          <div className="flex flex-col gap-8 lg:flex-row">
            {/* Main Content */}
            <div className="flex-1">
              {/* Featured Post */}
              <Link to="/blog/coe-guide" className="block">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="mb-8 overflow-hidden rounded-3xl border-2 border-brand-red-500 bg-white shadow-card transition-all hover:shadow-xl cursor-pointer"
                >
                  <div className="bg-gradient-to-r from-brand-navy-500 to-brand-red-500 p-6 text-white">
                    <span className="mb-2 inline-block rounded-full bg-white/20 px-3 py-1 text-label-xs font-semibold">
                      Featured Guide
                    </span>
                    <h2 className="text-body-xl font-bold">{featuredPost.title}</h2>
                  </div>
                  <div className="p-6">
                    <div className="mb-3 flex flex-wrap items-center gap-3">
                      <span className="rounded-full bg-brand-red-100 px-2 py-0.5 text-label-xs font-semibold text-brand-red-500">
                        {featuredPost.category}
                      </span>
                      <span className="text-body-xs text-gray-500">
                        {featuredPost.date} · {featuredPost.readTime} · {featuredPost.author}
                      </span>
                    </div>
                    <p className="mb-4 text-body-sm text-gray-600">{featuredPost.excerpt}</p>
                    <div className="mb-4 flex flex-wrap gap-2">
                      {featuredPost.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-brand-navy-100 px-2 py-0.5 text-label-xs font-semibold text-brand-navy-500"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center text-body-sm font-semibold text-brand-red-500 hover:text-brand-red-600">
                      Read Full Guide <ArrowRight className="ml-2 h-4 w-4" />
                    </span>
                  </div>
                </motion.div>
              </Link>

              {/* Posts Grid */}
              <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="grid gap-6 md:grid-cols-2"
              >
                {filteredPosts.map((post) => {
                  const postSlug = post.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
                  return (
                    <Link key={post.title} to={`/blog/${postSlug}`} className="block">
                      <motion.div
                        variants={fadeUp}
                        className="h-full overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-card transition-all hover:shadow-lg cursor-pointer"
                      >
                        <div className="bg-brand-navy-500 p-4">
                          <span className="text-label-xs font-semibold uppercase tracking-wider text-white/80">
                            {post.category}
                          </span>
                        </div>
                        <div className="p-5">
                          <span className="mb-2 inline-block rounded-full bg-brand-red-100 px-2 py-0.5 text-label-xs font-semibold text-brand-red-500">
                            {post.category}
                          </span>
                          <div className="mb-2 flex items-center gap-2 text-body-xs text-gray-500">
                            <Calendar className="h-3 w-3" />
                            {post.date}
                            <Clock className="ml-2 h-3 w-3" />
                            {post.readTime}
                          </div>
                          <h3 className="mb-2 text-body-md font-bold text-brand-navy-500">
                            {post.title}
                          </h3>
                          <p className="text-body-xs text-gray-600">{post.excerpt}</p>
                        </div>
                      </motion.div>
                    </Link>
                  );
                })}
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="w-full lg:w-72 lg:flex-shrink-0">
              <div className="sticky top-24 space-y-6">
                {/* Categories */}
                <div className="rounded-2xl bg-white p-5 shadow-card">
                  <h3 className="mb-4 text-body-md font-bold text-brand-navy-500">
                    Browse by Category
                  </h3>
                  <div className="space-y-1">
                    {categories.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => setActiveCategory(cat.id)}
                        className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-body-sm transition-all ${
                          activeCategory === cat.id
                            ? 'bg-brand-navy-100 text-brand-navy-500'
                            : 'text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        <cat.icon className="h-4 w-4" />
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Free Resource */}
                <div className="rounded-2xl bg-brand-navy-50 p-5">
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-navy-100">
                    <BookOpen className="h-6 w-6 text-brand-navy-500" />
                  </div>
                  <h4 className="mb-2 text-body-sm font-bold text-brand-navy-500">
                    Japan Study Guide PDF
                  </h4>
                  <p className="mb-3 text-body-xs text-gray-600">
                    Complete 30-page guide. Free download.
                  </p>
                  <Button as="a" href="/contact" variant="primary" fullWidth className="text-body-xs !text-white">
                    <Download className="mr-1 h-3 w-3" />
                    Download Free Guide
                  </Button>
                </div>

                {/* Recent Posts */}
                <div className="rounded-2xl bg-white p-5 shadow-card">
                  <h3 className="mb-4 text-body-md font-bold text-brand-navy-500">Recent Posts</h3>
                  <div className="space-y-3">
                    {recentPosts.map((post) => (
                      <Link
                        key={post.title}
                        to={`/blog/${post.title.toLowerCase().replace(/\s+/g, '-')}`}
                        className="block border-b border-gray-100 pb-3 last:border-0 last:pb-0"
                      >
                        <div className="text-body-sm font-semibold text-brand-navy-500 transition-colors hover:text-brand-red-500">
                          {post.title}
                        </div>
                        <div className="text-body-xs text-gray-500">{post.date}</div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Blog;
