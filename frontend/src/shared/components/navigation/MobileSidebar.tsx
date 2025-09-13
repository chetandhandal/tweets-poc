import { Sheet, SheetContent } from '@/components/ui/sheet';
import type { MobileSidebarProps } from '../../types/navigation';

export const MobileSidebar = ({ isOpen, onClose, children }: MobileSidebarProps) => {
  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="left" className="w-64 p-0">
        <div className="p-6 h-full flex flex-col">
          {children}
        </div>
      </SheetContent>
    </Sheet>
  );
};
