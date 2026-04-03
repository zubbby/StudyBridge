import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Hook to handle hash-based scrolling when navigating to anchor links
 * like /about#team or /services#applications
 */
export const useHashScroll = (offset: number = 80) => {
  const { hash, pathname } = useLocation();

  useEffect(() => {
    // If there's a hash in the URL
    if (hash) {
      // Remove the # character
      const elementId = hash.replace('#', '');
      
      // Small delay to ensure DOM is ready
      const timeoutId = setTimeout(() => {
        const element = document.getElementById(elementId);
        
        if (element) {
          // Calculate position with offset for fixed navbar
          const elementPosition = element.getBoundingClientRect().top + window.scrollY;
          const offsetPosition = elementPosition - offset;
          
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth',
          });
        }
      }, 100);

      return () => clearTimeout(timeoutId);
    }
  }, [hash, pathname, offset]);
};

export default useHashScroll;
