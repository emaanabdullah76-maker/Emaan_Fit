import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { db, getLocalDateString } from '../db/db';
import { getAppTranslations } from './appTranslations';
import {
  getOnboardingTranslations,
  getStoredPreferredLanguage,
  isRtlLanguage,
  normalizeFitnessGoal
} from './onboardingTranslations';
import { translateMuscleLabel } from '../data/exerciseAnatomyTranslations';
import type {
  AppLanguage,
  AppSettings,
  BodyWeightMeasurement,
  DailyReflection,
  Exercise,
  ExerciseSet,
  FoodItem,
  NutritionMeal,
  UserProfile,
  WorkoutSession
} from '../types/fitness';

export interface ReportSessionHistoryRow {
  date: string;
  timeRange: string;
  duration: string;
  muscles: string;
  exerciseCount: string;
  notes: string;
}

export interface ReportSessionBlock {
  headerText: string;
  notesText?: string;
  rows: string[][];
}

export interface ReportReflectionEntry {
  date: string;
  text: string;
}

export interface ReportFinalSummaryItem {
  label: string;
  value: string;
}

export interface ReportDataset {
  start: string;
  end: string;
  periodTitle: string;
  generatedDate: string;
  athleteName?: string;
  hasAnyRecords: boolean;
  profileRows: [string, string][];
  attendanceRows: [string, string][];
  sessionHistoryRows: string[][];
  sessionBlocks: ReportSessionBlock[];
  weights: Array<{ measurementDate: string; weightKg: number; notes?: string }>;
  weightSummaryRows: [string, string][];
  targetWeight?: number;
  weightUnitLabel: string;
  includeNutritionSection: boolean;
  nutritionSummaryRows: [string, string][];
  calorieGoal: number | null;
  mealRows: string[][];
  dailyRows: string[][];
  reflections: ReportReflectionEntry[];
  finalSummaryItems: ReportFinalSummaryItem[];
}

export interface RawReportInputs {
  start: string;
  end: string;
  periodTitle: string;
  generatedDate: string;
  lang: AppLanguage;
  settings?: AppSettings;
  profile?: UserProfile;
  sessions: WorkoutSession[];
  exercisesByWorkout: Map<number, Exercise[]>;
  setsByExercise: Map<number, ExerciseSet[]>;
  weights: BodyWeightMeasurement[];
  meals: NutritionMeal[];
  foodItems: FoodItem[];
  reflections: DailyReflection[];
}

function ltrSpan(text: string): string {
  return `\u2066${text}\u2069`;
}

function wrapToken(text: string, isRtl: boolean): string {
  return isRtl ? ltrSpan(text) : text;
}

function formatWeightDelta(diff: number, unit: string): string {
  return `${diff > 0 ? `+${diff}` : diff} ${unit}`;
}

function translateGender(rawGender: string | undefined, lang: AppLanguage): string | null {
  if (!rawGender || !rawGender.trim()) return null;
  const ob = getOnboardingTranslations(lang);
  const normalized = rawGender.trim().toLowerCase();
  if (normalized === 'male') return ob.genderMale;
  if (normalized === 'female') return ob.genderFemale;
  if (normalized === 'prefer_not_to_say' || normalized === 'prefer not to say' || normalized === 'other') {
    return ob.genderPreferNot;
  }
  return rawGender.trim();
}

export function buildReportDataset(input: RawReportInputs): ReportDataset {
  const { start, end, periodTitle, generatedDate, lang, settings, profile } = input;
  const t = getAppTranslations(lang);
  const ob = getOnboardingTranslations(lang);
  const r = t.reports;
  const rtl = isRtlLanguage(lang);

  const weightUnitLabel = settings?.weightUnit === 'lb' ? 'lb' : t.common.kg;
  const monthlyTarget =
    profile?.monthlyWorkoutTarget || settings?.monthlyAttendanceGoal || undefined;
  const weeklyTarget =
    profile?.weeklyWorkoutTarget ?? settings?.weeklyWorkoutTarget ?? settings?.weeklyAttendanceGoal;
  const rawCalorieGoal =
    settings?.dailyCalorieGoal && settings.dailyCalorieGoal > 0
      ? settings.dailyCalorieGoal
      : profile?.dailyCalorieTarget && profile.dailyCalorieTarget > 0
      ? profile.dailyCalorieTarget
      : null;

  // Section 2: Personal Fitness Profile & Goals (strictly recorded fields only)
  const profileRows: [string, string][] = [];
  if (profile?.name?.trim()) {
    profileRows.push([r.pdfProfileName, profile.name.trim()]);
  }
  if (profile?.age !== undefined && profile.age > 0) {
    profileRows.push([r.pdfProfileAge, `${wrapToken(String(profile.age), rtl)} ${r.pdfYearsUnit}`]);
  }
  if (profile?.heightCm !== undefined && profile.heightCm > 0) {
    profileRows.push([
      r.pdfProfileHeight,
      `${wrapToken(String(profile.heightCm), rtl)} ${r.pdfCmUnit}`
    ]);
  }
  const localizedGender = translateGender(profile?.gender, lang);
  if (localizedGender) {
    profileRows.push([r.pdfProfileGender, localizedGender]);
  }
  if (profile?.primaryFitnessGoal) {
    profileRows.push([
      r.pdfProfileGoal,
      ob.goals[normalizeFitnessGoal(profile.primaryFitnessGoal)]
    ]);
  }
  if (profile?.startingWeightKg !== undefined) {
    profileRows.push([
      r.pdfStartingWeight,
      `${wrapToken(String(profile.startingWeightKg), rtl)} ${weightUnitLabel}`
    ]);
  }
  if (profile?.currentWeightKg !== undefined) {
    profileRows.push([
      r.pdfCurrentWeight,
      `${wrapToken(String(profile.currentWeightKg), rtl)} ${weightUnitLabel}`
    ]);
  }
  if (profile?.targetWeightKg !== undefined) {
    profileRows.push([
      r.pdfTargetWeight,
      `${wrapToken(String(profile.targetWeightKg), rtl)} ${weightUnitLabel}`
    ]);
  }
  if (weeklyTarget !== undefined && weeklyTarget > 0) {
    profileRows.push([
      r.pdfWeeklyTarget,
      `${wrapToken(String(weeklyTarget), rtl)} ${t.common.days}`
    ]);
  }
  if (monthlyTarget !== undefined && monthlyTarget > 0) {
    profileRows.push([
      r.pdfMonthlyTarget,
      `${wrapToken(String(monthlyTarget), rtl)} ${t.common.days}`
    ]);
  }
  if (rawCalorieGoal !== null) {
    profileRows.push([
      r.pdfDailyCalorieGoal,
      `${wrapToken(String(rawCalorieGoal), rtl)} ${t.common.cal}`
    ]);
  }

  // Filter & sort completed workout sessions chronologically
  const completedSessions = input.sessions
    .filter((s) => s.status === 'completed' && s.workoutDate >= start && s.workoutDate <= end)
    .sort((a, b) => {
      if (a.workoutDate !== b.workoutDate) return a.workoutDate.localeCompare(b.workoutDate);
      return (a.startTime || '').localeCompare(b.startTime || '');
    });

  const uniqueAttendanceDays = new Set(completedSessions.map((s) => s.workoutDate)).size;
  const effectiveMonthlyGoal = monthlyTarget || 15;
  const attendancePct = Math.min(100, Math.round((uniqueAttendanceDays / effectiveMonthlyGoal) * 100));
  const totalMinutes = completedSessions.reduce((acc, s) => acc + (s.durationMinutes || 0), 0);
  const totalHours = (totalMinutes / 60).toFixed(1);

  const muscleCounts = new Map<string, number>();
  let totalExercises = 0;
  let totalCompletedSets = 0;

  const sessionHistoryRows: string[][] = [];
  const sessionBlocks: ReportSessionBlock[] = [];

  for (const s of completedSessions) {
    s.muscleGroups.forEach((m) => {
      muscleCounts.set(m, (muscleCounts.get(m) || 0) + 1);
    });
    const localizedMuscles = s.muscleGroups.map((m) => translateMuscleLabel(lang, m)).join(' · ');
    const timeRange = `${s.startTime || '--:--'}–${s.endTime || '--:--'}`;
    const exList = [...(input.exercisesByWorkout.get(s.id!) || [])].sort(
      (a, b) => a.order - b.order
    );
    totalExercises += exList.length;

    sessionHistoryRows.push([
      s.workoutDate,
      timeRange,
      `${s.durationMinutes || 0} ${t.common.mins}`,
      localizedMuscles || '-',
      `${exList.length}`,
      s.notes?.trim() || '-'
    ]);

    const headerText = `${wrapToken(s.workoutDate, rtl)} · ${wrapToken(timeRange, rtl)} (${wrapToken(
      String(s.durationMinutes || 0),
      rtl
    )} ${t.common.mins})${localizedMuscles ? ` · ${localizedMuscles}` : ''}`;
    const notesText = s.notes?.trim() ? `${r.pdfSessionNotes}: ${s.notes.trim()}` : undefined;

    const rows: string[][] = [];
    for (const ex of exList) {
      const muscleLabel = translateMuscleLabel(lang, ex.muscleGroup);
      const repRangeStr =
        ex.minRepTarget !== undefined && ex.maxRepTarget !== undefined
          ? ` · ${r.pdfRepTargetPrefix}: ${wrapToken(
              `${ex.minRepTarget}–${ex.maxRepTarget}`,
              rtl
            )} ${r.pdfRepsUnit}`
          : '';
      const exTitle = `${ex.exerciseName} (${muscleLabel})${repRangeStr}${
        ex.notes?.trim() ? ` — ${ex.notes.trim()}` : ''
      }`;
      const sets = [...(input.setsByExercise.get(ex.id!) || [])].sort(
        (a, b) => a.setNumber - b.setNumber
      );

      if (sets.length === 0) {
        rows.push([
          exTitle,
          '-',
          '-',
          '-',
          ex.skipped ? t.common.skipped : ex.completed ? t.common.completed : r.pdfLogged
        ]);
      } else {
        for (const st of sets) {
          if (!ex.skipped && st.completed !== false) {
            totalCompletedSets += 1;
          }
          const plannedStr =
            st.plannedWeightKg !== undefined && st.plannedRepetitions !== undefined
              ? `${st.plannedWeightKg}${weightUnitLabel} × ${st.plannedRepetitions}`
              : '-';
          const actualStr = `${st.weightKg}${weightUnitLabel} × ${st.repetitions}`;
          const statusStr = ex.skipped
            ? t.common.skipped
            : st.completed === false
            ? r.pdfIncomplete
            : r.pdfDone;
          rows.push([exTitle, `${st.setNumber}`, plannedStr, actualStr, statusStr]);
        }
      }
    }

    sessionBlocks.push({ headerText, notesText, rows });
  }

  const muscleFocusStr = Array.from(muscleCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([muscle, count]) => `${translateMuscleLabel(lang, muscle)} (${wrapToken(String(count), rtl)})`)
    .join(' · ');

  // Section 3: Workout Attendance & Progress
  const attendanceRows: [string, string][] = [
    [r.pdfDateRange, `${wrapToken(start, rtl)} ${r.toWord} ${wrapToken(end, rtl)}`],
    [
      r.pdfAttendanceDays,
      monthlyTarget
        ? `${wrapToken(`${uniqueAttendanceDays} / ${monthlyTarget}`, rtl)} ${t.common.days} (${wrapToken(
            `${attendancePct}%`,
            rtl
          )})`
        : `${wrapToken(String(uniqueAttendanceDays), rtl)} ${t.common.days}`
    ],
    [r.pdfTotalSessions, wrapToken(String(completedSessions.length), rtl)],
    [
      r.pdfTotalDuration,
      `${wrapToken(totalHours, rtl)} ${t.common.hours} (${wrapToken(String(totalMinutes), rtl)} ${
        t.common.mins
      })`
    ]
  ];
  if (completedSessions.length > 0) {
    const avgMinutes = Math.round(totalMinutes / completedSessions.length);
    attendanceRows.push([
      r.pdfAvgSessionDuration,
      `${wrapToken(String(avgMinutes), rtl)} ${t.common.mins}`
    ]);
    attendanceRows.push([
      r.pdfExercisesAndSets,
      `${wrapToken(String(totalExercises), rtl)} ${r.pdfExercisesWord} · ${wrapToken(
        String(totalCompletedSets),
        rtl
      )} ${r.pdfCompletedSetsWord}`
    ]);
    if (muscleFocusStr) {
      attendanceRows.push([r.pdfMuscleFocus, muscleFocusStr]);
    }
  }

  // Section 6: Body-Weight Progress
  const weights = input.weights
    .filter((w) => w.measurementDate >= start && w.measurementDate <= end)
    .sort((a, b) => a.measurementDate.localeCompare(b.measurementDate));
  const targetWeight = profile?.targetWeightKg;

  const firstWeight = weights.length > 0 ? weights[0].weightKg : null;
  const latestWeight = weights.length > 0 ? weights[weights.length - 1].weightKg : null;
  const weightDiff =
    firstWeight !== null && latestWeight !== null && weights.length > 1
      ? Number((latestWeight - firstWeight).toFixed(1))
      : null;

  const weightSummaryRows: [string, string][] = [];
  if (weights.length > 0 && firstWeight !== null && latestWeight !== null) {
    weightSummaryRows.push([r.pdfWeightMeasurementsCount, wrapToken(String(weights.length), rtl)]);
    weightSummaryRows.push([
      r.pdfPeriodStartWeight,
      `${wrapToken(String(firstWeight), rtl)} ${weightUnitLabel}`
    ]);
    if (weights.length > 1 && weightDiff !== null) {
      weightSummaryRows.push([
        r.pdfPeriodLatestWeight,
        `${wrapToken(String(latestWeight), rtl)} ${weightUnitLabel}`
      ]);
      weightSummaryRows.push([
        r.pdfNetChange,
        wrapToken(formatWeightDelta(weightDiff, weightUnitLabel), rtl)
      ]);
    }
    if (targetWeight !== undefined) {
      weightSummaryRows.push([
        r.pdfTargetWeight,
        `${wrapToken(String(targetWeight), rtl)} ${weightUnitLabel}`
      ]);
    }
  }

  // Section 7: Nutrition & Calorie Summary
  const meals = input.meals
    .filter((m) => m.mealDate >= start && m.mealDate <= end)
    .sort((a, b) => {
      if (a.mealDate !== b.mealDate) return a.mealDate.localeCompare(b.mealDate);
      return (a.mealTime || '').localeCompare(b.mealTime || '');
    });

  const includeNutritionSection = Boolean(settings?.calorieTrackingEnabled) || meals.length > 0;
  const mealRows: string[][] = [];
  const dailyTotals = new Map<string, number>();

  for (const meal of meals) {
    const items = input.foodItems.filter((f) => f.mealId === meal.id);
    const mealCals = items.reduce((sum, f) => sum + (f.calories || 0), 0);
    dailyTotals.set(meal.mealDate, (dailyTotals.get(meal.mealDate) || 0) + mealCals);
    const itemsStr =
      items.length > 0
        ? items
            .map((i) => `${i.foodName} (${wrapToken(String(i.calories), rtl)} ${t.common.cal})`)
            .join(' · ')
        : r.pdfNoItems;
    mealRows.push([
      meal.mealDate,
      t.nutrition.categories[meal.category],
      meal.mealTime || '-',
      itemsStr,
      `${mealCals} ${t.common.cal}`
    ]);
  }

  const dailyEntries = Array.from(dailyTotals.entries()).sort((a, b) => a[0].localeCompare(b[0]));
  const totalPeriodCals = dailyEntries.reduce((sum, [, total]) => sum + total, 0);
  const avgDailyCals =
    dailyEntries.length > 0 ? Math.round(totalPeriodCals / dailyEntries.length) : 0;

  const dailyRows = dailyEntries.map(([date, total]) => [
    date,
    `${total} ${t.common.cal}`,
    rawCalorieGoal ? `${rawCalorieGoal} ${t.common.cal}` : r.pdfNotSet,
    rawCalorieGoal
      ? total <= rawCalorieGoal
        ? `${wrapToken(String(rawCalorieGoal - total), rtl)} ${t.common.cal} ${r.pdfUnder}`
        : `${wrapToken(String(total - rawCalorieGoal), rtl)} ${t.common.cal} ${r.pdfOver}`
      : '-'
  ]);

  const nutritionSummaryRows: [string, string][] = [];
  if (meals.length > 0) {
    nutritionSummaryRows.push([
      r.pdfNutritionLogging,
      `${wrapToken(String(meals.length), rtl)} ${r.pdfMealsLoggedCount}`
    ]);
    nutritionSummaryRows.push([r.pdfDaysLoggedCount, wrapToken(String(dailyEntries.length), rtl)]);
    nutritionSummaryRows.push([
      r.pdfAvgDailyCalories,
      `${wrapToken(String(avgDailyCals), rtl)} ${t.common.cal}`
    ]);
    nutritionSummaryRows.push([
      r.pdfTotalPeriodCalories,
      `${wrapToken(String(totalPeriodCals), rtl)} ${t.common.cal}`
    ]);
    if (rawCalorieGoal) {
      nutritionSummaryRows.push([
        r.pdfDailyCalorieGoal,
        `${wrapToken(String(rawCalorieGoal), rtl)} ${t.common.cal}`
      ]);
    }
  }

  // Section 8: Personal Reflections (only if recorded)
  const reflections: ReportReflectionEntry[] = input.reflections
    .filter(
      (rf) => rf.reflectionDate >= start && rf.reflectionDate <= end && rf.gratitudeText.trim().length > 0
    )
    .sort((a, b) => a.reflectionDate.localeCompare(b.reflectionDate))
    .map((rf) => ({
      date: rf.reflectionDate,
      text: rf.gratitudeText.trim()
    }));

  // Section 9: Final Progress Summary (strictly synthesized from recorded period entries)
  const finalSummaryItems: ReportFinalSummaryItem[] = [];
  if (completedSessions.length > 0) {
    const targetSuffix = monthlyTarget ? ` · ${wrapToken(`${attendancePct}%`, rtl)}` : '';
    finalSummaryItems.push({
      label: r.pdfSummaryAttendanceLine,
      value: `${wrapToken(String(completedSessions.length), rtl)} · ${wrapToken(
        String(uniqueAttendanceDays),
        rtl
      )} ${t.common.days} · ${wrapToken(totalHours, rtl)} ${t.common.hours}${targetSuffix}`
    });
  }
  if (weights.length > 0 && firstWeight !== null && latestWeight !== null) {
    const weightDetail =
      weights.length > 1 && weightDiff !== null
        ? `${wrapToken(`${firstWeight} → ${latestWeight}`, rtl)} ${weightUnitLabel} (${wrapToken(
            formatWeightDelta(weightDiff, weightUnitLabel),
            rtl
          )})`
        : `${wrapToken(String(latestWeight), rtl)} ${weightUnitLabel}`;
    finalSummaryItems.push({
      label: r.pdfSummaryWeightLine,
      value:
        targetWeight !== undefined
          ? `${weightDetail} · ${r.pdfTargetWeight}: ${wrapToken(String(targetWeight), rtl)} ${weightUnitLabel}`
          : weightDetail
    });
  }
  if (meals.length > 0) {
    finalSummaryItems.push({
      label: r.pdfSummaryNutritionLine,
      value: `${wrapToken(String(meals.length), rtl)} ${r.pdfMealsLoggedCount} · ${wrapToken(
        String(dailyEntries.length),
        rtl
      )} ${r.pdfDaysLoggedCount} · ${r.pdfAvgDailyCalories}: ${wrapToken(
        String(avgDailyCals),
        rtl
      )} ${t.common.cal}`
    });
  }
  if (reflections.length > 0) {
    finalSummaryItems.push({
      label: r.pdfSummaryReflectionsLine,
      value: `${wrapToken(String(reflections.length), rtl)} ${r.pdfReflectionsCountWord}`
    });
  }

  const hasAnyRecords =
    completedSessions.length > 0 ||
    weights.length > 0 ||
    meals.length > 0 ||
    reflections.length > 0;

  return {
    start,
    end,
    periodTitle,
    generatedDate,
    athleteName: profile?.name?.trim() || undefined,
    hasAnyRecords,
    profileRows,
    attendanceRows,
    sessionHistoryRows,
    sessionBlocks,
    weights: weights.map((w) => ({
      measurementDate: w.measurementDate,
      weightKg: w.weightKg,
      notes: w.notes
    })),
    weightSummaryRows,
    targetWeight,
    weightUnitLabel,
    includeNutritionSection,
    nutritionSummaryRows,
    calorieGoal: rawCalorieGoal,
    mealRows,
    dailyRows,
    reflections,
    finalSummaryItems
  };
}

export async function gatherReportDataset(
  start: string,
  end: string,
  periodTitle: string,
  lang: AppLanguage
): Promise<ReportDataset> {
  const now = new Date();
  const [settingsArr, profileArr, sessionsRaw, weightsRaw, reflectionsRaw] = await Promise.all([
    db.settings.toArray(),
    db.userProfile.toArray(),
    db.workoutSessions.where('workoutDate').between(start, end, true, true).toArray(),
    db.bodyWeightMeasurements.where('measurementDate').between(start, end, true, true).toArray(),
    db.dailyReflections.where('reflectionDate').between(start, end, true, true).toArray()
  ]);

  const settings = settingsArr[0];
  const profile = profileArr[0];

  const completedSessions = sessionsRaw.filter((s) => s.status === 'completed');
  const exercisesByWorkout = new Map<number, Exercise[]>();
  const setsByExercise = new Map<number, ExerciseSet[]>();

  for (const s of completedSessions) {
    if (s.id === undefined) continue;
    const exList = await db.exercises.where('workoutId').equals(s.id).toArray();
    exercisesByWorkout.set(s.id, exList);
    for (const ex of exList) {
      if (ex.id === undefined) continue;
      const sets = await db.exerciseSets.where('exerciseId').equals(ex.id).toArray();
      setsByExercise.set(ex.id, sets);
    }
  }

  const mealsRaw = await db.nutritionMeals.where('mealDate').between(start, end, true, true).toArray();
  const shouldLoadFoods = Boolean(settings?.calorieTrackingEnabled) || mealsRaw.length > 0;
  const foodItems = shouldLoadFoods ? await db.foodItems.toArray() : [];

  return buildReportDataset({
    start,
    end,
    periodTitle,
    generatedDate: getLocalDateString(now),
    lang,
    settings,
    profile,
    sessions: completedSessions,
    exercisesByWorkout,
    setsByExercise,
    weights: weightsRaw,
    meals: mealsRaw,
    foodItems,
    reflections: reflectionsRaw
  });
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const paragraphs = (text || '').split(/\r?\n/);
  const lines: string[] = [];

  for (const paragraph of paragraphs) {
    const words = paragraph.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      if (paragraphs.length > 1) lines.push('');
      continue;
    }
    let currentLine = words[0];
    for (let i = 1; i < words.length; i++) {
      const candidate = `${currentLine} ${words[i]}`;
      if (ctx.measureText(candidate).width <= maxWidth) {
        currentLine = candidate;
      } else {
        lines.push(currentLine);
        currentLine = words[i];
      }
    }
    lines.push(currentLine);
  }

  return lines.length > 0 ? lines : [''];
}

function ensureSpace(doc: jsPDF, currentY: number, neededHeight: number): number {
  const pageHeight = doc.internal.pageSize.getHeight();
  if (currentY + neededHeight > pageHeight - 20) {
    doc.addPage();
    return 24;
  }
  return currentY;
}

function formatSectionLabel(index: number, title: string, rtl: boolean): string {
  const numStr = String(index).padStart(2, '0');
  return rtl ? `${ltrSpan(numStr)} · ${title}` : `${numStr}  ${title}`;
}

interface RtlTableOptions {
  colRatios: number[];
  ltrCols?: boolean[];
}

async function generateRtlCanvasPDF(data: ReportDataset, lang: AppLanguage): Promise<void> {
  const t = getAppTranslations(lang);
  const r = t.reports;

  if (typeof document !== 'undefined' && document.fonts) {
    try {
      await Promise.all([
        document.fonts.ready,
        document.fonts.load("400 18px 'Noto Sans Arabic'"),
        document.fonts.load("600 18px 'Noto Sans Arabic'"),
        document.fonts.load("700 26px 'Noto Sans Arabic'")
      ]);
    } catch {
      // Proceed cleanly with system fallback if offline font cache unavailable
    }
  }

  // A4 crisp print grid (1240 x 1754 px)
  const W = 1240;
  const H = 1754;
  const M = 76;
  const CW = W - M * 2;
  const TOP_CONTENT_Y = 104;
  const FOOTER_Y = H - 56;
  const MAX_Y = H - 104;
  const FONT_FAMILY = "'Noto Sans Arabic', 'Inter', system-ui, sans-serif";

  const pages: HTMLCanvasElement[] = [];
  let canvas = document.createElement('canvas');
  let ctx = canvas.getContext('2d')!;
  let y = M;

  const drawText = (
    text: string,
    x: number,
    yBaseline: number,
    size: number,
    weight: string,
    color: string,
    direction: 'rtl' | 'ltr',
    align: CanvasTextAlign
  ) => {
    ctx.save();
    ctx.direction = direction;
    ctx.font = `${weight} ${size}px ${FONT_FAMILY}`;
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.fillText(text, x, yBaseline);
    ctx.restore();
  };

  const initPage = (isFirstPage = false) => {
    canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, W, H);
    ctx.direction = 'rtl';
    pages.push(canvas);

    if (isFirstPage) {
      y = M;
    } else {
      // Clean running header on continuation pages
      drawText(r.pdfRunningHeader, W - M, 54, 15, '600', '#64748B', 'rtl', 'right');
      drawText(`${data.start} – ${data.end}`, M, 54, 15, '500', '#64748B', 'ltr', 'left');
      ctx.fillStyle = '#E2E8F0';
      ctx.fillRect(M, 70, CW, 1.5);
      y = TOP_CONTENT_Y;
    }
  };

  const ensureY = (needed: number) => {
    if (y + needed > MAX_Y) {
      initPage(false);
    }
  };

  let sectionCounter = 0;
  const drawSectionHeading = (title: string) => {
    sectionCounter += 1;
    ensureY(92);
    y += 14;
    const labeled = formatSectionLabel(sectionCounter, title, true);
    drawText(labeled, W - M, y + 24, 24, '700', '#0F172A', 'rtl', 'right');
    y += 38;
    ctx.fillStyle = '#CBD5E1';
    ctx.fillRect(M, y, CW, 1.5);
    y += 20;
  };

  const drawRtlTable = (headers: string[], rows: string[][], options: RtlTableOptions) => {
    const colWidths = options.colRatios.map((ratio) => ratio * CW);
    const ltrCols = options.ltrCols || headers.map(() => false);
    const fontSize = 17.5;
    const lineHeight = 25;
    const padX = 14;
    const padY = 12;

    const renderHeader = () => {
      const hHeight = 44;
      ctx.fillStyle = '#F1F5F9';
      ctx.fillRect(M, y, CW, hHeight);

      ctx.fillStyle = '#334155';
      ctx.fillRect(M, y + hHeight - 2, CW, 2);

      let cursorRight = W - M;
      headers.forEach((h, i) => {
        const w = colWidths[i];
        drawText(h, cursorRight - padX, y + 28, 17, '700', '#0F172A', 'rtl', 'right');
        cursorRight -= w;
      });
      y += hHeight;
    };

    ensureY(96);
    renderHeader();

    rows.forEach((row, rowIdx) => {
      ctx.font = `400 ${fontSize}px ${FONT_FAMILY}`;
      const cellLines = row.map((cell, i) =>
        wrapCanvasText(ctx, cell, Math.max(40, colWidths[i] - padX * 2))
      );
      const maxLines = Math.max(1, ...cellLines.map((l) => l.length));
      const rowHeight = Math.max(40, maxLines * lineHeight + padY * 2);

      if (y + rowHeight > MAX_Y) {
        initPage(false);
        renderHeader();
      }

      ctx.fillStyle = rowIdx % 2 === 1 ? '#F8FAFC' : '#FFFFFF';
      ctx.fillRect(M, y, CW, rowHeight);

      ctx.fillStyle = '#E2E8F0';
      ctx.fillRect(M, y + rowHeight - 1, CW, 1);

      let cursorRight = W - M;
      cellLines.forEach((lines, i) => {
        const w = colWidths[i];
        const isLtrCol = Boolean(ltrCols[i]);
        lines.forEach((line, li) => {
          const textDirection = isLtrCol && line !== '-' ? 'ltr' : 'rtl';
          drawText(
            line,
            cursorRight - padX,
            y + padY + 18 + li * lineHeight,
            fontSize,
            i === 0 ? '600' : '400',
            i === 0 ? '#0F172A' : '#334155',
            textDirection,
            'right'
          );
        });
        cursorRight -= w;
      });

      y += rowHeight;
    });

    y += 22;
  };

  initPage(true);

  // 1. Report Cover & Reporting Period
  drawText('EMAAN FIT', W - M, y + 18, 16, '700', '#475569', 'ltr', 'right');
  y += 34;
  drawText(r.pdfTitle, W - M, y + 34, 34, '700', '#0F172A', 'rtl', 'right');
  y += 48;
  drawText(r.pdfCoverSubtitle, W - M, y + 20, 18, '400', '#64748B', 'rtl', 'right');
  y += 34;

  // Clean cover metadata box
  const metaBoxH = data.athleteName ? 104 : 74;
  ctx.fillStyle = '#F8FAFC';
  ctx.fillRect(M, y, CW, metaBoxH);
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(M, y, CW, metaBoxH);

  drawText(
    `${r.pdfPeriod}: ${data.periodTitle} (${ltrSpan(data.start)} ${r.toWord} ${ltrSpan(data.end)})`,
    W - M - 20,
    y + 32,
    18.5,
    '600',
    '#0F172A',
    'rtl',
    'right'
  );
  drawText(
    `${r.pdfGenerated}: ${ltrSpan(data.generatedDate)}`,
    W - M - 20,
    y + 60,
    17,
    '400',
    '#475569',
    'rtl',
    'right'
  );
  if (data.athleteName) {
    drawText(
      `${r.pdfAthlete}: ${data.athleteName}`,
      W - M - 20,
      y + 88,
      17,
      '600',
      '#1E293B',
      'rtl',
      'right'
    );
  }
  y += metaBoxH + 24;

  // 2. Personal Fitness Profile & Goals (only if recorded)
  if (data.profileRows.length > 0) {
    drawSectionHeading(r.pdfSectionProfile);
    drawRtlTable([r.pdfFieldCol, r.pdfValueCol], data.profileRows, {
      colRatios: [0.38, 0.62]
    });
  }

  // 3. Workout Attendance & Progress
  drawSectionHeading(r.pdfSectionAttendance);
  drawRtlTable([r.pdfMetricCol, r.pdfValueCol], data.attendanceRows, {
    colRatios: [0.38, 0.62]
  });

  // 4. Workout Session History
  drawSectionHeading(r.pdfSectionSessions);
  if (data.sessionHistoryRows.length === 0) {
    ensureY(48);
    drawText(r.pdfNoCompletedSessions, W - M, y + 22, 18.5, '400', '#64748B', 'rtl', 'right');
    y += 42;
  } else {
    drawRtlTable(
      [r.pdfDateCol, r.pdfTimeCol, r.pdfDurationCol, r.pdfMusclesCol, r.pdfExercisesCountCol, r.pdfNotesCol],
      data.sessionHistoryRows,
      {
        colRatios: [0.15, 0.16, 0.11, 0.27, 0.1, 0.21],
        ltrCols: [true, true, false, false, true, false]
      }
    );

    // 5. Exercise Details & Individual Sets
    drawSectionHeading(r.pdfSectionExerciseDetails);
    for (const block of data.sessionBlocks) {
      ensureY(110);
      ctx.fillStyle = '#F8FAFC';
      ctx.fillRect(M, y, CW, 40);
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(W - M - 4, y, 4, 40);
      drawText(block.headerText, W - M - 16, y + 26, 18.5, '700', '#0F172A', 'rtl', 'right');
      y += 48;

      if (block.notesText) {
        ctx.font = `400 17px ${FONT_FAMILY}`;
        const nLines = wrapCanvasText(ctx, block.notesText, CW - 16);
        ensureY(nLines.length * 24 + 12);
        nLines.forEach((line) => {
          drawText(line, W - M - 8, y + 18, 17, '400', '#475569', 'rtl', 'right');
          y += 24;
        });
        y += 8;
      }

      if (block.rows.length > 0) {
        drawRtlTable(
          [r.pdfExerciseCol, r.pdfSetCol, r.pdfPlannedCol, r.pdfActualCol, r.pdfStatusCol],
          block.rows,
          {
            colRatios: [0.43, 0.09, 0.17, 0.17, 0.14],
            ltrCols: [false, true, true, true, false]
          }
        );
      } else {
        y += 12;
      }
    }
  }

  // 6. Body-Weight Progress & Chart
  drawSectionHeading(r.pdfSectionBodyWeight);
  if (data.weights.length === 0) {
    ensureY(48);
    const noWeightMsg = `${r.pdfNoWeightShort}${
      data.targetWeight !== undefined
        ? ` ${t.bodyWeight.targetWeight}: ${ltrSpan(String(data.targetWeight))} ${data.weightUnitLabel}.`
        : ''
    }`;
    drawText(noWeightMsg, W - M, y + 22, 18.5, '400', '#64748B', 'rtl', 'right');
    y += 42;
  } else {
    drawRtlTable([r.pdfMetricCol, r.pdfValueCol], data.weightSummaryRows, {
      colRatios: [0.4, 0.6]
    });

    if (data.weights.length === 1) {
      ensureY(54);
      ctx.font = `400 17px ${FONT_FAMILY}`;
      const noteLines = wrapCanvasText(ctx, r.pdfSinglePointNote, CW - 12);
      noteLines.forEach((line) => {
        drawText(line, W - M, y + 18, 17, '400', '#64748B', 'rtl', 'right');
        y += 24;
      });
      y += 12;
    } else {
      ensureY(270);
      const chartX = M + 84;
      const chartY = y + 14;
      const chartW = CW - 104;
      const chartH = 195;

      const vals = data.weights.map((w) => w.weightKg);
      if (data.targetWeight !== undefined) vals.push(data.targetWeight);
      const minV = Math.min(...vals) - 1;
      const maxV = Math.max(...vals) + 1;
      const midV = (minV + maxV) / 2;

      // Clean white chart surface with light grey gridlines
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(chartX, chartY, chartW, chartH);
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(chartX, chartY, chartW, chartH);

      [0.25, 0.5, 0.75].forEach((ratio) => {
        const gy = chartY + chartH * ratio;
        ctx.beginPath();
        ctx.moveTo(chartX, gy);
        ctx.lineTo(chartX + chartW, gy);
        ctx.stroke();
      });

      drawText(`${maxV.toFixed(1)} ${data.weightUnitLabel}`, chartX - 10, chartY + 14, 15, '500', '#64748B', 'ltr', 'right');
      drawText(`${midV.toFixed(1)} ${data.weightUnitLabel}`, chartX - 10, chartY + chartH / 2 + 5, 15, '500', '#64748B', 'ltr', 'right');
      drawText(`${minV.toFixed(1)} ${data.weightUnitLabel}`, chartX - 10, chartY + chartH, 15, '500', '#64748B', 'ltr', 'right');

      const getCX = (idx: number) => chartX + (idx / (data.weights.length - 1)) * chartW;
      const getCY = (v: number) => chartY + chartH - ((v - minV) / (maxV - minV || 1)) * chartH;

      if (data.targetWeight !== undefined) {
        const ty = getCY(data.targetWeight);
        ctx.save();
        ctx.strokeStyle = '#64748B';
        ctx.lineWidth = 2;
        ctx.setLineDash([8, 6]);
        ctx.beginPath();
        ctx.moveTo(chartX, ty);
        ctx.lineTo(chartX + chartW, ty);
        ctx.stroke();
        ctx.restore();
        drawText(
          `${t.dashboard.targetWeight}: ${ltrSpan(String(data.targetWeight))} ${data.weightUnitLabel}`,
          chartX + chartW - 10,
          ty - 8,
          15,
          '600',
          '#475569',
          'rtl',
          'right'
        );
      }

      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      data.weights.forEach((w, i) => {
        const px = getCX(i);
        const py = getCY(w.weightKg);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      data.weights.forEach((w, i) => {
        const px = getCX(i);
        const py = getCY(w.weightKg);
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(px, py, 6.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#0F172A';
        ctx.beginPath();
        ctx.arc(px, py, 4.5, 0, Math.PI * 2);
        ctx.fill();
      });

      drawText(data.weights[0].measurementDate, chartX, chartY + chartH + 24, 15, '500', '#64748B', 'ltr', 'left');
      drawText(
        data.weights[data.weights.length - 1].measurementDate,
        chartX + chartW,
        chartY + chartH + 24,
        15,
        '500',
        '#64748B',
        'ltr',
        'right'
      );

      y = chartY + chartH + 46;
    }

    drawRtlTable(
      [r.pdfDateCol, r.pdfWeightKgCol, r.pdfTargetKgCol, r.pdfNotesCol],
      data.weights.map((w) => [
        w.measurementDate,
        `${w.weightKg} ${data.weightUnitLabel}`,
        data.targetWeight !== undefined ? `${data.targetWeight} ${data.weightUnitLabel}` : '-',
        w.notes?.trim() || '-'
      ]),
      {
        colRatios: [0.2, 0.18, 0.18, 0.44],
        ltrCols: [true, true, true, false]
      }
    );
  }

  // 7. Nutrition & Calorie Summary
  if (data.includeNutritionSection) {
    drawSectionHeading(r.pdfSectionNutrition);
    if (data.mealRows.length === 0) {
      ensureY(48);
      drawText(r.pdfNoMealsPeriod, W - M, y + 22, 18.5, '400', '#64748B', 'rtl', 'right');
      y += 42;
    } else {
      drawRtlTable([r.pdfMetricCol, r.pdfValueCol], data.nutritionSummaryRows, {
        colRatios: [0.42, 0.58]
      });

      ensureY(140);
      drawText(r.pdfDailyTotalsSectionLabel, W - M, y + 18, 18, '700', '#1E293B', 'rtl', 'right');
      y += 28;
      drawRtlTable(
        [r.pdfDateCol, r.pdfDailyTotalCol, r.pdfDailyGoalCol, r.pdfBalanceCol],
        data.dailyRows,
        {
          colRatios: [0.2, 0.24, 0.24, 0.32],
          ltrCols: [true, true, true, false]
        }
      );

      ensureY(140);
      drawText(r.pdfMealsSectionLabel, W - M, y + 18, 18, '700', '#1E293B', 'rtl', 'right');
      y += 28;
      drawRtlTable(
        [r.pdfDateCol, r.pdfCategoryCol, r.pdfTimeCol, r.pdfFoodItemsCol, r.pdfMealCaloriesCol],
        data.mealRows,
        {
          colRatios: [0.15, 0.14, 0.1, 0.44, 0.17],
          ltrCols: [true, false, true, false, true]
        }
      );
    }
  }

  // 8. Personal Reflections (if available)
  if (data.reflections.length > 0) {
    drawSectionHeading(r.pdfSectionReflections);
    drawRtlTable(
      [r.pdfDateCol, r.pdfReflectionCol],
      data.reflections.map((rf) => [rf.date, rf.text]),
      {
        colRatios: [0.2, 0.8],
        ltrCols: [true, false]
      }
    );
  }

  // 9. Final Progress Summary
  drawSectionHeading(r.pdfSectionFinalSummary);
  if (!data.hasAnyRecords || data.finalSummaryItems.length === 0) {
    ensureY(72);
    ctx.font = `400 18px ${FONT_FAMILY}`;
    const emptyLines = wrapCanvasText(ctx, r.pdfNoRecordPeriod, CW - 36);
    const boxH = emptyLines.length * 26 + 30;
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(M, y, CW, boxH);
    ctx.strokeStyle = '#E2E8F0';
    ctx.strokeRect(M, y, CW, boxH);
    emptyLines.forEach((line, i) => {
      drawText(line, W - M - 18, y + 30 + i * 26, 18, '400', '#475569', 'rtl', 'right');
    });
    y += boxH + 16;
  } else {
    drawRtlTable(
      [r.pdfMetricCol, r.pdfValueCol],
      data.finalSummaryItems.map((item) => [item.label, item.value]),
      { colRatios: [0.34, 0.66] }
    );
  }

  // Add Footers to every rendered page
  const totalPages = pages.length;
  pages.forEach((pCanvas, idx) => {
    const pCtx = pCanvas.getContext('2d')!;
    pCtx.save();
    pCtx.fillStyle = '#E2E8F0';
    pCtx.fillRect(M, FOOTER_Y - 22, CW, 1);

    pCtx.direction = 'rtl';
    pCtx.font = `500 15px ${FONT_FAMILY}`;
    pCtx.fillStyle = '#64748B';
    pCtx.textAlign = 'right';
    pCtx.fillText(
      `${r.pdfFooterBrand} · ${ltrSpan(data.start)} ${r.toWord} ${ltrSpan(data.end)}`,
      W - M,
      FOOTER_Y
    );

    pCtx.textAlign = 'left';
    pCtx.fillText(
      `${r.pdfPageOf} ${ltrSpan(String(idx + 1))} ${r.pdfOfWord} ${ltrSpan(String(totalPages))}`,
      M,
      FOOTER_Y
    );
    pCtx.restore();
  });

  // Pack rendered pages into jsPDF
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  pages.forEach((pCanvas, idx) => {
    if (idx > 0) doc.addPage();
    const imgData = pCanvas.toDataURL('image/png');
    doc.addImage(imgData, 'PNG', 0, 0, pageW, pageH);
  });

  doc.save(`EmaanFit_Report_${data.start}_to_${data.end}.pdf`);
}

export async function generatePDFReport(
  startDateStr?: string,
  endDateStr?: string,
  periodTitle?: string,
  lang: AppLanguage = getStoredPreferredLanguage()
) {
  const t = getAppTranslations(lang);
  const r = t.reports;
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();

  const start = startDateStr || getLocalDateString(new Date(year, month, 1));
  const end = endDateStr || getLocalDateString(new Date(year, month + 1, 0));

  if (start > end) {
    throw new Error(r.invalidRangeError);
  }

  const effectiveTitle = periodTitle || r.currentMonth;
  const data = await gatherReportDataset(start, end, effectiveTitle, lang);

  if (isRtlLanguage(lang)) {
    await generateRtlCanvasPDF(data, lang);
    return;
  }

  // Crisp editorial vector jsPDF for LTR English
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const marginX = 15;
  const contentW = pageWidth - marginX * 2;
  let currentY = 18;
  let sectionCounter = 0;

  const drawSectionHeading = (title: string) => {
    sectionCounter += 1;
    currentY = ensureSpace(doc, currentY, 22);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(15, 23, 42);
    doc.text(formatSectionLabel(sectionCounter, title, false), marginX, currentY);
    currentY += 2.5;
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.35);
    doc.line(marginX, currentY, pageWidth - marginX, currentY);
    currentY += 5.5;
  };

  const journalTableDefaults = {
    theme: 'plain' as const,
    showHead: 'everyPage' as const,
    rowPageBreak: 'avoid' as const,
    headStyles: {
      fillColor: [241, 245, 249] as [number, number, number],
      textColor: [15, 23, 42] as [number, number, number],
      fontStyle: 'bold' as const,
      fontSize: 8.5,
      cellPadding: { top: 2.8, bottom: 2.8, left: 3, right: 3 },
      lineColor: [51, 65, 85] as [number, number, number],
      lineWidth: { bottom: 0.4 }
    },
    styles: {
      font: 'helvetica',
      fontSize: 8.5,
      textColor: [30, 41, 59] as [number, number, number],
      cellPadding: { top: 2.6, bottom: 2.6, left: 3, right: 3 },
      lineColor: [226, 232, 240] as [number, number, number],
      lineWidth: { bottom: 0.2 }
    },
    alternateRowStyles: {
      fillColor: [248, 250, 252] as [number, number, number]
    },
    margin: { top: 22, left: marginX, right: marginX, bottom: 18 }
  };

  // 1. Report Cover & Reporting Period
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  doc.text('EMAAN FIT', marginX, currentY);
  currentY += 7;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(19);
  doc.setTextColor(15, 23, 42);
  doc.text(r.pdfTitle, marginX, currentY);
  currentY += 5.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(100, 116, 139);
  doc.text(r.pdfCoverSubtitle, marginX, currentY);
  currentY += 6;

  // Clean subtle metadata box
  const metaBoxH = data.athleteName ? 20 : 15;
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.35);
  doc.rect(marginX, currentY, contentW, metaBoxH, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(15, 23, 42);
  doc.text(`${r.pdfPeriod}: ${data.periodTitle} (${start} ${r.toWord} ${end})`, marginX + 4, currentY + 5.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(71, 85, 105);
  doc.text(`${r.pdfGenerated}: ${data.generatedDate}`, marginX + 4, currentY + 11);

  if (data.athleteName) {
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(30, 41, 59);
    doc.text(`${r.pdfAthlete}: ${data.athleteName}`, marginX + 4, currentY + 16.5);
  }
  currentY += metaBoxH + 10;

  // 2. Personal Fitness Profile & Goals (only if recorded)
  if (data.profileRows.length > 0) {
    drawSectionHeading(r.pdfSectionProfile);
    autoTable(doc, {
      ...journalTableDefaults,
      startY: currentY,
      head: [[r.pdfFieldCol, r.pdfValueCol]],
      body: data.profileRows,
      columnStyles: {
        0: { cellWidth: 68, fontStyle: 'bold' },
        1: { cellWidth: contentW - 68 }
      }
    });
    currentY = ((doc as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY || currentY + 20) + 9;
  }

  // 3. Workout Attendance & Progress
  drawSectionHeading(r.pdfSectionAttendance);
  autoTable(doc, {
    ...journalTableDefaults,
    startY: currentY,
    head: [[r.pdfMetricCol, r.pdfValueCol]],
    body: data.attendanceRows,
    columnStyles: {
      0: { cellWidth: 68, fontStyle: 'bold' },
      1: { cellWidth: contentW - 68 }
    }
  });
  currentY = ((doc as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY || currentY + 20) + 9;

  // 4. Workout Session History
  drawSectionHeading(r.pdfSectionSessions);
  if (data.sessionHistoryRows.length === 0) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(100, 116, 139);
    doc.text(r.pdfNoCompletedSessions, marginX, currentY);
    currentY += 10;
  } else {
    autoTable(doc, {
      ...journalTableDefaults,
      startY: currentY,
      head: [[r.pdfDateCol, r.pdfTimeCol, r.pdfDurationCol, r.pdfMusclesCol, r.pdfExercisesCountCol, r.pdfNotesCol]],
      body: data.sessionHistoryRows,
      styles: { ...journalTableDefaults.styles, fontSize: 8 },
      headStyles: { ...journalTableDefaults.headStyles, fontSize: 8 },
      columnStyles: {
        0: { cellWidth: 24, fontStyle: 'bold' },
        1: { cellWidth: 26 },
        2: { cellWidth: 18 },
        3: { cellWidth: 48 },
        4: { cellWidth: 18 },
        5: { cellWidth: contentW - 134 }
      }
    });
    currentY = ((doc as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY || currentY + 20) + 9;

    // 5. Exercise Details & Individual Sets
    drawSectionHeading(r.pdfSectionExerciseDetails);
    for (const block of data.sessionBlocks) {
      currentY = ensureSpace(doc, currentY, 26);

      // Subtle charcoal session bar
      doc.setFillColor(248, 250, 252);
      doc.rect(marginX, currentY - 3.5, contentW, 7.5, 'F');
      doc.setFillColor(15, 23, 42);
      doc.rect(marginX, currentY - 3.5, 1.2, 7.5, 'F');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(15, 23, 42);
      doc.text(block.headerText, marginX + 3.5, currentY + 1.5);
      currentY += 6.5;

      if (block.notesText) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.2);
        doc.setTextColor(71, 85, 105);
        const noteLines = doc.splitTextToSize(block.notesText, contentW - 4);
        currentY = ensureSpace(doc, currentY, noteLines.length * 4 + 3);
        doc.text(noteLines, marginX + 2, currentY);
        currentY += noteLines.length * 4 + 2;
      }

      if (block.rows.length > 0) {
        autoTable(doc, {
          ...journalTableDefaults,
          startY: currentY,
          head: [[r.pdfExerciseCol, r.pdfSetCol, r.pdfPlannedCol, r.pdfActualCol, r.pdfStatusCol]],
          body: block.rows,
          styles: { ...journalTableDefaults.styles, fontSize: 8, cellPadding: 2.3 },
          headStyles: { ...journalTableDefaults.headStyles, fontSize: 8, cellPadding: 2.3 },
          columnStyles: {
            0: { cellWidth: 76, fontStyle: 'bold' },
            1: { cellWidth: 14 },
            2: { cellWidth: 32 },
            3: { cellWidth: 32 },
            4: { cellWidth: contentW - 154 }
          }
        });
        currentY = ((doc as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY || currentY + 16) + 7;
      } else {
        currentY += 5;
      }
    }
  }

  // 6. Body-Weight Progress & Chart
  drawSectionHeading(r.pdfSectionBodyWeight);
  if (data.weights.length === 0) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(100, 116, 139);
    doc.text(
      `${r.pdfNoWeightShort}${
        data.targetWeight !== undefined
          ? ` ${t.bodyWeight.targetWeight}: ${data.targetWeight} ${data.weightUnitLabel}.`
          : ''
      }`,
      marginX,
      currentY
    );
    currentY += 10;
  } else {
    autoTable(doc, {
      ...journalTableDefaults,
      startY: currentY,
      head: [[r.pdfMetricCol, r.pdfValueCol]],
      body: data.weightSummaryRows,
      columnStyles: {
        0: { cellWidth: 68, fontStyle: 'bold' },
        1: { cellWidth: contentW - 68 }
      }
    });
    currentY = ((doc as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY || currentY + 18) + 6;

    if (data.weights.length === 1) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(100, 116, 139);
      const lines = doc.splitTextToSize(r.pdfSinglePointNote, contentW);
      currentY = ensureSpace(doc, currentY, lines.length * 4 + 4);
      doc.text(lines, marginX, currentY);
      currentY += lines.length * 4 + 4;
    } else {
      currentY = ensureSpace(doc, currentY, 54);
      const chartX = marginX + 16;
      const chartY = currentY + 2;
      const chartW = contentW - 18;
      const chartH = 38;

      const vals = data.weights.map((w) => w.weightKg);
      if (data.targetWeight !== undefined) vals.push(data.targetWeight);
      const minV = Math.min(...vals) - 1;
      const maxV = Math.max(...vals) + 1;
      const midV = (minV + maxV) / 2;

      doc.setDrawColor(226, 232, 240);
      doc.setLineWidth(0.3);
      doc.rect(chartX, chartY, chartW, chartH);
      [0.25, 0.5, 0.75].forEach((ratio) => {
        doc.line(chartX, chartY + chartH * ratio, chartX + chartW, chartY + chartH * ratio);
      });

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(100, 116, 139);
      doc.text(`${maxV.toFixed(1)} ${data.weightUnitLabel}`, marginX, chartY + 3);
      doc.text(`${midV.toFixed(1)} ${data.weightUnitLabel}`, marginX, chartY + chartH / 2 + 1);
      doc.text(`${minV.toFixed(1)} ${data.weightUnitLabel}`, marginX, chartY + chartH);

      const getPdfX = (idx: number) => chartX + (idx / (data.weights.length - 1)) * chartW;
      const getPdfY = (v: number) => chartY + chartH - ((v - minV) / (maxV - minV || 1)) * chartH;

      if (data.targetWeight !== undefined) {
        const ty = getPdfY(data.targetWeight);
        doc.setDrawColor(100, 116, 139);
        doc.setLineWidth(0.35);
        doc.setLineDashPattern([2, 1.5], 0);
        doc.line(chartX, ty, chartX + chartW, ty);
        doc.setLineDashPattern([], 0);
        doc.setTextColor(71, 85, 105);
        doc.text(
          `${t.dashboard.targetWeight}: ${data.targetWeight} ${data.weightUnitLabel}`,
          chartX + chartW - 2,
          ty - 1.5,
          { align: 'right' }
        );
      }

      doc.setDrawColor(15, 23, 42);
      doc.setLineWidth(0.7);
      for (let i = 0; i < data.weights.length - 1; i++) {
        doc.line(
          getPdfX(i),
          getPdfY(data.weights[i].weightKg),
          getPdfX(i + 1),
          getPdfY(data.weights[i + 1].weightKg)
        );
      }
      for (let i = 0; i < data.weights.length; i++) {
        const px = getPdfX(i);
        const py = getPdfY(data.weights[i].weightKg);
        doc.setFillColor(255, 255, 255);
        doc.circle(px, py, 1.4, 'F');
        doc.setFillColor(15, 23, 42);
        doc.circle(px, py, 0.95, 'F');
      }

      doc.setTextColor(100, 116, 139);
      doc.text(data.weights[0].measurementDate, chartX, chartY + chartH + 4.5);
      doc.text(
        data.weights[data.weights.length - 1].measurementDate,
        chartX + chartW,
        chartY + chartH + 4.5,
        { align: 'right' }
      );
      currentY = chartY + chartH + 10;
    }

    autoTable(doc, {
      ...journalTableDefaults,
      startY: currentY,
      head: [[r.pdfDateCol, r.pdfWeightKgCol, r.pdfTargetKgCol, r.pdfNotesCol]],
      body: data.weights.map((w) => [
        w.measurementDate,
        `${w.weightKg} ${data.weightUnitLabel}`,
        data.targetWeight !== undefined ? `${data.targetWeight} ${data.weightUnitLabel}` : '-',
        w.notes?.trim() || '-'
      ]),
      columnStyles: {
        0: { cellWidth: 32, fontStyle: 'bold' },
        1: { cellWidth: 30 },
        2: { cellWidth: 30 },
        3: { cellWidth: contentW - 92 }
      }
    });
    currentY = ((doc as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY || currentY + 20) + 9;
  }

  // 7. Nutrition & Calorie Summary
  if (data.includeNutritionSection) {
    drawSectionHeading(r.pdfSectionNutrition);
    if (data.mealRows.length === 0) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(100, 116, 139);
      doc.text(r.pdfNoMealsPeriod, marginX, currentY);
      currentY += 10;
    } else {
      autoTable(doc, {
        ...journalTableDefaults,
        startY: currentY,
        head: [[r.pdfMetricCol, r.pdfValueCol]],
        body: data.nutritionSummaryRows,
        columnStyles: {
          0: { cellWidth: 68, fontStyle: 'bold' },
          1: { cellWidth: contentW - 68 }
        }
      });
      currentY = ((doc as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY || currentY + 18) + 6;

      currentY = ensureSpace(doc, currentY, 34);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(30, 41, 59);
      doc.text(r.pdfDailyTotalsSectionLabel, marginX, currentY);
      currentY += 3;

      autoTable(doc, {
        ...journalTableDefaults,
        startY: currentY,
        head: [[r.pdfDateCol, r.pdfDailyTotalCol, r.pdfDailyGoalCol, r.pdfBalanceCol]],
        body: data.dailyRows,
        columnStyles: {
          0: { cellWidth: 34, fontStyle: 'bold' },
          1: { cellWidth: 42 },
          2: { cellWidth: 42 },
          3: { cellWidth: contentW - 118 }
        }
      });
      currentY = ((doc as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY || currentY + 18) + 7;

      currentY = ensureSpace(doc, currentY, 34);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(30, 41, 59);
      doc.text(r.pdfMealsSectionLabel, marginX, currentY);
      currentY += 3;

      autoTable(doc, {
        ...journalTableDefaults,
        startY: currentY,
        head: [[r.pdfDateCol, r.pdfCategoryCol, r.pdfTimeCol, r.pdfFoodItemsCol, r.pdfMealCaloriesCol]],
        body: data.mealRows,
        styles: { ...journalTableDefaults.styles, fontSize: 8, cellPadding: 2.3 },
        headStyles: { ...journalTableDefaults.headStyles, fontSize: 8, cellPadding: 2.3 },
        columnStyles: {
          0: { cellWidth: 24, fontStyle: 'bold' },
          1: { cellWidth: 24 },
          2: { cellWidth: 16 },
          3: { cellWidth: contentW - 92 },
          4: { cellWidth: 28 }
        }
      });
      currentY = ((doc as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY || currentY + 20) + 9;
    }
  }

  // 8. Personal Reflections (if available)
  if (data.reflections.length > 0) {
    drawSectionHeading(r.pdfSectionReflections);
    autoTable(doc, {
      ...journalTableDefaults,
      startY: currentY,
      head: [[r.pdfDateCol, r.pdfReflectionCol]],
      body: data.reflections.map((rf) => [rf.date, rf.text]),
      columnStyles: {
        0: { cellWidth: 32, fontStyle: 'bold' },
        1: { cellWidth: contentW - 32 }
      }
    });
    currentY = ((doc as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY || currentY + 20) + 9;
  }

  // 9. Final Progress Summary
  drawSectionHeading(r.pdfSectionFinalSummary);
  if (!data.hasAnyRecords || data.finalSummaryItems.length === 0) {
    const emptyLines = doc.splitTextToSize(r.pdfNoRecordPeriod, contentW - 8);
    const boxH = emptyLines.length * 4.5 + 8;
    currentY = ensureSpace(doc, currentY, boxH + 4);
    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(226, 232, 240);
    doc.rect(marginX, currentY, contentW, boxH, 'FD');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(71, 85, 105);
    doc.text(emptyLines, marginX + 4, currentY + 6);
  } else {
    autoTable(doc, {
      ...journalTableDefaults,
      startY: currentY,
      head: [[r.pdfMetricCol, r.pdfValueCol]],
      body: data.finalSummaryItems.map((item) => [item.label, item.value]),
      columnStyles: {
        0: { cellWidth: 58, fontStyle: 'bold' },
        1: { cellWidth: contentW - 58 }
      }
    });
  }

  // Consistent running headers (pages 2+) and footers (all pages)
  const pageCount = doc.getNumberOfPages();
  const pageHeight = doc.internal.pageSize.getHeight();
  for (let p = 1; p <= pageCount; p++) {
    doc.setPage(p);
    if (p > 1) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(100, 116, 139);
      doc.text(r.pdfRunningHeader, marginX, 11.5);
      doc.setFont('helvetica', 'normal');
      doc.text(`${start} – ${end}`, pageWidth - marginX, 11.5, { align: 'right' });
      doc.setDrawColor(226, 232, 240);
      doc.setLineWidth(0.3);
      doc.line(marginX, 14, pageWidth - marginX, 14);
    }

    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.3);
    doc.line(marginX, pageHeight - 13, pageWidth - marginX, pageHeight - 13);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text(`${r.pdfFooterBrand} · ${start} ${r.toWord} ${end}`, marginX, pageHeight - 8);
    doc.text(`${r.pdfPageOf} ${p} ${r.pdfOfWord} ${pageCount}`, pageWidth - marginX, pageHeight - 8, {
      align: 'right'
    });
  }

  doc.save(`EmaanFit_Report_${start}_to_${end}.pdf`);
}
