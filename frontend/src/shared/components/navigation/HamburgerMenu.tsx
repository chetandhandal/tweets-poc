import { Button } from '@/shared/components/ui/button';
import { Menu, X } from 'lucide-react';
import type { HamburgerMenuProps } from '../../types/navigation';

export const HamburgerMenu = ({ onClick, isOpen = false }: HamburgerMenuProps) => {
  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={onClick}
      className="md:hidden p-2"
      aria-label="Toggle sidebar"
    >
      {isOpen ? (
        <X className="w-5 h-5" />
      ) : (
        <Menu className="w-5 h-5" />
      )}
    </Button>
  );
};
