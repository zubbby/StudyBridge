import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone, Instagram, Facebook } from 'lucide-react';
import { SITE_CONFIG, WHATSAPP_URL } from '@/lib/constants';
import { useSiteConfigContext } from '@/contexts/SiteConfigContext';

const FOOTER_LINKS = {
  Services: [
    { label: 'Language School Applications', href: '/services#applications' },
    { label: 'Interview Preparation', href: '/services#interview' },
    { label: 'N5 Language Preparation', href: '/services#language' },
    { label: '150-Hour Certification', href: '/services#certification' },
    { label: 'COE Guidance', href: '/services#coe' },
    { label: 'Visa Application Support', href: '/services#visa' },
    { label: 'Accommodation Assistance', href: '/services#accommodation' },
  ],
  'Study in Japan': [
    { label: 'Why Study in Japan', href: '/study-in-japan#why' },
    { label: 'Language Schools', href: '/study-in-japan#schools' },
    { label: 'Student Visa Guide', href: '/study-in-japan#visa' },
    { label: 'Scholarships', href: '/scholarships' },
    { label: 'Costs and Budget', href: '/study-in-japan#costs' },
    { label: 'City Guides', href: '/study-in-japan#cities' },
  ],
  Company: [
    { label: 'About Us', href: '/about' },
    { label: 'Our Process', href: '/process' },
    { label: 'Testimonials', href: '/testimonials' },
    { label: 'Blog / Resources', href: '/blog' },
    { label: 'Contact Us', href: '/contact' },
    { label: 'Universities', href: '/universities' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Cookie Policy', href: '/cookies' },
  ],
};

const TikTokIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M16.6 5.82c-.7-.8-1.1-1.83-1.1-2.92h-3.1v11.73c0 1.39-1.13 2.52-2.52 2.52s-2.52-1.13-2.52-2.52 1.13-2.52 2.52-2.52c.24 0 .48.04.71.1V8.9c-.23-.03-.47-.05-.71-.05-3.11 0-5.62 2.52-5.62 5.62S6.77 20.1 9.88 20.1s5.62-2.52 5.62-5.62V9.5c1.23 1.02 2.8 1.58 4.4 1.58V8c-.93 0-1.81-.31-2.56-.84-.28-.2-.54-.44-.74-.72Z" />
  </svg>
);

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();
  const { config } = useSiteConfigContext();

  // Use dynamic config if available, fallback to static constants
  const siteInfo = config?.site || {
    name: SITE_CONFIG.name,
    tagline: SITE_CONFIG.tagline,
    description: SITE_CONFIG.description,
  };

  const contactInfo = config?.contact || {
    email: SITE_CONFIG.email.primary,
    phone: {
      display: SITE_CONFIG.phone.display,
      primary: SITE_CONFIG.phone.primary,
      secondary: SITE_CONFIG.phone.secondary,
    },
    whatsapp: {
      number: SITE_CONFIG.whatsapp.number,
      message: SITE_CONFIG.whatsapp.message,
    },
    addresses: {
      nigeria: SITE_CONFIG.address.nigeria,
      japan: SITE_CONFIG.address.japan,
    },
  };

  const whatsappUrl = config?.contact?.whatsapp
    ? `https://wa.me/${config.contact.whatsapp.number}?text=${encodeURIComponent(config.contact.whatsapp.message)}`
    : WHATSAPP_URL;

  return (
    <footer
      role="contentinfo"
      className="bg-brand-navy-900 text-white"
      aria-label="Site footer"
    >
      <div className="container-site py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-5">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <div className="mb-6 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-red-500 to-brand-navy-300 text-sm font-bold text-white">
                SB
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-sm font-bold tracking-tight text-white">
                  {siteInfo.name}
                </span>
                <span className="text-xs font-medium uppercase tracking-widest text-brand-red-400">
                  {siteInfo.tagline}
                </span>
              </div>
            </div>

            <p className="mb-6 max-w-sm text-body-sm leading-relaxed text-white/65">
              {siteInfo.description || "Nigeria's only Japan-exclusive study abroad consultancy. We guide students from first consultation through to arrival in Japan."}
            </p>

            {/* Contact info */}
            <address className="not-italic space-y-3 text-body-sm text-white/65">
              <a
                href={`mailto:${contactInfo.email}`}
                className="flex items-center gap-2 transition-colors hover:text-white"
                aria-label={`Email us at ${contactInfo.email}`}
              >
                <Mail
                  className="h-4 w-4 flex-shrink-0 text-brand-red-400"
                  aria-hidden="true"
                />
                {contactInfo.email}
              </a>

              <a
                href={`tel:${contactInfo.phone.primary}`}
                className="flex items-center gap-2 transition-colors hover:text-white"
                aria-label={`Call us at ${contactInfo.phone.display}`}
              >
                <Phone
                  className="h-4 w-4 flex-shrink-0 text-brand-red-400"
                  aria-hidden="true"
                />
                {contactInfo.phone.display}
              </a>

              <div className="flex items-start gap-2">
                <MapPin
                  className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-red-400"
                  aria-hidden="true"
                />
                <span>
                  {contactInfo.addresses.nigeria}
                  <br />
                  <span className="text-white/40">
                    Also: {contactInfo.addresses.japan}
                  </span>
                </span>
              </div>
            </address>

            {/* Social links */}
            <div className="mt-6 flex items-center gap-3" aria-label="Social media links">
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/60 transition-all hover:border-brand-red-500 hover:bg-brand-red-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red-500/30"
                aria-label="Follow us on Instagram - opens in new tab"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={SITE_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/60 transition-all hover:border-[#1877F2] hover:bg-[#1877F2] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/30"
                aria-label="Follow us on Facebook - opens in new tab"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={SITE_CONFIG.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/60 transition-all hover:border-white hover:bg-white hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
                aria-label="Follow us on TikTok - opens in new tab"
              >
                <TikTokIcon className="h-4 w-4" />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/60 transition-all hover:border-[#25D366] hover:bg-[#25D366] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500/30"
                aria-label="Chat with us on WhatsApp - opens in new tab"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <nav key={category} aria-label={`${category} links`}>
              <h3 className="mb-4 text-label-lg font-semibold uppercase tracking-widest text-white">
                {category}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="text-body-sm text-white/60 transition-colors hover:text-white focus-visible:rounded focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-red-500"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-site flex flex-col items-center justify-between gap-4 py-6 text-body-xs text-white/40 sm:flex-row">
          <p>
            &copy; {year} {SITE_CONFIG.legalName}. All rights reserved.
          </p>
          <p>
            CAC Registration No. {SITE_CONFIG.registration.number} &middot; Nnewi, Anambra,
            Nigeria
          </p>
          <p className="flex items-center gap-1">
            <span aria-hidden="true">🇯🇵</span>
            Japan Specialists Since 2020
          </p>
        </div>
      </div>
    </footer>
  );
};