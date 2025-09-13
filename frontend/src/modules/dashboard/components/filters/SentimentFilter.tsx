import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/components/ui/select';
import { SENTIMENT_OPTIONS } from '../../types/filters';

interface SentimentFilterProps {
  value: string;
  onChange: (value: string) => void;
}

export const SentimentFilter = ({ value, onChange }: SentimentFilterProps) => {
  return (
    <div>
      <label className="text-sm font-medium text-muted-foreground mb-2 block">
        Sentiment
      </label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Select sentiment" />
        </SelectTrigger>
        <SelectContent>
          {SENTIMENT_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label} {option.percentage > 0 && `(${option.percentage}%)`}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};
