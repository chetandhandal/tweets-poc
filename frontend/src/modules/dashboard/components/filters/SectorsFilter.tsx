import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/components/ui/select';
import { SECTORS_OPTIONS } from '../../types/filters';

interface SectorsFilterProps {
  value: string;
  onChange: (value: string) => void;
}

export const SectorsFilter = ({ value, onChange }: SectorsFilterProps) => {
  return (
    <div>
      <label className="text-sm font-medium text-muted-foreground mb-2 block">
        Sectors
      </label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Select sector" />
        </SelectTrigger>
        <SelectContent>
          {SECTORS_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};
