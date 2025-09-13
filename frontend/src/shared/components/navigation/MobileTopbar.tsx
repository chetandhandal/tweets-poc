import { TopbarTitle } from './TopbarTitle';
import { TopbarActions } from './TopbarActions';
import type { MobileTopbarProps } from '../../types/topbar';

export const MobileTopbar = ({ pageTitle, onExport, onMenuToggle }: MobileTopbarProps) => {
  return (
    <header className="border-b border-border bg-background sticky top-0 z-40">
      <div className="flex items-center justify-between px-4 py-3">
        <TopbarTitle title={pageTitle} isMobile />
        <TopbarActions isMobile onExport={onExport} />
      </div>
    </header>
  );
};
