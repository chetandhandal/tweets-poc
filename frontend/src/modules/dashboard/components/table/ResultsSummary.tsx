import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/components/ui/select';
import { SORT_OPTIONS } from '../../types/tweets';

interface ResultsSummaryProps {
  totalTweets: number;
  filteredTweets: number;
  sortBy: string;
  onSortChange: (sortBy: string) => void;
}

export const ResultsSummary = ({ 
  totalTweets, 
  filteredTweets, 
  sortBy, 
  onSortChange 
}: ResultsSummaryProps) => {
  const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toLocaleString();
  };

  return (
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center space-x-4">
        <h3 className="text-lg font-medium">Search Results</h3>
        <span className="text-sm text-muted-foreground">
          Showing <strong>{formatNumber(filteredTweets)}</strong> of <strong>{formatNumber(totalTweets)}</strong> tweets
        </span>
      </div>
      <div className="flex items-center space-x-2">
        <Select value={sortBy} onValueChange={onSortChange}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            {SORT_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};
