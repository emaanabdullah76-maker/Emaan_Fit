import React, { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, getLocalDateString } from '../db/db';
import { useAppLanguage } from '../utils/useAppLanguage';
import { translateMuscleLabel } from '../data/exerciseAnatomyTranslations';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const CalendarPage: React.FC = () => {
  const { lang, t, dir } = useAppLanguage();
  const sessions = useLiveQuery(() => db.workoutSessions.toArray());
  const exercises = useLiveQuery(() => db.exercises.toArray());
  const settings = useLiveQuery(() => db.settings.toArray());
  const currentSettings = settings?.[0];
  const monthlyGoal = currentSettings?.monthlyAttendanceGoal || 15;

  const todayStr = getLocalDateString();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDateStr, setSelectedDateStr] = useState<string>(todayStr);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthName = t.calendar.months[month] || '';
  const monthTitle = `${monthName} ${year}`;

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));
  const jumpToToday = () => {
    const now = new Date();
    setCurrentDate(now);
    setSelectedDateStr(getLocalDateString(now));
  };

  const isViewingCurrentMonth =
    year === new Date().getFullYear() && month === new Date().getMonth();

  // Compute days in month (handles leap years and month boundaries)
  const firstDayIndex = new Date(year, month, 1).getDay();
  const adjustedFirstDay = (firstDayIndex + 6) % 7; // Mon=0 .. Sun=6
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const currentYearMonth = `${year}-${String(month + 1).padStart(2, '0')}`;
  const completedSessionsThisMonth =
    sessions?.filter(
      (s) => s.workoutDate.startsWith(currentYearMonth) && s.status === 'completed'
    ) || [];
  const attendedDatesSet = new Set(completedSessionsThisMonth.map((s) => s.workoutDate));
  const uniqueDaysAttended = attendedDatesSet.size;
  const progressPct = Math.min(100, Math.round((uniqueDaysAttended / monthlyGoal) * 100));
  const remainingDays = Math.max(0, monthlyGoal - uniqueDaysAttended);

  // Selected date workouts (completed only)
  const selectedDayWorkouts = (sessions || [])
    .filter((s) => s.workoutDate === selectedDateStr && s.status === 'completed')
    .sort((a, b) => (a.startTime || '').localeCompare(b.startTime || ''));

  return (
    <main dir={dir} className="flex-1 px-4 pt-4 pb-24 flex flex-col gap-4 max-w-md mx-auto w-full">
      {/* Header with Month Switcher */}
      <header className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <h1 className="font-headline text-2xl font-bold text-slate-900 tracking-tight">
            {t.calendar.title}
          </h1>
          {!isViewingCurrentMonth && (
            <button
              type="button"
              onClick={jumpToToday}
              className="h-7 px-2.5 rounded-lg bg-emerald-50 text-emerald-800 text-xs font-semibold hover:bg-emerald-100"
            >
              {t.calendar.today}
            </button>
          )}
        </div>
        <div className="h-9 inline-flex items-center gap-1 bg-white rounded-xl px-2 ring-1 ring-slate-200 shadow-xs">
          <button
            type="button"
            onClick={prevMonth}
            aria-label={t.common.previous}
            className="p-1 text-slate-900 hover:text-emerald-700"
          >
            <ChevronLeft className={`w-4 h-4 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
          </button>
          <span className="font-label text-xs font-semibold text-slate-900 px-1 whitespace-nowrap">
            {monthTitle}
          </span>
          <button
            type="button"
            onClick={nextMonth}
            aria-label={t.active.nextExercise}
            className="p-1 text-slate-900 hover:text-emerald-700"
          >
            <ChevronRight className={`w-4 h-4 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </header>

      {/* Progress Strip */}
      <section className="bg-white rounded-2xl p-4 shadow-[0_1px_6px_rgba(0,0,0,0.03)] ring-1 ring-slate-200 flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="font-title text-sm font-bold text-slate-900 tabular-nums">
            {uniqueDaysAttended} / {monthlyGoal} {t.common.days} {t.calendar.attended} ({remainingDays} {t.dashboard.daysLeft})
          </span>
          <span className="font-label text-xs font-bold text-emerald-700 tabular-nums">
            {progressPct}%
          </span>
        </div>
        <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full rounded-full bg-emerald-600 transition-all duration-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </section>

      {/* Monthly Calendar Grid */}
      <section className="bg-white rounded-2xl p-4 shadow-[0_2px_10px_rgba(0,0,0,0.04)] ring-1 ring-slate-200 flex flex-col gap-3">
        <div className="grid grid-cols-7 gap-1 text-center text-slate-500 font-label text-[11px] font-semibold">
          {t.calendar.daysOfWeek.map((dayLabel, idx) => (
            <span key={idx} className="truncate">
              {dayLabel.replace(/^ال/, '')}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1.5 text-center tabular-nums">
          {Array.from({ length: adjustedFirstDay }).map((_, i) => (
            <span key={`empty-${i}`} />
          ))}

          {Array.from({ length: daysInMonth }).map((_, i) => {
            const dayNum = i + 1;
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
            const isAttended = attendedDatesSet.has(dateStr);
            const isSelected = selectedDateStr === dateStr;
            const isToday = todayStr === dateStr;

            return (
              <button
                key={dateStr}
                type="button"
                onClick={() => setSelectedDateStr(dateStr)}
                aria-label={`${dateStr}${isAttended ? `, ${t.calendar.attended}` : ''}${isToday ? `, ${t.calendar.today}` : ''}`}
                className={`h-10 rounded-xl flex flex-col items-center justify-center transition-all ${
                  isSelected
                    ? 'ring-2 ring-slate-900 font-bold'
                    : isToday
                    ? 'ring-2 ring-emerald-500 font-semibold'
                    : ''
                } ${
                  isAttended
                    ? 'bg-emerald-50 text-emerald-900 font-semibold'
                    : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span className="font-label text-xs">{dayNum}</span>
                {isAttended && <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-0.5" />}
              </button>
            );
          })}
        </div>
      </section>

      {/* Selected Day Detail Card */}
      <section className="bg-white rounded-2xl p-4 shadow-[0_2px_10px_rgba(0,0,0,0.04)] ring-1 ring-slate-200 flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <span className="font-label text-xs font-semibold text-emerald-700 tabular-nums">
            {selectedDateStr}
            {selectedDateStr === todayStr ? ` · ${t.calendar.today}` : ''}
          </span>
          <span className="font-label text-xs text-slate-500">
            {selectedDayWorkouts.length > 0
              ? `${selectedDayWorkouts.length} ${t.dashboard.sessions}`
              : t.calendar.restDay}
          </span>
        </div>

        {selectedDayWorkouts.length === 0 ? (
          <p className="font-body text-xs text-slate-500 py-1">
            {t.calendar.noWorkoutsOnDate}
          </p>
        ) : (
          selectedDayWorkouts.map((w) => {
            const dayExs = (exercises || [])
              .filter((ex) => ex.workoutId === w.id)
              .sort((a, b) => a.order - b.order);
            return (
              <div key={w.id} className="flex flex-col gap-1 pt-2 border-t border-slate-100">
                <h2 className="font-title text-sm font-bold text-slate-900">
                  {w.muscleGroups.map((m) => translateMuscleLabel(lang, m)).join(', ')}
                </h2>
                <span className="font-body text-xs text-slate-500 tabular-nums">
                  {w.startTime}–{w.endTime || '00:00'} · {w.durationMinutes} {t.common.mins} · {dayExs.length}{' '}
                  {t.common.details}
                </span>
                {dayExs.length > 0 && (
                  <p className="text-xs text-slate-600">
                    {dayExs.map((e) => e.exerciseName).join(', ')}
                  </p>
                )}
                {w.notes && <p className="text-xs text-slate-500 italic">{w.notes}</p>}
              </div>
            );
          })
        )}
      </section>
    </main>
  );
};
