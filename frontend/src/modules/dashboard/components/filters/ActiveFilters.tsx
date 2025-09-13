import { Badge } from '@/shared/components/ui/badge';
import { X } from 'lucide-react';
import type { FilterState } from '../../types/filters';

interface ActiveFilter {
  key: keyof FilterState;
  label: string;
  value: string;
}

interface ActiveFiltersProps {
  filters: ActiveFilter[];
  onRemoveFilter: (key: keyof FilterState) => void;
  onClearAll: () => void;
}

export const ActiveFilters = ({ filters, onRemoveFilter, onClearAll }: ActiveFiltersProps) => {
  if (filters.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-border">
      {filters.map((filter) => (
        <Badge
          key={filter.key}
          variant="secondary"
          className="flex items-center gap-1 px-2 py-1 text-xs"
        >
          {filter.label}
          <button
            onClick={() => onRemoveFilter(filter.key)}
            className="ml-1 hover:bg-muted-foreground/20 rounded-full p-0.5 transition-colors"
          >
            <X className="w-3 h-3" />
          </button>
        </Badge>
      ))}
      <button
        onClick={onClearAll}
        className="text-xs text-muted-foreground hover:text-foreground transition-colors underline"
      >
        Clear all filters
      </button>
    </div>
  );
};
