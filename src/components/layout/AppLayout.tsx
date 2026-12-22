import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { ToastContainer } from '../ui/ToastContainer';

export function AppLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-transparent text-[#edf2fb]">
      <Sidebar
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((v) => !v)}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <Topbar onOpenMobileMenu={() => setMobileOpen(true)} />
        <main className="flex-1 w-full max-w-[1520px] mx-auto px-4 sm:px-8 py-6 sm:py-8">
          <Outlet />
          <footer className="no-print mt-12 pt-5 border-t border-white/[0.06] text-center text-[10px] tracking-widest text-[#66758d]">
            ASTROLOGY PRO · CELESTIAL WORKSPACE · FRONTEND PROTOTYPE (ILLUSTRATIVE DATA ONLY)
          </footer>
        </main>
      </div>

      <ToastContainer />
    </div>
  );
}
