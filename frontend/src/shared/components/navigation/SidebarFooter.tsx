import type { SidebarFooterProps } from '../../types/navigation';

export const SidebarFooter = ({ isMobile = false, onLogout }: SidebarFooterProps) => {
  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    } else {
      // Default logout behavior - redirect to login
      window.location.href = '/login';
    }
  };

  return (
    <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-border">
      <button
        onClick={handleLogout}
        className="flex items-center space-x-3 px-3 py-2 rounded-md text-foreground hover:bg-accent transition-colors w-full"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
          />
        </svg>
        <span>Logout</span>
      </button>
    </div>
  );
};
