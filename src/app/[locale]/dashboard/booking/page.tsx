"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { X } from "lucide-react";
import AttendanceCalendar from "@/components/dashboard/booking/AttendanceCalendar";
import AttendanceHours from "@/components/dashboard/booking/AttendanceHours";

type AttendanceSchedule = {
  id: string;
  date: Date;
  startTime: string;
  endTime: string;
  slots: string[];
};

type TimeRange = { startTime: string; endTime: string };

const defaultHours: TimeRange = { startTime: "09:00", endTime: "17:00" };

const dateKey = (date: Date) =>
  `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;

export default function BookingManagementPage() {
  const locale = useLocale();
  const t = useTranslations("bookingManagement");
  const [selectedDays, setSelectedDays] = useState<Date[]>([]);
  const [dayHours, setDayHours] = useState<Record<string, TimeRange>>({});
  const [visitDuration, setVisitDuration] = useState(15);
  const [schedules, setSchedules] = useState<AttendanceSchedule[]>([]);
  const isRtl = locale === "fa" || locale === "ar";

  const handleDaysChange = (days: Date[]) => {
    setSelectedDays(days);
    setDayHours((current) => {
      const next = { ...current };
      days.forEach((day) => {
        next[dateKey(day)] ??= { ...defaultHours };
      });
      return next;
    });
  };

  const getHoursForDay = (date: Date) =>
    dayHours[dateKey(date)] ?? defaultHours;

  const timeToMinutes = (value: string) => {
    const [hours, minutes] = value.split(":").map(Number);
    return hours * 60 + minutes;
  };

  const createSlots = (startTime: string, endTime: string) => {
    const start = timeToMinutes(startTime);
    const end = timeToMinutes(endTime);
    const slots: string[] = [];
    for (let time = start; time + visitDuration <= end; time += visitDuration) {
      slots.push(
        `${String(Math.floor(time / 60)).padStart(2, "0")}:${String(time % 60).padStart(2, "0")}`,
      );
    }
    return slots;
  };

  const saveSchedule = () => {
    if (
      selectedDays.length === 0 ||
      selectedDays.some((date) => {
        const hours = getHoursForDay(date);
        return hours.startTime >= hours.endTime;
      })
    ) return;

    setSchedules((current) => {
      const next = [...current];
      selectedDays.forEach((date) => {
        const existingIndex = next.findIndex(
          (item) => dateKey(item.date) === dateKey(date),
        );
        const hours = getHoursForDay(date);
        const schedule = {
          id: dateKey(date),
          date,
          startTime: hours.startTime,
          endTime: hours.endTime,
          slots: createSlots(hours.startTime, hours.endTime),
        };

        if (existingIndex >= 0) next[existingIndex] = schedule;
        else next.push(schedule);
      });
      return next.sort(
        (left, right) => left.date.getTime() - right.date.getTime(),
      );
    });
    setSelectedDays([]);
  };

  const removeSchedule = (id: string) => {
    setSchedules((current) => current.filter((item) => item.id !== id));
  };

  const formatDate = (date: Date) =>
    new Intl.DateTimeFormat(locale, {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(date);

  const hasInvalidTime = selectedDays.some((date) => {
    const hours = getHoursForDay(date);
    return hours.startTime >= hours.endTime;
  });
  const labels = {
    title: t("hoursTitle"),
    description: t("hoursDescription"),
    from: t("from"),
    to: t("to"),
    save: t("saveSchedule"),
    disabled: t("selectDayFirst"),
    visitDuration: t("visitDuration"),
    minutes: t("minutes"),
    day: (date: Date) => formatDate(date),
  };

  return (
    <main
      dir={isRtl ? "rtl" : "ltr"}
      className="min-h-screen bg-gray-50 px-4 pb-8 pt-5"
    >
      <div className="mx-auto w-full max-w-3xl">
        <header className="mb-5">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            {t("eyebrow")}
          </p>
          <h1 className="mt-2 text-2xl font-bold text-secondary">
            {t("title")}
          </h1>
          <p className="mt-2 text-sm text-dark">{t("description")}</p>
        </header>

        <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
          <AttendanceCalendar
            selectedDays={selectedDays}
            onDaysChange={handleDaysChange}
          />
          <div className="space-y-4">
            <AttendanceHours
              selectedDays={selectedDays}
              dayHours={dayHours}
              visitDuration={visitDuration}
              onDayHoursChange={(date, field, value) =>
                setDayHours((current) => ({
                  ...current,
                  [dateKey(date)]: {
                              ...(current[dateKey(date)] ?? defaultHours),
                    [field]: value,
                  },
                }))
              }
              onVisitDurationChange={setVisitDuration}
              onSave={saveSchedule}
              disabled={selectedDays.length === 0 || hasInvalidTime}
              labels={labels}
            />
            {hasInvalidTime && (
              <p className="rounded-xl bg-red-50 px-3 py-2 text-xs text-red-700">
                {t("invalidTime")}
              </p>
            )}
          </div>
        </div>

        <section className="mt-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-base font-bold text-secondary">
              {t("scheduleTitle")}
            </h2>
            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              {schedules.length} {t("days")}
            </span>
          </div>
          {schedules.length === 0 ? (
            <p className="mt-4 rounded-xl bg-slate-50 px-3 py-4 text-center text-sm text-dark">
              {t("empty")}
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-slate-100">
              {schedules.map((schedule) => (
                <li
                  key={schedule.id}
                  className="flex items-center justify-between gap-3 py-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-secondary">
                      {formatDate(schedule.date)}
                    </p>
                    <p className="mt-1 text-xs text-dark">
                      {schedule.startTime} - {schedule.endTime}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-primary">
                      {t("slotCount", {
                        count: schedule.slots.length,
                        start: schedule.startTime,
                        end: schedule.endTime,
                      })}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeSchedule(schedule.id)}
                    aria-label={t("remove")}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-dark transition hover:bg-red-50 hover:text-red-600"
                  >
                    <X size={18} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}
