import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/components/ui/select';
import { COMPANY_OPTIONS } from '../../types/filters';

interface CompanyFilterProps {
  value: string;
  onChange: (value: string) => void;
}

export const CompanyFilter = ({ value, onChange }: CompanyFilterProps) => {
  return (
    <div>
      <label className="text-sm font-medium text-muted-foreground mb-2 block">
        Company
      </label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Select company" />
        </SelectTrigger>
        <SelectContent>
          {COMPANY_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label} ({option.count.toLocaleString()})
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};
