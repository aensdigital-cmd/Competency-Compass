import type { ReactNode } from 'react';
import { SidebarProvider } from '@/components/ui/sidebar';
import Header from '@/components/layout/header';
import SidebarNav from '@/components/layout/sidebar-nav';

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
        <SidebarNav />
        <div className="flex-1 flex flex-col min-h-screen">
          <Header />
          <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
        </div>
    </SidebarProvider>
  );
}
