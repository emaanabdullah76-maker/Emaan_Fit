import { db } from '../db/db';
import type { ExerciseSet } from '../types/fitness';

export interface ExerciseHistoryStats {
  personalRecordKg: number | null;
  personalRecordReps: number | null;
  previousDate: string | null;
  previousSets: { setNumber: number; weightKg: number; repetitions: number }[];
}

/**
 * Computes real Personal Record (highest recorded weight from completed workouts & completed sets)
 * and the most recent previous performance for a given exercise name.
 */
export async function getExerciseHistoryStats(
  exerciseName: string,
  excludeWorkoutId?: number
): Promise<ExerciseHistoryStats> {
  const normalized = exerciseName.trim().toLowerCase();
  if (!normalized) {
    return {
      personalRecordKg: null,
      personalRecordReps: null,
      previousDate: null,
      previousSets: []
    };
  }

  const allCompletedSessions = await db.workoutSessions
    .where('status')
    .equals('completed')
    .toArray();

  const completedMap = new Map<number, string>();
  for (const s of allCompletedSessions) {
    if (s.id && s.id !== excludeWorkoutId) {
      completedMap.set(s.id, s.workoutDate);
    }
  }

  if (completedMap.size === 0) {
    return {
      personalRecordKg: null,
      personalRecordReps: null,
      previousDate: null,
      previousSets: []
    };
  }

  const allExercises = await db.exercises.toArray();
  const matchingExercises = allExercises.filter(
    (ex) =>
      ex.exerciseName.trim().toLowerCase() === normalized &&
      completedMap.has(ex.workoutId)
  );

  if (matchingExercises.length === 0) {
    return {
      personalRecordKg: null,
      personalRecordReps: null,
      previousDate: null,
      previousSets: []
    };
  }

  // Sort matching exercises by workoutDate descending (then id descending)
  matchingExercises.sort((a, b) => {
    const dateA = completedMap.get(a.workoutId) || '';
    const dateB = completedMap.get(b.workoutId) || '';
    if (dateA !== dateB) return dateB.localeCompare(dateA);
    return (b.workoutId || 0) - (a.workoutId || 0);
  });

  const matchingIds = matchingExercises.map((e) => e.id!).filter(Boolean);
  const allSets = await db.exerciseSets.where('exerciseId').anyOf(matchingIds).toArray();

  const setsByExId = new Map<number, ExerciseSet[]>();
  for (const st of allSets) {
    const list = setsByExId.get(st.exerciseId) || [];
    list.push(st);
    setsByExId.set(st.exerciseId, list);
  }

  let prWeight: number | null = null;
  let prReps: number | null = null;

  for (const st of allSets) {
    const isCompletedSet = st.completed !== false;
    if (!isCompletedSet) continue;
    if (st.weightKg > 0 && (prWeight === null || st.weightKg > prWeight || (st.weightKg === prWeight && st.repetitions > (prReps || 0)))) {
      prWeight = st.weightKg;
      prReps = st.repetitions;
    }
  }

  // Find latest exercise that has at least 1 completed set
  let previousDate: string | null = null;
  let previousSets: { setNumber: number; weightKg: number; repetitions: number }[] = [];

  for (const ex of matchingExercises) {
    const exSets = (setsByExId.get(ex.id!) || [])
      .filter((st) => st.completed !== false)
      .sort((a, b) => a.setNumber - b.setNumber);
    if (exSets.length > 0) {
      previousDate = completedMap.get(ex.workoutId) || null;
      previousSets = exSets.map((st, idx) => ({
        setNumber: idx + 1,
        weightKg: st.weightKg,
        repetitions: st.repetitions
      }));
      break;
    }
  }

  return {
    personalRecordKg: prWeight,
    personalRecordReps: prReps,
    previousDate,
    previousSets
  };
}

export async function deleteWorkoutSessionCascade(workoutId: number) {
  await db.transaction(
    'rw',
    [db.workoutSessions, db.exercises, db.exerciseSets, db.localPhotos],
    async () => {
      const exList = await db.exercises.where('workoutId').equals(workoutId).toArray();
      const exIds = exList.map((e) => e.id!).filter(Boolean);

      if (exIds.length > 0) {
        await db.exerciseSets.where('exerciseId').anyOf(exIds).delete();
        for (const ex of exList) {
          if (ex.photoId) {
            await db.localPhotos.delete(ex.photoId);
          }
          await db.localPhotos
            .where('relatedType')
            .equals('exercise')
            .and((p) => p.relatedId === ex.id)
            .delete();
        }
      }
      await db.exercises.where('workoutId').equals(workoutId).delete();
      await db.workoutSessions.delete(workoutId);
    }
  );
}

export async function deleteNutritionMealCascade(mealId: number) {
  await db.transaction('rw', [db.nutritionMeals, db.foodItems, db.localPhotos], async () => {
    const items = await db.foodItems.where('mealId').equals(mealId).toArray();
    for (const item of items) {
      if (item.photoId) {
        await db.localPhotos.delete(item.photoId);
      }
      if (item.id) {
        await db.localPhotos
          .where('relatedType')
          .equals('food')
          .and((p) => p.relatedId === item.id)
          .delete();
      }
    }
    await db.foodItems.where('mealId').equals(mealId).delete();
    await db.nutritionMeals.delete(mealId);
  });
}

export async function deleteFoodItemCascade(itemId: number) {
  await db.transaction('rw', [db.foodItems, db.localPhotos], async () => {
    const item = await db.foodItems.get(itemId);
    if (item?.photoId) {
      await db.localPhotos.delete(item.photoId);
    }
    await db.localPhotos
      .where('relatedType')
      .equals('food')
      .and((p) => p.relatedId === itemId)
      .delete();
    await db.foodItems.delete(itemId);
  });
}
