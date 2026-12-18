import React, { useEffect, useRef, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, getLocalDateString } from '../db/db';
import { useFeedback } from '../context/FeedbackContext';
import { deleteWorkoutSessionCascade } from '../utils/exerciseStats';
import { captureWorkoutSessionSnapshot, restoreWorkoutSessionSnapshot } from '../utils/undoSnapshots';
import { WorkoutPrepWizard, MUSCLE_GROUP_OPTIONS } from '../components/WorkoutPrepWizard';
import { ActiveWorkoutView } from '../components/ActiveWorkoutView';
import { ExerciseLibraryModal } from '../components/ExerciseLibraryModal';
import { LocalPhotoThumbnail } from '../components/PhotoUploadControl';
import {
  Play,
  Plus,
  Search,
  ChevronRight,
  CheckCircle2,
  Trash2,
  Edit2,
  X,
  Calendar,
  BookOpen
} from 'lucide-react';
import { useAppLanguage } from '../utils/useAppLanguage';
import { translateMuscleLabel } from '../data/exerciseAnatomyTranslations';
import type { WorkoutSession, Exercise, ExerciseSet } from '../types/fitness';

interface WorkoutsPageProps {
  activeSessionId: number | null;
  setActiveSessionId: (id: number | null) => void;
  startPrepSignal?: number;
}

interface EditableSetDraft {
  id?: number;
  plannedWeightKg?: number;
  plannedRepetitions?: number;
  weightKg: number;
  repetitions: number;
  completed: boolean;
}

interface EditableExerciseDraft {
  id?: number;
  exerciseName: string;
  muscleGroup: string;
  minRepTarget?: number;
  maxRepTarget?: number;
  notes: string;
  completed: boolean;
  skipped: boolean;
  photoId?: number;
  sets: EditableSetDraft[];
}

export const WorkoutsPage: React.FC<WorkoutsPageProps> = ({
  activeSessionId,
  setActiveSessionId,
  startPrepSignal = 0
}) => {
  const { lang, t, dir } = useAppLanguage();
  const { runOperation } = useFeedback();
  const sessions = useLiveQuery(() => db.workoutSessions.toArray());
  const exercises = useLiveQuery(() => db.exercises.toArray());
  const sets = useLiveQuery(() => db.exerciseSets.toArray());
  const library = useLiveQuery(() => db.exerciseLibrary.toArray());

  const [isPreparingWorkout, setIsPreparingWorkout] = useState(false);
  const [selectedWorkoutDate, setSelectedWorkoutDate] = useState<string>(() =>
    getLocalDateString(new Date())
  );
  const [isLibraryOpen, setIsLibraryOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [selectedWorkoutDetail, setSelectedWorkoutDetail] = useState<WorkoutSession | null>(null);
  const [isMutating, setIsMutating] = useState(false);

  // Edit completed workout state
  const [editingWorkout, setEditingWorkout] = useState<WorkoutSession | null>(null);
  const [editDate, setEditDate] = useState('');
  const [editStartTime, setEditStartTime] = useState('');
  const [editEndTime, setEditEndTime] = useState('');
  const [editMuscles, setEditMuscles] = useState<string[]>([]);
  const [editNotes, setEditNotes] = useState('');
  const [editExercises, setEditExercises] = useState<EditableExerciseDraft[]>([]);
  const [editError, setEditError] = useState<string | null>(null);

  const lastHandledPrepSignalRef = useRef(0);

  useEffect(() => {
    if (startPrepSignal > lastHandledPrepSignalRef.current) {
      lastHandledPrepSignalRef.current = startPrepSignal;
      if (!activeSessionId) {
        setIsPreparingWorkout(true);
      }
    }
  }, [startPrepSignal, activeSessionId]);

  // Keep activeSessionId synced with IndexedDB (avoids clearing on stale useLiveQuery frames)
  useEffect(() => {
    if (!activeSessionId) return;
    let cancelled = false;
    db.workoutSessions
      .get(activeSessionId)
      .then((record) => {
        if (cancelled) return;
        if (!record || record.status !== 'in_progress') {
          setActiveSessionId(null);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [activeSessionId, sessions, setActiveSessionId]);

  const handleDeleteWorkout = async (id: number) => {
    if (isMutating) return;
    setIsMutating(true);
    const snapshot = await captureWorkoutSessionSnapshot(id);
    if (!snapshot) {
      setIsMutating(false);
      return;
    }

    const res = await runOperation({
      pendingMessage: t.common.working,
      successMessage: `${t.workouts.deleteWorkout} · ${t.common.done}`,
      errorMessage: t.common.operationFailed,
      undoPendingMessage: t.common.restoringState,
      undoMessage: t.common.changeUndone,
      execute: async () => {
        await deleteWorkoutSessionCascade(id);
      },
      onUndo: async () => {
        await restoreWorkoutSessionSnapshot(snapshot);
      }
    });

    setIsMutating(false);
    if (res.ok && selectedWorkoutDetail?.id === id) {
      setSelectedWorkoutDetail(null);
    }
  };

  const openEditWorkout = (session: WorkoutSession) => {
    const sessionExercises = (exercises || [])
      .filter((e) => e.workoutId === session.id)
      .sort((a, b) => a.order - b.order);

    const draftExercises: EditableExerciseDraft[] = sessionExercises.map((ex) => {
      const exSets = (sets || [])
        .filter((st) => st.exerciseId === ex.id)
        .sort((a, b) => a.setNumber - b.setNumber);
      return {
        id: ex.id,
        exerciseName: ex.exerciseName,
        muscleGroup: ex.muscleGroup,
        minRepTarget: ex.minRepTarget,
        maxRepTarget: ex.maxRepTarget,
        notes: ex.notes || '',
        completed: ex.completed ?? true,
        skipped: ex.skipped ?? false,
        photoId: ex.photoId,
        sets: exSets.map((st) => ({
          id: st.id,
          plannedWeightKg: st.plannedWeightKg,
          plannedRepetitions: st.plannedRepetitions,
          weightKg: st.weightKg,
          repetitions: st.repetitions,
          completed: st.completed ?? true
        }))
      };
    });

    setEditingWorkout(session);
    setEditDate(session.workoutDate);
    setEditStartTime(session.startTime || '07:00');
    setEditEndTime(session.endTime || '08:00');
    setEditMuscles(session.muscleGroups || []);
    setEditNotes(session.notes || '');
    setEditExercises(draftExercises);
    setEditError(null);
    setSelectedWorkoutDetail(null);
  };

  const handleSaveEditedWorkout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingWorkout?.id || isMutating) return;
    if (!editDate || !editStartTime || !editEndTime) {
      setEditError(t.nutrition.errDateTime);
      return;
    }
    if (editMuscles.length === 0) {
      setEditError(t.prep.selectMusclesPrompt);
      return;
    }
    if (editExercises.length === 0) {
      setEditError(t.prep.noExercisesSelected);
      return;
    }
    if (editExercises.some((ex) => !ex.exerciseName.trim())) {
      setEditError(t.prep.errExerciseNameEmpty);
      return;
    }

    const [sh, sm] = editStartTime.split(':').map(Number);
    const [eh, em] = editEndTime.split(':').map(Number);
    let durationMinutes = eh * 60 + em - (sh * 60 + sm);
    if (durationMinutes <= 0) durationMinutes += 24 * 60;

    const nowIso = new Date().toISOString();
    const workoutId = editingWorkout.id;

    setEditError(null);
    setIsMutating(true);
    const snapshot = await captureWorkoutSessionSnapshot(workoutId);

    const res = await runOperation({
      pendingMessage: t.common.saving,
      successMessage: t.common.success,
      errorMessage: t.common.operationFailed,
      undoPendingMessage: t.common.restoringState,
      undoMessage: t.common.changeUndone,
      execute: async () => {
        await db.transaction(
          'rw',
          [db.workoutSessions, db.exercises, db.exerciseSets, db.localPhotos],
          async () => {
            await db.workoutSessions.update(workoutId, {
              workoutDate: editDate,
              startTime: editStartTime,
              endTime: editEndTime,
              durationMinutes,
              muscleGroups: editMuscles,
              notes: editNotes.trim(),
              updatedAt: nowIso
            });

            const existingExList = await db.exercises.where('workoutId').equals(workoutId).toArray();
            const keptExIds = new Set(editExercises.map((ex) => ex.id).filter(Boolean));

            for (const oldEx of existingExList) {
              if (oldEx.id && !keptExIds.has(oldEx.id)) {
                await db.exerciseSets.where('exerciseId').equals(oldEx.id).delete();
                if (oldEx.photoId) await db.localPhotos.delete(oldEx.photoId);
                await db.exercises.delete(oldEx.id);
              }
            }

            for (let i = 0; i < editExercises.length; i++) {
              const exDraft = editExercises[i];
              let exId = exDraft.id;
              if (exId) {
                await db.exercises.update(exId, {
                  exerciseName: exDraft.exerciseName.trim(),
                  muscleGroup: exDraft.muscleGroup,
                  minRepTarget: exDraft.minRepTarget,
                  maxRepTarget: exDraft.maxRepTarget,
                  notes: exDraft.notes.trim(),
                  order: i + 1,
                  completed: exDraft.completed,
                  skipped: exDraft.skipped
                });
                await db.exerciseSets.where('exerciseId').equals(exId).delete();
              } else {
                exId = Number(
                  await db.exercises.add({
                    workoutId,
                    exerciseName: exDraft.exerciseName.trim(),
                    muscleGroup: exDraft.muscleGroup,
                    minRepTarget: exDraft.minRepTarget ?? 8,
                    maxRepTarget: exDraft.maxRepTarget ?? 12,
                    notes: exDraft.notes.trim(),
                    order: i + 1,
                    completed: exDraft.completed,
                    skipped: exDraft.skipped
                  })
                );
              }

              for (let s = 0; s < exDraft.sets.length; s++) {
                const st = exDraft.sets[s];
                await db.exerciseSets.add({
                  exerciseId: exId,
                  setNumber: s + 1,
                  plannedWeightKg: st.plannedWeightKg,
                  plannedRepetitions: st.plannedRepetitions,
                  weightKg: Math.max(0, st.weightKg),
                  repetitions: Math.max(0, st.repetitions),
                  completed: st.completed,
                  createdAt: nowIso
                });
              }
            }
          }
        );
      },
      onUndo: async () => {
        if (snapshot) {
          await restoreWorkoutSessionSnapshot(snapshot);
        }
      }
    });

    setIsMutating(false);
    if (res.ok) {
      setEditingWorkout(null);
    } else {
      setEditError(t.common.operationFailed);
    }
  };

  if (isPreparingWorkout && !activeSessionId) {
    return (
      <WorkoutPrepWizard
        workoutDate={selectedWorkoutDate}
        onCancel={() => setIsPreparingWorkout(false)}
        onWorkoutStarted={(sessionId) => {
          setActiveSessionId(sessionId);
          setIsPreparingWorkout(false);
          if (typeof window !== 'undefined') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }}
        onUndoWorkoutStarted={() => setActiveSessionId(null)}
      />
    );
  }

  const completedSessions = (sessions || [])
    .filter((s) => s.status === 'completed')
    .sort((a, b) => {
      if (a.workoutDate !== b.workoutDate) return b.workoutDate.localeCompare(a.workoutDate);
      return (b.startTime || '').localeCompare(a.startTime || '');
    });

  const filteredSessions = completedSessions.filter((s) => {
    if (dateFilter && s.workoutDate !== dateFilter) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.trim().toLowerCase();
    const matchGroup = s.muscleGroups.some((mg) => mg.toLowerCase().includes(q));
    const matchDate = s.workoutDate.includes(q);
    const matchNotes = s.notes?.toLowerCase().includes(q) || false;
    const sessionExs = (exercises || []).filter((e) => e.workoutId === s.id);
    const matchExercise = sessionExs.some((e) => e.exerciseName.toLowerCase().includes(q));
    return matchGroup || matchDate || matchNotes || matchExercise;
  });

  return (
    <main dir={dir} className="flex-1 px-4 pt-4 pb-24 flex flex-col gap-4 max-w-md mx-auto w-full">
      {/* Header */}
      <header className="flex items-center justify-between gap-2">
        <h1 className="font-headline text-2xl font-bold text-slate-900 tracking-tight">
          {t.workouts.title}
        </h1>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsLibraryOpen(true)}
            aria-label={t.workouts.exerciseLibrary}
            className="h-9 px-2.5 rounded-xl bg-white text-slate-900 ring-1 ring-slate-200 inline-flex items-center gap-1 font-label text-xs font-semibold hover:bg-slate-50 transition-colors"
          >
            <BookOpen className="w-3.5 h-3.5 text-slate-600" />
            <span>{t.workouts.exerciseLibrary}</span>
          </button>
          {!activeSessionId && (
            <button
              type="button"
              onClick={() => setIsPreparingWorkout(true)}
              className="h-9 px-3.5 rounded-xl bg-slate-900 text-white inline-flex items-center gap-1.5 font-label text-xs font-semibold hover:bg-slate-800 transition-colors shadow-sm"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              <span>{t.workouts.startNewWorkout}</span>
            </button>
          )}
        </div>
      </header>

      {/* Workout Date Section (Auto-selected to Today, Editable Before Starting) */}
      {!activeSessionId && (
        <section className="bg-white rounded-2xl px-3.5 py-2.5 ring-1 ring-slate-200 flex items-center justify-between gap-3 shadow-[0_1px_6px_rgba(0,0,0,0.03)]">
          <div className="flex items-center gap-2 min-w-0">
            <Calendar className="w-4 h-4 text-emerald-700 shrink-0" />
            <div className="flex flex-col min-w-0">
              <span className="font-label text-xs font-semibold text-slate-900">
                {t.workouts.workoutDate}
              </span>
              <span className="text-[11px] text-slate-500 truncate">
                {selectedWorkoutDate === getLocalDateString()
                  ? t.calendar.today
                  : t.workouts.selectDate}
              </span>
            </div>
          </div>
          <input
            type="date"
            aria-label={t.workouts.workoutDate}
            value={selectedWorkoutDate}
            onChange={(e) => setSelectedWorkoutDate(e.target.value || getLocalDateString())}
            className="h-9 rounded-xl bg-slate-50 ring-1 ring-slate-200 px-2.5 text-xs font-semibold text-slate-900 tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
        </section>
      )}

      {/* Active Workout Screen */}
      {activeSessionId && (
        <ActiveWorkoutView
          sessionId={activeSessionId}
          onWorkoutFinished={() => setActiveSessionId(null)}
          onReopenSession={(id) => setActiveSessionId(id)}
        />
      )}

      {/* Workout History */}
      <section className="flex flex-col gap-3 pt-1">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-title text-base font-bold text-slate-900">
            {t.workouts.workoutHistory} ({filteredSessions.length})
          </h2>
          {dateFilter && (
            <button
              type="button"
              onClick={() => setDateFilter('')}
              className="h-7 px-2.5 rounded-lg bg-emerald-50 text-emerald-800 text-xs font-semibold inline-flex items-center gap-1"
            >
              <span>{dateFilter}</span>
              <X className="w-3 h-3" />
            </button>
          )}
        </div>

        {/* Search & Date Filter Controls */}
        <div className="grid grid-cols-[1fr_132px] gap-2">
          <div className="relative">
            <Search className={`w-4 h-4 text-slate-400 absolute ${dir === 'rtl' ? 'right-3' : 'left-3'} top-2.5`} />
            <input
              type="search"
              placeholder={t.workouts.searchWorkouts}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`h-9 w-full rounded-xl bg-white border-0 ring-1 ring-slate-200 ${dir === 'rtl' ? 'pr-9 pl-3' : 'pl-9 pr-3'} text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600`}
            />
          </div>
          <div className="relative">
            <Calendar className={`w-3.5 h-3.5 text-slate-400 absolute ${dir === 'rtl' ? 'right-2.5' : 'left-2.5'} top-2.5 pointer-events-none`} />
            <input
              type="date"
              aria-label={t.workouts.workoutDate}
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className={`h-9 w-full rounded-xl bg-white border-0 ring-1 ring-slate-200 ${dir === 'rtl' ? 'pr-8 pl-2' : 'pl-8 pr-2'} text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600`}
            />
          </div>
        </div>

        {filteredSessions.length === 0 ? (
          <div className="bg-white rounded-2xl p-6 text-center text-slate-500 ring-1 ring-slate-200 flex flex-col items-center gap-3">
            <p className="text-sm">
              {completedSessions.length === 0
                ? t.workouts.noWorkoutsFound
                : t.workouts.noWorkoutsFound}
            </p>
            {!activeSessionId && completedSessions.length === 0 && (
              <button
                type="button"
                onClick={() => setIsPreparingWorkout(true)}
                className="h-9 px-4 rounded-xl bg-slate-900 text-white font-label text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <Play className="w-3.5 h-3.5 fill-white" />
                <span>{t.prep.title}</span>
              </button>
            )}
          </div>
        ) : (
          filteredSessions.map((s) => {
            const sessionExercises = (exercises || [])
              .filter((e) => e.workoutId === s.id)
              .sort((a, b) => a.order - b.order);
            const exNames = sessionExercises.map((e) => e.exerciseName).slice(0, 3);
            return (
              <article
                key={s.id}
                onClick={() => setSelectedWorkoutDetail(s)}
                className="bg-white rounded-2xl p-4 ring-1 ring-slate-200 flex items-center justify-between gap-3 cursor-pointer hover:ring-slate-300 transition-all shadow-[0_1px_6px_rgba(0,0,0,0.03)]"
              >
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-label text-xs text-slate-500 tabular-nums">
                    {s.workoutDate} · {s.startTime || '00:00'}–{s.endTime || '00:00'} ·{' '}
                    {s.durationMinutes || 0} {t.common.mins}
                  </span>
                  <span className="font-title text-base font-bold text-slate-900 truncate">
                    {s.muscleGroups.map((m) => translateMuscleLabel(lang, m)).join(', ')}
                  </span>
                  <span className="font-label text-xs text-slate-500 truncate">
                    {sessionExercises.length} {t.common.details}
                    {exNames.length > 0 ? ` (${exNames.join(', ')})` : ''}
                  </span>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    aria-label={t.common.edit}
                    onClick={(e) => {
                      e.stopPropagation();
                      openEditWorkout(s);
                    }}
                    className="p-2 text-slate-400 hover:text-slate-800 rounded-lg hover:bg-slate-50"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label={t.common.delete}
                    disabled={isMutating}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteWorkout(s.id!);
                    }}
                    className="p-2 text-slate-400 hover:text-red-600 rounded-lg hover:bg-slate-50 disabled:opacity-30"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <ChevronRight className={`w-4 h-4 text-slate-400 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
                </div>
              </article>
            );
          })
        )}
      </section>

      {/* Workout Detail Modal */}
      {selectedWorkoutDetail && (
        <div dir={dir} className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-5 flex flex-col gap-4 max-h-[85vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-xs text-emerald-700 font-semibold">
                  {selectedWorkoutDetail.workoutDate}
                </span>
                <h3 className="text-lg font-bold text-slate-900">
                  {selectedWorkoutDetail.muscleGroups.map((m) => translateMuscleLabel(lang, m)).join(', ')}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedWorkoutDetail(null)}
                aria-label={t.common.close}
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-col gap-3">
              <div className="grid grid-cols-3 gap-2 text-xs text-slate-600 bg-slate-50 p-3 rounded-2xl">
                <div>
                  <span className="block text-[11px] text-slate-400">{t.workouts.durationMinutes}</span>
                  <strong className="text-slate-900 tabular-nums">
                    {selectedWorkoutDetail.durationMinutes} {t.common.mins}
                  </strong>
                </div>
                <div>
                  <span className="block text-[11px] text-slate-400">{t.workouts.startTime}</span>
                  <strong className="text-slate-900 tabular-nums">
                    {selectedWorkoutDetail.startTime}
                  </strong>
                </div>
                <div>
                  <span className="block text-[11px] text-slate-400">{t.workouts.endTime}</span>
                  <strong className="text-slate-900 tabular-nums">
                    {selectedWorkoutDetail.endTime || '-'}
                  </strong>
                </div>
              </div>

              <h4 className="font-title text-sm font-bold text-slate-900">{t.common.details}</h4>
              {(exercises || [])
                .filter((e: Exercise) => e.workoutId === selectedWorkoutDetail.id)
                .sort((a, b) => a.order - b.order)
                .map((ex: Exercise) => {
                  const exSets = (sets || [])
                    .filter((st: ExerciseSet) => st.exerciseId === ex.id)
                    .sort((a, b) => a.setNumber - b.setNumber);
                  return (
                    <div key={ex.id} className="bg-slate-50 p-3 rounded-2xl flex flex-col gap-2">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="font-semibold text-sm text-slate-900 flex items-center gap-1.5 flex-wrap">
                            <span>{ex.exerciseName}</span>
                            <span className="text-xs font-normal text-slate-500">
                              ({translateMuscleLabel(lang, ex.muscleGroup)})
                            </span>
                            {ex.minRepTarget !== undefined && ex.maxRepTarget !== undefined && (
                              <span className="text-[11px] font-semibold text-emerald-700 tabular-nums">
                                {t.active.targetReps} {ex.minRepTarget}–{ex.maxRepTarget} {t.common.reps}
                              </span>
                            )}
                            {ex.completed && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                            {ex.skipped && (
                              <span className="text-[10px] font-semibold bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded-md">
                                {t.common.skipped}
                              </span>
                            )}
                          </div>
                          {ex.notes && <p className="text-xs text-slate-500 mt-0.5">{ex.notes}</p>}
                        </div>
                        {ex.photoId && (
                          <LocalPhotoThumbnail
                            photoId={ex.photoId}
                            alt={ex.exerciseName}
                            className="w-12 h-12 rounded-xl object-cover"
                          />
                        )}
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {exSets.map((st, idx) => (
                          <span
                            key={st.id}
                            className={`px-2.5 py-1 rounded-xl text-xs font-mono font-medium ring-1 tabular-nums ${
                              st.completed === false
                                ? 'bg-slate-100 text-slate-500 ring-slate-200'
                                : 'bg-white text-slate-800 ring-slate-200'
                            }`}
                          >
                            {t.prep.setPrefixShort}{idx + 1}: {st.weightKg}{t.common.kg} × {st.repetitions}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}

              {selectedWorkoutDetail.notes && (
                <div className="bg-emerald-50 text-emerald-900 p-3 rounded-2xl text-xs">
                  <strong>{t.workouts.notes}:</strong> {selectedWorkoutDetail.notes}
                </div>
              )}
            </div>

            <div className="pt-2 grid grid-cols-3 gap-2">
              <button
                type="button"
                disabled={isMutating}
                onClick={() => handleDeleteWorkout(selectedWorkoutDetail.id!)}
                className="h-9 rounded-xl bg-red-50 text-red-700 font-semibold text-xs hover:bg-red-100 transition-colors disabled:opacity-50"
              >
                {t.common.delete}
              </button>
              <button
                type="button"
                onClick={() => openEditWorkout(selectedWorkoutDetail)}
                className="h-9 rounded-xl bg-slate-100 text-slate-900 font-semibold text-xs hover:bg-slate-200 transition-colors"
              >
                {t.common.edit}
              </button>
              <button
                type="button"
                onClick={() => setSelectedWorkoutDetail(null)}
                className="h-9 rounded-xl bg-slate-900 text-white font-semibold text-xs"
              >
                {t.common.close}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Completed Workout Modal */}
      {editingWorkout && (
        <div dir={dir} className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-5 flex flex-col gap-4 max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <h3 className="font-headline text-lg font-bold text-slate-900">{t.workouts.editWorkout}</h3>
              <button
                type="button"
                onClick={() => setEditingWorkout(null)}
                aria-label={t.common.close}
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveEditedWorkout} className="flex flex-col gap-3">
              {editError && (
                <div className="bg-red-50 text-red-700 text-xs rounded-xl px-3 py-2 ring-1 ring-red-200">
                  {editError}
                </div>
              )}

              <div className="grid grid-cols-3 gap-2">
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-label text-slate-500">{t.workouts.workoutDate}</span>
                  <input
                    type="date"
                    value={editDate}
                    onChange={(e) => setEditDate(e.target.value)}
                    className="h-9 rounded-xl bg-slate-50 px-2 text-xs ring-1 ring-slate-200"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-label text-slate-500">{t.workouts.startTime}</span>
                  <input
                    type="time"
                    value={editStartTime}
                    onChange={(e) => setEditStartTime(e.target.value)}
                    className="h-9 rounded-xl bg-slate-50 px-2 text-xs ring-1 ring-slate-200"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-label text-slate-500">{t.workouts.endTime}</span>
                  <input
                    type="time"
                    value={editEndTime}
                    onChange={(e) => setEditEndTime(e.target.value)}
                    className="h-9 rounded-xl bg-slate-50 px-2 text-xs ring-1 ring-slate-200"
                  />
                </label>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-xs font-label text-slate-500">{t.workouts.muscleGroups}</span>
                <div className="flex flex-wrap gap-1.5">
                  {MUSCLE_GROUP_OPTIONS.map((mg) => {
                    const active = editMuscles.includes(mg);
                    return (
                      <button
                        key={mg}
                        type="button"
                        onClick={() =>
                          setEditMuscles((prev) =>
                            prev.includes(mg) ? prev.filter((g) => g !== mg) : [...prev, mg]
                          )
                        }
                        className={`px-2.5 py-1 rounded-xl text-xs font-semibold ${
                          active ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {translateMuscleLabel(lang, mg)}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-title text-sm font-bold text-slate-900">{t.common.details}</span>
                  <button
                    type="button"
                    onClick={() => {
                      const fallbackEx = library?.[0];
                      setEditExercises((prev) => [
                        ...prev,
                        {
                          exerciseName: fallbackEx?.name || 'Bench Press',
                          muscleGroup: editMuscles[0] || fallbackEx?.muscleGroup || 'Chest',
                          minRepTarget: 8,
                          maxRepTarget: 12,
                          notes: '',
                          completed: true,
                          skipped: false,
                          sets: [{ weightKg: 20, repetitions: 10, completed: true }]
                        }
                      ]);
                    }}
                    className="h-7 px-2.5 rounded-lg bg-slate-900 text-white text-xs font-semibold inline-flex items-center gap-1"
                  >
                    <Plus className="w-3 h-3" /> {t.prep.addExercise}
                  </button>
                </div>

                {editExercises.map((ex, exIdx) => (
                  <div
                    key={exIdx}
                    className="bg-slate-50 rounded-2xl p-3 ring-1 ring-slate-200 flex flex-col gap-2"
                  >
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={ex.exerciseName}
                        onChange={(e) => {
                          const val = e.target.value;
                          setEditExercises((prev) =>
                            prev.map((item, idx) =>
                              idx === exIdx ? { ...item, exerciseName: val } : item
                            )
                          );
                        }}
                        className="h-8 flex-1 rounded-lg bg-white px-2 text-xs font-semibold ring-1 ring-slate-200"
                      />
                      <select
                        value={ex.muscleGroup}
                        onChange={(e) => {
                          const val = e.target.value;
                          setEditExercises((prev) =>
                            prev.map((item, idx) =>
                              idx === exIdx ? { ...item, muscleGroup: val } : item
                            )
                          );
                        }}
                        className="h-8 rounded-lg bg-white px-2 text-xs ring-1 ring-slate-200"
                      >
                        {MUSCLE_GROUP_OPTIONS.map((mg) => (
                          <option key={mg} value={mg}>
                            {translateMuscleLabel(lang, mg)}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() =>
                          setEditExercises((prev) => prev.filter((_, idx) => idx !== exIdx))
                        }
                        aria-label={t.common.delete}
                        className="text-slate-400 hover:text-red-600 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {ex.sets.map((st, sIdx) => (
                      <div key={sIdx} className="grid grid-cols-[44px_1fr_1fr_28px] gap-1.5 items-center">
                        <span className="font-mono text-xs text-slate-600">
                          {t.prep.setPrefixShort}
                          {sIdx + 1}
                        </span>
                        <input
                          type="number"
                          min={0}
                          step="0.5"
                          value={st.weightKg}
                          onChange={(e) => {
                            const val = Math.max(0, Number(e.target.value) || 0);
                            setEditExercises((prev) =>
                              prev.map((item, idx) =>
                                idx === exIdx
                                  ? {
                                      ...item,
                                      sets: item.sets.map((s, si) =>
                                        si === sIdx ? { ...s, weightKg: val } : s
                                      )
                                    }
                                  : item
                              )
                            );
                          }}
                          className="h-7 rounded-lg bg-white px-2 text-xs ring-1 ring-slate-200 tabular-nums"
                        />
                        <input
                          type="number"
                          min={0}
                          value={st.repetitions}
                          onChange={(e) => {
                            const val = Math.max(0, Number(e.target.value) || 0);
                            setEditExercises((prev) =>
                              prev.map((item, idx) =>
                                idx === exIdx
                                  ? {
                                      ...item,
                                      sets: item.sets.map((s, si) =>
                                        si === sIdx ? { ...s, repetitions: val } : s
                                      )
                                    }
                                  : item
                              )
                            );
                          }}
                          className="h-7 rounded-lg bg-white px-2 text-xs ring-1 ring-slate-200 tabular-nums"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setEditExercises((prev) =>
                              prev.map((item, idx) =>
                                idx === exIdx && item.sets.length > 1
                                  ? { ...item, sets: item.sets.filter((_, si) => si !== sIdx) }
                                  : item
                              )
                            )
                          }
                          aria-label={t.common.delete}
                          className="text-slate-400 hover:text-red-600 p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}

                    <button
                      type="button"
                      onClick={() =>
                        setEditExercises((prev) =>
                          prev.map((item, idx) => {
                            if (idx !== exIdx) return item;
                            const last = item.sets[item.sets.length - 1] || {
                              weightKg: 20,
                              repetitions: 10,
                              completed: true
                            };
                            return { ...item, sets: [...item.sets, { ...last }] };
                          })
                        )
                      }
                      className="h-7 rounded-lg bg-white ring-1 ring-slate-200 text-xs font-semibold text-slate-800"
                    >
                      + {t.active.addSet}
                    </button>
                  </div>
                ))}
              </div>

              <label className="flex flex-col gap-1">
                <span className="text-xs font-label text-slate-500">{t.workouts.notes}</span>
                <input
                  type="text"
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                  className="h-9 rounded-xl bg-slate-50 px-3 text-xs ring-1 ring-slate-200"
                />
              </label>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setEditingWorkout(null)}
                  className="h-10 rounded-xl bg-slate-100 text-slate-700 font-semibold text-xs"
                >
                  {t.common.cancel}
                </button>
                <button
                  type="submit"
                  disabled={isMutating}
                  className="h-10 rounded-xl bg-emerald-600 text-white font-semibold text-xs hover:bg-emerald-700 disabled:opacity-50"
                >
                  {isMutating ? t.common.loading : t.common.save}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Exercise Library Modal */}
      {isLibraryOpen && <ExerciseLibraryModal onClose={() => setIsLibraryOpen(false)} />}
    </main>
  );
};
