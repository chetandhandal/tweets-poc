export interface NavigationItem {
  id: string;
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  isActive?: boolean;
}

export interface SidebarState {
  isOpen: boolean;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
}

export interface SidebarContextType {
  state: SidebarState;
  toggleSidebar: () => void;
  closeSidebar: () => void;
  openSidebar: () => void;
}

export interface SidebarProps {
  children: React.ReactNode;
}

export interface SidebarHeaderProps {
  isMobile?: boolean;
}

export interface SidebarNavigationProps {
  items: NavigationItem[];
  isMobile?: boolean;
}

export interface SidebarFooterProps {
  isMobile?: boolean;
  onLogout?: () => void;
}

export interface MobileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export interface HamburgerMenuProps {
  onClick: () => void;
  isOpen?: boolean;
}

export interface SidebarOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}
