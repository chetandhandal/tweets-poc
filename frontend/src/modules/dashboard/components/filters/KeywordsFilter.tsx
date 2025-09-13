import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/components/ui/select';
import { KEYWORDS_OPTIONS } from '../../types/filters';

interface KeywordsFilterProps {
  value: string;
  onChange: (value: string) => void;
}

export const KeywordsFilter = ({ value, onChange }: KeywordsFilterProps) => {
  return (
    <div>
      <label className="text-sm font-medium text-muted-foreground mb-2 block">
        Keywords
      </label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Select keywords" />
        </SelectTrigger>
        <SelectContent>
          {KEYWORDS_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};
