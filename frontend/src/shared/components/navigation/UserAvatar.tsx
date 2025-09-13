import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { UserAvatarProps } from '../../types/topbar';

export const UserAvatar = ({ isMobile = false, user }: UserAvatarProps) => {
  if (isMobile) {
    return null; // Hide on mobile for now
  }

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <Avatar className="w-8 h-8">
      {user?.avatar ? (
        <AvatarImage src={user.avatar} alt={user.name} />
      ) : (
        <AvatarFallback className="bg-muted">
          {user ? getInitials(user.name) : 'U'}
        </AvatarFallback>
      )}
    </Avatar>
  );
};
