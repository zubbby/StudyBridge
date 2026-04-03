import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useMotionValue } from 'framer-motion';
import { Menu, X, ChevronDown, Sparkles } from 'lucide-react';
import { useScrollPosition } from '@/hooks/useScrollPosition';
import { useNavigation } from '@/hooks/useDynamicContent';
import { WHATSAPP_URL } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Logo } from '@/components/common/Logo';
import type { NavItem } from '@/types';

// ------------------------------------
// Magnetic Link Component - Premium hover effect
// ------------------------------------
interface MagneticLinkProps {
  children: React.ReactNode;
  to: string;
  className?: string;
  isActive?: boolean;
  isScrolled?: boolean;
}

const MagneticLink: React.FC<MagneticLinkProps> = ({ children, to, className, isActive, isScrolled }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distanceX = (e.clientX - centerX) * 0.15;
    const distanceY = (e.clientY - centerY) * 0.15;
    x.set(distanceX);
    y.set(distanceY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div style={{ x, y }}>
      <Link
        to={to}
        className={cn(
          'relative px-4 py-2 text-sm font-medium transition-all duration-300',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red-500/30 rounded-lg',
          isScrolled
            ? isActive
              ? 'text-brand-red-500'
              : 'text-gray-700 hover:text-brand-navy-500'
            : 'text-white/90 hover:text-white',
          className
        )}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {children}
        {isActive && (
          <motion.div
            layoutId="activeIndicator"
            className={cn(
              'absolute -bottom-1 left-1/2 h-0.5 w-6 -translate-x-1/2 rounded-full',
              isScrolled ? 'bg-brand-red-500' : 'bg-white'
            )}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
          />
        )}
      </Link>
    </motion.div>
  );
};

// ------------------------------------
// Shimmer Button - Animated CTA
// ------------------------------------
const ShimmerButton: React.FC<{
  children: React.ReactNode;
  href: string;
}> = ({ children, href }) => {
  return (
    <motion.a
      href={href}
      className="group relative overflow-hidden rounded-xl bg-brand-red-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:shadow-brand-red-500/25"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <motion.div
        className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent"
        animate={{ x: ['-100%', '100%'] }}
        transition={{ repeat: Infinity, duration: 2, ease: 'linear', repeatDelay: 1 }}
      />
      <div className="absolute inset-0 rounded-xl bg-brand-red-400 opacity-0 blur-xl transition-opacity group-hover:opacity-50" />
      <div className="absolute inset-0 rounded-xl border border-white/20" />
      <span className="relative z-10 flex items-center gap-2">
        <Sparkles className="h-3.5 w-3.5" />
        {children}
      </span>
    </motion.a>
  );
};

// ------------------------------------
// Glassmorphism Dropdown - Premium styling
// ------------------------------------
interface DropdownProps {
  items: NavItem[];
  isOpen: boolean;
  isScrolled?: boolean;
}

const Dropdown: React.FC<DropdownProps> = ({ items, isOpen, isScrolled }) => {
  if (!items?.length) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.95 }}
          transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
          className={cn(
            'absolute left-0 top-full z-50 mt-3 min-w-[260px] overflow-hidden rounded-2xl p-2',
            'backdrop-blur-xl',
            isScrolled
              ? 'bg-white/95 shadow-2xl ring-1 ring-black/5'
              : 'bg-brand-navy-900/95 shadow-2xl ring-1 ring-white/10'
          )}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
          {items.map((item, index) => (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05, duration: 0.2 }}
            >
              <Link
                to={item.href}
                className={cn(
                  'group relative flex items-center gap-3 rounded-xl px-4 py-3 text-body-sm font-medium transition-all duration-200',
                  'hover:translate-x-1',
                  isScrolled
                    ? 'text-gray-700 hover:bg-brand-navy-50 hover:text-brand-navy-500'
                    : 'text-white/80 hover:bg-white/10 hover:text-white'
                )}
              >
                <div className={cn(
                  'h-1.5 w-1.5 rounded-full transition-transform scale-0 group-hover:scale-100',
                  isScrolled ? 'bg-brand-red-500' : 'bg-brand-red-400'
                )} />
                <span>{item.label}</span>
                <span className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">→</span>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// ------------------------------------
// Scroll Progress Indicator
// ------------------------------------
const ScrollProgress: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = (scrollTop / docHeight) * 100;
      setProgress(scrollPercent);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-transparent">
      <motion.div
        className="h-full bg-gradient-to-r from-brand-red-500 via-brand-gold-500 to-brand-red-500"
        style={{ width: `${progress}%` }}
        transition={{ duration: 0.1 }}
      />
    </div>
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
  const { data: navigation } = useNavigation();

  const closeMobile = () => setMobileOpen(false);
  const navItems = navigation?.main?.length ? navigation.main : [];

  return (
    <>
      <header
        role="banner"
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out',
          isScrolled ? 'py-2' : 'py-4'
        )}
      >
        {/* Main navbar container with glassmorphism */}
        <div className="mx-4 sm:mx-6 lg:mx-8">
          <div
            className={cn(
              'relative rounded-2xl transition-all duration-500',
              isScrolled
                ? 'bg-white/80 backdrop-blur-xl shadow-2xl shadow-black/5 ring-1 ring-white/20'
                : 'bg-transparent'
            )}
          >
            {/* Animated gradient border when scrolled */}
            {isScrolled && (
              <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-brand-red-500/20 via-brand-navy-500/20 to-brand-red-500/20 opacity-50 blur-sm" />
            )}
            
            <nav
              aria-label="Site navigation"
              className="relative flex items-center justify-between gap-4 px-4 py-3 lg:gap-6 lg:px-6"
            >
              {/* Logo with enhanced animation */}
              <Link
                to="/"
                className="group relative flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red-500 focus-visible:rounded-xl"
                aria-label="Study Bridge Consulting - Home"
                onClick={closeMobile}
              >
                <motion.div
                  className="flex items-center gap-3"
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                >
                  {/* Animated logo container */}
                  <motion.div
                    className={cn(
                      'flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl',
                      'bg-gradient-to-br from-brand-navy-500 via-brand-navy-600 to-brand-red-500',
                      'text-sm font-bold text-white shadow-lg',
                      'relative overflow-hidden'
                    )}
                    aria-hidden="true"
                    whileHover={{ rotate: [0, -5, 5, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    {/* Shimmer overlay */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                      animate={{ x: ['-100%', '100%'] }}
                      transition={{ repeat: Infinity, duration: 3, ease: 'linear', repeatDelay: 2 }}
                    />
                    <Logo className="relative z-10 text-white" />
                  </motion.div>

                  {/* Logo text with staggered animation */}
                  <div className="flex flex-col leading-tight">
                    <motion.span
                      className={cn(
                        'text-sm font-bold tracking-tight transition-colors duration-300 sm:text-base',
                        isScrolled ? 'text-brand-navy-500' : 'text-white'
                      )}
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                    >
                      Study Bridge
                    </motion.span>
                    <motion.span
                      className={cn(
                        'text-[10px] font-medium uppercase tracking-[0.2em] transition-colors duration-300 sm:text-xs',
                        isScrolled ? 'text-brand-red-500' : 'text-brand-red-300'
                      )}
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      Consulting
                    </motion.span>
                  </div>
                </motion.div>
              </Link>

              {/* Desktop Navigation with magnetic links */}
              <ul
                role="menubar"
                aria-label="Site navigation"
                className="hidden items-center gap-1 lg:flex"
              >
                {navItems.map((item) => {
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
                      <div className="flex items-center">
                        {hasChildren ? (
                          <>
                            <MagneticLink
                              to={item.href}
                              isActive={isActive}
                              isScrolled={isScrolled}
                            >
                              {item.label}
                            </MagneticLink>
                            
                            {/* Animated chevron */}
                            <motion.button
                              type="button"
                              className={cn(
                                'flex items-center rounded-lg px-1 py-2 text-sm transition-all duration-200',
                                isScrolled
                                  ? 'text-gray-600 hover:text-brand-navy-500'
                                  : 'text-white/70 hover:text-white'
                              )}
                              animate={{ rotate: isDropdownOpen ? 180 : 0 }}
                              transition={{ duration: 0.2 }}
                              aria-haspopup="true"
                              aria-expanded={isDropdownOpen}
                              onClick={() => setActiveDropdown(isDropdownOpen ? null : item.label)}
                            >
                              <ChevronDown className="h-4 w-4" />
                            </motion.button>
                          </>
                        ) : (
                          <MagneticLink
                            to={item.href}
                            isActive={isActive}
                            isScrolled={isScrolled}
                          >
                            {item.label}
                          </MagneticLink>
                        )}
                      </div>

                      {hasChildren && (
                        <Dropdown
                          items={item.children!}
                          isOpen={isDropdownOpen}
                          isScrolled={isScrolled}
                        />
                      )}
                    </li>
                  );
                })}
              </ul>

              {/* Desktop CTA with shimmer effect */}
              <div className="hidden items-center gap-3 lg:flex">
                <ShimmerButton href="/contact">
                  Book Now
                </ShimmerButton>
              </div>

              {/* Mobile Menu Toggle with morphing animation */}
              <motion.button
                type="button"
                className={cn(
                  'relative flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-300 lg:hidden',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red-500/30',
                  isScrolled
                    ? 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                    : 'bg-white/10 text-white hover:bg-white/20'
                )}
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                whileTap={{ scale: 0.95 }}
              >
                <AnimatePresence mode="wait">
                  {mobileOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X className="h-5 w-5" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Menu className="h-5 w-5" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </nav>

            {/* Scroll progress indicator */}
            <ScrollProgress />
          </div>
        </div>

        {/* Mobile Navigation with premium styling */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav"
              key="mobile-menu"
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className="mx-4 mt-2 overflow-hidden rounded-2xl bg-white/95 backdrop-blur-xl shadow-2xl ring-1 ring-black/5 lg:hidden"
            >
              <div className="max-h-[calc(100vh-120px)] overflow-y-auto p-4">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-b border-gray-100 last:border-0"
                  >
                    <Link
                      to={item.href}
                      className="block rounded-xl px-4 py-3 text-body-md font-semibold text-gray-900 transition-all hover:bg-brand-navy-50 hover:text-brand-navy-500 hover:translate-x-1"
                      onClick={closeMobile}
                    >
                      {item.label}
                    </Link>

                    {item.children?.length ? (
                      <div className="ml-4 space-y-1 pb-2">
                        {item.children.map((child, childIndex) => (
                          <motion.div
                            key={child.href}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 + childIndex * 0.03 }}
                          >
                            <Link
                              to={child.href}
                              className="flex items-center gap-2 rounded-lg px-4 py-2 text-body-sm font-medium text-gray-600 transition-all hover:text-brand-red-500 hover:translate-x-1"
                              onClick={closeMobile}
                            >
                              <span className="h-1 w-1 rounded-full bg-brand-red-400" />
                              {child.label}
                            </Link>
                          </motion.div>
                        ))}
                      </div>
                    ) : null}
                  </motion.div>
                ))}

                {/* Mobile CTAs */}
                <motion.div
                  className="mt-4 flex flex-col gap-3 pt-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <Button
                    as="a"
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="ghost"
                    size="md"
                    fullWidth
                    className="justify-center"
                    aria-label="Chat on WhatsApp"
                  >
                    Chat on WhatsApp
                  </Button>

                  <ShimmerButton href="/contact">
                    Book Free Consultation
                  </ShimmerButton>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

export default Navbar;