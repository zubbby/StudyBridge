import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, Phone } from 'lucide-react';
import { useScrollPosition } from '@/hooks/useScrollPosition';
import { NAVIGATION_ITEMS, SITE_CONFIG, WHATSAPP_URL } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Logo } from '@/components/common/Logo';

// ------------------------------------
// Desktop Dropdown Menu
// ------------------------------------
interface DropdownProps {
  items: NonNullable<(typeof NAVIGATION_ITEMS)[number]['children']>;
  isOpen: boolean;
}

const Dropdown: React.FC<DropdownProps> = ({ items, isOpen }) => {
  if (!items?.length) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 8, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.97 }}
          transition={{ duration: 0.18, ease: [0.4, 0, 0.2, 1] }}
          className="absolute left-0 top-full z-50 mt-3 min-w-[240px] overflow-hidden rounded-2xl bg-white p-2 shadow-modal ring-1 ring-black/5"
        >
          {items.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-body-sm font-medium text-gray-700 transition-colors hover:bg-brand-navy-50 hover:text-brand-navy-500"
            >
              {item.label}
            </Link>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// ------------------------------------
// Navbar Component
// ------------------------------------
export const Navbar: React.FC = () => {
  const { isScrolled } = useScrollPosition(40);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();

  const closeMobile = () => setMobileOpen(false);

  return (
    <header
      role="banner"
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-white/95 py-3 shadow-nav backdrop-blur-md'
          : 'bg-transparent py-5'
      )}
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Site navigation"
          className="flex items-center justify-between gap-4 lg:gap-6"
        >
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red-500 focus-visible:rounded"
            aria-label="Study Bridge Consulting - Home"
            onClick={closeMobile}
          >
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  'flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-navy-500 to-brand-red-500 text-sm font-bold text-white'
                )}
                aria-hidden="true"
              >
                <Logo width={24} height={24} className="text-white" />
              </div>

              <div className="flex flex-col leading-tight">
                <span
                  className={cn(
                    'text-sm font-bold tracking-tight transition-colors duration-300 sm:text-base',
                    isScrolled ? 'text-brand-navy-500' : 'text-white'
                  )}
                >
                  Study Bridge
                </span>
                <span
                  className={cn(
                    'text-[10px] font-medium uppercase tracking-widest transition-colors duration-300 sm:text-xs',
                    isScrolled ? 'text-brand-red-500' : 'text-brand-red-300'
                  )}
                >
                  Consulting
                </span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <ul
            role="menubar"
            aria-label="Site navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAVIGATION_ITEMS.map((item) => {
              const hasChildren = !!item.children?.length;
              const isActive = location.pathname === item.href;
              const isDropdownOpen = activeDropdown === item.label;

              return (
                <li
                  key={item.label}
                  role="none"
                  className="relative"
                  onMouseEnter={() => hasChildren && setActiveDropdown(item.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  {hasChildren ? (
                    <>
                      <Link
                        to={item.href}
                        role="menuitem"
                        className={cn(
                          'flex items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red-500/30',
                          isScrolled
                            ? isActive
                              ? 'text-brand-red-500'
                              : 'text-gray-700 hover:text-brand-navy-500'
                            : 'text-white/90 hover:text-white'
                        )}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        className={cn(
                          'flex items-center rounded-lg px-1 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red-500/30',
                          isScrolled ? 'text-gray-700 hover:text-brand-navy-500' : 'text-white/90 hover:text-white'
                        )}
                        aria-haspopup="true"
                        aria-expanded={isDropdownOpen}
                        onClick={() => setActiveDropdown(isDropdownOpen ? null : item.label)}
                      >
                        <ChevronDown
                          className={cn(
                            'h-3.5 w-3.5 transition-transform duration-200',
                            isDropdownOpen && 'rotate-180'
                          )}
                          aria-hidden="true"
                        />
                      </button>
                    </>
                  ) : (
                    <Link
                      to={item.href}
                      role="menuitem"
                      className={cn(
                        'flex items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red-500/30',
                        isScrolled
                          ? isActive
                            ? 'text-brand-red-500'
                            : 'text-gray-700 hover:text-brand-navy-500'
                          : 'text-white/90 hover:text-white'
                      )}
                    >
                      {item.label}
                    </Link>
                  )}

                  {hasChildren && (
                    <Dropdown items={item.children!} isOpen={isDropdownOpen} />
                  )}
                </li>
              );
            })}
          </ul>

          {/* Desktop CTAs */}
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={`tel:${SITE_CONFIG.phone.primary}`}
              className={cn(
                'flex items-center gap-1.5 text-sm font-medium transition-colors duration-200',
                isScrolled
                  ? 'text-gray-700 hover:text-brand-red-500'
                  : 'text-white/90 hover:text-white'
              )}
              aria-label="Call us"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
            </a>

            <Button
              as="a"
              href="/contact"
              variant="primary"
              size="sm"
              className="whitespace-nowrap"
              aria-label="Book a free consultation"
            >
              Book Now
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className={cn(
              'flex h-10 w-10 items-center justify-center rounded-xl transition-colors duration-200 lg:hidden',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red-500/30',
              isScrolled ? 'text-gray-900 hover:bg-gray-100' : 'text-white hover:bg-white/10'
            )}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav"
            key="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-y-auto max-h-[calc(100vh-80px)] bg-white shadow-nav xl:hidden"
            aria-label="Mobile navigation"
          >
            <div className="mx-auto max-w-7xl divide-y divide-gray-100 px-4 py-4 sm:px-6 lg:px-8">
              {NAVIGATION_ITEMS.map((item) => (
                <div key={item.label} className="py-2">
                  <Link
                    to={item.href}
                    className="block rounded-xl px-4 py-2.5 text-body-md font-semibold text-gray-900 transition-colors hover:bg-brand-navy-50 hover:text-brand-navy-500"
                    onClick={closeMobile}
                  >
                    {item.label}
                  </Link>

                  {item.children?.length ? (
                    <div className="ml-4 mt-1 space-y-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          to={child.href}
                          className="block rounded-lg px-4 py-2 text-body-sm font-medium text-gray-600 transition-colors hover:text-brand-red-500"
                          onClick={closeMobile}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}

              <div className="flex flex-col gap-3 pt-4">
                <Button
                  as="a"
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="ghost"
                  size="md"
                  fullWidth
                  aria-label="Chat on WhatsApp"
                >
                  Chat on WhatsApp
                </Button>

                <Button
                  as="a"
                  href="/contact"
                  variant="primary"
                  size="md"
                  fullWidth
                  aria-label="Book a free consultation"
                  onClick={closeMobile}
                >
                  Book Free Consultation
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};