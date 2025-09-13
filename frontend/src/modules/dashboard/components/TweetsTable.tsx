import { useState, useCallback } from 'react';
import type { Tweet, TableState, PaginationInfo } from '../types/tweets';
import { ResultsSummary } from './table/ResultsSummary';
import { TableHeader } from './table/TableHeader';
import { TableRow } from './table/TableRow';
import { TablePagination } from './table/TablePagination';
import { BulkActionsBar } from './table/BulkActionsBar';
import { LoadingState } from './table/LoadingState';
import { ScrollArea } from '@/components/ui/scroll-area';

interface TweetsTableProps {
  state: TableState;
  paginationInfo: PaginationInfo;
  paginatedTweets: Tweet[];
  isAllSelected: boolean;
  isPartiallySelected: boolean;
  selectTweet: (tweetId: string) => void;
  selectAllTweets: () => void;
  clearSelection: () => void;
  setSort: (sortBy: string, sortOrder: 'asc' | 'desc') => void;
  setPage: (page: number) => void;
  setRowsPerPage: (rowsPerPage: number) => void;
  formatNumber: (num: number) => string;
  formatRelativeTime: (dateString: string) => string;
  getSentimentColor: (sentiment: string) => string;
  getSentimentDotColor: (sentiment: string) => string;
}

export const TweetsTable = ({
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
}: TweetsTableProps) => {

  const [showBulkActions, setShowBulkActions] = useState(false);

  const handleSortChange = useCallback((sortBy: string) => {
    setSort(sortBy, 'desc');
  }, [setSort]);

  const handleTweetClick = useCallback((tweet: Tweet) => {
    console.log('Tweet clicked:', tweet);
    // This would typically open a detailed view or sheet
  }, []);

  const handleGenerateReport = useCallback(() => {
    console.log('Generate report for tweets:', state.selectedTweets);
    // This would typically open a report generation modal
  }, [state.selectedTweets]);

  const handleDeleteTweets = useCallback(() => {
    console.log('Delete tweets:', state.selectedTweets);
    // This would typically show a confirmation dialog
  }, [state.selectedTweets]);

  const handleCloseBulkActions = useCallback(() => {
    setShowBulkActions(false);
    clearSelection();
  }, [clearSelection]);

  // Show bulk actions when tweets are selected
  if (state.selectedTweets.length > 0 && !showBulkActions) {
    setShowBulkActions(true);
  }

  return (
    <div className="space-y-4">
      {/* Results Summary */}
      <ResultsSummary
        totalTweets={state.totalTweets}
        filteredTweets={state.tweets.length}
        sortBy={state.sortBy}
        onSortChange={handleSortChange}
      />

      {/* Table Container */}
      <div className="bg-card rounded-xl shadow-sm border border-border">
        {/* Table Header with Horizontal Scroll */}
        <div className="overflow-x-auto">
          <TableHeader
            isAllSelected={isAllSelected}
            isPartiallySelected={isPartiallySelected}
            onSelectAll={selectAllTweets}
          />
        </div>

        {/* Virtual Scrolling Container with Horizontal Scroll */}
        <div className="overflow-x-auto">
          <ScrollArea className="h-[600px]">
            {state.isLoading ? (
              <LoadingState />
            ) : (
              <div className="min-w-[800px]">
                {paginatedTweets.map((tweet) => (
                  <TableRow
                    key={tweet.id}
                    tweet={tweet}
                    isSelected={state.selectedTweets.includes(tweet.id)}
                    onSelect={selectTweet}
                    onTweetClick={handleTweetClick}
                    formatNumber={formatNumber}
                    formatRelativeTime={formatRelativeTime}
                    getSentimentColor={getSentimentColor}
                    getSentimentDotColor={getSentimentDotColor}
                  />
                ))}
              </div>
            )}
          </ScrollArea>
        </div>

        {/* Pagination */}
        <TablePagination
          paginationInfo={paginationInfo}
          onPageChange={setPage}
          onRowsPerPageChange={setRowsPerPage}
        />
      </div>

      {/* Bulk Actions Bar */}
      <BulkActionsBar
        selectedCount={state.selectedTweets.length}
        onGenerateReport={handleGenerateReport}
        onDeleteTweets={handleDeleteTweets}
        onClose={handleCloseBulkActions}
      />
    </div>
  );
};
