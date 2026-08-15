"use client";

import { useState } from "react";
import { format } from "date-fns-jalali";
import { faIR as faIRJalali } from "date-fns-jalali/locale/fa-IR";
import { useLocale, useTranslations } from "next-intl";
import BookingDatePicker from "@/components/booking/BookingDatePicker";
import TimeSlotPicker from "@/components/booking/TimeSlotPicker";

function formatSelectedDate(date: Date, locale: string) {
  if (locale === "fa") {
    return format(date, "d MMMM yyyy", { locale: faIRJalali });
  }

  return date.toLocaleDateString(locale);
}

export default function BookingPage() {
  const t = useTranslations("booking");
  const locale = useLocale();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  return (
    <main className="w-full bg-[#eef2f6] px-2 py-6 text-slate-800">
      <div className="mx-auto w-full max-w-[340px] space-y-4">
        <div className="rounded-[24px] bg-white px-4 py-4 text-center shadow-[0_10px_30px_rgba(7,68,109,0.08)] ring-1 ring-dark/20">
          <h1 className="text-lg font-extrabold text-secondary">{t("title")}</h1>
          <p className="mt-1 text-xs text-dark">{t("subtitle")}</p>
        </div>

        <BookingDatePicker
          selectedDate={selectedDate}
          onDateChange={setSelectedDate}
        />

        <TimeSlotPicker
          selectedTime={selectedTime}
          onTimeChange={setSelectedTime}
        />

        {selectedDate && selectedTime && (
          <div className="rounded-[18px] bg-primary/10 px-4 py-3 text-center ring-1 ring-primary/20">
            <p className="text-xs font-semibold text-secondary">
              {t("selectedSlot")}
            </p>
            <p className="mt-1 text-sm font-bold text-primary">
              {formatSelectedDate(selectedDate, locale)} — {selectedTime}
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
