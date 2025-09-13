import { useSidebarContext } from '../../contexts/SidebarContext';
import { SidebarHeader } from './SidebarHeader';
import { SidebarNavigation } from './SidebarNavigation';
import { SidebarFooter } from './SidebarFooter';
import { MobileSidebar } from './MobileSidebar';
import { SidebarOverlay } from './SidebarOverlay';
import type { NavigationItem } from '../../types/navigation';
import { LayoutGrid } from 'lucide-react';

// Navigation items
const navigationItems: NavigationItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    href: '/dashboard',
    icon: LayoutGrid,
    isActive: true,
  },
];

interface SidebarProps {
  onLogout?: () => void;
}

export const Sidebar = ({ onLogout }: SidebarProps) => {
  const { state, closeSidebar } = useSidebarContext();

  return (
    <>
      {/* Desktop Sidebar */}
      <div className={`fixed left-0 top-0 h-full w-64 bg-card border-r border-border z-30 ${
        state.isDesktop ? 'block' : 'hidden'
      }`}>
        <div className="p-6 h-full flex flex-col">
          <SidebarHeader />
          <div className="flex-1">
            <SidebarNavigation items={navigationItems} />
          </div>
          <SidebarFooter onLogout={onLogout} />
        </div>
      </div>

      {/* Mobile Sidebar */}
      <MobileSidebar isOpen={state.isOpen && state.isMobile} onClose={closeSidebar}>
        <SidebarHeader isMobile />
        <div className="flex-1">
          <SidebarNavigation items={navigationItems} isMobile />
        </div>
        <SidebarFooter isMobile onLogout={onLogout} />
      </MobileSidebar>

      {/* Overlay for mobile */}
      <SidebarOverlay isOpen={state.isOpen && state.isMobile} onClose={closeSidebar} />
    </>
  );
};
