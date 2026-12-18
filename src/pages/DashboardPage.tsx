import React from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, getLocalDateString } from '../db/db';
import { DailyInspiration } from '../components/DailyInspiration';
import { DailyReflection } from '../components/DailyReflection';
import { normalizeFitnessGoal, getOnboardingTranslations } from '../utils/onboardingTranslations';
import { useAppLanguage } from '../utils/useAppLanguage';
import { translateMuscleLabel } from '../data/exerciseAnatomyTranslations';
import {
  User,
  Play,
  ChevronRight,
  Plus,
  CheckCircle,
  Dumbbell,
  Clock,
  Scale
} from 'lucide-react';
import type { SubRouteType, TabType } from '../types/fitness';

interface DashboardPageProps {
  onNavigateTab: (tab: TabType) => void;
  onNavigateSub: (sub: SubRouteType) => void;
  onStartWorkout: () => void;
  hasActiveSession?: boolean;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  onNavigateTab,
  onNavigateSub,
  onStartWorkout,
  hasActiveSession = false
}) => {
  const { lang, t, dir } = useAppLanguage();
  const onboardingT = getOnboardingTranslations(lang);
  const settings = useLiveQuery(() => db.settings.toArray());
  const sessions = useLiveQuery(() => db.workoutSessions.toArray());
  const weights = useLiveQuery(() => db.bodyWeightMeasurements.orderBy('measurementDate').toArray());
  const meals = useLiveQuery(() => db.nutritionMeals.toArray());
  const foodItems = useLiveQuery(() => db.foodItems.toArray());
  const profileList = useLiveQuery(() => db.userProfile.toArray());

  const currentSettings = settings?.[0];
  const userProfile = profileList?.[0];
  const monthlyGoal = currentSettings?.monthlyAttendanceGoal || userProfile?.monthlyWorkoutTarget || 15;
  const weeklyGoal = currentSettings?.weeklyWorkoutTarget || userProfile?.weeklyWorkoutTarget || 4;
  const inspirationEnabled = currentSettings?.dailyInspirationEnabled ?? true;
  const calorieTrackingEnabled = currentSettings?.calorieTrackingEnabled ?? true;
  const rawGoal = currentSettings?.dailyCalorieGoal;
  const calorieGoal = typeof rawGoal === 'number' && rawGoal > 0 ? rawGoal : null;

  // Calculate attendance for current month (local date)
  const now = new Date();
  const currentYearMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

  const currentMonthSessions =
    sessions?.filter(
      (s) => s.workoutDate.startsWith(currentYearMonth) && s.status === 'completed'
    ) || [];
  const uniqueDaysAttended = new Set(currentMonthSessions.map((s) => s.workoutDate)).size;
  const remainingDays = Math.max(0, monthlyGoal - uniqueDaysAttended);
  const progressPct = Math.min(100, Math.round((uniqueDaysAttended / monthlyGoal) * 100));

  // Weekly attendance strip calculation (Mon-Sun of current week in local date)
  const getWeekDays = () => {
    const curr = new Date();
    const day = curr.getDay();
    const diff = curr.getDate() - day + (day === 0 ? -6 : 1);
    const monday = new Date(curr.getFullYear(), curr.getMonth(), diff);
    const weekDays: { label: string; dateStr: string; attended: boolean }[] = [];
    const labels =
      lang === 'ar'
        ? ['ن', 'ث', 'ر', 'خ', 'ج', 'س', 'ح']
        : t.calendar.daysOfWeek.map((d) => d.slice(0, 1));

    for (let i = 0; i < 7; i++) {
      const d = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i);
      const dateStr = getLocalDateString(d);
      const attended =
        sessions?.some((s) => s.workoutDate === dateStr && s.status === 'completed') || false;
      weekDays.push({ label: labels[i] || '·', dateStr, attended });
    }
    return weekDays;
  };

  const weekDays = getWeekDays();
  const weekAttendedCount = weekDays.filter((w) => w.attended).length;
  const weeklyProgressPct = Math.min(100, Math.round((weekAttendedCount / weeklyGoal) * 100));

  // Real statistics from completed workouts only
  const completedSessions = sessions?.filter((s) => s.status === 'completed') || [];
  const totalSessions = completedSessions.length;
  const totalMinutes = completedSessions.reduce((acc, s) => acc + (s.durationMinutes || 0), 0);
  const totalHours = (totalMinutes / 60).toFixed(1).replace(/\.0$/, '');

  const latestWeight =
    weights && weights.length > 0
      ? weights[weights.length - 1].weightKg
      : userProfile?.currentWeightKg;
  const targetWeight = userProfile?.targetWeightKg;

  // Last completed workout
  const lastWorkout = completedSessions
    .slice()
    .sort((a, b) => {
      if (a.workoutDate !== b.workoutDate) return b.workoutDate.localeCompare(a.workoutDate);
      return (b.startTime || '').localeCompare(a.startTime || '');
    })[0];

  // Today's nutrition
  const todayStr = getLocalDateString(now);
  const todaysMeals = meals?.filter((m) => m.mealDate === todayStr) || [];
  const todaysMealIds = new Set(todaysMeals.map((m) => m.id));
  const todaysCalories =
    foodItems
      ?.filter((f) => todaysMealIds.has(f.mealId))
      .reduce((acc, f) => acc + (f.calories || 0), 0) || 0;
  const caloriesLeft = calorieGoal !== null ? calorieGoal - todaysCalories : null;
  const nutritionPct =
    calorieGoal !== null && calorieGoal > 0
      ? Math.min(100, Math.round((todaysCalories / calorieGoal) * 100))
      : 0;

  const weekdayIdx = now.getDay() === 0 ? 6 : now.getDay() - 1;
  const formattedDate =
    lang === 'en'
      ? now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
      : `${t.calendar.daysOfWeek[weekdayIdx]}، ${now.getDate()} ${t.calendar.months[now.getMonth()]}`;
  const circumference = 201.06;
  const dashOffset = circumference - (circumference * progressPct) / 100;

  const normalizedGoal = normalizeFitnessGoal(userProfile?.primaryFitnessGoal);
  const localizedGoal = onboardingT.goals[normalizedGoal] || normalizedGoal;

  return (
    <main dir={dir} className="flex-1 px-4 pt-4 pb-24 flex flex-col gap-3.5 max-w-md mx-auto w-full">
      {/* 1. Welcome message and current date */}
      <header className="flex items-center justify-between gap-2">
        <div className="flex flex-col min-w-0">
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <span className="font-semibold text-slate-900 tracking-tight">EMAAN FIT</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{formattedDate}</span>
          </div>
          <h1 className="font-headline text-2xl font-bold text-slate-900 tracking-tight truncate">
            {t.dashboard.welcomeBack}{userProfile?.name ? `, ${userProfile.name}` : ''}.
          </h1>
        </div>
        <button
          type="button"
          onClick={() => {
            onNavigateTab('more');
            onNavigateSub('profile');
          }}
          aria-label={t.profile.title}
          className="w-9 h-9 rounded-xl bg-white text-slate-900 ring-1 ring-slate-200 shadow-xs flex items-center justify-center shrink-0 hover:bg-slate-50 transition-colors"
        >
          <User className="w-4 h-4" />
        </button>
      </header>

      {/* 2. Monthly attendance progress */}
      <section className="bg-white rounded-2xl p-4 shadow-[0_2px_10px_rgba(0,0,0,0.04)] ring-1 ring-slate-200 flex items-center justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <span className="font-label text-xs font-semibold text-emerald-700">
            {t.dashboard.monthlyAttendance}
          </span>
          <div className="flex items-baseline gap-2">
            <span className="font-headline text-2xl font-bold text-slate-900 tabular-nums">
              {uniqueDaysAttended} / {monthlyGoal}
            </span>
            <span className="font-body text-xs text-slate-500">
              {t.common.days} · {remainingDays} {t.dashboard.daysLeft}
            </span>
          </div>
        </div>
        <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
          <svg
            className="w-16 h-16 -rotate-90"
            viewBox="0 0 80 80"
            aria-label={`${progressPct}% ${t.dashboard.monthlyAttendance}`}
          >
            <circle
              cx="40"
              cy="40"
              r="32"
              fill="none"
              stroke="currentColor"
              strokeWidth="7"
              className="text-slate-100"
            />
            <circle
              cx="40"
              cy="40"
              r="32"
              fill="none"
              stroke="currentColor"
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              className="text-emerald-600 transition-all duration-500"
            />
          </svg>
          <span className="font-label text-xs font-bold text-slate-900 tabular-nums absolute">
            {progressPct}%
          </span>
        </div>
      </section>

      {/* 3. Weekly workout progress */}
      <section className="bg-white rounded-2xl p-4 shadow-[0_2px_10px_rgba(0,0,0,0.04)] ring-1 ring-slate-200 flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="font-label text-xs font-semibold text-slate-800">
              {t.dashboard.weeklyProgress}
            </span>
            <span className="font-headline text-lg font-bold text-slate-900 tabular-nums">
              {weekAttendedCount} / {weeklyGoal} {t.common.days}
            </span>
          </div>
          <span className="font-label text-xs font-bold text-emerald-700 tabular-nums">
            {weeklyProgressPct}%
          </span>
        </div>
        <div className="flex items-center justify-between gap-1 pt-2 border-t border-slate-100">
          <span className="font-label text-xs text-slate-500">{t.dashboard.monSun}</span>
          <div className="flex items-center gap-1.5">
            {weekDays.map((d, i) => (
              <span
                key={i}
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold ${
                  d.attended ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                {d.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Key fitness statistics */}
      <section aria-label={t.reports.summaryStats} className="grid grid-cols-2 gap-2.5">
        <article className="bg-white rounded-2xl p-3.5 shadow-[0_1px_6px_rgba(0,0,0,0.03)] ring-1 ring-slate-200 flex items-center justify-between gap-2">
          <div className="flex flex-col">
            <span className="font-label text-xs text-slate-500">{t.dashboard.gymDays}</span>
            <span className="font-headline text-lg font-bold text-slate-900 tabular-nums">
              {uniqueDaysAttended}/{monthlyGoal}
            </span>
          </div>
          <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
        </article>
        <article className="bg-white rounded-2xl p-3.5 shadow-[0_1px_6px_rgba(0,0,0,0.03)] ring-1 ring-slate-200 flex items-center justify-between gap-2">
          <div className="flex flex-col">
            <span className="font-label text-xs text-slate-500">{t.dashboard.sessions}</span>
            <span className="font-headline text-lg font-bold text-slate-900 tabular-nums">
              {totalSessions}
            </span>
          </div>
          <Dumbbell className="w-5 h-5 text-slate-600 shrink-0" />
        </article>
        <article className="bg-white rounded-2xl p-3.5 shadow-[0_1px_6px_rgba(0,0,0,0.03)] ring-1 ring-slate-200 flex items-center justify-between gap-2">
          <div className="flex flex-col">
            <span className="font-label text-xs text-slate-500">{t.dashboard.trainingHours}</span>
            <span className="font-headline text-lg font-bold text-slate-900 tabular-nums">
              {totalHours} {t.common.hours}
            </span>
          </div>
          <Clock className="w-5 h-5 text-slate-600 shrink-0" />
        </article>
        <article className="bg-white rounded-2xl p-3.5 shadow-[0_1px_6px_rgba(0,0,0,0.03)] ring-1 ring-slate-200 flex items-center justify-between gap-2">
          <div className="flex flex-col min-w-0">
            <span className="font-label text-xs text-slate-500">{t.dashboard.goal}</span>
            <span className="font-title text-sm font-bold text-slate-900 truncate">
              {localizedGoal}
            </span>
          </div>
          <Scale className="w-5 h-5 text-slate-600 shrink-0" />
        </article>
      </section>

      {/* 5. Current body weight and target weight */}
      <section className="bg-white rounded-2xl p-4 shadow-[0_2px_10px_rgba(0,0,0,0.04)] ring-1 ring-slate-200 flex items-center justify-between gap-3">
        <div className="flex flex-col min-w-0">
          <span className="font-label text-xs text-slate-500">{t.bodyWeight.title}</span>
          {latestWeight !== undefined ? (
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 pt-0.5">
              <span className="font-headline text-xl font-bold text-slate-900 tabular-nums">
                {latestWeight} {t.common.kg}
              </span>
              {targetWeight !== undefined ? (
                <span className="font-body text-xs text-slate-500">
                  {t.bodyWeight.targetWeight}:{' '}
                  <strong className="text-slate-900 tabular-nums">{targetWeight} {t.common.kg}</strong>
                </span>
              ) : (
                <span className="font-body text-xs text-slate-500">
                  {t.bodyWeight.subtitle}
                </span>
              )}
            </div>
          ) : (
            <p className="font-body text-xs text-slate-500 pt-0.5">
              {targetWeight !== undefined
                ? `${t.bodyWeight.targetWeight}: ${targetWeight} ${t.common.kg}`
                : t.bodyWeight.noMeasurementsYet}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={() => {
            onNavigateTab('more');
            onNavigateSub('body-weight');
          }}
          className="h-9 px-3 rounded-xl bg-slate-100 text-slate-900 font-label text-xs font-semibold hover:bg-slate-200 transition-colors shrink-0 whitespace-nowrap"
        >
          {t.common.details}
        </button>
      </section>

      {/* 6. Quick Start Workout */}
      <section className="bg-white rounded-2xl p-4 shadow-[0_2px_10px_rgba(0,0,0,0.04)] ring-1 ring-slate-200 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-col">
            <span className="font-label text-xs font-semibold text-slate-700">{t.workouts.title}</span>
            <span className="font-body text-xs text-slate-500">
              {hasActiveSession
                ? t.dashboard.activeWorkoutInProgress
                : totalSessions === 0
                ? t.dashboard.noWorkoutsYet
                : t.workouts.subtitle}
            </span>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('workouts')}
            aria-label={t.workouts.title}
            className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center shrink-0 hover:bg-slate-200 transition-colors"
          >
            <ChevronRight className={`w-4 h-4 text-slate-600 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
          </button>
        </div>

        <button
          type="button"
          onClick={onStartWorkout}
          className={`h-10 w-full inline-flex items-center justify-center gap-1.5 px-3 rounded-xl text-white font-label text-xs font-semibold transition-colors shadow-xs ${
            hasActiveSession
              ? 'bg-emerald-600 hover:bg-emerald-700'
              : 'bg-slate-900 hover:bg-slate-800'
          }`}
        >
          <Play className="w-3.5 h-3.5 fill-white shrink-0" />
          <span>{hasActiveSession ? t.dashboard.resumeWorkout : t.dashboard.startWorkout}</span>
        </button>
      </section>

      {/* 8. Compact Nutrition summary */}
      {calorieTrackingEnabled ? (
        <section className="bg-white rounded-2xl p-4 shadow-[0_2px_10px_rgba(0,0,0,0.04)] ring-1 ring-slate-200 flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-col min-w-0">
              <span className="font-label text-xs font-semibold text-orange-700">
                {t.dashboard.todaysNutrition}
              </span>
              {todaysMeals.length === 0 ? (
                <p className="font-body text-xs text-slate-500 pt-0.5">
                  {t.nutrition.noMealsDesc}
                </p>
              ) : (
                <div className="flex flex-wrap items-baseline gap-1 pt-0.5">
                  <span className="font-headline text-lg font-bold text-slate-900 tabular-nums">
                    {todaysCalories} {t.common.cal}
                  </span>
                  {calorieGoal !== null && caloriesLeft !== null && (
                    <span className="font-body text-xs text-slate-500 tabular-nums">
                      / {calorieGoal} ·{' '}
                      {caloriesLeft >= 0
                        ? `${caloriesLeft} ${t.dashboard.remaining}`
                        : `${Math.abs(caloriesLeft)} ${t.dashboard.overGoal}`}
                    </span>
                  )}
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab('nutrition')}
              className="h-9 inline-flex items-center justify-center gap-1.5 px-3 rounded-xl bg-orange-50 text-orange-800 font-label text-xs font-semibold shrink-0 hover:bg-orange-100 transition-colors whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{todaysMeals.length === 0 ? t.nutrition.logMealBtn : t.nutrition.logMealBtn}</span>
            </button>
          </div>
          {calorieGoal !== null && todaysMeals.length > 0 && (
            <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  todaysCalories > calorieGoal ? 'bg-red-500' : 'bg-orange-500'
                }`}
                style={{ width: `${nutritionPct}%` }}
              />
            </div>
          )}
        </section>
      ) : null}

      {/* 9. Recent workout */}
      <button
        type="button"
        onClick={() => onNavigateTab('workouts')}
        className="w-full text-left bg-white rounded-2xl p-4 shadow-[0_2px_10px_rgba(0,0,0,0.04)] ring-1 ring-slate-200 flex items-center justify-between gap-3 cursor-pointer hover:ring-slate-300 transition-all"
      >
        <div className="flex flex-col gap-0.5 min-w-0">
          <span className="font-label text-xs text-slate-500">{t.dashboard.lastWorkout}</span>
          <h3 className="font-title text-sm font-bold text-slate-900 truncate">
            {lastWorkout
              ? lastWorkout.muscleGroups.map((m) => translateMuscleLabel(lang, m)).join(', ')
              : t.dashboard.noWorkoutsYet}
          </h3>
          <p className="font-body text-xs text-slate-500 tabular-nums">
            {lastWorkout
              ? `${lastWorkout.workoutDate} · ${lastWorkout.startTime} · ${lastWorkout.durationMinutes} ${t.common.mins}`
              : t.workouts.subtitle}
          </p>
        </div>
        <ChevronRight className={`w-4 h-4 text-slate-400 shrink-0 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
      </button>

      {/* 10. Daily Inspiration and Daily Reflection */}
      {inspirationEnabled && <DailyInspiration />}
      <DailyReflection />
    </main>
  );
};
