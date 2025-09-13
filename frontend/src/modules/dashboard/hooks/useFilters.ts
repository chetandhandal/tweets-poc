import { useState, useCallback, useMemo } from 'react';
import type { FilterState, SavedFilter } from '../types/filters';
const initialFilterState: FilterState = {
  search: '',
  keywords: 'all',
  company: 'all',
  dateRange: '30-days',
  engagementMin: null,
  engagementMax: null,
  sentiment: 'all',
  sectors: 'all',
};

export const useFilters = () => {
  const [filters, setFilters] = useState<FilterState>(initialFilterState);
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);
  const [savedFilters, setSavedFilters] = useState<SavedFilter[]>([]);

  const updateFilter = useCallback((key: keyof FilterState, value: string | number | null) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
    }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(initialFilterState);
  }, []);

  const toggleAdvanced = useCallback(() => {
    setIsAdvancedOpen(prev => !prev);
  }, []);

  const applyFilters = useCallback(() => {
    // This will trigger a re-render in the parent component
    // The actual API call is handled by useTweetsTable
    console.log('Applying filters:', filters);
  }, [filters]);

  const saveCurrentFilters = useCallback((name: string) => {
    const newSavedFilter: SavedFilter = {
      id: Date.now().toString(),
      name,
      filters: { ...filters },
      createdAt: new Date(),
    };
    setSavedFilters(prev => [newSavedFilter, ...prev]);
  }, [filters]);

  const loadSavedFilter = useCallback((savedFilter: SavedFilter) => {
    setFilters(savedFilter.filters);
  }, []);

  const removeFilter = useCallback((key: keyof FilterState) => {
    const resetValue = key === 'search' ? '' : key === 'engagementMin' || key === 'engagementMax' ? null : 'all';
    updateFilter(key, resetValue);
  }, [updateFilter]);

  const activeFilters = useMemo(() => {
    const active: Array<{ key: keyof FilterState; label: string; value: string }> = [];
    
    if (filters.search) {
      active.push({ key: 'search', label: filters.search, value: filters.search });
    }
    if (filters.keywords !== 'all') {
      active.push({ key: 'keywords', label: filters.keywords, value: filters.keywords });
    }
    if (filters.company !== 'all') {
      active.push({ key: 'company', label: filters.company, value: filters.company });
    }
    if (filters.dateRange !== '30-days') {
      active.push({ key: 'dateRange', label: filters.dateRange, value: filters.dateRange });
    }
    if (filters.engagementMin !== null) {
      active.push({ key: 'engagementMin', label: `Min ${filters.engagementMin} likes`, value: filters.engagementMin.toString() });
    }
    if (filters.engagementMax !== null) {
      active.push({ key: 'engagementMax', label: `Max ${filters.engagementMax} likes`, value: filters.engagementMax.toString() });
    }
    if (filters.sentiment !== 'all') {
      active.push({ key: 'sentiment', label: filters.sentiment, value: filters.sentiment });
    }
    if (filters.sectors !== 'all') {
      active.push({ key: 'sectors', label: filters.sectors, value: filters.sectors });
    }
    
    return active;
  }, [filters]);

  return {
    filters,
    isAdvancedOpen,
    savedFilters,
    activeFilters,
    updateFilter,
    resetFilters,
    toggleAdvanced,
    applyFilters,
    saveCurrentFilters,
    loadSavedFilter,
    removeFilter,
  };
};
