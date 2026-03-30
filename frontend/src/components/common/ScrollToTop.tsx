import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * ScrollToTop Component
 * Forces page to scroll to top on route navigation
 * This solves the issue where pages start from footer when visited
 */
export const ScrollToTop: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // If there's a hash (e.g., #section), let the browser handle it
    // Otherwise, scroll to top
    if (!hash) {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'instant', // Use 'instant' for immediate scroll, or 'smooth' for smooth scrolling
      });
    }
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;
