import { Checkbox } from '@/components/ui/checkbox';

interface TableHeaderProps {
  isAllSelected: boolean;
  isPartiallySelected: boolean;
  onSelectAll: () => void;
}

export const TableHeader = ({ 
  isAllSelected, 
  onSelectAll 
}: TableHeaderProps) => {
  return (
    <div className="border-b border-border bg-muted/30">
      <div className="flex items-center px-6 py-3 min-w-[800px]">
        <div className="flex items-center space-x-2 mr-4 w-12 flex-shrink-0">
          <Checkbox
            checked={isAllSelected}
            // ref={(el) => {
            //   if (el) (el as HTMLButtonElement).indeterminate = isPartiallySelected;
            // }}
            onCheckedChange={onSelectAll}
          />
        </div>
        <div className="flex-1 grid grid-cols-12 gap-4 text-xs font-medium text-muted-foreground uppercase tracking-wide min-w-0">
          <div className="col-span-2">Account</div>
          <div className="col-span-4">Tweet Content</div>
          <div className="col-span-1 text-center">Company</div>
          <div className="col-span-3 text-center">Engagement</div>
          <div className="col-span-1 text-center">Sentiment</div>
          <div className="col-span-1 text-right">Date</div>
        </div>
      </div>
    </div>
  );
};
