import React from 'react';
import { AdminProvider, useAdmin } from './context/AdminContext';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { OverviewTab } from './components/dashboard/OverviewTab';
import { ResortsTab } from './components/resorts/ResortsTab';
import { HomestaysTab } from './components/homestays/HomestaysTab';
import { PackagesTab } from './components/packages/PackagesTab';
import { BookingsTab } from './components/bookings/BookingsTab';
import { CustomersTab } from './components/customers/CustomersTab';
import { ReviewsTab } from './components/reviews/ReviewsTab';
import { ReportsTab } from './components/reports/ReportsTab';
import { CMSContentTab } from './components/cms/CMSContentTab';
import { PromotionsTab } from './components/promotions/PromotionsTab';
import { SettingsTab } from './components/settings/SettingsTab';

const DashboardContent: React.FC = () => {
  const { activeTab } = useAdmin();
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = React.useState(false);

  const renderTab = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewTab />;
      case 'resorts':
        return <ResortsTab />;
      case 'homestays':
        return <HomestaysTab />;
      case 'packages':
        return <PackagesTab />;
      case 'bookings':
        return <BookingsTab />;
      case 'customers':
        return <CustomersTab />;
      case 'reviews':
        return <ReviewsTab />;
      case 'reports':
        return <ReportsTab />;
      case 'cms':
        return <CMSContentTab />;
      case 'promotions':
        return <PromotionsTab />;
      case 'settings':
        return <SettingsTab />;
      default:
        return <OverviewTab />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans antialiased">
      <Sidebar isOpen={isMobileSidebarOpen} onCloseMobile={() => setIsMobileSidebarOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0 min-h-screen lg:pl-64">
        <Header onToggleMobileSidebar={() => setIsMobileSidebarOpen(prev => !prev)} />
        <main className="flex-1 p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl mx-auto w-full">
          {renderTab()}
        </main>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <AdminProvider>
      <DashboardContent />
    </AdminProvider>
  );
}
