"use client";

import { useTranslations } from "next-intl";

type TimeSlotPickerProps = {
  selectedTime: string | null;
  onTimeChange: (time: string) => void;
  startHour?: number;
  endHour?: number;
  intervalMinutes?: number;
};

function generateTimeSlots(
  startHour: number,
  endHour: number,
  intervalMinutes: number
): string[] {
  const slots: string[] = [];
  let totalMinutes = startHour * 60;
  const endMinutes = endHour * 60;

  while (totalMinutes < endMinutes) {
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    slots.push(
      `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`
    );
    totalMinutes += intervalMinutes;
  }

  return slots;
}

export default function TimeSlotPicker({
  selectedTime,
  onTimeChange,
  startHour = 9,
  endHour = 18,
  intervalMinutes = 15,
}: TimeSlotPickerProps) {
  const t = useTranslations("booking");
  const timeSlots = generateTimeSlots(startHour, endHour, intervalMinutes);

  return (
    <section className="rounded-[18px] bg-white p-4 shadow-[0_8px_22px_rgba(7,68,109,0.06)] ring-1 ring-dark/10">
      <h2 className="mb-3 text-sm font-bold text-secondary">
        {t("selectTime")}
      </h2>
      <ul className="grid max-h-[240px] grid-cols-3 gap-2 overflow-y-auto pe-1">
        {timeSlots.map((slot) => {
          const isSelected = selectedTime === slot;

          return (
            <li key={slot}>
              <button
                type="button"
                onClick={() => onTimeChange(slot)}
                aria-pressed={isSelected}
                className={`w-full rounded-[12px] border px-2 py-2 text-xs font-semibold transition-all ${
                  isSelected
                    ? "border-primary bg-primary text-white shadow-[0_6px_16px_rgba(0,119,182,0.25)]"
                    : "border-dark/15 bg-slate-50 text-slate-700 hover:border-primary/40 hover:bg-primary/5"
                }`}
              >
                {slot}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
