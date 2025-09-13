import { ExportButton } from './ExportButton';
import { UserAvatar } from './UserAvatar';
import type { TopbarActionsProps } from '../../types/topbar';

export const TopbarActions = ({ isMobile = false, onExport }: TopbarActionsProps) => {
  return (
    <div className="flex items-center space-x-4">
      <ExportButton onExport={onExport} isMobile={isMobile} />
      <UserAvatar isMobile={isMobile} />
    </div>
  );
};
