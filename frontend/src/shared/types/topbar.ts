export interface TopbarState {
  isSticky: boolean;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  pageTitle: string;
  showLiveIndicator: boolean;
}

export interface TopbarContextType {
  state: TopbarState;
  setPageTitle: (title: string) => void;
  setShowLiveIndicator: (show: boolean) => void;
}

export interface TopbarProps {
  pageTitle?: string;
  showLiveIndicator?: boolean;
}

export interface TopbarTitleProps {
  title: string;
  showLiveIndicator?: boolean;
  isMobile?: boolean;
}

export interface TopbarActionsProps {
  isMobile?: boolean;
  onExport?: () => void;
}

export interface ExportButtonProps {
  onExport?: () => void;
  isMobile?: boolean;
}

export interface UserAvatarProps {
  isMobile?: boolean;
  user?: {
    name: string;
    email: string;
    avatar?: string;
  };
}

export interface LiveIndicatorProps {
  isActive: boolean;
  isMobile?: boolean;
}

export interface MobileTopbarProps {
  pageTitle: string;
  onExport?: () => void;
  onMenuToggle?: () => void;
}
