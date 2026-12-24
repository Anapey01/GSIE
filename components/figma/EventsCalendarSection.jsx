'use client';

import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const isoDate = (year, month, day) =>
  `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

const formatDate = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

export default function EventsCalendarSection({ events }) {
  // The page is prerendered at build time, so today's date is only known in the browser.
  const [today, setToday] = useState(null);
  const [view, setView] = useState(null);

  useEffect(() => {
    const now = new Date();
    setToday(isoDate(now.getFullYear(), now.getMonth(), now.getDate()));
    setView({ year: now.getFullYear(), month: now.getMonth() });
  }, []);

  const changeMonth = (step) =>
    setView(({ year, month }) => {
      const next = new Date(year, month + step, 1);
      return { year: next.getFullYear(), month: next.getMonth() };
    });

  const upcoming = today
    ? events.filter((event) => event.date >= today).sort((a, b) => a.date.localeCompare(b.date))
    : [];

  return (
    <section id="events" className="pb-16 lg:pb-20">
      <div className="container-page">
        <div className={`border-t border-slate-200 ${upcoming.length === 0 ? 'pt-7' : 'pt-10 lg:pt-14'}`}>
          {upcoming.length === 0 ? (
            <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
              <h2 className="headline text-2xl tracking-[-0.02em]">Events</h2>
              <p className="text-lg text-slate-600">No events are scheduled right now. New dates will be posted here.</p>
            </div>
          ) : (
            <>
              <h2 className="section-title">Events</h2>
              <div className="mt-10 grid items-start gap-12 lg:mt-14 lg:grid-cols-12 lg:gap-14">
                <ul className="border-t border-slate-200 lg:col-span-7">
                  {upcoming.map((event) => (
                    <li key={event.date + event.title} className="grid gap-2 border-b border-slate-200 py-7 sm:grid-cols-[11rem_1fr] sm:gap-6">
                      <p className="text-slate-600">{formatDate(event.date)}</p>
                      <div>
                        <h3 className="headline text-2xl leading-tight tracking-[-0.02em]">
                          {event.url ? (
                            <a href={event.url} className="link">
                              {event.title}
                            </a>
                          ) : (
                            event.title
                          )}
                        </h3>
                        <p className="mt-2 text-lg text-slate-600">{[event.time, event.venue].filter(Boolean).join(', ')}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="bg-slate-50 p-5 sm:p-7 lg:col-span-5">
                  <MonthGrid events={events} view={view} today={today} onChange={changeMonth} />
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

function MonthGrid({ events, view, today, onChange }) {
  const { year, month } = view;
  const leadingBlanks = (new Date(year, month, 1).getDay() + 6) % 7; // weeks start on Monday
  const dayCount = new Date(year, month + 1, 0).getDate();
  const label = new Date(year, month, 1).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });

  return (
    <>
      <div className="flex items-center justify-between">
        <h3 className="headline text-xl tracking-[-0.01em]" aria-live="polite">
          {label}
        </h3>
        <div className="flex gap-1 text-ghie-navy">
          <button type="button" aria-label="Previous month" onClick={() => onChange(-1)} className="p-2 transition-colors hover:bg-slate-200">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" aria-label="Next month" onClick={() => onChange(1)} className="p-2 transition-colors hover:bg-slate-200">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-7 gap-y-1 text-center">
        {WEEKDAYS.map((day) => (
          <span key={day} className="pb-2 text-sm text-slate-600">
            {day}
          </span>
        ))}
        {Array.from({ length: leadingBlanks }, (_, i) => (
          <span key={`blank-${i}`} />
        ))}
        {Array.from({ length: dayCount }, (_, i) => {
          const date = isoDate(year, month, i + 1);
          const event = events.find((item) => item.date === date);
          const isToday = date === today;
          return (
            <span
              key={date}
              title={event?.title}
              aria-current={isToday ? 'date' : undefined}
              className={`mx-auto flex h-10 w-10 items-center justify-center rounded-full ${
                isToday ? 'bg-ghie-navy font-semibold text-white' : 'text-slate-700'
              } ${event ? 'font-semibold ring-2 ring-ghie-cyan' : ''}`}
            >
              {i + 1}
            </span>
          );
        })}
      </div>
    </>
  );
}
