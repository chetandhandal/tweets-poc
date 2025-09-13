import type { SidebarNavigationProps } from '../../types/navigation';

export const SidebarNavigation = ({ items, isMobile = false }: SidebarNavigationProps) => {
  return (
    <nav className="space-y-1">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.id}
            href={item.href}
            className={`flex items-center space-x-3 px-3 py-2 rounded-md font-medium transition-colors ${
              item.isActive
                ? 'bg-accent text-accent-foreground'
                : 'text-foreground hover:bg-accent hover:text-accent-foreground'
            }`}
          >
            <Icon className="w-5 h-5" />
            <span>{item.label}</span>
          </a>
        );
      })}
    </nav>
  );
};
