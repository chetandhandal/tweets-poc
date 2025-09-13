import { useSidebarContext } from '../../contexts/SidebarContext';
import { HamburgerMenu } from './HamburgerMenu';
import { TopbarTitle } from './TopbarTitle';
import { TopbarActions } from './TopbarActions';
import { useTopbar } from '../../hooks/useTopbar';

interface TopbarProps {
  pageTitle?: string;
  showLiveIndicator?: boolean;
  onExport?: () => void;
}

export const Topbar = ({ 
  pageTitle = 'Tweets Dashboard', 
  showLiveIndicator = false, 
  onExport 
}: TopbarProps) => {
  const { state: sidebarState, toggleSidebar } = useSidebarContext();
  const { state: topbarState } = useTopbar(pageTitle);

  return (
    <header className="border-b border-border bg-background sticky top-0 z-40">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center space-x-4">
          {/* Hamburger menu - only show on mobile/tablet */}
          {!sidebarState.isDesktop && (
            <HamburgerMenu onClick={toggleSidebar} isOpen={sidebarState.isOpen} />
          )}
          <TopbarTitle 
            title={topbarState.pageTitle} 
            showLiveIndicator={showLiveIndicator}
            isMobile={topbarState.isMobile}
          />
        </div>
        <TopbarActions 
          isMobile={topbarState.isMobile}
          onExport={onExport}
        />
      </div>
    </header>
  );
};
