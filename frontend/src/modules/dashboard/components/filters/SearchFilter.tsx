import { useState, useEffect } from 'react';
import { Input } from '@/shared/components/ui/input';
import { Search, X, Loader2 } from 'lucide-react';

interface SearchFilterProps {
  value: string;
  onChange: (value: string) => void;
  isLoading?: boolean;
}

export const SearchFilter = ({ value, onChange, isLoading = false }: SearchFilterProps) => {
  const [isLoadingLocal, setIsLoadingLocal] = useState(false);

  // Debounce search input
  useEffect(() => {
    if (value) {
      setIsLoadingLocal(true);
      const timer = setTimeout(() => {
        setIsLoadingLocal(false);
      }, 300);
      return () => clearTimeout(timer);
    } else {
      setIsLoadingLocal(false);
    }
  }, [value]);

  const handleClear = () => {
    onChange('');
  };

  const showClearButton = value.length > 0;
  const showLoading = isLoading || isLoadingLocal;

  return (
    <div className="md:col-span-2 relative">
      <label className="text-sm font-medium text-muted-foreground mb-2 block">
        Search by Intent & Keywords
      </label>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-4 w-4 text-muted-foreground" />
        </div>
        <Input
          type="text"
          placeholder="Search by keywords, intent..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="pl-10 pr-10"
        />
        {showClearButton && !showLoading && (
          <button
            onClick={handleClear}
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        )}
        {showLoading && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
            <Loader2 className="h-4 w-4 animate-spin" />
          </div>
        )}
      </div>
      <div className="mt-1 text-xs text-muted-foreground">
        Try: "customer support issues" or "feature requests"
      </div>
    </div>
  );
};
