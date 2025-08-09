
import React, { useState } from 'react';
import AdminSidebar from '../components/AdminSidebar';
import DashboardView from '../components/admin/DashboardView';
import SettingsManagement from '../components/admin/SettingsManagement';
import NewsManagement from '../components/admin/NewsManagement';
import PlansManagement from '../components/admin/PlansManagement';
import PaymentGatewayManagement from '../components/admin/PaymentGatewayManagement';
import IptvManagement from '../components/admin/IptvManagement';
import CustomSectionManagement from '../components/admin/CustomSectionManagement';
import PlatformUserManagement from '../components/admin/PlatformUserManagement';
import EmailSettingsManagement from '../components/admin/EmailSettingsManagement';
import { MenuIcon } from '../components/icons/AdminIcons';

const AdminPage: React.FC = () => {
    const [activeView, setActiveView] = useState('dashboard');
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const renderActiveView = () => {
    switch (activeView) {
      case 'dashboard':
        return <DashboardView />;
      case 'settings':
        return <SettingsManagement />;
      case 'customHome':
        return <CustomSectionManagement />;
      case 'news':
        return <NewsManagement />;
      case 'plans':
        return <PlansManagement />;
      case 'paymentGateway':
        return <PaymentGatewayManagement />;
      case 'emailSettings':
        return <EmailSettingsManagement />;
      case 'iptv':
        return <IptvManagement />;
      case 'users':
        return <PlatformUserManagement />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="flex min-h-screen bg-brand-dark text-gray-200">
      <AdminSidebar 
        setActiveView={setActiveView} 
        activeView={activeView}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        <button 
            className="md:hidden text-white p-2 mb-4 -ml-2" 
            onClick={() => setIsSidebarOpen(true)}
            aria-label="Abrir menu"
        >
            <MenuIcon className="h-6 w-6" />
        </button>
        {renderActiveView()}
      </main>
    </div>
  );
};

export default AdminPage;