import type { MealCategory } from '../types/fitness';

export interface MealCategoryTimeRange {
  category: MealCategory;
  startHour: number;
  startMinute: number;
  endHour: number;
  endMinute: number;
}

/**
 * Default local time ranges for automatic meal category preselection.
 * Ranges are inclusive and evaluated against the device's local clock.
 * Overnight ranges (e.g., 22:00 - 04:59) automatically wrap past midnight.
 */
export const DEFAULT_MEAL_CATEGORY_TIME_RANGES: readonly MealCategoryTimeRange[] = [
  { category: 'Breakfast', startHour: 5, startMinute: 0, endHour: 10, endMinute: 59 }, // 5:00 AM - 10:59 AM
  { category: 'Lunch', startHour: 11, startMinute: 0, endHour: 15, endMinute: 59 },    // 11:00 AM - 3:59 PM
  { category: 'Dinner', startHour: 16, startMinute: 0, endHour: 21, endMinute: 59 },   // 4:00 PM - 9:59 PM
  { category: 'Snack', startHour: 22, startMinute: 0, endHour: 4, endMinute: 59 }      // 10:00 PM - 4:59 AM
];

function toMinutesFromMidnight(hour: number, minute: number): number {
  return hour * 60 + minute;
}

function isMinuteInRange(totalMinutes: number, range: MealCategoryTimeRange): boolean {
  const start = toMinutesFromMidnight(range.startHour, range.startMinute);
  const end = toMinutesFromMidnight(range.endHour, range.endMinute);

  if (start <= end) {
    return totalMinutes >= start && totalMinutes <= end;
  }

  // Range crosses midnight (e.g., 22:00 to 04:59)
  return totalMinutes >= start || totalMinutes <= end;
}

/**
 * Determines the appropriate meal category for a given local Date
 * using the device's local time and timezone.
 */
export function getMealCategoryForTime(
  date: Date = new Date(),
  ranges: readonly MealCategoryTimeRange[] = DEFAULT_MEAL_CATEGORY_TIME_RANGES
): MealCategory {
  const totalMinutes = toMinutesFromMidnight(date.getHours(), date.getMinutes());
  const matched = ranges.find((range) => isMinuteInRange(totalMinutes, range));
  return matched ? matched.category : 'Snack';
}
