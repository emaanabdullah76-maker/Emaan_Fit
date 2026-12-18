export interface WorkoutSession {
  id?: number;
  workoutDate: string; // YYYY-MM-DD (local calendar date)
  startTime: string; // HH:mm
  endTime?: string; // HH:mm
  startedAtIso?: string; // ISO timestamp for accurate live timer & midnight crossing
  endedAtIso?: string;
  durationMinutes: number;
  status: 'in_progress' | 'completed';
  muscleGroups: string[];
  restDurationSeconds?: number;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Exercise {
  id?: number;
  workoutId: number;
  exerciseName: string;
  muscleGroup: string;
  minRepTarget?: number;
  maxRepTarget?: number;
  notes?: string;
  photoId?: number;
  order: number;
  completed?: boolean;
  skipped?: boolean;
}

export interface ExerciseSet {
  id?: number;
  exerciseId: number;
  setNumber: number;
  plannedWeightKg?: number;
  plannedRepetitions?: number;
  weightKg: number;
  repetitions: number;
  completed?: boolean;
  createdAt: string;
}

export interface ExerciseLibraryItem {
  id?: number;
  name: string;
  muscleGroup: string;
  isCustom: boolean;
  createdAt: string;
}

export interface BodyWeightMeasurement {
  id?: number;
  measurementDate: string; // YYYY-MM-DD
  weightKg: number;
  notes?: string;
  createdAt: string;
}

export type MealCategory = 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';

export interface NutritionMeal {
  id?: number;
  mealDate: string; // YYYY-MM-DD
  mealTime: string; // HH:mm
  category: MealCategory;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface FoodItem {
  id?: number;
  mealId: number;
  foodName: string;
  description?: string;
  calories: number;
  photoId?: number;
  createdAt: string;
}

export interface LocalPhoto {
  id?: number;
  relatedType: 'exercise' | 'food';
  relatedId: number;
  blob: Blob;
  mimeType: string;
  fileName: string;
  createdAt: string;
}

export interface DailyReflection {
  id?: number;
  reflectionDate: string; // YYYY-MM-DD
  gratitudeText: string;
  createdAt: string;
  updatedAt: string;
}

export type AppLanguage = 'en' | 'ckb' | 'ps' | 'ar';

export type CanonicalFitnessGoal =
  | 'Build Muscle'
  | 'Lose Weight'
  | 'Gain Weight'
  | 'Improve Strength'
  | 'General Fitness'
  | 'Maintain Weight';

export type FitnessGoalType =
  | CanonicalFitnessGoal
  | 'Muscle building'
  | 'Weight loss'
  | 'Weight gain'
  | 'Strength improvement'
  | 'General fitness'
  | 'Maintaining current weight';

export interface UserProfile {
  id?: number;
  name?: string;
  age?: number;
  heightCm?: number;
  gender?: string;
  currentWeightKg?: number;
  targetWeightKg?: number;
  startingWeightKg?: number;
  primaryFitnessGoal?: FitnessGoalType;
  weeklyWorkoutTarget?: number;
  monthlyWorkoutTarget?: number;
  dailyCalorieTarget?: number;
  preferredLanguage?: AppLanguage;
  createdAt: string;
  updatedAt: string;
}

export interface AppSettings {
  id?: number;
  monthlyAttendanceGoal: number;
  weeklyAttendanceGoal: number;
  weeklyWorkoutTarget?: number;
  weightUnit: string;
  minRepTarget: number;
  maxRepTarget: number;
  defaultRestDurationSeconds: number;
  dailyCalorieGoal?: number | null;
  calorieTrackingEnabled: boolean;
  dailyInspirationEnabled: boolean;
  religiousRemindersEnabled: boolean;
  preferredLanguage?: AppLanguage;
  createdAt: string;
  updatedAt: string;
}

export type TabType = 'dashboard' | 'workouts' | 'calendar' | 'nutrition' | 'more';
export type SubRouteType = 'main' | 'body-weight' | 'reports' | 'settings' | 'empty-states' | 'profile';
