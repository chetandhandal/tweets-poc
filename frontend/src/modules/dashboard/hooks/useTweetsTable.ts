import { useState, useCallback, useMemo, useEffect } from 'react';
import type { Tweet, TableState, PaginationInfo } from '../types/tweets';
import type { FilterState } from '../types/filters';
import { MOCK_TWEETS, MOCK_TABLE_STATE } from '../types/tweets';

// Mock API service to simulate data fetching
const mockApiService = {
  async fetchTweets(filters: FilterState, page: number, rowsPerPage: number, sortBy: string, sortOrder: 'asc' | 'desc'): Promise<{ tweets: Tweet[]; totalTweets: number }> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    let filteredTweets = [...MOCK_TWEETS];
    
    // Apply filters
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filteredTweets = filteredTweets.filter(tweet =>
        tweet.tweet.toLowerCase().includes(searchLower) ||
        tweet.username.toLowerCase().includes(searchLower) ||
        tweet.company_name.toLowerCase().includes(searchLower) ||
        tweet.keywords.some(keyword => keyword.toLowerCase().includes(searchLower))
      );
    }
    
    if (filters.keywords !== 'all') {
      const keywordFilter = filters.keywords.toLowerCase();
      filteredTweets = filteredTweets.filter(tweet =>
        tweet.keywords.some(keyword => keyword.toLowerCase().includes(keywordFilter)) ||
        tweet.tweet.toLowerCase().includes(keywordFilter) ||
        (keywordFilter === 'ai' && (
          tweet.tweet.toLowerCase().includes('artificial intelligence') ||
          tweet.tweet.toLowerCase().includes('machine learning') ||
          tweet.tweet.toLowerCase().includes('neural network')
        )) ||
        (keywordFilter === 'sustainability' && (
          tweet.tweet.toLowerCase().includes('sustainable') ||
          tweet.tweet.toLowerCase().includes('environment') ||
          tweet.tweet.toLowerCase().includes('climate') ||
          tweet.tweet.toLowerCase().includes('green')
        )) ||
        (keywordFilter === 'earnings' && (
          tweet.tweet.toLowerCase().includes('earnings') ||
          tweet.tweet.toLowerCase().includes('revenue') ||
          tweet.tweet.toLowerCase().includes('profit') ||
          tweet.tweet.toLowerCase().includes('quarterly')
        )) ||
        (keywordFilter === 'safety' && (
          tweet.tweet.toLowerCase().includes('safety') ||
          tweet.tweet.toLowerCase().includes('regulation') ||
          tweet.tweet.toLowerCase().includes('compliance')
        )) ||
        (keywordFilter === 'innovation' && (
          tweet.tweet.toLowerCase().includes('innovation') ||
          tweet.tweet.toLowerCase().includes('breakthrough') ||
          tweet.tweet.toLowerCase().includes('revolutionary')
        )) ||
        (keywordFilter === 'customer' && (
          tweet.tweet.toLowerCase().includes('customer') ||
          tweet.tweet.toLowerCase().includes('user') ||
          tweet.tweet.toLowerCase().includes('client')
        )) ||
        (keywordFilter === 'growth' && (
          tweet.tweet.toLowerCase().includes('growth') ||
          tweet.tweet.toLowerCase().includes('expansion') ||
          tweet.tweet.toLowerCase().includes('scaling')
        ))
      );
    }
    
    if (filters.company !== 'all') {
      filteredTweets = filteredTweets.filter(tweet =>
        tweet.company_name.toLowerCase().includes(filters.company.toLowerCase())
      );
    }
    
    if (filters.sentiment !== 'all') {
      filteredTweets = filteredTweets.filter(tweet => tweet.sentiment === filters.sentiment);
    }
    
    if (filters.sectors !== 'all') {
      filteredTweets = filteredTweets.filter(tweet =>
        tweet.sector.toLowerCase().includes(filters.sectors.toLowerCase())
      );
    }
    
    if (filters.engagementMin !== null) {
      filteredTweets = filteredTweets.filter(tweet => 
        (tweet.likes + tweet.retweets + tweet.replies) >= filters.engagementMin!
      );
    }
    
    if (filters.engagementMax !== null) {
      filteredTweets = filteredTweets.filter(tweet => 
        (tweet.likes + tweet.retweets + tweet.replies) <= filters.engagementMax!
      );
    }
    
    // Apply date range filter
    const now = new Date();
    const dateRanges = {
      '30-days': 30,
      '3-months': 90,
      '6-months': 180,
      '1-year': 365
    };
    
    if (filters.dateRange !== 'all' && dateRanges[filters.dateRange as keyof typeof dateRanges]) {
      const daysBack = dateRanges[filters.dateRange as keyof typeof dateRanges];
      const cutoffDate = new Date(now.getTime() - daysBack * 24 * 60 * 60 * 1000);
      filteredTweets = filteredTweets.filter(tweet => 
        new Date(tweet.created_at) >= cutoffDate
      );
    }
    
    // Apply sorting
    filteredTweets.sort((a, b) => {
      let comparison = 0;
      
      switch (sortBy) {
        case 'most-recent':
          comparison = new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
          break;
        case 'most-liked':
          comparison = a.likes - b.likes;
          break;
        case 'most-retweeted':
          comparison = a.retweets - b.retweets;
          break;
        case 'most-engaged':
          comparison = (a.likes + a.retweets + a.replies) - (b.likes + b.retweets + b.replies);
          break;
        case 'sentiment-score':
          comparison = a.sentiment_score - b.sentiment_score;
          break;
        default:
          comparison = 0;
      }
      
      return sortOrder === 'asc' ? comparison : -comparison;
    });
    
    // Apply pagination
    const startIndex = (page - 1) * rowsPerPage;
    const endIndex = startIndex + rowsPerPage;
    const paginatedTweets = filteredTweets.slice(startIndex, endIndex);
    
    return {
      tweets: paginatedTweets,
      totalTweets: filteredTweets.length
    };
  }
};

export const useTweetsTable = (filters?: FilterState) => {
  const [state, setState] = useState<TableState>({
    ...MOCK_TABLE_STATE,
    tweets: [], // Start with empty tweets, will be loaded by useEffect
  });


  const updateState = useCallback((updates: Partial<TableState>) => {
    setState(prev => ({ ...prev, ...updates }));
  }, []);

  const selectTweet = useCallback((tweetId: string) => {
    setState(prev => ({
      ...prev,
      selectedTweets: prev.selectedTweets.includes(tweetId)
        ? prev.selectedTweets.filter(id => id !== tweetId)
        : [...prev.selectedTweets, tweetId]
    }));
  }, []);

  const selectAllTweets = useCallback(() => {
    setState(prev => ({
      ...prev,
      selectedTweets: prev.selectedTweets.length === prev.tweets.length
        ? []
        : prev.tweets.map(tweet => tweet.id)
    }));
  }, []);

  const clearSelection = useCallback(() => {
    setState(prev => ({ ...prev, selectedTweets: [] }));
  }, []);

  const setSort = useCallback((sortBy: string, sortOrder: 'asc' | 'desc') => {
    setState(prev => ({ ...prev, sortBy, sortOrder }));
  }, []);

  const setPage = useCallback((page: number) => {
    setState(prev => ({ ...prev, currentPage: page }));
  }, []);

  const setRowsPerPage = useCallback((rowsPerPage: number) => {
    setState(prev => ({ ...prev, rowsPerPage, currentPage: 1 }));
  }, []);

  const setSearchQuery = useCallback((query: string) => {
    setState(prev => ({ ...prev, searchQuery: query, currentPage: 1 }));
  }, []);

  const setLoading = useCallback((isLoading: boolean) => {
    setState(prev => ({ ...prev, isLoading }));
  }, []);

  const refreshData = useCallback(async () => {
    const currentFilters = filters || {
      search: '',
      keywords: 'all',
      company: 'all',
      dateRange: '30-days',
      engagementMin: null,
      engagementMax: null,
      sentiment: 'all',
      sectors: 'all',
    };
    
    setLoading(true);
    try {
      const result = await mockApiService.fetchTweets(
        currentFilters,
        state.currentPage,
        state.rowsPerPage,
        state.sortBy,
        state.sortOrder
      );
      
      setState(prev => ({
        ...prev,
        tweets: result.tweets,
        totalTweets: result.totalTweets,
        selectedTweets: [],
        isLoading: false
      }));
    } catch (error) {
      console.error('Error fetching tweets:', error);
      setLoading(false);
    }
  }, [filters, state.currentPage, state.rowsPerPage, state.sortBy, state.sortOrder, setLoading]);

  // Fetch data when filters change
  useEffect(() => {
    const fetchData = async () => {
      // Use default filters if none provided
      const currentFilters = filters || {
        search: '',
        keywords: 'all',
        company: 'all',
        dateRange: '30-days',
        engagementMin: null,
        engagementMax: null,
        sentiment: 'all',
        sectors: 'all',
      };
      
      setLoading(true);
      try {
        const result = await mockApiService.fetchTweets(
          currentFilters,
          state.currentPage,
          state.rowsPerPage,
          state.sortBy,
          state.sortOrder
        );
        
        setState(prev => ({
          ...prev,
          tweets: result.tweets,
          totalTweets: result.totalTweets,
          selectedTweets: [], // Clear selection when data changes
          isLoading: false
        }));
      } catch (error) {
        console.error('Error fetching tweets:', error);
        setLoading(false);
      }
    };

    fetchData();
  }, [filters, state.currentPage, state.rowsPerPage, state.sortBy, state.sortOrder, setLoading]);

  // Computed values
  const paginationInfo: PaginationInfo = useMemo(() => {
    const totalPages = Math.ceil(state.totalTweets / state.rowsPerPage);
    const startIndex = (state.currentPage - 1) * state.rowsPerPage + 1;
    const endIndex = Math.min(state.currentPage * state.rowsPerPage, state.totalTweets);

    return {
      currentPage: state.currentPage,
      totalPages,
      totalResults: state.totalTweets,
      startIndex,
      endIndex,
      rowsPerPage: state.rowsPerPage,
    };
  }, [state.currentPage, state.rowsPerPage, state.totalTweets]);

  // Since filtering, sorting, and pagination are now handled by the API service,
  // we can directly use the tweets from state
  const paginatedTweets = useMemo(() => {
    return state.tweets;
  }, [state.tweets]);

  const isAllSelected = useMemo(() => {
    return paginatedTweets.length > 0 && 
           paginatedTweets.every(tweet => state.selectedTweets.includes(tweet.id));
  }, [paginatedTweets, state.selectedTweets]);

  const isPartiallySelected = useMemo(() => {
    return state.selectedTweets.length > 0 && !isAllSelected;
  }, [state.selectedTweets.length, isAllSelected]);

  const formatNumber = useCallback((num: number): string => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  }, []);

  const formatRelativeTime = useCallback((dateString: string): string => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${diffInHours}h ago`;
    } else {
      const diffInDays = Math.floor(diffInHours / 24);
      return `${diffInDays}d ago`;
    }
  }, []);

  const getSentimentColor = useCallback((sentiment: string) => {
    if (sentiment === 'positive') {
      return 'bg-green-100 text-green-700';
    } else if (sentiment === 'negative') {
      return 'bg-red-100 text-red-700';
    } else {
      return 'bg-gray-100 text-gray-700';
    }
  }, []);

  const getSentimentDotColor = useCallback((sentiment: string) => {
    if (sentiment === 'positive') {
      return 'bg-green-500';
    } else if (sentiment === 'negative') {
      return 'bg-red-500';
    } else {
      return 'bg-gray-500';
    }
  }, []);

  return {
    // State
    state,
    paginationInfo,
    paginatedTweets,
    isAllSelected,
    isPartiallySelected,
    
    // Actions
    updateState,
    selectTweet,
    selectAllTweets,
    clearSelection,
    setSort,
    setPage,
    setRowsPerPage,
    setSearchQuery,
    setLoading,
    refreshData,
    
    // Utilities
    formatNumber,
    formatRelativeTime,
    getSentimentColor,
    getSentimentDotColor,
  };
};
