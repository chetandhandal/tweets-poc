import { SidebarProvider, useSidebarContext } from '@/shared/contexts/SidebarContext';
import { Sidebar } from '@/shared/components/navigation/Sidebar';
import { Topbar } from '@/shared/components/navigation/Topbar';
import ProtectedRoute from '@/modules/auth/components/ProtectedRoute';
import { Outlet } from 'react-router';

const DashboardLayoutContent = () => {
  const { state } = useSidebarContext();

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        {/* Sidebar */}
        <Sidebar />

      {/* Main Content */}
      <div className={`transition-all duration-300 ${
        state.isDesktop ? 'ml-64' : 'ml-0'
      }`}>
        {/* Topbar - show on all screen sizes */}
        <Topbar pageTitle="Tweets Dashboard" />
        
        {/* Page Content */}
        <main className="p-6">
          <Outlet />
        </main>
      </div>
      </div>
    </ProtectedRoute>
  );
};

export const DashboardLayout = () => {
  return (
    <SidebarProvider>
      <DashboardLayoutContent />
    </SidebarProvider>
  );
};