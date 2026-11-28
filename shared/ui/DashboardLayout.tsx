"use client";

import { ReactNode, useState } from "react";
import TopNav from "./TopNav";
import Sidebar from "./SideBar";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-dvh overflow-hidden bg-[#F8FAFC] text-slate-700 antialiased">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopNav onMenuClick={() => setSidebarOpen((current) => !current)} />
        <main className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto p-5">
          {children}
        </main>
      </div>
    </div>
  );
}
