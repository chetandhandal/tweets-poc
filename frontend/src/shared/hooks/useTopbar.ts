import { useState, useEffect, useCallback } from 'react';
import type { TopbarState } from '../types/topbar';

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

export const useTopbar = (initialTitle: string = 'Tweets Dashboard') => {
  const isMobile = useMediaQuery('(max-width: 767px)');
  const isTablet = useMediaQuery('(min-width: 768px) and (max-width: 1023px)');
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  const [pageTitle, setPageTitle] = useState(initialTitle);
  const [showLiveIndicator, setShowLiveIndicator] = useState(false);
  const [isSticky, setIsSticky] = useState(true);

  const handleScroll = useCallback(() => {
    // For now, always sticky - can be enhanced later
    setIsSticky(true);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const state: TopbarState = {
    isSticky,
    isMobile,
    isTablet,
    isDesktop,
    pageTitle,
    showLiveIndicator,
  };

  return {
    state,
    setPageTitle,
    setShowLiveIndicator,
  };
};
