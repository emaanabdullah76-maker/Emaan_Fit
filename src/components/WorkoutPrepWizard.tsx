import React, { useEffect, useRef, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, getLocalDateString, getLocalTimeString } from '../db/db';
import { useFeedback } from '../context/FeedbackContext';
import { getExerciseHistoryStats, deleteWorkoutSessionCascade, type ExerciseHistoryStats } from '../utils/exerciseStats';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  Check,
  Dumbbell,
  Edit2,
  Info,
  Play,
  Plus,
  Search,
  Timer,
  Trash2,
  Trophy,
  X
} from 'lucide-react';
import { ExerciseTargetThumbnail } from './MuscleAnatomyIllustration';
import { ExerciseDetailModal } from './ExerciseDetailModal';
import { resolveBuiltInExerciseAnatomy } from '../data/exerciseAnatomy';
import { translateAnatomyUi, translateMuscleLabel } from '../data/exerciseAnatomyTranslations';
import { useAppLanguage } from '../utils/useAppLanguage';
import type { ExerciseLibraryItem } from '../types/fitness';

export const MUSCLE_GROUP_OPTIONS = [
  'Chest',
  'Back',
  'Shoulders',
  'Biceps',
  'Triceps',
  'Legs',
  'Abs',
  'Forearms',
  'Full Body'
];

export interface PlannedSetDraft {
  weightKg: number;
  repetitions: number;
}

export interface PlannedExerciseDraft {
  tempId: string;
  exerciseName: string;
  muscleGroup: string;
  minRepsInput: string;
  maxRepsInput: string;
  notes: string;
  sets: PlannedSetDraft[];
}

interface WorkoutPrepWizardProps {
  workoutDate: string;
  onCancel: () => void;
  onWorkoutStarted: (sessionId: number) => void;
  onUndoWorkoutStarted?: () => void;
}

export const WorkoutPrepWizard: React.FC<WorkoutPrepWizardProps> = ({
  workoutDate,
  onCancel,
  onWorkoutStarted,
  onUndoWorkoutStarted
}) => {
  const { runOperation, notifyError } = useFeedback();
  const { lang, t, dir } = useAppLanguage();
  const ui = translateAnatomyUi(lang);
  const library = useLiveQuery(() => db.exerciseLibrary.toArray());
  const settingsList = useLiveQuery(() => db.settings.toArray());
  const settings = settingsList?.[0];

  const defaultMinReps = settings?.minRepTarget ?? 8;
  const defaultMaxReps = Math.max(defaultMinReps, settings?.maxRepTarget ?? 12);
  const defaultRestSeconds = settings?.defaultRestDurationSeconds ?? 90;

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [restSecondsInput, setRestSecondsInput] = useState<string>('90');
  const [restSettingsLoaded, setRestSettingsLoaded] = useState(false);
  const [selectedMuscleGroups, setSelectedMuscleGroups] = useState<string[]>([]);
  const [plannedExercises, setPlannedExercises] = useState<PlannedExerciseDraft[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllMuscleExercises, setShowAllMuscleExercises] = useState(false);
  const [detailItem, setDetailItem] = useState<ExerciseLibraryItem | null>(null);

  // Custom exercise form
  const [customName, setCustomName] = useState('');
  const [customGroup, setCustomGroup] = useState('General');
  const [isAddingCustom, setIsAddingCustom] = useState(false);
  const [isSavingCustom, setIsSavingCustom] = useState(false);

  // Inline library edit
  const [editingLibItem, setEditingLibItem] = useState<ExerciseLibraryItem | null>(null);
  const [editLibName, setEditLibName] = useState('');
  const [editLibGroup, setEditLibGroup] = useState('Chest');

  // History reference cache by exercise name
  const [historyMap, setHistoryMap] = useState<Record<string, ExerciseHistoryStats>>({});
  const [isStarting, setIsStarting] = useState(false);
  const isStartingRef = useRef(false);

  useEffect(() => {
    if (settings && !restSettingsLoaded) {
      setRestSecondsInput(String(settings.defaultRestDurationSeconds ?? 90));
      setRestSettingsLoaded(true);
    }
  }, [settings, restSettingsLoaded]);

  const parsedRestSeconds = Math.min(
    600,
    Math.max(5, parseInt(restSecondsInput, 10) || defaultRestSeconds)
  );

  const getExerciseRepRange = (ex: PlannedExerciseDraft) => {
    const min = Math.max(1, parseInt(ex.minRepsInput, 10) || defaultMinReps);
    const max = Math.max(min, parseInt(ex.maxRepsInput, 10) || defaultMaxReps);
    return { min, max };
  };

  useEffect(() => {
    if (
      selectedMuscleGroups.length > 0 &&
      customGroup !== 'General' &&
      !selectedMuscleGroups.includes(customGroup)
    ) {
      setCustomGroup(selectedMuscleGroups[0]);
    }
  }, [selectedMuscleGroups, customGroup]);

  useEffect(() => {
    if (step !== 3) return;
    let active = true;
    async function loadStats() {
      const entries: Record<string, ExerciseHistoryStats> = {};
      for (const ex of plannedExercises) {
        if (!entries[ex.exerciseName]) {
          entries[ex.exerciseName] = await getExerciseHistoryStats(ex.exerciseName);
        }
      }
      if (active) setHistoryMap(entries);
    }
    loadStats();
    return () => {
      active = false;
    };
  }, [step, plannedExercises]);

  const toggleMuscleGroup = (group: string) => {
    setSelectedMuscleGroups((prev) =>
      prev.includes(group) ? prev.filter((g) => g !== group) : [...prev, group]
    );
  };

  const addExerciseToPlan = (name: string, muscleGroup: string) => {
    const newItem: PlannedExerciseDraft = {
      tempId: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      exerciseName: name,
      muscleGroup,
      minRepsInput: String(defaultMinReps),
      maxRepsInput: String(defaultMaxReps),
      notes: '',
      sets: [
        { weightKg: 20, repetitions: defaultMinReps },
        { weightKg: 20, repetitions: defaultMinReps },
        { weightKg: 20, repetitions: defaultMinReps }
      ]
    };
    setPlannedExercises((prev) => [...prev, newItem]);
  };

  const removeExerciseFromPlan = (tempId: string) => {
    setPlannedExercises((prev) => prev.filter((e) => e.tempId !== tempId));
  };

  const moveExercise = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= plannedExercises.length) return;
    setPlannedExercises((prev) => {
      const next = [...prev];
      const [moved] = next.splice(index, 1);
      next.splice(target, 0, moved);
      return next;
    });
  };

  const handleCreateCustomExercise = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSavingCustom) return;
    const trimmed = customName.trim();
    if (!trimmed) {
      notifyError(t.prep.errCustomNameRequired);
      return;
    }

    const exists = (library || []).some(
      (item) =>
        item.name.trim().toLowerCase() === trimmed.toLowerCase() &&
        item.muscleGroup === customGroup
    );
    if (exists) {
      notifyError(t.prep.errAlreadyExists);
      return;
    }

    setIsSavingCustom(true);
    const res = await runOperation({
      pendingMessage: t.prep.pendingAddCustom,
      successMessage: `${t.prep.successAdded} "${trimmed}"`,
      errorMessage: t.prep.errCreateCustom,
      undoPendingMessage: t.prep.undoRemoveCustom,
      undoMessage: t.prep.undoCustomDone,
      execute: async () => {
        const libId = Number(
          await db.exerciseLibrary.add({
            name: trimmed,
            muscleGroup: customGroup,
            isCustom: true,
            createdAt: new Date().toISOString()
          })
        );
        return libId;
      },
      onUndo: async (libId) => {
        await db.exerciseLibrary.delete(libId);
      }
    });

    setIsSavingCustom(false);
    if (res.ok) {
      addExerciseToPlan(trimmed, customGroup);
      if (customGroup !== 'General' && !selectedMuscleGroups.includes(customGroup)) {
        setSelectedMuscleGroups((prev) => [...prev, customGroup]);
      }
      setCustomName('');
      setIsAddingCustom(false);
    }
  };

  const handleSaveLibEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingLibItem?.id) return;
    const trimmed = editLibName.trim();
    if (!trimmed) {
      notifyError(t.prep.errExerciseNameEmpty);
      return;
    }

    const prevItem = { ...editingLibItem };
    const res = await runOperation({
      pendingMessage: t.prep.pendingUpdateEx,
      successMessage: `${t.prep.successUpdatedEx} "${trimmed}"`,
      errorMessage: t.prep.errUpdateEx,
      undoPendingMessage: t.prep.undoRestoreEx,
      undoMessage: t.prep.undoEditDone,
      execute: async () => {
        await db.exerciseLibrary.update(prevItem.id!, {
          name: trimmed,
          muscleGroup: editLibGroup
        });
      },
      onUndo: async () => {
        await db.exerciseLibrary.put(prevItem);
      }
    });

    if (res.ok) {
      setEditingLibItem(null);
    }
  };

  const addSet = (tempId: string) => {
    setPlannedExercises((prev) =>
      prev.map((ex) => {
        if (ex.tempId !== tempId) return ex;
        const { min } = getExerciseRepRange(ex);
        const last = ex.sets[ex.sets.length - 1] || { weightKg: 20, repetitions: min };
        return {
          ...ex,
          sets: [...ex.sets, { weightKg: last.weightKg, repetitions: last.repetitions }]
        };
      })
    );
  };

  const removeSet = (tempId: string, setIndex: number) => {
    setPlannedExercises((prev) =>
      prev.map((ex) => {
        if (ex.tempId !== tempId || ex.sets.length <= 1) return ex;
        return {
          ...ex,
          sets: ex.sets.filter((_, idx) => idx !== setIndex)
        };
      })
    );
  };

  const updateSetField = (
    tempId: string,
    setIndex: number,
    field: 'weightKg' | 'repetitions',
    value: number
  ) => {
    const safeVal = Number.isFinite(value) ? Math.max(0, value) : 0;
    setPlannedExercises((prev) =>
      prev.map((ex) => {
        if (ex.tempId !== tempId) return ex;
        return {
          ...ex,
          sets: ex.sets.map((st, idx) => (idx === setIndex ? { ...st, [field]: safeVal } : st))
        };
      })
    );
  };

  const updateExerciseField = (
    tempId: string,
    field: 'notes' | 'muscleGroup' | 'exerciseName' | 'minRepsInput' | 'maxRepsInput',
    value: string
  ) => {
    setPlannedExercises((prev) =>
      prev.map((ex) => (ex.tempId === tempId ? { ...ex, [field]: value } : ex))
    );
  };

  const handleConfirmStartWorkout = async () => {
    if (isStarting || isStartingRef.current || plannedExercises.length === 0) return;
    isStartingRef.current = true;
    setIsStarting(true);

    try {
      const res = await runOperation({
        pendingMessage: t.prep.pendingStartWorkout,
        successMessage: t.prep.successStartWorkout,
        errorMessage: t.prep.errStartWorkout,
        undoPendingMessage: t.prep.undoCancelStart,
        undoMessage: t.prep.undoStartDone,
        execute: async () => {
          const now = new Date();
          const chosenWorkoutDate = workoutDate || getLocalDateString(now);
          const startTime = getLocalTimeString(now);
          const nowIso = now.toISOString();

          const sessionId = await db.transaction(
            'rw',
            [db.workoutSessions, db.exercises, db.exerciseSets, db.settings],
            async () => {
              if (settings?.id) {
                await db.settings.update(settings.id, {
                  defaultRestDurationSeconds: parsedRestSeconds,
                  updatedAt: nowIso
                });
              }

              // Ensure no stale in_progress session lingers from an interrupted run
              const staleActive = await db.workoutSessions
                .where('status')
                .equals('in_progress')
                .toArray();
              for (const old of staleActive) {
                if (old.id) {
                  await db.workoutSessions.update(old.id, {
                    status: 'completed',
                    endTime: startTime,
                    endedAtIso: nowIso,
                    updatedAt: nowIso
                  });
                }
              }

              const newSessionId = await db.workoutSessions.add({
                workoutDate: chosenWorkoutDate,
                startTime,
                startedAtIso: nowIso,
                durationMinutes: 0,
                status: 'in_progress',
                muscleGroups:
                  selectedMuscleGroups.length > 0
                    ? selectedMuscleGroups
                    : Array.from(new Set(plannedExercises.map((e) => e.muscleGroup))),
                restDurationSeconds: parsedRestSeconds,
                notes: '',
                createdAt: nowIso,
                updatedAt: nowIso
              });

              for (let i = 0; i < plannedExercises.length; i++) {
                const ex = plannedExercises[i];
                const exRange = getExerciseRepRange(ex);
                const exId = await db.exercises.add({
                  workoutId: Number(newSessionId),
                  exerciseName: ex.exerciseName.trim() || 'Exercise',
                  muscleGroup: ex.muscleGroup,
                  minRepTarget: exRange.min,
                  maxRepTarget: exRange.max,
                  notes: ex.notes.trim(),
                  order: i + 1,
                  completed: false,
                  skipped: false
                });

                for (let s = 0; s < ex.sets.length; s++) {
                  const st = ex.sets[s];
                  await db.exerciseSets.add({
                    exerciseId: Number(exId),
                    setNumber: s + 1,
                    plannedWeightKg: st.weightKg,
                    plannedRepetitions: st.repetitions,
                    weightKg: st.weightKg,
                    repetitions: st.repetitions,
                    completed: false,
                    createdAt: nowIso
                  });
                }
              }

              return Number(newSessionId);
            }
          );

          return { sessionId };
        },
        onUndo: async ({ sessionId }) => {
          await deleteWorkoutSessionCascade(sessionId);
          onUndoWorkoutStarted?.();
        }
      });

      if (res.ok) {
        onWorkoutStarted(res.data.sessionId);
      }
    } finally {
      isStartingRef.current = false;
      setIsStarting(false);
    }
  };

  const filteredLibrary = (library || []).filter((item) => {
    const anatomy = resolveBuiltInExerciseAnatomy(item.name, item.isCustom);
    const targetText = anatomy
      ? `${anatomy.primaryTargetLabel} ${translateMuscleLabel(lang, anatomy.primaryTargetLabel)}`
      : '';
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.muscleGroup.toLowerCase().includes(q) ||
      targetText.toLowerCase().includes(q);
    const matchesGroup =
      showAllMuscleExercises ||
      selectedMuscleGroups.length === 0 ||
      selectedMuscleGroups.includes(item.muscleGroup) ||
      (item.isCustom && item.muscleGroup === 'General');
    return matchesSearch && matchesGroup;
  });

  const totalPlannedSets = plannedExercises.reduce((acc, ex) => acc + ex.sets.length, 0);

  return (
    <main dir={dir} className="flex-1 px-4 pt-4 pb-24 flex flex-col gap-4 max-w-md mx-auto w-full">
      {/* Header */}
      <header className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={step === 1 ? onCancel : () => setStep((s) => (s - 1) as 1 | 2 | 3 | 4)}
            aria-label={step === 1 ? t.common.cancel : t.common.back}
            className="w-9 h-9 rounded-xl bg-white ring-1 ring-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-50 transition-colors"
          >
            {step === 1 ? (
              <X className="w-4 h-4" />
            ) : (
              <ArrowLeft className={`w-4 h-4 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
            )}
          </button>
          <div>
            <span className="font-label text-xs text-emerald-700 font-semibold">
              {t.prep.title} · {step}/4
            </span>
            <h1 className="font-headline text-xl font-bold text-slate-900 tracking-tight">
              {step === 1 && t.prep.step1Title}
              {step === 2 && t.prep.step2Title}
              {step === 3 && t.prep.step3Title}
              {step === 4 && t.prep.reviewTitle}
            </h1>
          </div>
        </div>
        <button
          type="button"
          onClick={onCancel}
          className="h-9 px-3 rounded-xl bg-slate-100 text-slate-700 font-label text-xs font-semibold hover:bg-slate-200 transition-colors"
        >
          {t.common.cancel}
        </button>
      </header>

      {/* Progress Bar */}
      <div className="grid grid-cols-4 gap-1.5">
        {[1, 2, 3, 4].map((num) => (
          <div
            key={num}
            className={`h-1.5 rounded-full transition-colors ${
              num <= step ? 'bg-emerald-600' : 'bg-slate-200'
            }`}
          />
        ))}
      </div>

      {/* STEP 1: Select Muscle Groups */}
      {step === 1 && (
        <section className="bg-white rounded-2xl p-4 shadow-[0_2px_10px_rgba(0,0,0,0.04)] ring-1 ring-slate-200 flex flex-col gap-4">
          <p className="font-body text-sm text-slate-600">
            {t.prep.selectMusclesPrompt}
          </p>
          <div className="grid grid-cols-3 gap-2">
            {MUSCLE_GROUP_OPTIONS.map((group) => {
              const selected = selectedMuscleGroups.includes(group);
              return (
                <button
                  key={group}
                  type="button"
                  onClick={() => toggleMuscleGroup(group)}
                  className={`h-10 px-2 rounded-xl font-label text-xs font-semibold transition-all flex items-center justify-center gap-1 ${
                    selected
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {selected && <Check className="w-3.5 h-3.5 shrink-0" />}
                  <span className="truncate">{translateMuscleLabel(lang, group)}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            disabled={selectedMuscleGroups.length === 0}
            onClick={() => setStep(2)}
            className="h-10 w-full rounded-xl bg-slate-900 text-white font-label text-xs font-semibold inline-flex items-center justify-center gap-1.5 disabled:opacity-40 hover:bg-slate-800 transition-colors"
          >
            <span>{t.prep.nextStep}</span>
            <ArrowRight className={`w-4 h-4 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
          </button>
        </section>
      )}

      {/* STEP 2: Select Exercises */}
      {step === 2 && (
        <div className="flex flex-col gap-4">
          <section className="bg-white rounded-2xl p-4 shadow-[0_2px_10px_rgba(0,0,0,0.04)] ring-1 ring-slate-200 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-title text-sm font-bold text-slate-900">
                {t.prep.selectedExercisesCount} ({plannedExercises.length})
              </h2>
              <span className="font-label text-xs text-slate-500 truncate">
                {selectedMuscleGroups.map((g) => translateMuscleLabel(lang, g)).join(', ')}
              </span>
            </div>

            {plannedExercises.length === 0 ? (
              <p className="text-xs text-slate-500 py-2">
                {t.prep.selectFromLibraryDesc}
              </p>
            ) : (
              <div className="flex flex-col gap-2">
                {plannedExercises.map((ex, idx) => (
                  <div
                    key={ex.tempId}
                    className="bg-slate-50 rounded-xl p-2.5 ring-1 ring-slate-200 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="font-label text-xs font-bold text-slate-900 truncate">
                        {idx + 1}. {ex.exerciseName}
                      </div>
                      <div className="font-label text-[11px] text-slate-500">
                        {translateMuscleLabel(lang, ex.muscleGroup)}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => moveExercise(idx, -1)}
                        disabled={idx === 0}
                        aria-label={t.prep.moveUp}
                        className="w-7 h-7 rounded-lg bg-white ring-1 ring-slate-200 flex items-center justify-center text-slate-600 disabled:opacity-30"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveExercise(idx, 1)}
                        disabled={idx === plannedExercises.length - 1}
                        aria-label={t.prep.moveDown}
                        className="w-7 h-7 rounded-lg bg-white ring-1 ring-slate-200 flex items-center justify-center text-slate-600 disabled:opacity-30"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeExerciseFromPlan(ex.tempId)}
                        aria-label={t.prep.removeExercise}
                        className="w-7 h-7 rounded-lg bg-red-50 text-red-600 flex items-center justify-center"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <button
              type="button"
              disabled={plannedExercises.length === 0}
              onClick={() => setStep(3)}
              className="h-10 w-full rounded-xl bg-slate-900 text-white font-label text-xs font-semibold inline-flex items-center justify-center gap-1.5 disabled:opacity-40 hover:bg-slate-800 transition-colors"
            >
              <span>{t.prep.nextConfigureSets} ({plannedExercises.length})</span>
              <ArrowRight className={`w-4 h-4 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
            </button>
          </section>

          <section className="bg-white rounded-2xl p-4 shadow-[0_2px_10px_rgba(0,0,0,0.04)] ring-1 ring-slate-200 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-title text-sm font-bold text-slate-900">{t.workouts.exerciseLibrary}</h2>
              <button
                type="button"
                onClick={() => setIsAddingCustom((v) => !v)}
                className="h-8 px-3 rounded-xl bg-emerald-50 text-emerald-800 font-label text-xs font-semibold inline-flex items-center gap-1 hover:bg-emerald-100 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{t.prep.customExerciseBtn}</span>
              </button>
            </div>

            {isAddingCustom && (
              <form
                onSubmit={handleCreateCustomExercise}
                className="bg-slate-50 rounded-xl p-3 ring-1 ring-slate-200 flex flex-col gap-2"
              >
                <input
                  type="text"
                  placeholder={t.prep.customNamePlaceholder}
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  className="h-9 rounded-lg bg-white px-3 text-sm ring-1 ring-slate-200"
                  required
                />
                <div className="grid grid-cols-[1fr_auto] gap-2">
                  <select
                    aria-label={t.prep.customMuscleGroup}
                    value={customGroup}
                    onChange={(e) => setCustomGroup(e.target.value)}
                    className="h-9 rounded-lg bg-white px-2 text-xs ring-1 ring-slate-200"
                  >
                    <option value="General">{ui.optionalGroup}</option>
                    {MUSCLE_GROUP_OPTIONS.map((mg) => (
                      <option key={mg} value={mg}>
                        {translateMuscleLabel(lang, mg)}
                      </option>
                    ))}
                  </select>
                  <button
                    type="submit"
                    disabled={isSavingCustom}
                    className="h-9 px-3.5 rounded-lg bg-emerald-600 text-white font-label text-xs font-semibold disabled:opacity-50"
                  >
                    {isSavingCustom ? t.common.saving : t.prep.addAndSelect}
                  </button>
                </div>
              </form>
            )}

            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className={`w-4 h-4 text-slate-400 absolute ${dir === 'rtl' ? 'right-3' : 'left-3'} top-2.5`} />
                <input
                  type="search"
                  placeholder={t.prep.searchExercisePlaceholder}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`h-9 w-full rounded-xl bg-slate-50 border-0 ring-1 ring-slate-200 ${dir === 'rtl' ? 'pr-9 pl-3' : 'pl-9 pr-3'} text-xs`}
                />
              </div>
              <button
                type="button"
                onClick={() => setShowAllMuscleExercises((v) => !v)}
                className={`h-9 px-3 rounded-xl font-label text-xs font-semibold shrink-0 transition-colors ${
                  showAllMuscleExercises
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-700'
                }`}
              >
                {showAllMuscleExercises ? t.prep.allGroupsToggle : t.prep.selectedToggle}
              </button>
            </div>

            <div className="flex flex-col gap-1.5 max-h-80 overflow-y-auto pr-0.5">
              {filteredLibrary.length === 0 ? (
                <p className="text-xs text-slate-500 text-center py-4">
                  {t.prep.noMatchingExercises}
                </p>
              ) : (
                filteredLibrary.map((item) => {
                  const countInPlan = plannedExercises.filter(
                    (e) => e.exerciseName.toLowerCase() === item.name.toLowerCase()
                  ).length;
                  const isEditingThis = editingLibItem?.id === item.id;
                  const anatomy = resolveBuiltInExerciseAnatomy(item.name, item.isCustom);

                  return (
                    <div
                      key={item.id}
                      className="flex flex-col gap-2 p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors"
                    >
                      {isEditingThis ? (
                        <form onSubmit={handleSaveLibEdit} className="flex flex-col gap-1.5">
                          <input
                            type="text"
                            value={editLibName}
                            onChange={(e) => setEditLibName(e.target.value)}
                            className="h-8 rounded-lg bg-white px-2.5 text-xs ring-1 ring-slate-200 font-semibold"
                          />
                          <div className="flex items-center gap-1.5">
                            <select
                              value={editLibGroup}
                              onChange={(e) => setEditLibGroup(e.target.value)}
                              className="h-8 flex-1 rounded-lg bg-white px-2 text-xs ring-1 ring-slate-200"
                            >
                              {item.isCustom && (
                                <option value="General">{ui.optionalGroup}</option>
                              )}
                              {MUSCLE_GROUP_OPTIONS.map((mg) => (
                                <option key={mg} value={mg}>
                                  {translateMuscleLabel(lang, mg)}
                                </option>
                              ))}
                            </select>
                            <button
                              type="button"
                              onClick={() => setEditingLibItem(null)}
                              className="h-8 px-2.5 rounded-lg bg-white ring-1 ring-slate-200 text-xs font-semibold"
                            >
                              {t.common.cancel}
                            </button>
                            <button
                              type="submit"
                              className="h-8 px-2.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold"
                            >
                              {t.common.save}
                            </button>
                          </div>
                        </form>
                      ) : (
                        <div className="flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => setDetailItem(item)}
                            className="flex items-center gap-2.5 min-w-0 flex-1 text-start"
                          >
                            <ExerciseTargetThumbnail
                              exerciseName={item.name}
                              isCustom={item.isCustom}
                              size="sm"
                            />
                            <div className="min-w-0 flex-1">
                              <div className="font-label text-xs font-semibold text-slate-900 truncate">
                                {item.name}
                              </div>
                              <div className="font-label text-[11px] text-slate-500 truncate">
                                {anatomy ? (
                                  <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                                    <span className="font-extrabold text-emerald-800 bg-emerald-100/90 px-1 py-0.2 rounded text-[10px] tabular-nums">
                                      {anatomy.primaryPercentage}%
                                    </span>
                                    <span>{translateMuscleLabel(lang, anatomy.primaryTargetLabel)}</span>
                                    {anatomy.secondaryMuscles.length > 0 && (
                                      <span className="text-slate-400 text-[10px]">
                                        · {anatomy.secondaryMuscles[0].percentage}%{' '}
                                        {translateMuscleLabel(lang, anatomy.secondaryMuscles[0].label)}
                                      </span>
                                    )}
                                  </span>
                                ) : (
                                  <span>
                                    {item.muscleGroup && item.muscleGroup !== 'General'
                                      ? `${translateMuscleLabel(lang, item.muscleGroup)} · `
                                      : ''}
                                    {ui.customExercise}
                                  </span>
                                )}
                                {countInPlan > 0 ? ` · ${t.prep.addedCount} (${countInPlan})` : ''}
                              </div>
                            </div>
                          </button>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => setDetailItem(item)}
                              aria-label={`${ui.viewDetails}: ${item.name}`}
                              className="w-7 h-8 rounded-lg bg-white ring-1 ring-slate-200 text-slate-500 hover:text-emerald-700 flex items-center justify-center"
                            >
                              <Info className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setEditingLibItem(item);
                                setEditLibName(item.name);
                                setEditLibGroup(item.muscleGroup || 'General');
                              }}
                              aria-label={`${t.common.edit}: ${item.name}`}
                              className="w-7 h-8 rounded-lg bg-white ring-1 ring-slate-200 text-slate-500 hover:text-slate-900 flex items-center justify-center"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => addExerciseToPlan(item.name, item.muscleGroup)}
                              className="h-8 px-2.5 rounded-lg bg-white ring-1 ring-slate-200 text-slate-900 font-label text-xs font-semibold inline-flex items-center gap-1 hover:bg-slate-900 hover:text-white transition-colors"
                            >
                              <Plus className="w-3.5 h-3.5" />
                              <span>{t.common.add}</span>
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </section>
        </div>
      )}

      {detailItem && (
        <ExerciseDetailModal
          item={detailItem}
          onClose={() => setDetailItem(null)}
          onAddToWorkout={(ex) => addExerciseToPlan(ex.name, ex.muscleGroup)}
        />
      )}

      {/* STEP 3: Configure Each Exercise */}
      {step === 3 && (
        <div className="flex flex-col gap-3">
          {/* Rest Time Selection for All Exercises */}
          <section className="bg-white rounded-2xl p-4 shadow-[0_2px_10px_rgba(0,0,0,0.04)] ring-1 ring-slate-200 flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Timer className="w-4 h-4 text-emerald-700 shrink-0" />
                <div>
                  <span className="font-title text-sm font-bold text-slate-900 block">
                    {t.prep.restTimerAllTitle}
                  </span>
                  <span className="text-[11px] text-slate-500">
                    {t.prep.restTimerCanChangeNote}
                  </span>
                </div>
              </div>
              <span className="text-xs font-bold text-emerald-700 tabular-nums">
                {parsedRestSeconds}{t.common.secs}
              </span>
            </div>

            <div className="grid grid-cols-5 gap-1.5">
              {[30, 60, 90, 120, 180].map((sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => setRestSecondsInput(String(sec))}
                  className={`h-8 rounded-lg text-xs font-semibold tabular-nums transition-colors ${
                    parsedRestSeconds === sec
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {sec}{t.common.secs}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  setRestSecondsInput(String(Math.max(5, parsedRestSeconds - 15)))
                }
                className="h-8 px-2.5 rounded-lg bg-slate-100 text-xs font-semibold text-slate-700 hover:bg-slate-200"
              >
                -15{t.common.secs}
              </button>
              <button
                type="button"
                onClick={() =>
                  setRestSecondsInput(String(Math.min(600, parsedRestSeconds + 15)))
                }
                className="h-8 px-2.5 rounded-lg bg-slate-100 text-xs font-semibold text-slate-700 hover:bg-slate-200"
              >
                +15{t.common.secs}
              </button>
              <div className="flex items-center gap-1.5 ms-auto">
                <span className="font-label text-[11px] text-slate-600">{t.common.custom}</span>
                <input
                  type="number"
                  min={5}
                  max={600}
                  value={restSecondsInput}
                  onChange={(e) => setRestSecondsInput(e.target.value)}
                  aria-label={t.prep.restTime}
                  className="h-8 w-20 rounded-lg bg-slate-50 px-2.5 text-sm font-semibold text-slate-900 ring-1 ring-slate-200 tabular-nums"
                />
                <span className="text-xs text-slate-500">{t.common.secs}</span>
              </div>
            </div>
          </section>

          {plannedExercises.map((ex, exIdx) => {
            const hist = historyMap[ex.exerciseName];
            const exRange = getExerciseRepRange(ex);
            return (
              <section
                key={ex.tempId}
                className="bg-white rounded-2xl p-4 shadow-[0_2px_10px_rgba(0,0,0,0.04)] ring-1 ring-slate-200 flex flex-col gap-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <Dumbbell className="w-4 h-4 text-emerald-600 shrink-0" />
                      <h2 className="font-title text-base font-bold text-slate-900 truncate">
                        {exIdx + 1}. {ex.exerciseName}
                      </h2>
                    </div>
                    <div className="flex items-center gap-2 mt-1 flex-wrap">
                      <span className="inline-flex items-center h-6 px-2 rounded-md bg-slate-100 text-[11px] font-semibold text-slate-700">
                        {translateMuscleLabel(lang, ex.muscleGroup)}
                      </span>
                      <span className="text-[11px] font-semibold text-emerald-700 tabular-nums">
                        {t.prep.targetPrefix} {exRange.min}–{exRange.max} {t.common.reps}
                      </span>
                      {hist?.personalRecordKg !== null && hist?.personalRecordKg !== undefined && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                          <Trophy className="w-3 h-3" /> {t.common.pr} {hist.personalRecordKg} {t.common.kg}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => moveExercise(exIdx, -1)}
                      disabled={exIdx === 0}
                      aria-label={t.prep.moveUp}
                      className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 disabled:opacity-30"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveExercise(exIdx, 1)}
                      disabled={exIdx === plannedExercises.length - 1}
                      aria-label={t.prep.moveDown}
                      className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 disabled:opacity-30"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Per-Exercise Repetition Target Range */}
                <div className="bg-slate-50 rounded-xl p-2.5 ring-1 ring-slate-200/80 flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-xs font-semibold text-slate-800">
                      {t.prep.targetRepRange}
                    </span>
                    <span className="text-[11px] font-semibold text-emerald-700 tabular-nums">
                      {exRange.min}–{exRange.max} {t.common.reps}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <label className="flex flex-col gap-1">
                      <span className="font-label text-[11px] font-medium text-slate-600">
                        {t.prep.minReps} ({t.prep.defaultPrefix} {defaultMinReps})
                      </span>
                      <input
                        type="number"
                        min={1}
                        max={100}
                        value={ex.minRepsInput}
                        onChange={(e) =>
                          updateExerciseField(ex.tempId, 'minRepsInput', e.target.value)
                        }
                        aria-label={`${ex.exerciseName} ${t.prep.minReps}`}
                        className="h-8 rounded-lg bg-white px-2.5 text-sm text-slate-900 ring-1 ring-slate-200 tabular-nums"
                      />
                    </label>
                    <label className="flex flex-col gap-1">
                      <span className="font-label text-[11px] font-medium text-slate-600">
                        {t.prep.maxReps} ({t.prep.defaultPrefix} {defaultMaxReps})
                      </span>
                      <input
                        type="number"
                        min={1}
                        max={100}
                        value={ex.maxRepsInput}
                        onChange={(e) =>
                          updateExerciseField(ex.tempId, 'maxRepsInput', e.target.value)
                        }
                        aria-label={`${ex.exerciseName} ${t.prep.maxReps}`}
                        className="h-8 rounded-lg bg-white px-2.5 text-sm text-slate-900 ring-1 ring-slate-200 tabular-nums"
                      />
                    </label>
                  </div>
                </div>

                {hist && hist.previousSets.length > 0 && (
                  <div className="bg-slate-50 rounded-xl px-3 py-2 text-xs text-slate-600">
                    <span className="font-semibold text-slate-800">
                      {t.prep.previousColon} ({hist.previousDate}):
                    </span>{' '}
                    {hist.previousSets.map((s) => `${s.weightKg}${t.common.kg} × ${s.repetitions}`).join(' · ')}
                  </div>
                )}

                <div className="flex flex-col gap-1.5">
                  <div className="grid grid-cols-[42px_1fr_1fr_28px] gap-2 text-[11px] font-semibold text-slate-500 px-1">
                    <span>{t.prep.setCol}</span>
                    <span>{t.prep.weightKgCol}</span>
                    <span>{t.prep.repsCol}</span>
                    <span></span>
                  </div>
                  {ex.sets.map((st, sIdx) => (
                    <div
                      key={sIdx}
                      className="grid grid-cols-[42px_1fr_1fr_28px] gap-2 items-center bg-slate-50 rounded-xl p-1.5"
                    >
                      <span className="font-mono text-xs font-bold text-slate-700 ps-1.5 tabular-nums">
                        {sIdx + 1}
                      </span>
                      <input
                        type="number"
                        min={0}
                        step="0.5"
                        value={st.weightKg}
                        onChange={(e) =>
                          updateSetField(ex.tempId, sIdx, 'weightKg', Number(e.target.value))
                        }
                        aria-label={`${t.prep.setCol} ${sIdx + 1} ${t.prep.weightKgCol}`}
                        className="h-8 w-full rounded-lg bg-white ring-1 ring-slate-200 px-2 text-sm tabular-nums"
                      />
                      <input
                        type="number"
                        min={0}
                        value={st.repetitions}
                        onChange={(e) =>
                          updateSetField(ex.tempId, sIdx, 'repetitions', Number(e.target.value))
                        }
                        aria-label={`${t.prep.setCol} ${sIdx + 1} ${t.prep.repsCol}`}
                        className="h-8 w-full rounded-lg bg-white ring-1 ring-slate-200 px-2 text-sm tabular-nums"
                      />
                      <button
                        type="button"
                        onClick={() => removeSet(ex.tempId, sIdx)}
                        disabled={ex.sets.length <= 1}
                        aria-label={t.active.removeSet}
                        className="text-slate-400 hover:text-red-600 disabled:opacity-30 p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => addSet(ex.tempId)}
                    className="h-8 w-full rounded-xl bg-slate-100 text-slate-800 font-label text-xs font-semibold inline-flex items-center justify-center gap-1 hover:bg-slate-200 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{t.workouts.addSet}</span>
                  </button>
                </div>

                <input
                  type="text"
                  placeholder={t.prep.notesOptionalPlaceholder}
                  value={ex.notes}
                  onChange={(e) => updateExerciseField(ex.tempId, 'notes', e.target.value)}
                  className="h-9 rounded-xl bg-slate-50 px-3 text-xs ring-1 ring-slate-200"
                />
              </section>
            );
          })}

          <div className="grid grid-cols-2 gap-3 pt-1">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="h-10 rounded-xl bg-slate-100 text-slate-900 font-label text-xs font-semibold hover:bg-slate-200 transition-colors"
            >
              {t.prep.addEditExercisesBtn}
            </button>
            <button
              type="button"
              onClick={() => {
                const restVal = parseInt(restSecondsInput, 10);
                if (!restSecondsInput.trim() || Number.isNaN(restVal) || restVal < 5 || restVal > 600) {
                  notifyError(t.prep.errRestRange);
                  return;
                }
                for (const ex of plannedExercises) {
                  const minVal = parseInt(ex.minRepsInput, 10);
                  const maxVal = parseInt(ex.maxRepsInput, 10);
                  if (!ex.minRepsInput.trim() || Number.isNaN(minVal) || minVal < 1) {
                    notifyError(`${t.prep.errMinRepsAtLeast1} (${ex.exerciseName})`);
                    return;
                  }
                  if (!ex.maxRepsInput.trim() || Number.isNaN(maxVal) || maxVal < minVal) {
                    notifyError(`${t.prep.errMaxRepsGteMin} (${ex.exerciseName})`);
                    return;
                  }
                }
                setStep(4);
              }}
              className="h-10 rounded-xl bg-slate-900 text-white font-label text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-slate-800 transition-colors"
            >
              <span>{t.prep.reviewWorkoutBtn}</span>
              <ArrowRight className={`w-4 h-4 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: Review Workout */}
      {step === 4 && (
        <section className="bg-white rounded-2xl p-4 shadow-[0_2px_10px_rgba(0,0,0,0.04)] ring-1 ring-slate-200 flex flex-col gap-4">
          <div className="grid grid-cols-3 gap-2 bg-slate-50 rounded-xl p-3">
            <div>
              <span className="text-[11px] text-slate-500 block">{t.prep.musclesLabel}</span>
              <span className="font-label text-xs font-bold text-slate-900">
                {selectedMuscleGroups.length}
              </span>
            </div>
            <div>
              <span className="text-[11px] text-slate-500 block">{t.prep.exercisesLabel}</span>
              <span className="font-label text-xs font-bold text-slate-900 tabular-nums">
                {plannedExercises.length}
              </span>
            </div>
            <div>
              <span className="text-[11px] text-slate-500 block">{t.prep.totalSetsLabel}</span>
              <span className="font-label text-xs font-bold text-slate-900 tabular-nums">
                {totalPlannedSets}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <div>
              <strong className="text-slate-900">{t.prep.dateColon}</strong>{' '}
              <span className="tabular-nums">{workoutDate}</span>
            </div>
            <div>
              <strong className="text-slate-900">{t.prep.restColon}</strong>{' '}
              <span className="tabular-nums">{parsedRestSeconds}{t.common.secs}</span>
            </div>
            <div>
              <strong className="text-slate-900">{t.prep.focusColon}</strong>{' '}
              {selectedMuscleGroups.map((g) => translateMuscleLabel(lang, g)).join(', ')}
            </div>
          </div>

          <div className="flex flex-col gap-2.5">
            {plannedExercises.map((ex, idx) => {
              const exRange = getExerciseRepRange(ex);
              return (
                <div
                  key={ex.tempId}
                  className="bg-slate-50 rounded-xl p-3 ring-1 ring-slate-200 flex flex-col gap-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-title text-sm font-bold text-slate-900">
                      {idx + 1}. {ex.exerciseName}
                    </span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="text-[11px] font-semibold text-slate-600 tabular-nums">
                        {exRange.min}–{exRange.max} {t.common.reps}
                      </span>
                      <span className="text-[11px] font-semibold text-emerald-700">
                        · {translateMuscleLabel(lang, ex.muscleGroup)}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {ex.sets.map((st, sIdx) => (
                      <span
                        key={sIdx}
                        className="bg-white px-2 py-0.5 rounded-lg text-[11px] font-mono text-slate-800 ring-1 ring-slate-200 tabular-nums"
                      >
                        {t.prep.setPrefixShort}{sIdx + 1}: {st.weightKg}{t.common.kg} × {st.repetitions}
                      </span>
                    ))}
                  </div>
                  {ex.notes && <p className="text-[11px] text-slate-500 italic">{ex.notes}</p>}
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-2 pt-1">
            <button
              type="button"
              onClick={() => setStep(3)}
              className="h-10 px-4 rounded-xl bg-slate-100 text-slate-800 font-label text-xs font-semibold hover:bg-slate-200 transition-colors"
            >
              {t.common.edit}
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="h-10 px-4 rounded-xl bg-slate-100 text-slate-700 font-label text-xs font-semibold hover:bg-slate-200 transition-colors"
            >
              {t.common.cancel}
            </button>
            <button
              type="button"
              disabled={isStarting}
              onClick={handleConfirmStartWorkout}
              className="flex-1 h-10 px-4 rounded-xl bg-emerald-600 text-white font-label text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-emerald-700 transition-colors shadow-sm disabled:opacity-50"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              <span>{isStarting ? t.common.loading : t.prep.startWorkoutBtn}</span>
            </button>
          </div>
        </section>
      )}
    </main>
  );
};
