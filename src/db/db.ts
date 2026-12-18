import Dexie, { type Table } from 'dexie';
import type {
  WorkoutSession,
  Exercise,
  ExerciseSet,
  ExerciseLibraryItem,
  BodyWeightMeasurement,
  NutritionMeal,
  FoodItem,
  LocalPhoto,
  AppSettings,
  UserProfile,
  DailyReflection
} from '../types/fitness';

export class EmaanFitDatabase extends Dexie {
  workoutSessions!: Table<WorkoutSession, number>;
  exercises!: Table<Exercise, number>;
  exerciseSets!: Table<ExerciseSet, number>;
  exerciseLibrary!: Table<ExerciseLibraryItem, number>;
  bodyWeightMeasurements!: Table<BodyWeightMeasurement, number>;
  nutritionMeals!: Table<NutritionMeal, number>;
  foodItems!: Table<FoodItem, number>;
  localPhotos!: Table<LocalPhoto, number>;
  settings!: Table<AppSettings, number>;
  userProfile!: Table<UserProfile, number>;
  dailyReflections!: Table<DailyReflection, number>;

  constructor() {
    super('EmaanFitDB');
    this.version(1).stores({
      workoutSessions: '++id, workoutDate, status, createdAt',
      exercises: '++id, workoutId, muscleGroup',
      exerciseSets: '++id, exerciseId',
      bodyWeightMeasurements: '++id, measurementDate',
      nutritionMeals: '++id, mealDate, category',
      foodItems: '++id, mealId',
      localPhotos: '++id, relatedType, relatedId',
      settings: '++id',
      userProfile: '++id'
    });
    this.version(2).stores({
      workoutSessions: '++id, workoutDate, status, createdAt',
      exercises: '++id, workoutId, muscleGroup, exerciseName',
      exerciseSets: '++id, exerciseId',
      exerciseLibrary: '++id, name, muscleGroup, isCustom',
      bodyWeightMeasurements: '++id, measurementDate',
      nutritionMeals: '++id, mealDate, mealTime, category',
      foodItems: '++id, mealId',
      localPhotos: '++id, relatedType, relatedId',
      settings: '++id',
      userProfile: '++id',
      dailyReflections: '++id, reflectionDate'
    });
  }
}

export const db = new EmaanFitDatabase();

export const DEFAULT_EXERCISES: { name: string; muscleGroup: string }[] = [
  // Chest
  { name: 'Bench Press', muscleGroup: 'Chest' },
  { name: 'Incline Bench Press', muscleGroup: 'Chest' },
  { name: 'Decline Bench Press', muscleGroup: 'Chest' },
  { name: 'Dumbbell Fly', muscleGroup: 'Chest' },
  { name: 'Cable Crossover', muscleGroup: 'Chest' },
  { name: 'Chest Press Machine', muscleGroup: 'Chest' },
  { name: 'Push-Ups', muscleGroup: 'Chest' },
  // Back
  { name: 'Lat Pulldown', muscleGroup: 'Back' },
  { name: 'Barbell Row', muscleGroup: 'Back' },
  { name: 'Seated Cable Row', muscleGroup: 'Back' },
  { name: 'Pull-Ups', muscleGroup: 'Back' },
  { name: 'Single-Arm Dumbbell Row', muscleGroup: 'Back' },
  { name: 'Deadlift', muscleGroup: 'Back' },
  // Shoulders
  { name: 'Overhead Press', muscleGroup: 'Shoulders' },
  { name: 'Dumbbell Lateral Raise', muscleGroup: 'Shoulders' },
  { name: 'Face Pull', muscleGroup: 'Shoulders' },
  { name: 'Arnold Press', muscleGroup: 'Shoulders' },
  { name: 'Rear Delt Fly', muscleGroup: 'Shoulders' },
  // Biceps
  { name: 'Barbell Curl', muscleGroup: 'Biceps' },
  { name: 'Dumbbell Hammer Curl', muscleGroup: 'Biceps' },
  { name: 'Incline Dumbbell Curl', muscleGroup: 'Biceps' },
  { name: 'Cable Curl', muscleGroup: 'Biceps' },
  // Triceps
  { name: 'Tricep Pushdown', muscleGroup: 'Triceps' },
  { name: 'Overhead Tricep Extension', muscleGroup: 'Triceps' },
  { name: 'Skull Crushers', muscleGroup: 'Triceps' },
  { name: 'Dips', muscleGroup: 'Triceps' },
  // Legs
  { name: 'Squat', muscleGroup: 'Legs' },
  { name: 'Leg Press', muscleGroup: 'Legs' },
  { name: 'Romanian Deadlift', muscleGroup: 'Legs' },
  { name: 'Leg Curl', muscleGroup: 'Legs' },
  { name: 'Leg Extension', muscleGroup: 'Legs' },
  { name: 'Calf Raise', muscleGroup: 'Legs' },
  { name: 'Lunges', muscleGroup: 'Legs' },
  // Abs
  { name: 'Crunches', muscleGroup: 'Abs' },
  { name: 'Plank', muscleGroup: 'Abs' },
  { name: 'Hanging Leg Raise', muscleGroup: 'Abs' },
  { name: 'Cable Crunch', muscleGroup: 'Abs' },
  { name: 'Russian Twist', muscleGroup: 'Abs' },
  // Forearms
  { name: 'Wrist Curl', muscleGroup: 'Forearms' },
  { name: 'Reverse Barbell Curl', muscleGroup: 'Forearms' },
  { name: 'Farmer Walk', muscleGroup: 'Forearms' },
  // Full Body
  { name: 'Kettlebell Swing', muscleGroup: 'Full Body' },
  { name: 'Clean and Press', muscleGroup: 'Full Body' },
  { name: 'Burpees', muscleGroup: 'Full Body' },
  { name: 'Thrusters', muscleGroup: 'Full Body' }
];

export async function initializeDefaultSettings() {
  const count = await db.settings.count();
  if (count === 0) {
    const now = new Date().toISOString();
    await db.settings.add({
      monthlyAttendanceGoal: 15,
      weeklyWorkoutTarget: 4,
      weeklyAttendanceGoal: 4,
      weightUnit: 'kg',
      minRepTarget: 8,
      maxRepTarget: 12,
      defaultRestDurationSeconds: 90,
      dailyCalorieGoal: null,
      calorieTrackingEnabled: true,
      dailyInspirationEnabled: true,
      religiousRemindersEnabled: true,
      createdAt: now,
      updatedAt: now
    });
  }
}

export async function seedExerciseLibraryIfNeeded() {
  const existing = await db.exerciseLibrary.toArray();
  const now = new Date().toISOString();

  if (existing.length === 0) {
    await db.exerciseLibrary.bulkAdd(
      DEFAULT_EXERCISES.map((ex) => ({
        name: ex.name,
        muscleGroup: ex.muscleGroup,
        isCustom: false,
        createdAt: now
      }))
    );
    return;
  }

  // Safely append any newly added built-in exercises without modifying existing data
  const existingNames = new Set(existing.map((item) => item.name.trim().toLowerCase()));
  const missingDefaults = DEFAULT_EXERCISES.filter(
    (ex) => !existingNames.has(ex.name.trim().toLowerCase())
  );
  if (missingDefaults.length > 0) {
    await db.exerciseLibrary.bulkAdd(
      missingDefaults.map((ex) => ({
        name: ex.name,
        muscleGroup: ex.muscleGroup,
        isCustom: false,
        createdAt: now
      }))
    );
  }
}

const FRESH_START_EPOCH_KEY = 'emaan_fit_fresh_start_v2';

export async function ensureFreshStartIfRequested() {
  if (typeof window === 'undefined') return;
  try {
    if (window.localStorage.getItem(FRESH_START_EPOCH_KEY) === 'done') {
      return;
    }

    await db.transaction(
      'rw',
      [
        db.workoutSessions,
        db.exercises,
        db.exerciseSets,
        db.exerciseLibrary,
        db.bodyWeightMeasurements,
        db.nutritionMeals,
        db.foodItems,
        db.localPhotos,
        db.settings,
        db.userProfile,
        db.dailyReflections
      ],
      async () => {
        await db.workoutSessions.clear();
        await db.exercises.clear();
        await db.exerciseSets.clear();
        await db.exerciseLibrary.clear();
        await db.bodyWeightMeasurements.clear();
        await db.nutritionMeals.clear();
        await db.foodItems.clear();
        await db.localPhotos.clear();
        await db.settings.clear();
        await db.userProfile.clear();
        await db.dailyReflections.clear();
      }
    );

    window.localStorage.removeItem('emaan_fit_fresh_start_v1');
    window.localStorage.removeItem('emaan_fit_language');
    window.localStorage.removeItem('emaan_fit_rest_sound');
    if (typeof document !== 'undefined') {
      document.documentElement.lang = 'en';
      document.documentElement.dir = 'ltr';
    }
    window.dispatchEvent(new CustomEvent('emaan_fit_language_changed', { detail: 'en' }));
    window.localStorage.setItem(FRESH_START_EPOCH_KEY, 'done');
  } catch (err) {
    console.error('Failed to initialize fresh state:', err);
  }
}

export async function seedInitialDataIfNeeded() {
  await initializeDefaultSettings();
  await seedExerciseLibraryIfNeeded();
}

export function getLocalDateString(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getLocalTimeString(date: Date = new Date()): string {
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
}
