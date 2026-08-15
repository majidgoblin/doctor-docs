"use client";

import { useEffect, useState } from "react";
import { DayPicker as GregorianDayPicker } from "react-day-picker";
import {
  DayPicker as PersianDayPicker,
  faIR,
} from "@daypicker/persian";
import { arSA, enUS } from "date-fns/locale";
import { useLocale, useTranslations } from "next-intl";
import type { ClassNames } from "react-day-picker";
import "react-day-picker/style.css";

type BookingDatePickerProps = {
  selectedDate: Date | undefined;
  onDateChange: (date: Date | undefined) => void;
};

const gregorianLocaleMap = {
  fa: enUS,
  ar: arSA,
  en: enUS,
} as const;

const dayPickerClassNames: Partial<ClassNames> = {
  root: "rdp-root !w-full",

  months: "!relative !w-full !block",

  month: "booking-calendar-month !relative !w-full !block",

  /*
   * عنوان ماه دقیقاً وسط
   */
  month_caption:
    "!flex !h-8 !w-full !items-center !justify-center",

  caption_label:
    "!m-0 !whitespace-nowrap !text-center text-sm font-bold text-secondary",

  /*
   * Navigation کل عرض را می‌گیرد.
   */
  nav:
    "!pointer-events-none !absolute !left-0 !right-0 !top-0 !z-20 !m-0 !h-8 !w-full",

  /*
   * Previous همیشه سمت چپ
   */
  button_previous:
    "!pointer-events-auto !absolute !left-0 !top-0 !m-0 !flex !h-8 !w-8 !items-center !justify-center !rounded-full text-primary hover:bg-primary/10",

  /*
   * Next همیشه سمت راست
   */
  button_next:
    "!pointer-events-auto !absolute !right-0 !top-0 !m-0 !flex !h-8 !w-8 !items-center !justify-center !rounded-full text-primary hover:bg-primary/10",

  /*
   * جدول کل عرض
   */
  month_grid:
    "!mx-0 !w-full !table-fixed !border-collapse",

  weekdays:
    "!w-full text-xs font-semibold text-dark",

  weekday:
    "!h-8 !w-[14.2857%] !p-0 text-center font-semibold",

  week:
    "!mt-0.5 !w-full",

  day:
    "!h-9 !w-[14.2857%] !p-0 text-center text-sm",

  day_button:
    "mx-auto h-8 w-8 rounded-full font-medium text-slate-700 transition-colors hover:bg-primary/10",

  selected:
    "[&>button]:bg-primary [&>button]:text-white [&>button]:hover:bg-primary",

  today:
    "[&>button]:ring-1 [&>button]:ring-primary/40",

  disabled:
    "[&>button]:cursor-not-allowed [&>button]:text-slate-300",

  outside:
    "[&>button]:text-slate-300",
};

export default function BookingDatePicker({
  selectedDate,
  onDateChange,
}: BookingDatePickerProps) {
  const locale = useLocale();
  const t = useTranslations("booking");

  const isRTL = locale === "fa" || locale === "ar";

  /*
   * جلوگیری از Hydration mismatch
   */
  const [today, setToday] = useState<Date | undefined>(undefined);

  useEffect(() => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    setToday(date);
  }, []);

  const sharedProps = {
    mode: "single" as const,
    selected: selectedDate,
    onSelect: onDateChange,

    ...(today
      ? {
          disabled: {
            before: today,
          },
        }
      : {}),

    showOutsideDays: true,

    classNames: dayPickerClassNames,
  };

  return (
    <section className="w-full rounded-[18px] bg-white p-4 shadow-[0_8px_22px_rgba(7,68,109,0.06)] ring-1 ring-dark/10">
      <h2 className="mb-3 text-sm font-bold text-secondary">
        {t("selectDate")}
      </h2>

      <div
        className={[
          "booking-calendar relative w-full",

          /*
           * مهم:
           * جهت خود wrapper بر اساس زبان
           */
          isRTL ? "direction-rtl" : "direction-ltr",

          /*
           * عرض
           */
          "[&_.rdp-root]:!w-full",
          "[&_.rdp-months]:!relative",
          "[&_.rdp-months]:!w-full",
          "[&_.rdp-month]:!relative",
          "[&_.rdp-month]:!w-full",

          /*
           * Navigation
           */
          "[&_.rdp-nav]:!absolute",
          "[&_.rdp-nav]:!left-0",
          "[&_.rdp-nav]:!right-0",
          "[&_.rdp-nav]:!top-0",
          "[&_.rdp-nav]:!z-20",
          "[&_.rdp-nav]:!m-0",
          "[&_.rdp-nav]:!h-8",
          "[&_.rdp-nav]:!w-full",
          "[&_.rdp-nav]:!pointer-events-none",

          /*
           * Previous = چپ
           */
          "[&_.rdp-button_previous]:!pointer-events-auto",
          "[&_.rdp-button_previous]:!absolute",
          "[&_.rdp-button_previous]:!left-0",
          "[&_.rdp-button_previous]:!top-0",
          "[&_.rdp-button_previous]:!m-0",
          "[&_.rdp-button_previous]:!h-8",
          "[&_.rdp-button_previous]:!w-8",

          /*
           * Next = راست
           */
          "[&_.rdp-button_next]:!pointer-events-auto",
          "[&_.rdp-button_next]:!absolute",
          "[&_.rdp-button_next]:!right-0",
          "[&_.rdp-button_next]:!top-0",
          "[&_.rdp-button_next]:!m-0",
          "[&_.rdp-button_next]:!h-8",
          "[&_.rdp-button_next]:!w-8",

          /*
           * جدول
           */
          "[&_.rdp-month_grid]:!mx-0",
          "[&_.rdp-month_grid]:!w-full",
          "[&_.rdp-month_grid]:!table-fixed",
        ].join(" ")}
      >
        {locale === "fa" ? (
          /*
           * عمداً dir را روی PersianDayPicker نمی‌گذاریم.
           * wrapper جهت را کنترل می‌کند.
           */
          <PersianDayPicker
            {...sharedProps}
            locale={faIR}
          />
        ) : (
          <GregorianDayPicker
            {...sharedProps}
            locale={
              gregorianLocaleMap[
                locale as keyof typeof gregorianLocaleMap
              ] ?? gregorianLocaleMap.en
            }
            dir={locale === "ar" ? "rtl" : "ltr"}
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

        /*
         * در فارسی/عربی:
         *
         * چون PersianDayPicker بدون dir داخلی رندر شده،
         * Chevronها دیگر توسط dir به شکل ناخواسته برعکس نمی‌شوند.
         *
         * Previous باید ← باشد.
         * Next باید → باشد.
         */

        .direction-rtl :global(.rdp-button_previous svg) {
          transform: rotate(180deg);
        }

        .direction-rtl :global(.rdp-button_next svg) {
          transform: rotate(180deg);
        }
      `}</style>
    </section>
  );
}