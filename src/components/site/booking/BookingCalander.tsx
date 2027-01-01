import { firstBookableDay, formatDay, formatMonth, lastBookableDay, monthGrid, shiftMonth, timesFor } from "./bookingData";

type Props = {
  /* null until the page has loaded in the visitor's browser. */
  now: string | null;
  month: string | null;
  day: string | null;
  onMonth: (month: string) => void;
  onDay: (day: string) => void;
};

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export default function BookingCalendar({ now, month, day, onMonth, onDay }: Props) {
  if (!now) return <p className="flex min-h-80 items-center justify-center text-sm text-slate-600">Loading the calendar…</p>;

  const shown = month ?? firstBookableDay(now).slice(0, 7);
  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <MonthButton label="Previous month" path="m15 6-6 6 6 6" disabled={shown <= now.slice(0, 7)} onClick={() => onMonth(shiftMonth(shown, -1))} />
        <p aria-live="polite" className="text-lg font-bold text-accent">
          {formatMonth(shown)}
        </p>
        <MonthButton label="Next month" path="m9 6 6 6-6 6" disabled={shown >= lastBookableDay(now).slice(0, 7)} onClick={() => onMonth(shiftMonth(shown, 1))} />
      </div>
      <div aria-hidden="true" className="grid grid-cols-7 gap-1 text-center text-sm font-medium text-slate-600">
        {weekdays.map((name) => (
          <span key={name} className="py-1">
            {name}
          </span>
        ))}
      </div>
      <div role="group" aria-label={`Days in ${formatMonth(shown)}`} className="mt-1 grid grid-cols-7 gap-1">
        {monthGrid(shown).map((date, index) => {
          if (!date) return <span key={index} />;
          const selected = date === day;
          return (
            <button
              key={date}
              type="button"
              disabled={timesFor(date, now).length === 0}
              aria-pressed={selected}
              aria-label={formatDay(date)}
              onClick={() => onDay(date)}
              className={`mx-auto h-11 w-full max-w-11 rounded-xl text-sm transition-colors disabled:cursor-not-allowed disabled:font-normal disabled:text-slate-400 ${focusRing} ${
                selected ? "bg-accent font-bold text-white" : "font-semibold text-slate-900 enabled:hover:bg-accent/10"
              }`}
            >
              {Number(date.slice(8))}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function MonthButton({ label, path, disabled, onClick }: { label: string; path: string; disabled: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={`flex h-11 w-11 items-center justify-center rounded-lg text-slate-700 transition-colors enabled:hover:bg-slate-100 disabled:cursor-not-allowed disabled:text-slate-300 ${focusRing}`}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={path} />
      </svg>
    </button>
  );
}
