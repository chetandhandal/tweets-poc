import { useState, useEffect, useCallback } from 'react';
import type { SidebarState } from '../types/navigation';

const useMediaQuery = (query: string): boolean => {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    if (media.matches !== matches) {
      setMatches(media.matches);
    }
    const listener = () => setMatches(media.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, [matches, query]);

  return matches;
};

export const useSidebar = () => {
  const isMobile = useMediaQuery('(max-width: 767px)');
  const isTablet = useMediaQuery('(min-width: 768px) and (max-width: 1023px)');
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  const [isOpen, setIsOpen] = useState(() => {
    // On desktop, sidebar is open by default
    // On mobile/tablet, sidebar is closed by default
    if (typeof window !== 'undefined') {
      return window.innerWidth >= 1024;
    }
    return true;
  });

  const toggleSidebar = useCallback(() => {
    setIsOpen(prev => !prev);
  }, []);

  const closeSidebar = useCallback(() => {
    setIsOpen(false);
  }, []);

  const openSidebar = useCallback(() => {
    setIsOpen(true);
  }, []);

  // Auto-close sidebar on mobile when screen size changes
  useEffect(() => {
    if (isMobile) {
      setIsOpen(false);
    } else if (isDesktop) {
      setIsOpen(true);
    }
  }, [isMobile, isDesktop]);

  const state: SidebarState = {
    isOpen,
    isMobile,
    isTablet,
    isDesktop,
  };

  return {
    state,
    toggleSidebar,
    closeSidebar,
    openSidebar,
  };
};
