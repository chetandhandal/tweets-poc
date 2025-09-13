import { Button } from '@/shared/components/ui/button';
import { Download } from 'lucide-react';
import type { ExportButtonProps } from '../../types/topbar';

export const ExportButton = ({ onExport, isMobile = false }: ExportButtonProps) => {
  const handleExport = () => {
    if (onExport) {
      onExport();
    } else {
      // Default export behavior
      console.log('Export clicked');
    }
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleExport}
      className="px-3 py-2 text-sm border border-border rounded-md hover:bg-accent transition-colors flex items-center space-x-2"
    >
      <Download className="w-4 h-4" />
      {!isMobile && <span>Export</span>}
    </Button>
  );
};
