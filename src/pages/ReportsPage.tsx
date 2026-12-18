import React, { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, getLocalDateString } from '../db/db';
import { ChevronLeft, Download } from 'lucide-react';
import { generatePDFReport } from '../utils/pdfExport';
import { useFeedback } from '../context/FeedbackContext';
import { useAppLanguage } from '../utils/useAppLanguage';
import { translateMuscleLabel } from '../data/exerciseAnatomyTranslations';
import type { SubRouteType } from '../types/fitness';

interface ReportsPageProps {
  onNavigateSub: (sub: SubRouteType) => void;
}

export const ReportsPage: React.FC<ReportsPageProps> = ({ onNavigateSub }) => {
  const { runOperation, notifyError } = useFeedback();
  const { lang, t, dir } = useAppLanguage();
  const settings = useLiveQuery(() => db.settings.toArray());
  const sessions = useLiveQuery(() => db.workoutSessions.toArray());
  const weights = useLiveQuery(() => db.bodyWeightMeasurements.toArray());
  const meals = useLiveQuery(() => db.nutritionMeals.toArray());

  const currentSettings = settings?.[0];
  const monthlyGoal = currentSettings?.monthlyAttendanceGoal || 15;

  const [period, setPeriod] = useState<'current' | 'previous' | 'custom'>('current');
  const [isExporting, setIsExporting] = useState(false);

  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();

  const currentStart = getLocalDateString(new Date(year, month, 1));
  const currentEnd = getLocalDateString(new Date(year, month + 1, 0));

  const prevStart = getLocalDateString(new Date(year, month - 1, 1));
  const prevEnd = getLocalDateString(new Date(year, month, 0));

  const [customStart, setCustomStart] = useState(currentStart);
  const [customEnd, setCustomEnd] = useState(currentEnd);

  const targetStart =
    period === 'current' ? currentStart : period === 'previous' ? prevStart : customStart;
  const targetEnd =
    period === 'current' ? currentEnd : period === 'previous' ? prevEnd : customEnd;

  const isInvalidRange = !targetStart || !targetEnd || targetStart > targetEnd;

  const periodSessions = (sessions || [])
    .filter(
      (s) =>
        !isInvalidRange &&
        s.workoutDate >= targetStart &&
        s.workoutDate <= targetEnd &&
        s.status === 'completed'
    )
    .sort((a, b) => b.workoutDate.localeCompare(a.workoutDate));

  const periodWeights = (weights || []).filter(
    (w) => !isInvalidRange && w.measurementDate >= targetStart && w.measurementDate <= targetEnd
  );
  const periodMeals = (meals || []).filter(
    (m) => !isInvalidRange && m.mealDate >= targetStart && m.mealDate <= targetEnd
  );

  const uniqueDays = new Set(periodSessions.map((s) => s.workoutDate)).size;
  const totalMins = periodSessions.reduce((acc, s) => acc + (s.durationMinutes || 0), 0);
  const totalHours = (totalMins / 60).toFixed(1);
  const attendancePct = Math.min(100, Math.round((uniqueDays / monthlyGoal) * 100));

  const handleGeneratePDF = async () => {
    if (isExporting) return;
    if (isInvalidRange) {
      notifyError(t.reports.invalidRangeError);
      return;
    }

    setIsExporting(true);
    try {
      const title =
        period === 'current'
          ? t.reports.currentMonth
          : period === 'previous'
          ? t.reports.previousMonth
          : t.reports.customRange;
      await runOperation({
        pendingMessage: t.reports.pendingPdf,
        successMessage: t.reports.successPdf,
        errorMessage: t.reports.errPdf,
        execute: async () => {
          await generatePDFReport(targetStart, targetEnd, title, lang);
        }
      });
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <main dir={dir} className="flex-1 px-4 pt-4 pb-24 flex flex-col gap-4 max-w-md mx-auto w-full">
      {/* Header */}
      <header className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigateSub('main')}
            aria-label={t.settings.backToMore}
            className="w-8 h-8 rounded-xl bg-white ring-1 ring-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors"
          >
            <ChevronLeft
              className={`w-4 h-4 text-slate-700 ${dir === 'rtl' ? 'rotate-180' : ''}`}
            />
          </button>
          <h1 className="font-headline text-2xl font-bold text-slate-900 tracking-tight">
            {t.reports.title}
          </h1>
        </div>
        <button
          type="button"
          disabled={isExporting || isInvalidRange}
          onClick={handleGeneratePDF}
          className="h-9 px-3.5 rounded-xl bg-slate-900 text-white inline-flex items-center gap-1.5 font-label text-xs font-semibold hover:bg-slate-800 transition-colors shadow-xs disabled:opacity-50"
        >
          <Download className="w-3.5 h-3.5" />
          <span>{isExporting ? t.reports.creating : t.reports.exportPdf}</span>
        </button>
      </header>

      {/* Period Selector */}
      <section className="grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => setPeriod('current')}
          className={`h-9 px-2 rounded-xl font-label text-xs font-semibold transition-colors ${
            period === 'current'
              ? 'bg-slate-900 text-white shadow-xs'
              : 'bg-white text-slate-900 ring-1 ring-slate-200'
          }`}
        >
          {t.reports.currentMonth}
        </button>
        <button
          type="button"
          onClick={() => setPeriod('previous')}
          className={`h-9 px-2 rounded-xl font-label text-xs font-semibold transition-colors ${
            period === 'previous'
              ? 'bg-slate-900 text-white shadow-xs'
              : 'bg-white text-slate-900 ring-1 ring-slate-200'
          }`}
        >
          {t.reports.previousMonth}
        </button>
        <button
          type="button"
          onClick={() => setPeriod('custom')}
          className={`h-9 px-2 rounded-xl font-label text-xs font-semibold transition-colors ${
            period === 'custom'
              ? 'bg-slate-900 text-white shadow-xs'
              : 'bg-white text-slate-900 ring-1 ring-slate-200'
          }`}
        >
          {t.reports.customRange}
        </button>
      </section>

      {period === 'custom' && (
        <div className="bg-white rounded-2xl p-3 ring-1 ring-slate-200 flex flex-col gap-2">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[11px] text-slate-500 font-label">
                {t.reports.startDate}
              </label>
              <input
                type="date"
                aria-label={t.reports.startDate}
                value={customStart}
                onChange={(e) => setCustomStart(e.target.value)}
                className="w-full h-9 text-xs rounded-xl bg-slate-50 px-2 ring-1 ring-slate-200"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-500 font-label">{t.reports.endDate}</label>
              <input
                type="date"
                aria-label={t.reports.endDate}
                value={customEnd}
                onChange={(e) => setCustomEnd(e.target.value)}
                className="w-full h-9 text-xs rounded-xl bg-slate-50 px-2 ring-1 ring-slate-200"
              />
            </div>
          </div>
          {isInvalidRange && (
            <p className="text-xs text-red-600 font-medium">{t.reports.invalidRangeError}</p>
          )}
        </div>
      )}

      {/* PDF Preview Card */}
      <article className="bg-white rounded-2xl p-4 shadow-[0_4px_16px_rgba(0,0,0,0.05)] ring-1 ring-slate-200 flex flex-col gap-3.5">
        <header className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <span className="font-title text-base font-bold text-slate-900">
              {t.reports.reportPreviewTitle}
            </span>
            <p className="font-label text-xs text-slate-500 tabular-nums">
              {targetStart} {t.reports.toWord} {targetEnd}
            </p>
          </div>
          <span className="font-label text-[11px] text-slate-400">{t.reports.localPdf}</span>
        </header>

        <div className="grid grid-cols-2 gap-2.5 bg-slate-50 rounded-xl p-3">
          <div>
            <span className="font-label text-[11px] text-slate-500">
              {t.reports.attendanceLabel}
            </span>
            <p className="font-label text-sm font-bold text-slate-900 tabular-nums">
              {uniqueDays} / {monthlyGoal} ({attendancePct}%)
            </p>
          </div>
          <div>
            <span className="font-label text-[11px] text-slate-500">
              {t.reports.sessionsAndTime}
            </span>
            <p className="font-label text-sm font-bold text-slate-900 tabular-nums">
              {periodSessions.length} · {totalHours} {t.common.hours}
            </p>
          </div>
          <div>
            <span className="font-label text-[11px] text-slate-500">{t.reports.weightLogs}</span>
            <p className="font-label text-sm font-bold text-slate-900 tabular-nums">
              {periodWeights.length}
            </p>
          </div>
          <div>
            <span className="font-label text-[11px] text-slate-500">{t.reports.mealsLogged}</span>
            <p className="font-label text-sm font-bold text-slate-900 tabular-nums">
              {currentSettings?.calorieTrackingEnabled
                ? periodMeals.length
                : t.reports.disabledStatus}
            </p>
          </div>
        </div>

        <p className="text-xs text-slate-500 leading-relaxed">{t.reports.pdfDescription}</p>

        <div className="flex flex-col gap-2">
          <span className="font-label text-xs font-bold text-slate-900">
            {t.reports.completedWorkoutsCount} ({periodSessions.length})
          </span>
          {periodSessions.length === 0 ? (
            <p className="text-xs text-slate-400">{t.reports.noCompletedWorkouts}</p>
          ) : (
            periodSessions.slice(0, 4).map((s) => (
              <div
                key={s.id}
                className="bg-slate-50 rounded-xl p-2.5 flex justify-between items-center text-xs gap-2"
              >
                <span className="font-semibold text-slate-900 truncate">
                  {s.workoutDate} ·{' '}
                  {s.muscleGroups.map((m) => translateMuscleLabel(lang, m)).join(' · ')}
                </span>
                <span className="text-slate-500 tabular-nums shrink-0">
                  {s.durationMinutes} {t.common.mins}
                </span>
              </div>
            ))
          )}
        </div>
      </article>
    </main>
  );
};
