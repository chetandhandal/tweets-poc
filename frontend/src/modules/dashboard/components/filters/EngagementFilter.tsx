import { Input } from '@/shared/components/ui/input';

interface EngagementFilterProps {
  minValue: number | null;
  maxValue: number | null;
  onMinChange: (value: number | null) => void;
  onMaxChange: (value: number | null) => void;
}

export const EngagementFilter = ({ minValue, maxValue, onMinChange, onMaxChange }: EngagementFilterProps) => {
  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    onMinChange(value === '' ? null : parseInt(value, 10));
  };

  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    onMaxChange(value === '' ? null : parseInt(value, 10));
  };

  return (
    <div>
      <label className="text-sm font-medium text-muted-foreground mb-2 block">
        Engagement Range
      </label>
      <div className="flex space-x-2">
        <Input
          type="number"
          placeholder="Min likes"
          value={minValue || ''}
          onChange={handleMinChange}
          className="w-full"
        />
        <Input
          type="number"
          placeholder="Max likes"
          value={maxValue || ''}
          onChange={handleMaxChange}
          className="w-full"
        />
      </div>
    </div>
  );
};
