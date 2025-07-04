import React, { ReactNode } from 'react';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';
import { Footer } from './Footer';
import { UserProfileWidget } from './UserProfileWidget';

interface DashboardLayoutProps {
  children: ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-4 md:p-6 lg:p-8 pt-20 md:ml-64">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
          <Footer className="mt-12" />
        </main>
      </div>
    </div>
  );
}