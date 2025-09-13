
import { useEffect } from 'react'
import { SmartFilters } from '../components/SmartFilters'
import { TweetsTable } from '../components/TweetsTable'
import { useFilters } from '../hooks/useFilters'
import { useTweetsTable } from '../hooks/useTweetsTable'

function Dashboard() {
  const {
    filters,
    isAdvancedOpen,
    savedFilters,
    activeFilters,
    updateFilter,
    resetFilters,
    toggleAdvanced,
    saveCurrentFilters,
    loadSavedFilter,
    removeFilter,
  } = useFilters();

  const {
    state,
    paginationInfo,
    paginatedTweets,
    isAllSelected,
    isPartiallySelected,
    selectTweet,
    selectAllTweets,
    clearSelection,
    setSort,
    setPage,
    setRowsPerPage,
    formatNumber,
    formatRelativeTime,
    getSentimentColor,
    getSentimentDotColor,
    refreshData,
  } = useTweetsTable(filters);

  // Trigger data refresh when search changes (real-time search)
  useEffect(() => {
    if (filters.search !== undefined) {
      refreshData();
    }
  }, [filters.search, refreshData]);

  return (
    <div className="p-6">
      <SmartFilters 
        filters={filters}
        isAdvancedOpen={isAdvancedOpen}
        savedFilters={savedFilters}
        activeFilters={activeFilters}
        updateFilter={updateFilter}
        resetFilters={resetFilters}
        toggleAdvanced={toggleAdvanced}
        applyFilters={refreshData}
        saveCurrentFilters={saveCurrentFilters}
        loadSavedFilter={loadSavedFilter}
        removeFilter={removeFilter}
      />
      <TweetsTable 
        state={state}
        paginationInfo={paginationInfo}
        paginatedTweets={paginatedTweets}
        isAllSelected={isAllSelected}
        isPartiallySelected={isPartiallySelected}
        selectTweet={selectTweet}
        selectAllTweets={selectAllTweets}
        clearSelection={clearSelection}
        setSort={setSort}
        setPage={setPage}
        setRowsPerPage={setRowsPerPage}
        formatNumber={formatNumber}
        formatRelativeTime={formatRelativeTime}
        getSentimentColor={getSentimentColor}
        getSentimentDotColor={getSentimentDotColor}
      />
    </div>
  )
}

export default Dashboard