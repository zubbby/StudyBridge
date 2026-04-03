import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Clock, User, Tag } from 'lucide-react';
import { SEOHead } from '@/components/common/SEOHead';
import { Button } from '@/components/ui/Button';
import { SITE_CONFIG } from '@/lib/constants';

// Blog post data - in production this would come from an API
const blogPosts: Record<string, {
  title: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  excerpt: string;
  content: React.ReactNode;
  tags: string[];
}> = {
  'coe-guide': {
    title: 'What is a COE and How Long Does It Take?',
    category: 'Visa & Immigration',
    date: 'Feb 2026',
    readTime: '8 min',
    author: 'Study Bridge Team',
    excerpt: 'The Certificate of Eligibility explained - timeline, process, and what to do if there are delays.',
    tags: ['COE', 'Visa', 'Immigration', 'Japan'],
    content: (
      <>
        <h2>Understanding the Certificate of Eligibility (COE)</h2>
        <p>
          The Certificate of Eligibility (COE) is the most critical document in your journey to study in Japan. 
          It is not a visa itself, but rather a prerequisite document issued by Japanese immigration authorities 
          that certifies you meet the conditions for landing in Japan.
        </p>
        
        <h2>Why is the COE Important?</h2>
        <p>
          Without a COE, you cannot apply for a student visa at the Japanese embassy. The COE proves to 
          Japanese authorities that:
        </p>
        <ul>
          <li>You have been accepted by a recognized educational institution in Japan</li>
          <li>You have sufficient financial means to support yourself</li>
          <li>You meet all immigration requirements for entry</li>
        </ul>

        <h2>The COE Application Process</h2>
        <p>
          The process begins after you receive your admission letter from your chosen language school or university. 
          Your school will act as your sponsor and submit the COE application on your behalf to the 
          regional immigration office in Japan.
        </p>

        <h2>Required Documents</h2>
        <ul>
          <li>Admission letter from your Japanese school</li>
          <li>Passport copy</li>
          <li>Financial documentation (bank statements, sponsor letters)</li>
          <li>Completed application forms</li>
          <li>Recent photographs</li>
          <li>Academic certificates</li>
        </ul>

        <h2>Timeline Expectations</h2>
        <p>
          COE processing times vary depending on the immigration office and the time of year. 
          Peak application periods (January-March for April intake, July-September for October intake) 
          may experience longer processing times.
        </p>

        <h2>What If There Are Delays?</h2>
        <p>
          If your COE is delayed beyond the expected timeframe:
        </p>
        <ul>
          <li>Contact your school to check the application status</li>
          <li>Ensure all submitted documents were complete and accurate</li>
          <li>Be prepared for possible additional document requests from immigration</li>
          <li>Consider deferring your intake if the delay affects your travel plans</li>
        </ul>

        <h2>After Receiving Your COE</h2>
        <p>
          Once you receive your COE, you have a limited window to apply for your visa at the Japanese 
          Embassy in Nigeria. The COE is typically valid for 3 months from the date of issue, so 
          plan your visa application and travel accordingly.
        </p>

        <div className="my-8 rounded-xl bg-brand-navy-50 p-6">
          <h3 className="mb-2 text-body-lg font-bold text-brand-navy-500">Need Help With Your COE?</h3>
          <p className="mb-4 text-body-sm text-gray-600">
            Study Bridge Consulting provides complete COE application support, from document preparation 
            to immigration follow-up.
          </p>
          <Button as="a" href="/contact" variant="primary" className="!text-white">
            Get COE Support
          </Button>
        </div>
      </>
    ),
  },
};

const BlogPost: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? blogPosts[slug] : null;

  if (!post) {
    return (
      <>
        <SEOHead
          title="Blog Post Not Found"
          description="The requested blog post could not be found."
          canonical={`${SITE_CONFIG.url}/blog`}
        />
        <section className="section-py bg-brand-cream">
          <div className="container-site">
            <div className="mx-auto max-w-2xl text-center">
              <h1 className="mb-4 text-display-md font-bold text-brand-navy-500">
                Article Not Found
              </h1>
              <p className="mb-6 text-body-md text-gray-600">
                The blog post you are looking for does not exist or has been moved.
              </p>
              <Button as="a" href="/blog" variant="primary" className="!text-white">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Blog
              </Button>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <SEOHead
        title={`${post.title} - Study Bridge Blog`}
        description={post.excerpt}
        canonical={`${SITE_CONFIG.url}/blog/${slug}`}
      />

      {/* Article Header */}
      <section className="relative flex min-h-[45vh] items-center overflow-hidden bg-brand-navy-900">
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(135deg, rgba(11,16,48,0.98) 0%, rgba(30,42,94,0.95) 100%)',
            }}
          />
          <div className="japan-dot-pattern absolute inset-0 opacity-20" />
        </div>

        <div className="container-site relative z-10 pt-32 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl"
          >
            <Link
              to="/blog"
              className="mb-6 inline-flex items-center text-body-sm text-white/70 transition-colors hover:text-white"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Blog
            </Link>

            <span className="mb-4 inline-block rounded-full bg-brand-red-500/20 px-4 py-1.5 text-label-sm font-semibold uppercase tracking-wider text-brand-red-400">
              {post.category}
            </span>

            <h1 className="mb-4 text-balance text-display-md font-bold leading-tight text-white">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-body-sm text-white/70">
              <span className="flex items-center gap-2">
                <User className="h-4 w-4" />
                {post.author}
              </span>
              <span className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                {post.date}
              </span>
              <span className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                {post.readTime}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Article Content */}
      <section className="section-py bg-brand-cream">
        <div className="container-site">
          <div className="mx-auto max-w-3xl">
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="prose prose-lg max-w-none"
            >
              <div className="mb-8 rounded-2xl border-l-4 border-brand-red-500 bg-white p-6 shadow-card">
                <p className="mb-0 text-body-lg italic text-gray-600">
                  {post.excerpt}
                </p>
              </div>

              <div className="prose-headings:font-bold prose-headings:text-brand-navy-500 prose-p:text-gray-600 prose-li:text-gray-600 prose-strong:text-brand-navy-500">
                {post.content}
              </div>

              {/* Tags */}
              <div className="mt-8 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 rounded-full bg-brand-navy-100 px-3 py-1 text-label-sm font-semibold text-brand-navy-500"
                  >
                    <Tag className="h-3 w-3" />
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>

            {/* Share/CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-12 rounded-2xl bg-brand-navy-500 p-8 text-center text-white"
            >
              <h3 className="mb-2 text-body-lg font-bold">
                Ready to Start Your Japan Journey?
              </h3>
              <p className="mb-6 text-body-sm text-white/70">
                Book a free consultation with our Japan education specialists.
              </p>
              <Button as="a" href="/contact" variant="primary" size="lg" className="!text-white">
                Book Free Consultation
              </Button>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default BlogPost;
