"use client";

import { DayPicker } from "react-day-picker";
import { arSA, enUS } from "date-fns/locale";
import { faIR, DayPicker as PersianDayPicker } from "@daypicker/persian";
import { useLocale, useTranslations } from "next-intl";
import type { ClassNames } from "react-day-picker";
import "react-day-picker/style.css";

type AttendanceCalendarProps = {
  selectedDays: Date[];
  onDaysChange: (days: Date[]) => void;
};

const classNames: Partial<ClassNames> = {
  root: "rdp-root !w-full",
  months: "!relative !block !w-full",
  month: "!relative !block !w-full",
  month_caption: "!flex !h-10 !w-full !items-center !justify-center",
  caption_label: "!m-0 !whitespace-nowrap !text-center !text-sm !font-bold text-secondary",
  nav: "!pointer-events-none !absolute !inset-x-0 !top-0 !z-20 !m-0 !flex !h-10 !w-full !justify-between",
  button_previous:
    "!pointer-events-auto !absolute !left-0 !top-0 !m-0 !flex !h-10 !w-10 !items-center !justify-center !rounded-full text-primary hover:!bg-primary/10",
  button_next:
    "!pointer-events-auto !absolute !right-0 !top-0 !m-0 !flex !h-10 !w-10 !items-center !justify-center !rounded-full text-primary hover:!bg-primary/10",
  month_grid: "!mx-0 !w-full !table-fixed !border-collapse",
  weekdays: "!w-full",
  weekday: "!w-[14.2857%] !p-0 text-center text-xs font-semibold text-dark",
  week: "!w-full",
  day: "!w-[14.2857%] !p-0 text-center",
  day_button:
    "mx-auto h-9 w-9 rounded-full text-sm font-medium text-slate-700 transition-colors hover:bg-primary/10",
  selected: "[&>button]:bg-dark [&>button]:text-white",
  today: "[&>button]:ring-1 [&>button]:ring-primary/40",
  disabled: "[&>button]:cursor-not-allowed [&>button]:text-slate-300",
  outside: "[&>button]:text-slate-300",
};

export default function AttendanceCalendar({
  selectedDays,
  onDaysChange,
}: AttendanceCalendarProps) {
  const locale = useLocale();
  const t = useTranslations("bookingManagement");
  const isPersian = locale === "fa";
  const isRtl = locale === "fa" || locale === "ar";
  const calendarProps = {
    mode: "multiple" as const,
    selected: selectedDays,
    onSelect: (days: Date[] | undefined) => onDaysChange(days ?? []),
    disabled: { before: new Date() },
    showOutsideDays: true,
    classNames,
  };

  return (
    <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
      <div className="mb-3">
        <h2 className="text-base font-bold text-secondary">{t("calendarTitle")}</h2>
        <p className="mt-1 text-xs text-dark">{t("calendarDescription")}</p>
      </div>
      <div
        className={`relative w-full ${isRtl ? "direction-rtl" : "direction-ltr"}`}
      >
        {isPersian ? (
          <PersianDayPicker {...calendarProps} locale={faIR} />
        ) : (
          <DayPicker
            {...calendarProps}
            locale={locale === "ar" ? arSA : enUS}
            dir={isRtl ? "rtl" : "ltr"}
          />
        )}
      </div>
      <style jsx>{`
        .direction-rtl {
          direction: rtl;
        }

        .direction-ltr {
          direction: ltr;
        }

        .direction-rtl :global(.rdp-button_previous svg),
        .direction-rtl :global(.rdp-button_next svg) {
          transform: rotate(180deg);
        }
      `}</style>
    </section>
  );
}
