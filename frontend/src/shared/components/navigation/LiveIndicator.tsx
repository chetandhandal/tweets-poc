import type { LiveIndicatorProps } from '../../types/topbar';

export const LiveIndicator = ({ isActive, isMobile = false }: LiveIndicatorProps) => {
  if (!isActive) return null;

  return (
    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
      <span className={isMobile ? 'text-xs' : 'text-sm'}>Live Data</span>
    </div>
  );
};
