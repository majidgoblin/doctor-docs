"use client";

import DashboardHeader from "@/components/dashboard/header";
import DashboardSidebar from "@/components/dashboard/sidebar";
import { useState } from "react";

const DashboardPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-gray-50"
    >
      <DashboardHeader
        onMenuClick={() => setSidebarOpen(true)}
      />

      <DashboardSidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <section className="p-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h1 className="text-xl font-bold text-[var(--color-secondary)]">
            خانه
          </h1>

          <p className="mt-2 text-sm text-[var(--color-dark)]">
            به پنل مدیریت خوش آمدید.
          </p>
        </div>
      </section>
    </main>
  );
};

export default DashboardPage;