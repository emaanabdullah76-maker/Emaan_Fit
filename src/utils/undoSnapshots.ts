import { db } from '../db/db';
import type {
  Exercise,
  ExerciseSet,
  FoodItem,
  LocalPhoto,
  NutritionMeal,
  WorkoutSession
} from '../types/fitness';

export interface WorkoutSessionSnapshot {
  session: WorkoutSession;
  exercises: Exercise[];
  sets: ExerciseSet[];
  photos: LocalPhoto[];
}

export interface ExerciseSnapshot {
  exercise: Exercise;
  sets: ExerciseSet[];
  photos: LocalPhoto[];
}

export interface NutritionMealSnapshot {
  meal: NutritionMeal;
  foodItems: FoodItem[];
  photos: LocalPhoto[];
}

export interface FoodItemSnapshot {
  foodItem: FoodItem;
  photos: LocalPhoto[];
}

export async function captureWorkoutSessionSnapshot(
  workoutId: number
): Promise<WorkoutSessionSnapshot | null> {
  const session = await db.workoutSessions.get(workoutId);
  if (!session) return null;

  const exercises = await db.exercises.where('workoutId').equals(workoutId).toArray();
  const exIds = exercises.map((e) => e.id!).filter(Boolean);
  const sets =
    exIds.length > 0 ? await db.exerciseSets.where('exerciseId').anyOf(exIds).toArray() : [];

  const photoIdSet = new Set<number>();
  for (const ex of exercises) {
    if (ex.photoId) photoIdSet.add(ex.photoId);
  }
  if (exIds.length > 0) {
    const relatedPhotos = await db.localPhotos
      .where('relatedType')
      .equals('exercise')
      .and((p) => exIds.includes(p.relatedId))
      .toArray();
    for (const p of relatedPhotos) {
      if (p.id) photoIdSet.add(p.id);
    }
  }

  const photos =
    photoIdSet.size > 0
      ? ((await db.localPhotos.bulkGet(Array.from(photoIdSet))).filter(Boolean) as LocalPhoto[])
      : [];

  return { session, exercises, sets, photos };
}

export async function restoreWorkoutSessionSnapshot(snapshot: WorkoutSessionSnapshot) {
  await db.transaction(
    'rw',
    [db.workoutSessions, db.exercises, db.exerciseSets, db.localPhotos],
    async () => {
      const workoutId = snapshot.session.id;
      if (workoutId) {
        // Clear any current children for this workout before restoring exact snapshot
        const currentExs = await db.exercises.where('workoutId').equals(workoutId).toArray();
        const currentExIds = currentExs.map((e) => e.id!).filter(Boolean);
        if (currentExIds.length > 0) {
          await db.exerciseSets.where('exerciseId').anyOf(currentExIds).delete();
          for (const ex of currentExs) {
            if (ex.photoId) await db.localPhotos.delete(ex.photoId);
          }
          await db.exercises.where('workoutId').equals(workoutId).delete();
        }
      }

      await db.workoutSessions.put(snapshot.session);
      if (snapshot.exercises.length > 0) {
        await db.exercises.bulkPut(snapshot.exercises);
      }
      if (snapshot.sets.length > 0) {
        await db.exerciseSets.bulkPut(snapshot.sets);
      }
      if (snapshot.photos.length > 0) {
        await db.localPhotos.bulkPut(snapshot.photos);
      }
    }
  );
}

export async function captureExerciseSnapshot(
  exerciseId: number
): Promise<ExerciseSnapshot | null> {
  const exercise = await db.exercises.get(exerciseId);
  if (!exercise) return null;

  const sets = await db.exerciseSets.where('exerciseId').equals(exerciseId).toArray();
  const photoIdSet = new Set<number>();
  if (exercise.photoId) photoIdSet.add(exercise.photoId);
  const related = await db.localPhotos
    .where('relatedType')
    .equals('exercise')
    .and((p) => p.relatedId === exerciseId)
    .toArray();
  for (const p of related) {
    if (p.id) photoIdSet.add(p.id);
  }
  const photos =
    photoIdSet.size > 0
      ? ((await db.localPhotos.bulkGet(Array.from(photoIdSet))).filter(Boolean) as LocalPhoto[])
      : [];

  return { exercise, sets, photos };
}

export async function restoreExerciseSnapshot(snapshot: ExerciseSnapshot) {
  await db.transaction('rw', [db.exercises, db.exerciseSets, db.localPhotos], async () => {
    await db.exercises.put(snapshot.exercise);
    if (snapshot.sets.length > 0) {
      await db.exerciseSets.bulkPut(snapshot.sets);
    }
    if (snapshot.photos.length > 0) {
      await db.localPhotos.bulkPut(snapshot.photos);
    }
  });
}

export async function captureNutritionMealSnapshot(
  mealId: number
): Promise<NutritionMealSnapshot | null> {
  const meal = await db.nutritionMeals.get(mealId);
  if (!meal) return null;

  const foodItems = await db.foodItems.where('mealId').equals(mealId).toArray();
  const itemIds = foodItems.map((i) => i.id!).filter(Boolean);
  const photoIdSet = new Set<number>();
  for (const item of foodItems) {
    if (item.photoId) photoIdSet.add(item.photoId);
  }
  if (itemIds.length > 0) {
    const related = await db.localPhotos
      .where('relatedType')
      .equals('food')
      .and((p) => itemIds.includes(p.relatedId))
      .toArray();
    for (const p of related) {
      if (p.id) photoIdSet.add(p.id);
    }
  }
  const photos =
    photoIdSet.size > 0
      ? ((await db.localPhotos.bulkGet(Array.from(photoIdSet))).filter(Boolean) as LocalPhoto[])
      : [];

  return { meal, foodItems, photos };
}

export async function restoreNutritionMealSnapshot(snapshot: NutritionMealSnapshot) {
  await db.transaction('rw', [db.nutritionMeals, db.foodItems, db.localPhotos], async () => {
    if (snapshot.meal.id) {
      const currentItems = await db.foodItems.where('mealId').equals(snapshot.meal.id).toArray();
      for (const item of currentItems) {
        if (item.photoId) await db.localPhotos.delete(item.photoId);
      }
      await db.foodItems.where('mealId').equals(snapshot.meal.id).delete();
    }

    await db.nutritionMeals.put(snapshot.meal);
    if (snapshot.foodItems.length > 0) {
      await db.foodItems.bulkPut(snapshot.foodItems);
    }
    if (snapshot.photos.length > 0) {
      await db.localPhotos.bulkPut(snapshot.photos);
    }
  });
}

export async function captureFoodItemSnapshot(
  itemId: number
): Promise<FoodItemSnapshot | null> {
  const foodItem = await db.foodItems.get(itemId);
  if (!foodItem) return null;

  const photoIdSet = new Set<number>();
  if (foodItem.photoId) photoIdSet.add(foodItem.photoId);
  const related = await db.localPhotos
    .where('relatedType')
    .equals('food')
    .and((p) => p.relatedId === itemId)
    .toArray();
  for (const p of related) {
    if (p.id) photoIdSet.add(p.id);
  }
  const photos =
    photoIdSet.size > 0
      ? ((await db.localPhotos.bulkGet(Array.from(photoIdSet))).filter(Boolean) as LocalPhoto[])
      : [];

  return { foodItem, photos };
}

export async function restoreFoodItemSnapshot(snapshot: FoodItemSnapshot) {
  await db.transaction('rw', [db.foodItems, db.localPhotos], async () => {
    await db.foodItems.put(snapshot.foodItem);
    if (snapshot.photos.length > 0) {
      await db.localPhotos.bulkPut(snapshot.photos);
    }
  });
}

export async function syncLatestWeightToProfile(): Promise<number | undefined> {
  const all = await db.bodyWeightMeasurements.toArray();
  const sorted = all.sort((a, b) => {
    if (a.measurementDate !== b.measurementDate) {
      return a.measurementDate.localeCompare(b.measurementDate);
    }
    return (a.id || 0) - (b.id || 0);
  });
  const profiles = await db.userProfile.toArray();
  const latestVal = sorted.length > 0 ? sorted[sorted.length - 1].weightKg : undefined;
  if (profiles.length > 0 && profiles[0].id) {
    await db.userProfile.update(profiles[0].id, {
      currentWeightKg: latestVal,
      updatedAt: new Date().toISOString()
    });
  }
  return latestVal;
}
