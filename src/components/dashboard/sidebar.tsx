  "use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale } from "next-intl";
import {
  Bell,
  CalendarPlus,
  ChevronDown,
  Home,
  MessageCircle,
  Users,
  X,
  CalendarDays,
} from "lucide-react";
import { useState } from "react";

interface DashboardSidebarProps {
  open: boolean;
  onClose: () => void;
}

const DashboardSidebar = ({
  open,
  onClose,
}: DashboardSidebarProps) => {
  const pathname = usePathname();
  const locale = useLocale();

  const [notificationOpen, setNotificationOpen] = useState(true);

  const dashboardPath = `/${locale}/dashboard`;
  const messagesPath = `/${locale}/dashboard/massages`;
  const createAppointmentPath = `/${locale}/dashboard/appointments/create`;
  const appointmentsPath = `/${locale}/dashboard/appointments`;
  const peoplePath = `/${locale}/dashboard/people`;

  const isActive = (path: string) => {
    return pathname === path;
  };

  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 right-0 z-50 h-full w-[290px]
          bg-white shadow-2xl
          transition-transform duration-300 ease-in-out
          ${open ? "translate-x-0" : "translate-x-full"}
        `}
      >
        {/* Header */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <span className="text-white font-bold text-lg">
                D
              </span>
            </div>

            <div>
              <p className="font-bold text-secondary">
                منو
              </p>

              <p className="text-xs text-dark">
                پنل مدیریت
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="
              w-9 h-9 rounded-lg
              flex items-center justify-center
              hover:bg-gray-100 transition
            "
          >
            <X size={21} />
          </button>
        </div>

        {/* Menu */}
        <nav className="p-4 space-y-2 overflow-y-auto h-[calc(100%-64px)]">
          {/* خانه */}
          <Link
            href={dashboardPath}
            onClick={onClose}
            className={`
              flex items-center gap-3 px-4 py-3 rounded-xl
              transition-all
              ${
                isActive(dashboardPath)
                  ? "bg-primary text-white"
                  : "text-secondary hover:bg-gray-100"
              }
            `}
          >
            <Home size={21} />

            <span className="font-medium">
              خانه
            </span>
          </Link>

          {/* پیام ها */}
          <Link
            href={messagesPath}
            onClick={onClose}
            className={`
              flex items-center gap-3 px-4 py-3 rounded-xl
              transition-all
              ${
                pathname.startsWith(messagesPath)
                  ? "bg-primary text-white"
                  : "text-secondary hover:bg-gray-100"
              }
            `}
          >
            <MessageCircle size={21} />

            <span className="font-medium">
              پیام ها
            </span>
          </Link>

          {/* ایجاد نوبت */}
          <Link
            href={createAppointmentPath}
            onClick={onClose}
            className={`
              flex items-center gap-3 px-4 py-3 rounded-xl
              transition
              ${
                isActive(createAppointmentPath)
                  ? "bg-primary text-white"
                  : "text-secondary hover:bg-gray-100"
              }
            `}
          >
            <CalendarPlus size={21} />

            <span className="font-medium">
              ایجاد نوبت
            </span>
          </Link>

          {/* مدیریت اعلان ها */}
          <div>
            <button
              onClick={() =>
                setNotificationOpen((prev) => !prev)
              }
              className="
                w-full flex items-center justify-between
                px-4 py-3 rounded-xl
                text-secondary
                hover:bg-gray-100 transition
              "
            >
              <div className="flex items-center gap-3">
                <Bell size={21} />

                <span className="font-medium">
                  مدیریت اعلان ها
                </span>
              </div>

              <ChevronDown
                size={18}
                className={`
                  transition-transform
                  ${notificationOpen ? "rotate-180" : ""}
                `}
              />
            </button>

            {notificationOpen && (
              <div className="mr-5 mt-1 border-r-2 border-gray-200 pr-3 space-y-1">
                {/* ایجاد نوبت */}
                <Link
                  href={createAppointmentPath}
                  onClick={onClose}
                  className={`
                    flex items-center gap-3 px-3 py-2.5
                    rounded-lg text-sm
                    transition
                    ${
                      isActive(createAppointmentPath)
                        ? "bg-gray-100 text-primary"
                        : "text-dark hover:bg-gray-100"
                    }
                  `}
                >
                  <CalendarPlus size={17} />

                  <span>
                    ایجاد نوبت
                  </span>
                </Link>

                {/* لیست نوبت ها */}
                <Link
                  href={appointmentsPath}
                  onClick={onClose}
                  className={`
                    flex items-center gap-3 px-3 py-2.5
                    rounded-lg text-sm
                    transition
                    ${
                      isActive(appointmentsPath)
                        ? "bg-gray-100 text-primary"
                        : "text-dark hover:bg-gray-100"
                    }
                  `}
                >
                  <CalendarDays size={17} />

                  <span>
                    لیست نوبت ها
                  </span>
                </Link>

                {/* مدیریت افراد */}
                <Link
                  href={peoplePath}
                  onClick={onClose}
                  className={`
                    flex items-center gap-3 px-3 py-2.5
                    rounded-lg text-sm
                    transition
                    ${
                      isActive(peoplePath)
                        ? "bg-gray-100 text-primary"
                        : "text-dark hover:bg-gray-100"
                    }
                  `}
                >
                  <Users size={17} />

                  <span>
                    مدیریت افراد
                  </span>
                </Link>
              </div>
            )}
          </div>
        </nav>
      </aside>
    </>
  );
};

export default DashboardSidebar;