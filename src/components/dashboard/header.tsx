"use client";

import { Menu } from "lucide-react";

interface DashboardHeaderProps {
  onMenuClick: () => void;
}

const DashboardHeader = ({ onMenuClick }: DashboardHeaderProps) => {
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center px-4">
      <button
        onClick={onMenuClick}
        className="w-10 h-10 flex items-center justify-center rounded-xl
        hover:bg-gray-100 transition-colors"
        aria-label="باز کردن منو"
      >
        <Menu size={24} className="text-[var(--color-secondary)]" />
      </button>

      <div className="flex-1" />

      <div className="w-9 h-9 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center font-semibold">
        M
      </div>
    </header>
  );
};

export default DashboardHeader;