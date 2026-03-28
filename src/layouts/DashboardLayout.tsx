import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import BottomNav from '../components/BottomNav';
import InstallBanner from '../components/InstallBanner';

const DashboardLayout: React.FC = () => {
  return (
    <div className="flex min-h-screen bg-white max-w-full overflow-x-hidden relative">
      <InstallBanner />
      {/* Sidebar hidden on mobile/tablet, show on lg+ */}
      <div className="hidden lg:block border-r border-slate-100 shrink-0">
        <Sidebar />
      </div>
      
      <div className="flex-1 flex flex-col min-h-screen pb-safe lg:pb-0 max-w-full overflow-x-hidden">
        <Navbar />
        <main className="flex-1 px-3 sm:px-4 md:px-8 lg:px-12 py-4 md:py-8 bg-white max-w-7xl mx-auto w-full overflow-x-hidden">
          <Outlet />
        </main>
        <BottomNav />
      </div>
    </div>
  );
};

export default DashboardLayout;
