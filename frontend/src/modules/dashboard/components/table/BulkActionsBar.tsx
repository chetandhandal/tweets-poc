import { Button } from '@/shared/components/ui/button';
import { X, FileText, Trash2 } from 'lucide-react';

interface BulkActionsBarProps {
  selectedCount: number;
  onGenerateReport: () => void;
  onDeleteTweets: () => void;
  onClose: () => void;
}

export const BulkActionsBar = ({
  selectedCount,
  onGenerateReport,
  onDeleteTweets,
  onClose,
}: BulkActionsBarProps) => {
  if (selectedCount === 0) {
    return null;
  }

  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 bg-card border border-border rounded-xl shadow-lg p-4">
      <div className="flex items-center space-x-4">
        <span className="text-sm font-medium">
          {selectedCount} tweet{selectedCount !== 1 ? 's' : ''} selected
        </span>
        <div className="flex space-x-2">
          <Button
            onClick={onGenerateReport}
            className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg shadow"
          >
            <FileText className="w-4 h-4 mr-2" />
            Generate Report
          </Button>
          <Button
            onClick={onDeleteTweets}
            variant="destructive"
            className="px-3 py-2 text-sm"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Delete Tweets
          </Button>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClose}
          className="text-muted-foreground hover:text-foreground transition-colors p-1"
        >
          <X className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};
