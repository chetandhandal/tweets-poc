import type { TopbarTitleProps } from '../../types/topbar';

export const TopbarTitle = ({ title, showLiveIndicator = false, isMobile = false }: TopbarTitleProps) => {
  return (
    <div>
      <h1 className={`font-semibold ${isMobile ? 'text-xl' : 'text-2xl'}`}>
        {title}
      </h1>
      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
        {showLiveIndicator && (
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span>Live Data</span>
          </div>
        )}
      </div>
    </div>
  );
};
