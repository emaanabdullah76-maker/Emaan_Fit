import React, { useEffect, useRef, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, getLocalTimeString } from '../db/db';
import { useFeedback } from '../context/FeedbackContext';
import {
  captureExerciseSnapshot,
  captureWorkoutSessionSnapshot,
  restoreExerciseSnapshot,
  restoreWorkoutSessionSnapshot
} from '../utils/undoSnapshots';
import { getExerciseHistoryStats, type ExerciseHistoryStats } from '../utils/exerciseStats';
import { saveLocalPhoto, deleteLocalPhoto } from '../utils/photoStorage';
import {
  playRestFinishedAlarm,
  unlockRestAudioContext,
  type RestSoundStyle
} from '../utils/restAlarmAudio';
import { PhotoUploadControl } from './PhotoUploadControl';
import { MUSCLE_GROUP_OPTIONS } from './WorkoutPrepWizard';
import { ExerciseTargetThumbnail } from './MuscleAnatomyIllustration';
import { ExerciseDetailModal } from './ExerciseDetailModal';
import { resolveBuiltInExerciseAnatomy } from '../data/exerciseAnatomy';
import { translateAnatomyUi, translateMuscleLabel } from '../data/exerciseAnatomyTranslations';
import { useAppLanguage } from '../utils/useAppLanguage';
import type { Exercise, ExerciseLibraryItem, ExerciseSet } from '../types/fitness';
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  CheckCircle2,
  Clock,
  Dumbbell,
  FastForward,
  Flag,
  Info,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Search,
  Timer,
  Trash2,
  Trophy,
  Volume2,
  X
} from 'lucide-react';

interface ActiveWorkoutViewProps {
  sessionId: number;
  onWorkoutFinished: () => void;
  onReopenSession?: (id: number) => void;
}

export const ActiveWorkoutView: React.FC<ActiveWorkoutViewProps> = ({
  sessionId,
  onWorkoutFinished,
  onReopenSession
}) => {
  const { runOperation, notifyError, notifySuccess } = useFeedback();
  const { lang, dir, t } = useAppLanguage();
  const ui = translateAnatomyUi(lang);

  const session = useLiveQuery(() => db.workoutSessions.get(sessionId), [sessionId]);
  const exercises = useLiveQuery(
    async () => {
      const list = await db.exercises.where('workoutId').equals(sessionId).toArray();
      return list.sort((a, b) => a.order - b.order);
    },
    [sessionId]
  );
  const allSets = useLiveQuery(() => db.exerciseSets.toArray());
  const library = useLiveQuery(() => db.exerciseLibrary.toArray());
  const settingsList = useLiveQuery(() => db.settings.toArray());
  const settings = settingsList?.[0];
  const defaultRestSeconds =
    session?.restDurationSeconds ?? settings?.defaultRestDurationSeconds ?? 90;
  const defaultMinReps = settings?.minRepTarget ?? 8;
  const defaultMaxReps = Math.max(defaultMinReps, settings?.maxRepTarget ?? 12);

  const [currentExIndex, setCurrentExIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState<'next' | 'prev'>('next');
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  // Rest timer state
  const [restDuration, setRestDuration] = useState(defaultRestSeconds);
  const [customRestInput, setCustomRestInput] = useState(String(defaultRestSeconds));
  const [restRemaining, setRestRemaining] = useState(defaultRestSeconds);
  const [restRunning, setRestRunning] = useState(false);
  const [restPanelOpen, setRestPanelOpen] = useState(false);
  const [restSoundStyle, setRestSoundStyle] = useState<RestSoundStyle>(() => {
    if (typeof window !== 'undefined') {
      const stored = window.localStorage.getItem('emaan_fit_rest_sound');
      if (stored === 'chime' || stored === 'click' || stored === 'bell' || stored === 'silent') {
        return stored;
      }
    }
    return 'bell';
  });
  const restEndsAtMsRef = useRef<number | null>(null);
  const restAlarmFiredRef = useRef<boolean>(false);

  // UI toggles / modals
  const [isAddExerciseOpen, setIsAddExerciseOpen] = useState(false);
  const [addExSearch, setAddExSearch] = useState('');
  const [addExMinReps, setAddExMinReps] = useState(String(defaultMinReps));
  const [addExMaxReps, setAddExMaxReps] = useState(String(defaultMaxReps));
  const [customExName, setCustomExName] = useState('');
  const [customExGroup, setCustomExGroup] = useState('General');
  const [showExerciseList, setShowExerciseList] = useState(false);
  const [detailLibraryItem, setDetailLibraryItem] = useState<ExerciseLibraryItem | null>(null);

  // Confirmations
  const [skipConfirmEx, setSkipConfirmEx] = useState<Exercise | null>(null);
  const [incompleteCompleteConfirmEx, setIncompleteCompleteConfirmEx] = useState<Exercise | null>(null);
  const [showFinishModal, setShowFinishModal] = useState(false);
  const [showDiscardModal, setShowDiscardModal] = useState(false);
  const [finalNotes, setFinalNotes] = useState('');
  const [isFinishing, setIsFinishing] = useState(false);
  const [isBusy, setIsBusy] = useState(false);

  const [historyMap, setHistoryMap] = useState<Record<string, ExerciseHistoryStats>>({});

  useEffect(() => {
    setRestDuration(defaultRestSeconds);
    setCustomRestInput(String(defaultRestSeconds));
    if (!restRunning) {
      setRestRemaining(defaultRestSeconds);
    }
  }, [defaultRestSeconds]);

  useEffect(() => {
    if (session?.notes !== undefined && !showFinishModal) {
      setFinalNotes(session.notes || '');
    }
  }, [session?.notes, showFinishModal]);

  useEffect(() => {
    if (exercises && exercises.length > 0 && currentExIndex >= exercises.length) {
      setCurrentExIndex(exercises.length - 1);
    }
  }, [exercises, currentExIndex]);

  useEffect(() => {
    if (!session || session.status !== 'in_progress') return;

    const computeElapsed = () => {
      if (session.startedAtIso) {
        const startMs = new Date(session.startedAtIso).getTime();
        if (!Number.isNaN(startMs)) {
          return Math.max(0, Math.floor((Date.now() - startMs) / 1000));
        }
      }
      const [h, m] = (session.startTime || '00:00').split(':').map(Number);
      const [y, mo, d] = session.workoutDate.split('-').map(Number);
      const startDate = new Date(y, (mo || 1) - 1, d || 1, h || 0, m || 0, 0);
      return Math.max(0, Math.floor((Date.now() - startDate.getTime()) / 1000));
    };

    setElapsedSeconds(computeElapsed());
    const timer = setInterval(() => {
      setElapsedSeconds(computeElapsed());
    }, 1000);

    return () => clearInterval(timer);
  }, [session]);

  useEffect(() => {
    if (!restRunning) return;

    const tick = () => {
      if (!restEndsAtMsRef.current) return;
      const secsLeft = Math.max(0, Math.ceil((restEndsAtMsRef.current - Date.now()) / 1000));
      setRestRemaining(secsLeft);

      if (secsLeft <= 0 && !restAlarmFiredRef.current) {
        restAlarmFiredRef.current = true;
        restEndsAtMsRef.current = null;
        setRestRunning(false);
        playRestFinishedAlarm(restSoundStyle);
        notifySuccess(t.active.restFinishedToast);
      }
    };

    tick();
    const interval = setInterval(tick, 250);
    return () => clearInterval(interval);
  }, [restRunning, restSoundStyle, notifySuccess]);

  useEffect(() => {
    if (!exercises || exercises.length === 0) return;
    let active = true;
    async function load() {
      const next: Record<string, ExerciseHistoryStats> = {};
      for (const ex of exercises || []) {
        if (!next[ex.exerciseName]) {
          next[ex.exerciseName] = await getExerciseHistoryStats(ex.exerciseName, sessionId);
        }
      }
      if (active) setHistoryMap(next);
    }
    load();
    return () => {
      active = false;
    };
  }, [exercises, sessionId]);

  const formatTimer = (totalSecs: number) => {
    const hrs = Math.floor(totalSecs / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const formatRest = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  if (!session || exercises === undefined) {
    return (
      <div dir={dir} className="bg-white rounded-2xl p-6 ring-1 ring-slate-200 text-center text-sm text-slate-500">
        {t.active.loadingWorkout}
      </div>
    );
  }

  const exerciseList = exercises;
  const currentExercise = exerciseList[currentExIndex];

  const getSetsForExercise = (exerciseId?: number): ExerciseSet[] => {
    if (!exerciseId || !allSets) return [];
    return allSets
      .filter((s) => s.exerciseId === exerciseId)
      .sort((a, b) => a.setNumber - b.setNumber);
  };

  const sessionExerciseIds = new Set(exerciseList.map((e) => e.id).filter(Boolean));
  const sessionSets = (allSets || []).filter((s) => sessionExerciseIds.has(s.exerciseId));
  const completedSetsCount = sessionSets.filter((s) => s.completed === true).length;
  const totalSetsCount = sessionSets.length;
  const completedExercisesCount = exerciseList.filter((e) => e.completed === true).length;
  const skippedExercisesCount = exerciseList.filter((e) => e.skipped === true).length;

  const goToExercise = (targetIndex: number) => {
    if (targetIndex < 0 || targetIndex >= exerciseList.length || targetIndex === currentExIndex) {
      return;
    }
    setSlideDirection(targetIndex > currentExIndex ? 'next' : 'prev');
    setCurrentExIndex(targetIndex);
  };

  const applyCustomRestDuration = (nextSeconds: number) => {
    const clamped = Math.min(600, Math.max(5, Math.round(nextSeconds)));
    setRestDuration(clamped);
    setCustomRestInput(String(clamped));
    if (!restRunning) {
      setRestRemaining(clamped);
    } else {
      restEndsAtMsRef.current = Date.now() + clamped * 1000;
      restAlarmFiredRef.current = false;
      setRestRemaining(clamped);
    }
    const nowIso = new Date().toISOString();
    db.workoutSessions
      .update(sessionId, {
        restDurationSeconds: clamped,
        updatedAt: nowIso
      })
      .catch(() => {});
    if (settings?.id) {
      db.settings
        .update(settings.id, {
          defaultRestDurationSeconds: clamped,
          updatedAt: nowIso
        })
        .catch(() => {});
    }
  };

  const startRestCountdown = (secondsToRun?: number) => {
    unlockRestAudioContext();
    const target = Math.max(5, secondsToRun ?? restDuration);
    restEndsAtMsRef.current = Date.now() + target * 1000;
    restAlarmFiredRef.current = false;
    setRestRemaining(target);
    setRestRunning(true);
    setRestPanelOpen(true);
  };

  const pauseRestCountdown = () => {
    if (restEndsAtMsRef.current) {
      const secsLeft = Math.max(0, Math.ceil((restEndsAtMsRef.current - Date.now()) / 1000));
      setRestRemaining(secsLeft);
    }
    restEndsAtMsRef.current = null;
    setRestRunning(false);
  };

  const resetRestCountdown = () => {
    restEndsAtMsRef.current = null;
    restAlarmFiredRef.current = false;
    setRestRunning(false);
    setRestRemaining(restDuration);
  };

  const handleAddExerciseToSession = async (
    name: string,
    muscleGroup: string,
    createdLibId?: number
  ) => {
    if (isBusy) return;
    const parsedMin = Math.max(1, parseInt(addExMinReps, 10) || defaultMinReps);
    const parsedMax = Math.max(parsedMin, parseInt(addExMaxReps, 10) || defaultMaxReps);
    setIsBusy(true);
    const nowIso = new Date().toISOString();
    const maxOrder = exerciseList.reduce((max, e) => Math.max(max, e.order), 0);
    const prevGroups = [...(session.muscleGroups || [])];

    const res = await runOperation({
      pendingMessage: t.active.pendingAddEx,
      successMessage: `${t.active.successAddEx}: ${name}`,
      errorMessage: t.active.errAddEx,
      undoPendingMessage: t.active.undoRemoveEx,
      undoMessage: `${t.active.successRemoveEx}: ${name}`,
      execute: async () => {
        let createdExId = 0;
        await db.transaction('rw', [db.exercises, db.exerciseSets, db.workoutSessions], async () => {
          createdExId = Number(
            await db.exercises.add({
              workoutId: sessionId,
              exerciseName: name,
              muscleGroup,
              minRepTarget: parsedMin,
              maxRepTarget: parsedMax,
              notes: '',
              order: maxOrder + 1,
              completed: false,
              skipped: false
            })
          );

          for (let i = 1; i <= 3; i++) {
            await db.exerciseSets.add({
              exerciseId: createdExId,
              setNumber: i,
              plannedWeightKg: 20,
              plannedRepetitions: parsedMin,
              weightKg: 20,
              repetitions: parsedMin,
              completed: false,
              createdAt: nowIso
            });
          }

          if (muscleGroup && muscleGroup !== 'General' && !prevGroups.includes(muscleGroup)) {
            await db.workoutSessions.update(sessionId, {
              muscleGroups: [...prevGroups, muscleGroup],
              updatedAt: nowIso
            });
          }
        });
        return createdExId;
      },
      onUndo: async (createdExId) => {
        await db.transaction(
          'rw',
          [db.exercises, db.exerciseSets, db.workoutSessions, db.exerciseLibrary],
          async () => {
            await db.exerciseSets.where('exerciseId').equals(createdExId).delete();
            await db.exercises.delete(createdExId);
            await db.workoutSessions.update(sessionId, {
              muscleGroups: prevGroups,
              updatedAt: new Date().toISOString()
            });
            if (createdLibId) {
              await db.exerciseLibrary.delete(createdLibId);
            }
          }
        );
      }
    });

    setIsBusy(false);
    if (res.ok) {
      setIsAddExerciseOpen(false);
      setSlideDirection('next');
      setCurrentExIndex(exerciseList.length);
    }
  };

  const handleCreateCustomAndAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isBusy) return;
    const trimmed = customExName.trim();
    if (!trimmed) {
      notifyError(t.prep.errCustomNameRequired);
      return;
    }

    const exists = (library || []).some(
      (item) =>
        item.name.trim().toLowerCase() === trimmed.toLowerCase() &&
        item.muscleGroup === customExGroup
    );
    if (exists) {
      await handleAddExerciseToSession(trimmed, customExGroup);
      setCustomExName('');
      return;
    }

    const libId = Number(
      await db.exerciseLibrary.add({
        name: trimmed,
        muscleGroup: customExGroup,
        isCustom: true,
        createdAt: new Date().toISOString()
      })
    );
    await handleAddExerciseToSession(trimmed, customExGroup, libId);
    setCustomExName('');
  };

  const handleMoveExercise = async (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= exerciseList.length || isBusy) return;
    const exA = exerciseList[index];
    const exB = exerciseList[target];
    if (!exA.id || !exB.id) return;

    const prevOrderA = exA.order;
    const prevOrderB = exB.order;

    setIsBusy(true);
    const res = await runOperation({
      pendingMessage: t.active.pendingReorder,
      successMessage: t.active.successReorder,
      undoPendingMessage: t.active.undoOrder,
      undoMessage: t.active.successOrderRestored,
      execute: async () => {
        await db.transaction('rw', [db.exercises], async () => {
          await db.exercises.update(exA.id!, { order: prevOrderB });
          await db.exercises.update(exB.id!, { order: prevOrderA });
        });
      },
      onUndo: async () => {
        await db.transaction('rw', [db.exercises], async () => {
          await db.exercises.update(exA.id!, { order: prevOrderA });
          await db.exercises.update(exB.id!, { order: prevOrderB });
        });
      }
    });
    setIsBusy(false);

    if (res.ok) {
      if (currentExIndex === index) setCurrentExIndex(target);
      else if (currentExIndex === target) setCurrentExIndex(index);
    }
  };

  const handleRemoveExercise = async (ex: Exercise) => {
    if (!ex.id || isBusy) return;
    setIsBusy(true);
    const snapshot = await captureExerciseSnapshot(ex.id);
    if (!snapshot) {
      setIsBusy(false);
      return;
    }

    await runOperation({
      pendingMessage: t.active.pendingRemoveEx,
      successMessage: `${t.active.successRemoveEx}: ${ex.exerciseName}`,
      undoPendingMessage: t.active.undoRestoreEx,
      undoMessage: `${t.active.successRestoredEx}: ${ex.exerciseName}`,
      execute: async () => {
        await db.transaction('rw', [db.exercises, db.exerciseSets, db.localPhotos], async () => {
          await db.exerciseSets.where('exerciseId').equals(ex.id!).delete();
          if (ex.photoId) await db.localPhotos.delete(ex.photoId);
          await db.exercises.delete(ex.id!);
        });
      },
      onUndo: async () => {
        await restoreExerciseSnapshot(snapshot);
      }
    });
    setIsBusy(false);
  };

  const handleAddSet = async (exerciseId: number) => {
    if (isBusy) return;
    setIsBusy(true);
    const targetEx = exerciseList.find((e) => e.id === exerciseId);
    const exDefaultReps = targetEx?.minRepTarget ?? defaultMinReps;
    const existing = getSetsForExercise(exerciseId);
    const last = existing[existing.length - 1];
    const nextNum = existing.length + 1;

    await runOperation({
      pendingMessage: t.active.pendingAddSet,
      successMessage: `${t.active.successAddSet} (${nextNum})`,
      undoPendingMessage: t.active.undoRemoveSet,
      undoMessage: t.active.successSetRemoved,
      execute: async () => {
        const setId = await db.exerciseSets.add({
          exerciseId,
          setNumber: nextNum,
          plannedWeightKg: undefined,
          plannedRepetitions: undefined,
          weightKg: last ? last.weightKg : 20,
          repetitions: last ? last.repetitions : exDefaultReps,
          completed: false,
          createdAt: new Date().toISOString()
        });
        return Number(setId);
      },
      onUndo: async (createdSetId) => {
        await db.exerciseSets.delete(createdSetId);
      }
    });
    setIsBusy(false);
  };

  const handleRemoveSet = async (setId: number, exerciseId: number) => {
    if (isBusy) return;
    setIsBusy(true);
    const beforeSets = await db.exerciseSets.where('exerciseId').equals(exerciseId).toArray();

    await runOperation({
      pendingMessage: t.active.pendingRemoveSet,
      successMessage: t.active.successSetDeleted,
      undoPendingMessage: t.active.undoRestoreSet,
      undoMessage: t.active.successSetRestored,
      execute: async () => {
        await db.transaction('rw', [db.exerciseSets], async () => {
          await db.exerciseSets.delete(setId);
          const remaining = await db.exerciseSets.where('exerciseId').equals(exerciseId).toArray();
          remaining.sort((a, b) => a.setNumber - b.setNumber);
          for (let i = 0; i < remaining.length; i++) {
            if (remaining[i].id) {
              await db.exerciseSets.update(remaining[i].id!, { setNumber: i + 1 });
            }
          }
        });
      },
      onUndo: async () => {
        await db.transaction('rw', [db.exerciseSets], async () => {
          await db.exerciseSets.where('exerciseId').equals(exerciseId).delete();
          if (beforeSets.length > 0) await db.exerciseSets.bulkPut(beforeSets);
        });
      }
    });
    setIsBusy(false);
  };

  const handleUpdateSet = async (
    setId: number,
    fields: Partial<Pick<ExerciseSet, 'weightKg' | 'repetitions' | 'completed'>>
  ) => {
    try {
      await db.exerciseSets.update(setId, fields);
    } catch {
      notifyError(t.active.errSaveSet);
    }
  };

  const handleToggleSetCompleted = async (st: ExerciseSet) => {
    if (!st.id || isBusy) return;
    const prevSetCompleted = Boolean(st.completed);
    const prevExSkipped = Boolean(currentExercise?.skipped);
    const exId = currentExercise?.id;
    const nextCompleted = !prevSetCompleted;

    if (nextCompleted) {
      unlockRestAudioContext();
      startRestCountdown(restDuration);
    }

    await runOperation({
      pendingMessage: nextCompleted ? t.active.pendingMarkDone : t.active.pendingUpdateSet,
      successMessage: nextCompleted
        ? `${t.active.setDoneRestStarted} (${restDuration}${t.common.secs})`
        : t.active.setUnmarked,
      undoPendingMessage: t.active.undoSetStatus,
      undoMessage: t.active.successSetStatusRestored,
      execute: async () => {
        await db.transaction('rw', [db.exerciseSets, db.exercises], async () => {
          await db.exerciseSets.update(st.id!, { completed: nextCompleted });
          if (nextCompleted && exId && prevExSkipped) {
            await db.exercises.update(exId, { skipped: false });
          }
        });
      },
      onUndo: async () => {
        if (nextCompleted) {
          resetRestCountdown();
        }
        await db.transaction('rw', [db.exerciseSets, db.exercises], async () => {
          await db.exerciseSets.update(st.id!, { completed: prevSetCompleted });
          if (exId && prevExSkipped) {
            await db.exercises.update(exId, { skipped: prevExSkipped });
          }
        });
      }
    });
  };

  const handleCompleteExerciseAttempt = async (ex: Exercise) => {
    if (!ex.id || isBusy) return;
    const prevCompleted = Boolean(ex.completed);
    const prevSkipped = Boolean(ex.skipped);
    const prevIndex = currentExIndex;

    if (prevCompleted) {
      await runOperation({
        pendingMessage: t.active.pendingUpdateEx,
        successMessage: `${t.active.reopenedMsg}: ${ex.exerciseName}`,
        undoPendingMessage: t.active.undoStatus,
        undoMessage: t.active.statusRestored,
        execute: async () => {
          await db.exercises.update(ex.id!, { completed: false });
        },
        onUndo: async () => {
          await db.exercises.update(ex.id!, { completed: prevCompleted, skipped: prevSkipped });
        }
      });
      return;
    }

    const exSets = getSetsForExercise(ex.id);
    const hasIncomplete = exSets.some((s) => s.completed !== true);
    if (hasIncomplete) {
      setIncompleteCompleteConfirmEx(ex);
      return;
    }

    await runOperation({
      pendingMessage: t.active.pendingCompleteEx,
      successMessage: `${t.active.completedMsg}: ${ex.exerciseName}`,
      undoPendingMessage: t.active.undoCompletion,
      undoMessage: t.active.completionUndone,
      execute: async () => {
        await db.exercises.update(ex.id!, { completed: true, skipped: false });
      },
      onUndo: async () => {
        await db.exercises.update(ex.id!, { completed: prevCompleted, skipped: prevSkipped });
        setCurrentExIndex(prevIndex);
      }
    });

    if (currentExIndex < exerciseList.length - 1) {
      goToExercise(currentExIndex + 1);
    }
  };

  const confirmMarkExerciseCompleteWithIncompleteSets = async () => {
    if (!incompleteCompleteConfirmEx?.id) return;
    const ex = incompleteCompleteConfirmEx;
    const prevCompleted = Boolean(ex.completed);
    const prevSkipped = Boolean(ex.skipped);
    const prevIndex = currentExIndex;
    setIncompleteCompleteConfirmEx(null);

    await runOperation({
      pendingMessage: t.active.pendingFinishingEx,
      successMessage: `${t.active.markedFinishedMsg}: ${ex.exerciseName}`,
      undoPendingMessage: t.active.revertingMsg,
      undoMessage: t.active.exerciseRestoredMsg,
      execute: async () => {
        await db.exercises.update(ex.id!, { completed: true, skipped: false });
      },
      onUndo: async () => {
        await db.exercises.update(ex.id!, { completed: prevCompleted, skipped: prevSkipped });
        setCurrentExIndex(prevIndex);
      }
    });

    if (currentExIndex < exerciseList.length - 1) {
      goToExercise(currentExIndex + 1);
    }
  };

  const confirmSkipExercise = async () => {
    if (!skipConfirmEx?.id) return;
    const ex = skipConfirmEx;
    const prevCompleted = Boolean(ex.completed);
    const prevSkipped = Boolean(ex.skipped);
    const prevIndex = currentExIndex;
    setSkipConfirmEx(null);

    await runOperation({
      pendingMessage: t.active.pendingSkippingEx,
      successMessage: `${t.active.skippedMsg}: ${ex.exerciseName}`,
      undoPendingMessage: t.active.revertingMsg,
      undoMessage: t.active.skipUndoneMsg,
      execute: async () => {
        await db.exercises.update(ex.id!, { skipped: true, completed: false });
      },
      onUndo: async () => {
        await db.exercises.update(ex.id!, { completed: prevCompleted, skipped: prevSkipped });
        setCurrentExIndex(prevIndex);
      }
    });

    if (currentExIndex < exerciseList.length - 1) {
      goToExercise(currentExIndex + 1);
    }
  };

  const handlePhotoUpload = async (ex: Exercise, file: File) => {
    if (!ex.id) return;
    const prevPhoto = ex.photoId ? await db.localPhotos.get(ex.photoId) : undefined;

    await runOperation({
      pendingMessage: t.active.pendingSavingMedia,
      successMessage: t.active.successMediaSaved,
      errorMessage: t.active.errSaveMedia,
      undoPendingMessage: t.active.undoMedia,
      undoMessage: t.active.mediaUndone,
      execute: async () => {
        const newPhotoId = await saveLocalPhoto(file, 'exercise', ex.id!, ex.photoId, {
          allowVideo: true
        });
        await db.exercises.update(ex.id!, { photoId: newPhotoId });
        return newPhotoId;
      },
      onUndo: async (newPhotoId) => {
        await db.transaction('rw', [db.exercises, db.localPhotos], async () => {
          await db.localPhotos.delete(newPhotoId);
          if (prevPhoto) {
            await db.localPhotos.put(prevPhoto);
            await db.exercises.update(ex.id!, { photoId: prevPhoto.id });
          } else {
            await db.exercises.update(ex.id!, { photoId: undefined });
          }
        });
      }
    });
  };

  const handlePhotoRemove = async (ex: Exercise) => {
    if (!ex.id) return;
    const prevPhoto = ex.photoId ? await db.localPhotos.get(ex.photoId) : undefined;

    await runOperation({
      pendingMessage: t.active.pendingRemovingPhoto,
      successMessage: t.active.successPhotoRemoved,
      undoPendingMessage: t.active.undoPhoto,
      undoMessage: t.active.photoRestored,
      execute: async () => {
        if (ex.photoId) {
          await deleteLocalPhoto(ex.photoId);
        }
        await db.exercises.update(ex.id!, { photoId: undefined });
      },
      onUndo: async () => {
        if (prevPhoto) {
          await db.transaction('rw', [db.exercises, db.localPhotos], async () => {
            await db.localPhotos.put(prevPhoto);
            await db.exercises.update(ex.id!, { photoId: prevPhoto.id });
          });
        }
      }
    });
  };

  const handleConfirmFinishWorkout = async () => {
    if (isFinishing) return;
    setIsFinishing(true);
    const prevSession = { ...session };

    const res = await runOperation({
      pendingMessage: t.active.pendingSavingWorkout,
      successMessage: t.active.workoutCompletedSuccess,
      errorMessage: t.active.errFinishWorkout,
      undoPendingMessage: t.active.undoReopenWorkout,
      undoMessage: t.active.workoutReopened,
      execute: async () => {
        const now = new Date();
        const endTime = getLocalTimeString(now);
        const durationMinutes = Math.max(1, Math.round(elapsedSeconds / 60));

        await db.workoutSessions.update(sessionId, {
          endTime,
          endedAtIso: now.toISOString(),
          durationMinutes,
          status: 'completed',
          notes: finalNotes.trim(),
          updatedAt: now.toISOString()
        });
      },
      onUndo: async () => {
        await db.workoutSessions.put(prevSession);
        onReopenSession?.(sessionId);
      }
    });

    setIsFinishing(false);
    if (res.ok) {
      setShowFinishModal(false);
      onWorkoutFinished();
    }
  };

  const handleConfirmDiscardWorkout = async () => {
    if (isBusy) return;
    setIsBusy(true);
    const snapshot = await captureWorkoutSessionSnapshot(sessionId);

    const res = await runOperation({
      pendingMessage: t.active.pendingDiscardingWorkout,
      successMessage: t.active.successDiscarded,
      errorMessage: t.active.errDiscardWorkout,
      undoPendingMessage: t.active.undoRestoreWorkout,
      undoMessage: t.active.workoutRestored,
      execute: async () => {
        await db.transaction(
          'rw',
          [db.workoutSessions, db.exercises, db.exerciseSets, db.localPhotos],
          async () => {
            for (const ex of exerciseList) {
              if (ex.id) {
                await db.exerciseSets.where('exerciseId').equals(ex.id).delete();
                if (ex.photoId) await db.localPhotos.delete(ex.photoId);
              }
            }
            await db.exercises.where('workoutId').equals(sessionId).delete();
            await db.workoutSessions.delete(sessionId);
          }
        );
      },
      onUndo: async () => {
        if (snapshot) {
          await restoreWorkoutSessionSnapshot(snapshot);
          onReopenSession?.(sessionId);
        }
      }
    });

    setIsBusy(false);
    setShowDiscardModal(false);
    if (res.ok) {
      onWorkoutFinished();
    }
  };

  const currentSets = currentExercise ? getSetsForExercise(currentExercise.id) : [];
  const currentHist = currentExercise ? historyMap[currentExercise.exerciseName] : undefined;

  const filteredLibrary = (library || []).filter((item) => {
    if (!addExSearch.trim()) return true;
    const q = addExSearch.toLowerCase();
    return item.name.toLowerCase().includes(q) || item.muscleGroup.toLowerCase().includes(q);
  });

  return (
    <div dir={dir} className="flex flex-col gap-3.5">
      {/* Active Session Header */}
      <section className="bg-white rounded-2xl p-4 shadow-[0_2px_10px_rgba(0,0,0,0.04)] ring-2 ring-emerald-600 flex flex-col gap-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-label text-[11px] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                {t.active.inProgress}
              </span>
              <span className="font-label text-xs text-slate-500 tabular-nums">
                {session.workoutDate} · {session.startTime}
              </span>
            </div>
            <div className="mt-1">
              <h2 className="font-title text-base font-bold text-slate-900 truncate">
                {session.muscleGroups.length > 0
                  ? session.muscleGroups.map((m) => translateMuscleLabel(lang, m)).join(', ')
                  : t.workouts.title}
              </h2>
            </div>
          </div>

          <div className="flex flex-col items-end shrink-0">
            <span className="font-mono text-xl font-bold text-slate-900 tabular-nums">
              {formatTimer(elapsedSeconds)}
            </span>
            <span className="font-label text-[11px] text-slate-500 tabular-nums">
              {exerciseList.length > 0
                ? `${t.active.exerciseProgress} ${currentExIndex + 1}/${exerciseList.length}`
                : `0 ${t.common.details}`}
            </span>
          </div>
        </div>

        {/* Compact Progress Counters */}
        <div className="grid grid-cols-3 gap-2 bg-slate-50 rounded-xl p-2.5">
          <div className="flex flex-col">
            <span className="text-[11px] text-slate-500">{t.common.details}</span>
            <span className="font-label text-xs font-bold text-slate-900 tabular-nums">
              {completedExercisesCount} / {exerciseList.length} {t.common.done}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] text-slate-500">{t.common.sets}</span>
            <span className="font-label text-xs font-bold text-slate-900 tabular-nums">
              {completedSetsCount} / {totalSetsCount}
            </span>
          </div>
          <div className="flex items-end justify-end">
            <button
              type="button"
              onClick={() => setRestPanelOpen((v) => !v)}
              className={`h-8 px-2.5 rounded-lg inline-flex items-center gap-1 font-label text-xs font-semibold transition-colors ${
                restRunning
                  ? 'bg-emerald-600 text-white'
                  : 'bg-white ring-1 ring-slate-200 text-slate-800 hover:bg-slate-100'
              }`}
            >
              <Timer className="w-3.5 h-3.5" />
              <span className="tabular-nums">
                {restRunning ? formatRest(restRemaining) : t.active.restTimer}
              </span>
            </button>
          </div>
        </div>

        {/* Rest Timer */}
        {restPanelOpen && (
          <div className="bg-slate-50 rounded-xl p-3 ring-1 ring-slate-200 flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-700" />
                <span className="font-label text-xs font-bold text-slate-900">{t.active.restTimer}</span>
                {restRunning && (
                  <span className="text-[11px] font-semibold text-emerald-700">{t.active.running}</span>
                )}
              </div>
              <span className="font-mono text-lg font-bold text-slate-900 tabular-nums">
                {formatRest(restRemaining)}
              </span>
            </div>

            {/* Quick Presets */}
            <div className="grid grid-cols-5 gap-1">
              {[30, 60, 90, 120, 180].map((sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => applyCustomRestDuration(sec)}
                  className={`h-7 rounded-lg text-[11px] font-semibold tabular-nums transition-colors ${
                    restDuration === sec
                      ? 'bg-slate-900 text-white'
                      : 'bg-white ring-1 ring-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {sec}{t.common.secs}
                </button>
              ))}
            </div>

            {/* Custom Seconds + Adjustments */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <button
                type="button"
                onClick={() => applyCustomRestDuration(restDuration - 15)}
                className="h-8 px-2 rounded-lg bg-white ring-1 ring-slate-200 text-xs font-semibold text-slate-700"
              >
                -15{t.common.secs}
              </button>
              <button
                type="button"
                onClick={() => applyCustomRestDuration(restDuration + 15)}
                className="h-8 px-2 rounded-lg bg-white ring-1 ring-slate-200 text-xs font-semibold text-slate-700"
              >
                +15{t.common.secs}
              </button>
              <div className="flex items-center gap-1 ms-auto">
                <input
                  type="number"
                  min={5}
                  max={600}
                  value={customRestInput}
                  onChange={(e) => setCustomRestInput(e.target.value)}
                  onBlur={() => {
                    const parsed = parseInt(customRestInput, 10);
                    if (!Number.isNaN(parsed)) {
                      applyCustomRestDuration(parsed);
                    } else {
                      setCustomRestInput(String(restDuration));
                    }
                  }}
                  aria-label={t.prep.restTime}
                  className="h-8 w-16 rounded-lg bg-white ring-1 ring-slate-200 px-2 text-xs text-slate-900 tabular-nums"
                />
                <span className="text-[11px] text-slate-500">{t.common.secs}</span>
              </div>
            </div>

            {/* Start / Pause / Reset Controls */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  if (restRunning) {
                    pauseRestCountdown();
                  } else {
                    const parsedCustom = parseInt(customRestInput, 10);
                    const durationToStart =
                      restRemaining > 0 && restRemaining < restDuration
                        ? restRemaining
                        : !Number.isNaN(parsedCustom) && parsedCustom >= 5
                        ? Math.min(600, parsedCustom)
                        : restDuration;
                    if (!Number.isNaN(parsedCustom) && parsedCustom !== restDuration) {
                      applyCustomRestDuration(parsedCustom);
                    }
                    startRestCountdown(durationToStart);
                  }
                }}
                className="flex-1 h-8 px-3 rounded-lg bg-slate-900 text-white text-xs font-semibold inline-flex items-center justify-center gap-1"
              >
                {restRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{restRunning ? t.active.pause : t.active.startRest}</span>
              </button>
              <button
                type="button"
                onClick={resetRestCountdown}
                aria-label={t.active.reset}
                className="h-8 px-2.5 rounded-lg bg-white ring-1 ring-slate-200 text-xs font-semibold text-slate-700 inline-flex items-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t.active.reset}</span>
              </button>
            </div>

            {/* Alarm Sound Selector */}
            <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-200/70">
              <div className="flex items-center gap-1.5">
                <Volume2 className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <select
                  value={restSoundStyle}
                  onChange={(e) => {
                    const style = e.target.value as RestSoundStyle;
                    setRestSoundStyle(style);
                    if (typeof window !== 'undefined') {
                      window.localStorage.setItem('emaan_fit_rest_sound', style);
                    }
                  }}
                  aria-label={t.active.restTimer}
                  className="h-7 rounded-lg bg-white ring-1 ring-slate-200 px-2 text-xs font-medium text-slate-700"
                >
                  <option value="bell">{t.active.soundBell}</option>
                  <option value="chime">{t.active.soundChime}</option>
                  <option value="click">{t.active.soundClick}</option>
                  <option value="silent">{t.active.soundSilent}</option>
                </select>
              </div>
              <button
                type="button"
                onClick={() => {
                  unlockRestAudioContext();
                  playRestFinishedAlarm(restSoundStyle);
                }}
                className="h-7 px-2.5 rounded-lg bg-white ring-1 ring-slate-200 text-[11px] font-semibold text-slate-700 hover:bg-slate-100"
              >
                {t.active.testAlarm}
              </button>
            </div>
          </div>
        )}

        {/* Primary Action Row */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setShowExerciseList((v) => !v)}
            className="h-9 rounded-xl bg-slate-100 text-slate-900 font-label text-xs font-semibold hover:bg-slate-200 transition-colors"
          >
            {showExerciseList ? t.common.close : `${t.common.details} (${exerciseList.length})`}
          </button>
          <button
            type="button"
            onClick={() => setShowFinishModal(true)}
            className="h-9 rounded-xl bg-emerald-600 text-white font-label text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-emerald-700 transition-colors shadow-sm"
          >
            <Flag className="w-3.5 h-3.5" />
            <span>{t.active.finishWorkout}</span>
          </button>
        </div>
      </section>

      {/* Collapsible Exercise Switcher & Reorder List */}
      {showExerciseList && (
        <section className="bg-white rounded-2xl p-4 shadow-[0_2px_10px_rgba(0,0,0,0.04)] ring-1 ring-slate-200 flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <h3 className="font-title text-sm font-bold text-slate-900">{t.prep.title}</h3>
            <button
              type="button"
              onClick={() => setIsAddExerciseOpen(true)}
              className="h-8 px-3 rounded-xl bg-slate-900 text-white text-xs font-semibold inline-flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{t.prep.addExercise}</span>
            </button>
          </div>
          <div className="flex flex-col gap-1.5">
            {exerciseList.map((ex, idx) => {
              const exSets = getSetsForExercise(ex.id);
              const doneSets = exSets.filter((s) => s.completed === true).length;
              const isCurrent = idx === currentExIndex;
              return (
                <div
                  key={ex.id}
                  onClick={() => goToExercise(idx)}
                  className={`p-2.5 rounded-xl flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                    isCurrent
                      ? 'bg-emerald-50 ring-1 ring-emerald-500'
                      : 'bg-slate-50 ring-1 ring-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="font-label text-xs font-bold text-slate-900 truncate">
                        {idx + 1}. {ex.exerciseName}
                      </span>
                      {ex.completed && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      )}
                      {ex.skipped && (
                        <span className="text-[10px] font-semibold text-amber-700 bg-amber-100 px-1.5 py-0.5 rounded-md">
                          {t.common.skipped}
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-slate-500 tabular-nums">
                      {translateMuscleLabel(lang, ex.muscleGroup)} · {doneSets}/{exSets.length} {t.common.sets} ·{' '}
                      {ex.minRepTarget ?? defaultMinReps}–
                      {Math.max(
                        ex.minRepTarget ?? defaultMinReps,
                        ex.maxRepTarget ?? defaultMaxReps
                      )}{' '}
                      {t.common.reps}
                    </div>
                  </div>
                  <div
                    className="flex items-center gap-1 shrink-0"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      onClick={() => handleMoveExercise(idx, -1)}
                      disabled={idx === 0 || isBusy}
                      aria-label={t.prep.moveUp}
                      className="w-7 h-7 rounded-lg bg-white ring-1 ring-slate-200 flex items-center justify-center text-slate-600 disabled:opacity-30"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMoveExercise(idx, 1)}
                      disabled={idx === exerciseList.length - 1 || isBusy}
                      aria-label={t.prep.moveDown}
                      className="w-7 h-7 rounded-lg bg-white ring-1 ring-slate-200 flex items-center justify-center text-slate-600 disabled:opacity-30"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRemoveExercise(ex)}
                      disabled={isBusy}
                      aria-label={t.prep.removeExercise}
                      className="w-7 h-7 rounded-lg bg-red-50 text-red-600 flex items-center justify-center disabled:opacity-30"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Current Exercise Indicator Strip */}
      {exerciseList.length > 0 && currentExercise && (
        <div className="bg-white rounded-2xl px-3.5 py-2.5 ring-1 ring-slate-200 flex items-center justify-between gap-2">
          <div className="flex flex-col min-w-0">
            <span className="text-[11px] font-semibold text-emerald-700">
              {t.active.currentExerciseStrip} · {currentExIndex + 1} {t.active.ofWord} {exerciseList.length}
            </span>
            <span className="text-xs font-bold text-slate-900 truncate">
              {currentExercise.exerciseName}
            </span>
          </div>
          <div className="flex items-center gap-1 shrink-0 overflow-x-auto max-w-[52%]">
            {exerciseList.map((exItem, idx) => {
              const active = idx === currentExIndex;
              return (
                <button
                  key={exItem.id || idx}
                  type="button"
                  onClick={() => goToExercise(idx)}
                  aria-label={`${t.active.exerciseProgress} ${idx + 1}: ${exItem.exerciseName}`}
                  className={`w-7 h-7 rounded-lg text-xs font-bold tabular-nums shrink-0 transition-all ${
                    active
                      ? 'bg-slate-900 text-white shadow-xs scale-105'
                      : exItem.completed
                      ? 'bg-emerald-100 text-emerald-800'
                      : exItem.skipped
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Focused Current Exercise Card (Animated Transition on Switch) */}
      {currentExercise ? (
        <section
          key={`${currentExercise.id}-${currentExIndex}`}
          className={`bg-white rounded-2xl p-4 shadow-[0_2px_10px_rgba(0,0,0,0.04)] ring-1 ring-slate-200 flex flex-col gap-3 ${
            slideDirection === 'next' ? 'animate-exercise-next' : 'animate-exercise-prev'
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <Dumbbell className="w-4 h-4 text-emerald-600 shrink-0" />
                <h3 className="font-headline text-lg font-bold text-slate-900 truncate">
                  {currentExIndex + 1}. {currentExercise.exerciseName}
                </h3>
              </div>
              <div className="flex items-center gap-2 mt-1 flex-wrap">
                <span className="inline-flex items-center h-6 px-2.5 rounded-lg bg-slate-100 text-xs font-semibold text-slate-700">
                  {translateMuscleLabel(lang, currentExercise.muscleGroup)}
                </span>
                <span className="text-[11px] font-semibold text-emerald-700 tabular-nums">
                  {t.active.targetReps} {currentExercise.minRepTarget ?? defaultMinReps}–
                  {Math.max(
                    currentExercise.minRepTarget ?? defaultMinReps,
                    currentExercise.maxRepTarget ?? defaultMaxReps
                  )}{' '}
                  {t.common.reps}
                </span>
                {currentExercise.completed && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-emerald-100 text-emerald-800 text-[11px] font-semibold">
                    <CheckCircle2 className="w-3 h-3" /> {t.active.completedStatus}
                  </span>
                )}
                {currentExercise.skipped && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-amber-100 text-amber-800 text-[11px] font-semibold">
                    {t.active.skippedStatus}
                  </span>
                )}
                {currentHist?.personalRecordKg !== null &&
                  currentHist?.personalRecordKg !== undefined && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                      <Trophy className="w-3 h-3" /> {t.common.pr} {currentHist.personalRecordKg} {t.common.kg}
                    </span>
                  )}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsAddExerciseOpen(true)}
              className="h-8 px-2.5 rounded-xl bg-slate-100 text-slate-800 font-label text-xs font-semibold inline-flex items-center gap-1 hover:bg-slate-200 shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{t.common.add}</span>
            </button>
          </div>

          {/* Muscle Target Focus Banner with Percentages */}
          {(() => {
            const activeAnatomy = resolveBuiltInExerciseAnatomy(currentExercise.exerciseName);
            if (!activeAnatomy) return null;
            return (
              <div
                onClick={() =>
                  setDetailLibraryItem({
                    id: 0,
                    name: currentExercise.exerciseName,
                    muscleGroup: currentExercise.muscleGroup,
                    isCustom: false,
                    createdAt: ''
                  })
                }
                className="flex items-center justify-between gap-2.5 p-2 rounded-xl bg-slate-50 ring-1 ring-slate-200/80 cursor-pointer hover:bg-slate-100 transition-colors"
                title={`${activeAnatomy.canonicalName} muscle anatomy`}
              >
                <div className="flex items-center gap-2.5 min-w-0 flex-1">
                  <ExerciseTargetThumbnail
                    exerciseName={currentExercise.exerciseName}
                    isCustom={false}
                    size="sm"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                      <span className="text-[10px] font-black px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800 tabular-nums">
                        {activeAnatomy.primaryPercentage}%
                      </span>
                      <span className="text-emerald-700 truncate">
                        {translateMuscleLabel(lang, activeAnatomy.primaryTargetLabel)}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 truncate mt-0.5">
                      {activeAnatomy.secondaryMuscles.length > 0
                        ? activeAnatomy.secondaryMuscles
                            .map((s) => `${s.percentage}% ${translateMuscleLabel(lang, s.label)}`)
                            .join(' · ')
                        : ui.noneLabel}
                    </div>
                  </div>
                </div>
                <div className="p-1 text-slate-400 hover:text-slate-700 shrink-0">
                  <Info className="w-3.5 h-3.5" />
                </div>
              </div>
            );
          })()}

          {currentHist && currentHist.previousSets.length > 0 && (
            <div className="bg-slate-50 rounded-xl px-3 py-2 text-xs text-slate-600">
              <span className="font-semibold text-slate-800">
                {t.common.previous} ({currentHist.previousDate}):
              </span>{' '}
              {currentHist.previousSets
                .map((s) => `${s.weightKg}${t.common.kg} × ${s.repetitions}`)
                .join(' · ')}
            </div>
          )}

          {/* Sets Table */}
          <div className="flex flex-col gap-1.5">
            <div className="grid grid-cols-[32px_1fr_1fr_36px_28px] gap-1.5 text-[11px] font-semibold text-slate-500 px-1">
              <span>{t.active.setNumber}</span>
              <span>{t.active.actualWeight}</span>
              <span>{t.active.actualReps}</span>
              <span className="text-center">{t.common.done}</span>
              <span></span>
            </div>

            {currentSets.map((st, sIdx) => {
              const hasPlanned =
                st.plannedWeightKg !== undefined && st.plannedRepetitions !== undefined;
              const modifiedFromPlan =
                hasPlanned &&
                (st.weightKg !== st.plannedWeightKg ||
                  st.repetitions !== st.plannedRepetitions);

              return (
                <div
                  key={st.id}
                  className={`rounded-xl p-1.5 transition-colors ${
                    st.completed ? 'bg-emerald-50/70 ring-1 ring-emerald-200' : 'bg-slate-50'
                  }`}
                >
                  <div className="grid grid-cols-[32px_1fr_1fr_36px_28px] gap-1.5 items-center">
                    <span className="font-mono text-xs font-bold text-slate-700 ps-1 tabular-nums">
                      {sIdx + 1}
                    </span>
                    <input
                      type="number"
                      min={0}
                      step="0.5"
                      value={st.weightKg}
                      onChange={(e) =>
                        st.id &&
                        handleUpdateSet(st.id, {
                          weightKg: Math.max(0, Number(e.target.value) || 0)
                        })
                      }
                      aria-label={`${t.active.setNumber} ${sIdx + 1} ${t.active.actualWeight}`}
                      className="h-8 w-full rounded-lg bg-white ring-1 ring-slate-200 px-2 text-sm tabular-nums"
                    />
                    <input
                      type="number"
                      min={0}
                      value={st.repetitions}
                      onChange={(e) =>
                        st.id &&
                        handleUpdateSet(st.id, {
                          repetitions: Math.max(0, Number(e.target.value) || 0)
                        })
                      }
                      aria-label={`${t.active.setNumber} ${sIdx + 1} ${t.active.actualReps}`}
                      className="h-8 w-full rounded-lg bg-white ring-1 ring-slate-200 px-2 text-sm tabular-nums"
                    />
                    <button
                      type="button"
                      onClick={() => handleToggleSetCompleted(st)}
                      aria-label={t.common.done}
                      className={`h-8 w-9 rounded-lg flex items-center justify-center transition-colors ${
                        st.completed
                          ? 'bg-emerald-600 text-white'
                          : 'bg-white ring-1 ring-slate-200 text-slate-400 hover:text-emerald-600'
                      }`}
                    >
                      <Check className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => st.id && handleRemoveSet(st.id, currentExercise.id!)}
                      aria-label={t.active.removeSet}
                      className="text-slate-400 hover:text-red-600 p-1 flex items-center justify-center disabled:opacity-30"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  {hasPlanned && (
                    <div className="text-[10px] text-slate-500 ps-8 pt-0.5 tabular-nums">
                      {t.active.planned}: {st.plannedWeightKg}{t.common.kg} × {st.plannedRepetitions} {t.common.reps}
                      {modifiedFromPlan ? ` · ${t.active.adjusted}` : ''}
                    </div>
                  )}
                </div>
              );
            })}

            <button
              type="button"
              disabled={isBusy}
              onClick={() => currentExercise.id && handleAddSet(currentExercise.id)}
              className="mt-0.5 h-8 w-full rounded-xl bg-slate-100 text-slate-900 font-label text-xs font-semibold inline-flex items-center justify-center gap-1 hover:bg-slate-200 transition-colors disabled:opacity-50"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{t.active.addSet}</span>
            </button>
          </div>

          {/* Exercise Notes & Optional Photo */}
          <div className="flex flex-col gap-2 pt-1 border-t border-slate-100">
            <input
              type="text"
              placeholder={t.active.notesPlaceholder}
              value={currentExercise.notes || ''}
              onChange={async (e) => {
                if (currentExercise.id) {
                  try {
                    await db.exercises.update(currentExercise.id, { notes: e.target.value });
                  } catch {
                    notifyError(t.active.errSaveNotes);
                  }
                }
              }}
              className="h-9 rounded-xl bg-slate-50 px-3 text-xs ring-1 ring-slate-200"
            />
            <PhotoUploadControl
              photoId={currentExercise.photoId}
              onSelectFile={(file) => handlePhotoUpload(currentExercise, file)}
              onRemovePhoto={() => handlePhotoRemove(currentExercise)}
              label={`${currentExercise.exerciseName} ${t.active.mediaLabel}`}
              allowVideo={true}
            />
          </div>

          {/* Workflow Navigation & Completion Controls */}
          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              onClick={() => handleCompleteExerciseAttempt(currentExercise)}
              className={`h-9 rounded-xl font-label text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors ${
                currentExercise.completed
                  ? 'bg-emerald-100 text-emerald-900 hover:bg-emerald-200'
                  : 'bg-slate-900 text-white hover:bg-slate-800'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{currentExercise.completed ? t.active.completedStatus : t.active.completeExercise}</span>
            </button>
            <button
              type="button"
              onClick={() => setSkipConfirmEx(currentExercise)}
              className="h-9 rounded-xl bg-amber-50 text-amber-900 font-label text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-amber-100 transition-colors"
            >
              <FastForward className="w-3.5 h-3.5" />
              <span>{t.active.skipExercise}</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              disabled={currentExIndex === 0}
              onClick={() => goToExercise(currentExIndex - 1)}
              className="h-9 rounded-xl bg-slate-100 text-slate-800 font-label text-xs font-semibold inline-flex items-center justify-center gap-1 disabled:opacity-40 hover:bg-slate-200 transition-colors"
            >
              <ArrowLeft className={`w-3.5 h-3.5 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
              <span>{t.active.previousExercise}</span>
            </button>
            <button
              type="button"
              disabled={currentExIndex >= exerciseList.length - 1}
              onClick={() => goToExercise(currentExIndex + 1)}
              className="h-9 rounded-xl bg-slate-100 text-slate-800 font-label text-xs font-semibold inline-flex items-center justify-center gap-1 disabled:opacity-40 hover:bg-slate-200 transition-colors"
            >
              <span>{t.active.nextExercise}</span>
              <ArrowRight className={`w-3.5 h-3.5 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </section>
      ) : (
        <section className="bg-white rounded-2xl p-6 ring-1 ring-slate-200 text-center flex flex-col gap-3 items-center">
          <p className="text-sm text-slate-500">{t.active.noExercisesYet}</p>
          <button
            type="button"
            onClick={() => setIsAddExerciseOpen(true)}
            className="h-9 px-4 rounded-xl bg-slate-900 text-white text-xs font-semibold inline-flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{t.prep.addExercise}</span>
          </button>
        </section>
      )}

      {/* Discard option */}
      <div className="flex justify-center">
        <button
          type="button"
          onClick={() => setShowDiscardModal(true)}
          className="h-8 px-3 rounded-xl text-xs font-label text-slate-500 hover:text-red-600 transition-colors"
        >
          {t.active.discardActiveBtn}
        </button>
      </div>

      {/* Add Exercise Modal */}
      {isAddExerciseOpen && (
        <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div dir={dir} className="bg-white rounded-3xl max-w-md w-full p-5 flex flex-col gap-3 max-h-[85vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <h3 className="font-title text-base font-bold text-slate-900">
                {t.active.addExModalTitle}
              </h3>
              <button
                type="button"
                onClick={() => setIsAddExerciseOpen(false)}
                aria-label={t.common.close}
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 bg-slate-50 rounded-xl p-2.5 ring-1 ring-slate-200">
              <label className="flex flex-col gap-1">
                <span className="font-label text-[11px] font-medium text-slate-600">
                  {t.prep.minReps}
                </span>
                <input
                  type="number"
                  min={1}
                  max={100}
                  value={addExMinReps}
                  onChange={(e) => setAddExMinReps(e.target.value)}
                  className="h-8 rounded-lg bg-white px-2 text-xs ring-1 ring-slate-200 tabular-nums"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-[11px] font-medium text-slate-600">
                  {t.prep.maxReps}
                </span>
                <input
                  type="number"
                  min={1}
                  max={100}
                  value={addExMaxReps}
                  onChange={(e) => setAddExMaxReps(e.target.value)}
                  className="h-8 rounded-lg bg-white px-2 text-xs ring-1 ring-slate-200 tabular-nums"
                />
              </label>
            </div>

            <form
              onSubmit={handleCreateCustomAndAdd}
              className="bg-slate-50 rounded-xl p-3 ring-1 ring-slate-200 flex flex-col gap-2"
            >
              <span className="font-label text-xs font-semibold text-slate-700">
                {t.active.createCustomExTitle}
              </span>
              <input
                type="text"
                placeholder={t.prep.customExerciseName}
                value={customExName}
                onChange={(e) => setCustomExName(e.target.value)}
                className="h-9 rounded-lg bg-white px-3 text-xs ring-1 ring-slate-200"
              />
              <div className="grid grid-cols-[1fr_auto] gap-2">
                <select
                  aria-label={t.prep.customMuscleGroup}
                  value={customExGroup}
                  onChange={(e) => setCustomExGroup(e.target.value)}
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
                  disabled={isBusy}
                  className="h-9 px-3 rounded-lg bg-emerald-600 text-white text-xs font-semibold disabled:opacity-50"
                >
                  {t.active.createAndAddBtn}
                </button>
              </div>
            </form>

            <div className="relative">
              <Search className={`w-4 h-4 text-slate-400 absolute ${dir === 'rtl' ? 'right-3' : 'left-3'} top-2.5`} />
              <input
                type="search"
                placeholder={t.active.searchLibraryPlaceholder}
                value={addExSearch}
                onChange={(e) => setAddExSearch(e.target.value)}
                className={`h-9 w-full rounded-xl bg-slate-50 ${dir === 'rtl' ? 'pr-9 pl-3' : 'pl-9 pr-3'} text-xs ring-1 ring-slate-200`}
              />
            </div>

            <div className="flex flex-col gap-1.5 max-h-60 overflow-y-auto">
              {filteredLibrary.map((item) => {
                const anatomy = resolveBuiltInExerciseAnatomy(item.name, item.isCustom);
                return (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-2 p-2 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => setDetailLibraryItem(item)}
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
                        </div>
                      </div>
                    </button>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => setDetailLibraryItem(item)}
                        aria-label={`${ui.viewDetails}: ${item.name}`}
                        className="w-7 h-8 rounded-lg bg-white ring-1 ring-slate-200 text-slate-500 hover:text-emerald-700 flex items-center justify-center"
                      >
                        <Info className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleAddExerciseToSession(item.name, item.muscleGroup)}
                        aria-label={`${t.common.add}: ${item.name}`}
                        className="w-8 h-8 rounded-lg bg-white ring-1 ring-slate-200 text-emerald-700 hover:bg-emerald-600 hover:text-white flex items-center justify-center disabled:opacity-50"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {detailLibraryItem && (
        <ExerciseDetailModal
          item={detailLibraryItem}
          onClose={() => setDetailLibraryItem(null)}
          onAddToWorkout={(ex) => handleAddExerciseToSession(ex.name, ex.muscleGroup)}
        />
      )}

      {/* Discard Confirmation Modal */}
      {showDiscardModal && (
        <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div dir={dir} className="bg-white rounded-3xl max-w-sm w-full p-5 flex flex-col gap-3 shadow-2xl">
            <div className="flex items-center gap-2 text-red-700">
              <AlertTriangle className="w-5 h-5 shrink-0" />
              <h3 className="font-title text-base font-bold text-slate-900">
                {t.active.discardModalTitle}
              </h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              {t.active.discardModalDesc}
            </p>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowDiscardModal(false)}
                className="h-9 rounded-xl bg-slate-100 text-slate-800 text-xs font-semibold"
              >
                {t.active.keepTrainingBtn}
              </button>
              <button
                type="button"
                disabled={isBusy}
                onClick={handleConfirmDiscardWorkout}
                className="h-9 rounded-xl bg-red-600 text-white text-xs font-semibold hover:bg-red-700 disabled:opacity-50"
              >
                {isBusy ? t.active.discarding : t.active.yesDiscardBtn}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Skip Exercise Confirmation Modal */}
      {skipConfirmEx && (
        <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div dir={dir} className="bg-white rounded-3xl max-w-sm w-full p-5 flex flex-col gap-3 shadow-2xl">
            <h3 className="font-title text-base font-bold text-slate-900">{t.active.skipModalTitle}</h3>
            <p className="text-xs text-slate-600">
              {t.active.skipModalDescPrefix} <strong>{skipConfirmEx.exerciseName}</strong>?{' '}
              {t.active.skipModalDescSuffix}
            </p>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => setSkipConfirmEx(null)}
                className="h-9 rounded-xl bg-slate-100 text-slate-800 text-xs font-semibold"
              >
                {t.common.cancel}
              </button>
              <button
                type="button"
                onClick={confirmSkipExercise}
                className="h-9 rounded-xl bg-amber-600 text-white text-xs font-semibold"
              >
                {t.active.yesSkipBtn}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Incomplete Sets Warning */}
      {incompleteCompleteConfirmEx && (
        <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div dir={dir} className="bg-white rounded-3xl max-w-sm w-full p-5 flex flex-col gap-3 shadow-2xl">
            <h3 className="font-title text-base font-bold text-slate-900">
              {t.active.incompleteModalTitle}
            </h3>
            <p className="text-xs text-slate-600">
              {t.active.incompleteModalDescPrefix}{' '}
              <strong>{incompleteCompleteConfirmEx.exerciseName}</strong>{' '}
              {t.active.incompleteModalDescSuffix}
            </p>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => setIncompleteCompleteConfirmEx(null)}
                className="h-9 rounded-xl bg-slate-100 text-slate-800 text-xs font-semibold"
              >
                {t.active.keepWorkingBtn}
              </button>
              <button
                type="button"
                onClick={confirmMarkExerciseCompleteWithIncompleteSets}
                className="h-9 rounded-xl bg-slate-900 text-white text-xs font-semibold"
              >
                {t.active.markFinishedBtn}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Finish Workout Summary Modal */}
      {showFinishModal && (
        <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div dir={dir} className="bg-white rounded-3xl max-w-md w-full p-5 flex flex-col gap-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <h3 className="font-headline text-lg font-bold text-slate-900">
                {t.active.finishModalTitle}
              </h3>
              <button
                type="button"
                onClick={() => setShowFinishModal(false)}
                aria-label={t.common.close}
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2 bg-slate-50 rounded-xl p-3">
              <div>
                <span className="text-[11px] text-slate-500 block">{t.active.durationLabel}</span>
                <span className="font-mono text-sm font-bold text-slate-900 tabular-nums">
                  {formatTimer(elapsedSeconds)}
                </span>
              </div>
              <div>
                <span className="text-[11px] text-slate-500 block">{t.prep.exercisesLabel}</span>
                <span className="font-label text-sm font-bold text-slate-900 tabular-nums">
                  {completedExercisesCount}/{exerciseList.length}
                </span>
              </div>
              <div>
                <span className="text-[11px] text-slate-500 block">{t.active.setsDoneLabel}</span>
                <span className="font-label text-sm font-bold text-slate-900 tabular-nums">
                  {completedSetsCount}/{totalSetsCount}
                </span>
              </div>
            </div>

            {skippedExercisesCount > 0 && (
              <p className="text-xs text-amber-700 bg-amber-50 rounded-xl px-3 py-2">
                {skippedExercisesCount} {t.active.skippedSummaryNote}
              </p>
            )}

            <div className="flex flex-col gap-1">
              <label className="text-xs font-label font-semibold text-slate-700">
                {t.active.finalNotesLabel}
              </label>
              <textarea
                rows={3}
                placeholder={t.active.finalNotesPlaceholder}
                value={finalNotes}
                onChange={(e) => setFinalNotes(e.target.value)}
                className="rounded-xl bg-slate-50 p-3 text-xs ring-1 ring-slate-200 focus:ring-2 focus:ring-emerald-600 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowFinishModal(false)}
                className="h-10 rounded-xl bg-slate-100 text-slate-800 font-label text-xs font-semibold"
              >
                {t.active.continueTrainingBtn}
              </button>
              <button
                type="button"
                disabled={isFinishing}
                onClick={handleConfirmFinishWorkout}
                className="h-10 rounded-xl bg-emerald-600 text-white font-label text-xs font-semibold hover:bg-emerald-700 transition-colors disabled:opacity-50"
              >
                {isFinishing ? t.common.saving : t.active.saveAndCompleteBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
