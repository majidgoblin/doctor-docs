"use client";

type AttendanceHoursProps = {
  selectedDays: Date[];
  dayHours: Record<string, { startTime: string; endTime: string }>;
  visitDuration: number;
  onDayHoursChange: (date: Date, field: "startTime" | "endTime", value: string) => void;
  onVisitDurationChange: (value: number) => void;
  onSave: () => void;
  disabled: boolean;
  labels: {
    title: string;
    description: string;
    from: string;
    to: string;
    save: string;
    disabled: string;
    visitDuration: string;
    minutes: string;
    day: (date: Date) => string;
  };
};

export default function AttendanceHours({
  selectedDays,
  dayHours,
  visitDuration,
  onDayHoursChange,
  onVisitDurationChange,
  onSave,
  disabled,
  labels,
}: AttendanceHoursProps) {
  return (
    <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
      <h2 className="text-base font-bold text-secondary">{labels.title}</h2>
      <p className="mt-1 text-xs text-dark">{labels.description}</p>
      <div className="mt-3 max-h-72 space-y-3 overflow-y-auto pe-1">
        {selectedDays.map((date) => {
          const hours = dayHours[dateKey(date)] ?? { startTime: "09:00", endTime: "17:00" };
          return (
            <div key={dateKey(date)} className="rounded-xl bg-slate-50 p-3">
              <p className="mb-2 text-xs font-bold text-secondary">{labels.day(date)}</p>
              <TimeRange
                startTime={hours.startTime}
                endTime={hours.endTime}
                onChange={(field, value) => onDayHoursChange(date, field, value)}
                labels={labels}
              />
            </div>
          );
        })}
      </div>

      <label className="mt-4 block text-sm font-medium text-secondary">
        {labels.visitDuration}
        <select
          value={visitDuration}
          onChange={(event) => onVisitDurationChange(Number(event.target.value))}
          className="mt-1 h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
        >
          {[15, 30, 45, 60].map((minutes) => (
            <option key={minutes} value={minutes}>
              {minutes} {labels.minutes}
            </option>
          ))}
        </select>
      </label>
      <button
        type="button"
        onClick={onSave}
        disabled={disabled}
        className="mt-4 h-11 w-full rounded-xl bg-primary px-4 text-sm font-semibold text-white transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:bg-slate-300"
      >
        {disabled ? labels.disabled : labels.save}
      </button>
    </section>
  );
}

function TimeRange({
  startTime,
  endTime,
  onChange,
  labels,
}: {
  startTime: string;
  endTime: string;
  onChange: (field: "startTime" | "endTime", value: string) => void;
  labels: AttendanceHoursProps["labels"];
}) {
  return (
    <div className="mt-3 grid grid-cols-2 gap-3">
      <label className="text-sm font-medium text-secondary">
        {labels.from}
        <input
          type="text"
          inputMode="numeric"
          placeholder="09:00"
          maxLength={5}
          value={startTime}
          onChange={(event) => onChange("startTime", formatTimeInput(event.target.value))}
          onBlur={(event) => onChange("startTime", normalizeTimeInput(event.target.value))}
          className="mt-1 h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-left text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
        />
      </label>
      <label className="text-sm font-medium text-secondary">
        {labels.to}
        <input
          type="text"
          inputMode="numeric"
          placeholder="17:00"
          maxLength={5}
          value={endTime}
          onChange={(event) => onChange("endTime", formatTimeInput(event.target.value))}
          onBlur={(event) => onChange("endTime", normalizeTimeInput(event.target.value))}
          className="mt-1 h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-left text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
        />
      </label>
    </div>
  );
}

const dateKey = (date: Date) =>
  `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;

function formatTimeInput(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  return digits.length > 2 ? `${digits.slice(0, 2)}:${digits.slice(2)}` : digits;
}

function normalizeTimeInput(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length <= 2) {
    return `${digits.padStart(2, "0")}:00`;
  }
  if (digits.length === 3) {
    return `0${digits.slice(0, 1)}:${digits.slice(1)}`;
  }
  return `${digits.slice(0, 2)}:${digits.slice(2)}`;
}
