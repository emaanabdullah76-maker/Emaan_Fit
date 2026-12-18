import React, { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, getLocalDateString, getLocalTimeString } from '../db/db';
import { getMealCategoryForTime } from '../utils/mealCategoryTime';
import { deleteFoodItemCascade, deleteNutritionMealCascade } from '../utils/exerciseStats';
import { saveLocalPhoto, deleteLocalPhoto, validateImageFile } from '../utils/photoStorage';
import {
  captureFoodItemSnapshot,
  captureNutritionMealSnapshot,
  restoreFoodItemSnapshot,
  restoreNutritionMealSnapshot
} from '../utils/undoSnapshots';
import { useFeedback } from '../context/FeedbackContext';
import { useAppLanguage } from '../utils/useAppLanguage';
import { LocalPhotoThumbnail, PhotoUploadControl } from '../components/PhotoUploadControl';
import {
  Plus,
  Utensils,
  Trash2,
  Edit2,
  Settings as SettingsIcon,
  X,
  Calendar
} from 'lucide-react';
import type { FoodItem, MealCategory, NutritionMeal } from '../types/fitness';

interface NutritionPageProps {
  onOpenSettings?: () => void;
}

interface FoodItemDraft {
  id?: number;
  foodName: string;
  description: string;
  calories: string;
  photoId?: number;
  pendingFile?: File | null;
  removeExistingPhoto?: boolean;
}

const MEAL_CATEGORIES: MealCategory[] = ['Breakfast', 'Lunch', 'Dinner', 'Snack'];

export const NutritionPage: React.FC<NutritionPageProps> = ({ onOpenSettings }) => {
  const { runOperation, notifyError } = useFeedback();
  const { t, dir } = useAppLanguage();
  const settingsList = useLiveQuery(() => db.settings.toArray());
  const mealsRaw = useLiveQuery(() => db.nutritionMeals.toArray());
  const foodItemsRaw = useLiveQuery(() => db.foodItems.toArray());

  const currentSettings = settingsList?.[0];
  const calorieTrackingEnabled = currentSettings?.calorieTrackingEnabled ?? true;
  const rawGoal = currentSettings?.dailyCalorieGoal;
  const hasCalorieGoal = typeof rawGoal === 'number' && rawGoal > 0;
  const calorieGoal = hasCalorieGoal ? rawGoal : null;

  const todayStr = getLocalDateString();
  const [selectedDate, setSelectedDate] = useState(todayStr);

  // Add / Edit Meal Modal State
  const [isMealModalOpen, setIsMealModalOpen] = useState(false);
  const [editingMealId, setEditingMealId] = useState<number | null>(null);
  const [mealCategory, setMealCategory] = useState<MealCategory>(() => getMealCategoryForTime());
  const [mealDate, setMealDate] = useState(todayStr);
  const [mealTime, setMealTime] = useState(() => getLocalTimeString());
  const [mealNotes, setMealNotes] = useState('');
  const [foodDrafts, setFoodDrafts] = useState<FoodItemDraft[]>([]);
  const [modalError, setModalError] = useState<string | null>(null);
  const [isSavingMeal, setIsSavingMeal] = useState(false);
  const [isBusy, setIsBusy] = useState(false);

  const allMeals = mealsRaw || [];
  const allFoodItems = foodItemsRaw || [];

  const todaysMeals = allMeals
    .filter((m) => m.mealDate === selectedDate)
    .sort((a, b) => (b.mealTime || '').localeCompare(a.mealTime || ''));

  const todaysMealIds = new Set(todaysMeals.map((m) => m.id).filter(Boolean));
  const todaysFoodItems = allFoodItems.filter((f) => todaysMealIds.has(f.mealId));

  const totalCalories = todaysFoodItems.reduce((acc, f) => acc + (f.calories || 0), 0);
  const caloriesRemaining = calorieGoal !== null ? calorieGoal - totalCalories : null;
  const nutritionPct =
    calorieGoal !== null && calorieGoal > 0
      ? Math.min(100, Math.round((totalCalories / calorieGoal) * 100))
      : 0;

  const openAddMealModal = (defaultCat?: MealCategory) => {
    const now = new Date();
    setEditingMealId(null);
    setMealCategory(defaultCat ?? getMealCategoryForTime(now));
    setMealDate(selectedDate || getLocalDateString(now));
    setMealTime(getLocalTimeString(now));
    setMealNotes('');
    setFoodDrafts([
      {
        foodName: '',
        description: '',
        calories: '',
        pendingFile: null
      }
    ]);
    setModalError(null);
    setIsMealModalOpen(true);
  };

  const openEditMealModal = (meal: NutritionMeal) => {
    const items = allFoodItems.filter((f) => f.mealId === meal.id);
    setEditingMealId(meal.id || null);
    setMealCategory(meal.category);
    setMealDate(meal.mealDate);
    setMealTime(meal.mealTime || '12:00');
    setMealNotes(meal.notes || '');
    setFoodDrafts(
      items.length > 0
        ? items.map((item) => ({
            id: item.id,
            foodName: item.foodName,
            description: item.description || '',
            calories: String(item.calories ?? 0),
            photoId: item.photoId,
            pendingFile: null
          }))
        : [{ foodName: '', description: '', calories: '', pendingFile: null }]
    );
    setModalError(null);
    setIsMealModalOpen(true);
  };

  const addFoodDraftRow = () => {
    setFoodDrafts((prev) => [
      ...prev,
      { foodName: '', description: '', calories: '', pendingFile: null }
    ]);
  };

  const removeFoodDraftRow = (idx: number) => {
    setFoodDrafts((prev) => (prev.length <= 1 ? prev : prev.filter((_, i) => i !== idx)));
  };

  const updateFoodDraft = (idx: number, patch: Partial<FoodItemDraft>) => {
    setFoodDrafts((prev) => prev.map((row, i) => (i === idx ? { ...row, ...patch } : row)));
  };

  const handleSaveMealModal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSavingMeal) return;

    if (!mealDate || !mealTime) {
      setModalError(t.nutrition.errDateTime);
      return;
    }

    const validFoods = foodDrafts.filter((f) => f.foodName.trim().length > 0);
    if (validFoods.length === 0) {
      setModalError(t.nutrition.errAtLeastOneFood);
      return;
    }

    for (const f of validFoods) {
      const kcal = f.calories.trim() === '' ? 0 : Number(f.calories);
      if (Number.isNaN(kcal) || kcal < 0 || kcal > 25000) {
        setModalError(`${f.foodName}: ${t.nutrition.errCaloriesRange}`);
        return;
      }
      if (f.pendingFile) {
        const photoCheck = validateImageFile(f.pendingFile);
        if (!photoCheck.valid) {
          setModalError(t.nutrition.errInvalidImage);
          return;
        }
      }
    }

    setModalError(null);
    setIsSavingMeal(true);

    try {
      const editingId = editingMealId;
      const preEditSnapshot = editingId ? await captureNutritionMealSnapshot(editingId) : null;
      const localizedCat = t.nutrition.categories[mealCategory];

      const res = await runOperation({
        pendingMessage: t.nutrition.pendingSaveMeal,
        successMessage: editingId ? t.common.success : `${localizedCat} · ${t.common.success}`,
        errorMessage: t.nutrition.errSaveMeal,
        undoPendingMessage: editingId ? t.nutrition.undoRestoreMeal : t.nutrition.undoRemoveMeal,
        undoMessage: editingId ? t.nutrition.mealUndone : t.nutrition.mealRemoved,
        execute: async () => {
          const nowIso = new Date().toISOString();
          let targetMealId = editingId;

          if (targetMealId) {
            await db.nutritionMeals.update(targetMealId, {
              mealDate,
              mealTime,
              category: mealCategory,
              notes: mealNotes.trim(),
              updatedAt: nowIso
            });

            const existingItems = await db.foodItems.where('mealId').equals(targetMealId).toArray();
            const keptIds = new Set(validFoods.map((f) => f.id).filter(Boolean));
            for (const oldItem of existingItems) {
              if (oldItem.id && !keptIds.has(oldItem.id)) {
                await deleteFoodItemCascade(oldItem.id);
              }
            }
          } else {
            targetMealId = Number(
              await db.nutritionMeals.add({
                mealDate,
                mealTime,
                category: mealCategory,
                notes: mealNotes.trim(),
                createdAt: nowIso,
                updatedAt: nowIso
              })
            );
          }

          for (const draft of validFoods) {
            const kcal =
              draft.calories.trim() === '' ? 0 : Math.max(0, Math.round(Number(draft.calories)));
            let itemId = draft.id;
            let nextPhotoId = draft.photoId;

            if (itemId) {
              if (draft.removeExistingPhoto && nextPhotoId) {
                await deleteLocalPhoto(nextPhotoId);
                nextPhotoId = undefined;
              }
              if (draft.pendingFile) {
                nextPhotoId = await saveLocalPhoto(draft.pendingFile, 'food', itemId, nextPhotoId);
              }
              await db.foodItems.update(itemId, {
                foodName: draft.foodName.trim(),
                description: draft.description.trim() || undefined,
                calories: kcal,
                photoId: nextPhotoId
              });
            } else {
              itemId = Number(
                await db.foodItems.add({
                  mealId: targetMealId,
                  foodName: draft.foodName.trim(),
                  description: draft.description.trim() || undefined,
                  calories: kcal,
                  createdAt: nowIso
                })
              );
              if (draft.pendingFile) {
                const uploadedId = await saveLocalPhoto(draft.pendingFile, 'food', itemId);
                await db.foodItems.update(itemId, { photoId: uploadedId });
              }
            }
          }

          return { createdMealId: editingId ? null : targetMealId };
        },
        onUndo: async ({ createdMealId }) => {
          if (editingId && preEditSnapshot) {
            await restoreNutritionMealSnapshot(preEditSnapshot);
          } else if (createdMealId) {
            await deleteNutritionMealCascade(createdMealId);
          }
        }
      });

      if (res.ok) {
        setSelectedDate(mealDate);
        setIsMealModalOpen(false);
      } else {
        const msg = res.error instanceof Error ? res.error.message : t.nutrition.errSaveMeal;
        setModalError(msg);
      }
    } finally {
      setIsSavingMeal(false);
    }
  };

  const handleDeleteMeal = async (mealId: number) => {
    if (isBusy) return;
    setIsBusy(true);
    try {
      const snapshot = await captureNutritionMealSnapshot(mealId);
      if (!snapshot) {
        notifyError(t.nutrition.mealNotFound);
        return;
      }

      await runOperation({
        pendingMessage: t.nutrition.pendingDeleteMeal,
        successMessage: `${t.nutrition.categories[snapshot.meal.category]} · ${t.nutrition.mealRemoved}`,
        errorMessage: t.nutrition.errDeleteMeal,
        undoPendingMessage: t.nutrition.undoRestoreMeal,
        undoMessage: t.nutrition.mealRestored,
        execute: async () => {
          await deleteNutritionMealCascade(mealId);
        },
        onUndo: async () => {
          await restoreNutritionMealSnapshot(snapshot);
        }
      });
    } finally {
      setIsBusy(false);
    }
  };

  const handleDeleteFoodItem = async (item: FoodItem) => {
    if (!item.id || isBusy) return;
    setIsBusy(true);
    try {
      const snapshot = await captureFoodItemSnapshot(item.id);
      if (!snapshot) {
        notifyError(t.nutrition.foodNotFound);
        return;
      }

      await runOperation({
        pendingMessage: t.nutrition.pendingRemoveFood,
        successMessage: `${item.foodName} · ${t.common.delete}`,
        errorMessage: t.nutrition.errRemoveFood,
        undoPendingMessage: t.nutrition.undoRestoreMeal,
        undoMessage: `${item.foodName} · ${t.nutrition.foodRestored}`,
        execute: async () => {
          await deleteFoodItemCascade(item.id!);
        },
        onUndo: async () => {
          await restoreFoodItemSnapshot(snapshot);
        }
      });
    } finally {
      setIsBusy(false);
    }
  };

  const handleEnableNutrition = async () => {
    if (!currentSettings?.id || isBusy) return;
    setIsBusy(true);
    const settingsId = currentSettings.id;
    try {
      await runOperation({
        pendingMessage: t.nutrition.pendingEnableNutrition,
        successMessage: t.nutrition.successEnableNutrition,
        errorMessage: t.nutrition.errEnableNutrition,
        undoPendingMessage: t.nutrition.undoSetting,
        undoMessage: t.nutrition.nutritionDisabledMsg,
        execute: async () => {
          await db.settings.update(settingsId, {
            calorieTrackingEnabled: true,
            updatedAt: new Date().toISOString()
          });
        },
        onUndo: async () => {
          await db.settings.update(settingsId, {
            calorieTrackingEnabled: false,
            updatedAt: new Date().toISOString()
          });
        }
      });
    } finally {
      setIsBusy(false);
    }
  };

  if (!calorieTrackingEnabled) {
    return (
      <main
        dir={dir}
        className="flex-1 px-4 pt-4 pb-24 flex flex-col gap-4 max-w-md mx-auto w-full justify-center"
      >
        <section className="bg-white rounded-2xl p-6 shadow-[0_2px_10px_rgba(0,0,0,0.04)] ring-1 ring-slate-200 flex flex-col items-center text-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-orange-50 text-orange-700 flex items-center justify-center">
            <Utensils className="w-6 h-6" />
          </div>
          <h1 className="font-headline text-xl font-bold text-slate-900">
            {t.nutrition.disabledTitle}
          </h1>
          <p className="text-slate-500 text-sm">{t.nutrition.disabledDesc}</p>
          <div className="flex items-center gap-2 pt-1 w-full">
            {onOpenSettings && (
              <button
                type="button"
                onClick={onOpenSettings}
                className="flex-1 h-10 px-4 rounded-xl bg-slate-900 text-white font-label text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-slate-800"
              >
                <SettingsIcon className="w-3.5 h-3.5" />
                <span>{t.nutrition.openSettings}</span>
              </button>
            )}
            <button
              type="button"
              disabled={isBusy}
              onClick={handleEnableNutrition}
              className="flex-1 h-10 px-4 rounded-xl bg-emerald-600 text-white font-label text-xs font-semibold hover:bg-emerald-700 disabled:opacity-50"
            >
              {t.nutrition.enableNow}
            </button>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main dir={dir} className="flex-1 px-4 pt-4 pb-24 flex flex-col gap-4 max-w-md mx-auto w-full">
      {/* Header */}
      <header className="flex items-center justify-between gap-2">
        <h1 className="font-headline text-2xl font-bold text-slate-900 tracking-tight">
          {t.nutrition.title}
        </h1>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Calendar
              className={`w-3.5 h-3.5 text-slate-400 absolute top-2.5 pointer-events-none ${
                dir === 'rtl' ? 'right-2.5' : 'left-2.5'
              }`}
            />
            <input
              type="date"
              aria-label={t.workouts.selectDate}
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className={`h-9 rounded-xl bg-white text-slate-900 ring-1 ring-slate-200 font-label text-xs font-semibold shadow-sm ${
                dir === 'rtl' ? 'pr-8 pl-2' : 'pl-8 pr-2'
              }`}
            />
          </div>
          <button
            type="button"
            onClick={() => openAddMealModal()}
            className="h-9 px-3.5 rounded-xl bg-slate-900 text-white inline-flex items-center gap-1.5 font-label text-xs font-semibold hover:bg-slate-800 transition-colors shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{t.nutrition.addMealBtn}</span>
          </button>
        </div>
      </header>

      {/* Daily Calorie Summary */}
      <section className="bg-white rounded-2xl p-4 shadow-[0_2px_10px_rgba(0,0,0,0.04)] ring-1 ring-slate-200 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-col">
            <span className="font-label text-xs font-semibold text-orange-700">
              {selectedDate === todayStr ? t.nutrition.todayLabel : selectedDate} ·{' '}
              {t.nutrition.dailyCalories}
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="font-headline text-xl font-bold text-slate-900 tabular-nums">
                {totalCalories} {t.common.cal}
              </span>
              {calorieGoal !== null && (
                <span className="font-body text-sm text-slate-500 tabular-nums">
                  / {calorieGoal} {t.common.cal}
                </span>
              )}
            </div>
          </div>

          {calorieGoal !== null && caloriesRemaining !== null ? (
            <span
              className={`font-label text-xs font-semibold tabular-nums ${
                caloriesRemaining >= 0 ? 'text-slate-600' : 'text-red-600'
              }`}
            >
              {caloriesRemaining >= 0
                ? `${caloriesRemaining} ${t.nutrition.remainingCalories}`
                : `${t.nutrition.overBy} ${Math.abs(caloriesRemaining)}`}
            </span>
          ) : (
            onOpenSettings && (
              <button
                type="button"
                onClick={onOpenSettings}
                className="h-8 px-2.5 rounded-xl bg-slate-100 text-slate-700 font-label text-xs font-semibold hover:bg-slate-200"
              >
                {t.nutrition.setGoal}
              </button>
            )
          )}
        </div>

        {calorieGoal !== null && (
          <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                totalCalories > calorieGoal ? 'bg-red-500' : 'bg-orange-500'
              }`}
              style={{ width: `${nutritionPct}%` }}
            />
          </div>
        )}
      </section>

      {/* Quick Category Buttons */}
      <div className="grid grid-cols-4 gap-2">
        {MEAL_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => openAddMealModal(cat)}
            className="h-9 rounded-xl bg-white ring-1 ring-slate-200 text-slate-800 font-label text-xs font-semibold hover:bg-orange-50 hover:text-orange-800 transition-colors truncate px-1"
          >
            + {t.nutrition.categories[cat]}
          </button>
        ))}
      </div>

      {/* Logged Meals */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="font-title text-base font-bold text-slate-900">
            {t.nutrition.mealsCountTitle} ({todaysMeals.length})
          </h2>
          {selectedDate !== todayStr && (
            <button
              type="button"
              onClick={() => setSelectedDate(todayStr)}
              className="text-xs font-label font-semibold text-emerald-700"
            >
              {t.nutrition.jumpToToday}
            </button>
          )}
        </div>

        {todaysMeals.length === 0 ? (
          <div className="bg-white rounded-2xl p-6 text-center ring-1 ring-slate-200 flex flex-col items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-orange-50 text-orange-700 flex items-center justify-center">
              <Utensils className="w-5 h-5" />
            </div>
            <p className="text-slate-600 text-sm font-medium">
              {selectedDate === todayStr
                ? t.nutrition.noMealsToday
                : `${t.nutrition.noMealsOnDate} ${selectedDate}`}
            </p>
            <button
              type="button"
              onClick={() => openAddMealModal()}
              className="h-9 px-4 rounded-xl bg-slate-900 text-white font-label text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-slate-800"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{t.nutrition.addMealBtn}</span>
            </button>
          </div>
        ) : (
          todaysMeals.map((meal) => {
            const mealItems = allFoodItems.filter((f) => f.mealId === meal.id);
            const mealTotalCals = mealItems.reduce((acc, f) => acc + (f.calories || 0), 0);

            return (
              <article
                key={meal.id}
                className="bg-white rounded-2xl p-4 ring-1 ring-slate-200 flex flex-col gap-3 shadow-[0_1px_6px_rgba(0,0,0,0.03)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-orange-50 text-orange-700 flex items-center justify-center shrink-0">
                      <Utensils className="w-4 h-4" />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="font-title text-base font-bold text-slate-900">
                        {t.nutrition.categories[meal.category]}
                      </span>
                      <span className="font-label text-xs text-slate-500 tabular-nums">
                        {meal.mealTime} · {mealItems.length}{' '}
                        {mealItems.length === 1
                          ? t.nutrition.itemSingular
                          : t.nutrition.itemPlural}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="font-title text-sm font-bold text-slate-900 tabular-nums me-1">
                      {mealTotalCals} {t.common.cal}
                    </span>
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => openEditMealModal(meal)}
                      aria-label={t.nutrition.editMeal}
                      className="p-1.5 text-slate-400 hover:text-slate-800 rounded-lg disabled:opacity-50"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => meal.id && handleDeleteMeal(meal.id)}
                      aria-label={t.nutrition.deleteMeal}
                      className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg disabled:opacity-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {meal.notes && (
                  <p className="text-xs text-slate-500 bg-slate-50 rounded-xl px-3 py-1.5">
                    {meal.notes}
                  </p>
                )}

                {mealItems.length > 0 && (
                  <div className="flex flex-col gap-2 pt-2 border-t border-slate-100">
                    {mealItems.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-2.5 bg-slate-50 px-3 py-2 rounded-xl ring-1 ring-slate-200/80"
                      >
                        <div className="flex items-center gap-2.5 min-w-0 flex-1">
                          {item.photoId && (
                            <LocalPhotoThumbnail
                              photoId={item.photoId}
                              alt={item.foodName}
                              className="w-10 h-10 rounded-lg object-cover"
                            />
                          )}
                          <div className="min-w-0 flex-1">
                            <div className="font-label text-xs font-semibold text-slate-900 truncate">
                              {item.foodName}
                            </div>
                            {item.description && (
                              <div className="text-[11px] text-slate-500 truncate">
                                {item.description}
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="font-mono text-xs font-bold text-slate-800 tabular-nums">
                            {item.calories} {t.common.cal}
                          </span>
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => handleDeleteFoodItem(item)}
                            aria-label={t.common.delete}
                            className="text-slate-400 hover:text-red-600 p-1 disabled:opacity-50"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </article>
            );
          })
        )}
      </section>

      {/* Add / Edit Meal Modal */}
      {isMealModalOpen && (
        <div
          dir={dir}
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-3xl max-w-md w-full p-5 flex flex-col gap-4 max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-headline text-lg font-bold text-slate-900">
                {editingMealId ? t.nutrition.editMeal : t.nutrition.addMealBtn}
              </h3>
              <button
                type="button"
                aria-label={t.common.close}
                onClick={() => setIsMealModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveMealModal} className="flex flex-col gap-3.5">
              {modalError && (
                <div className="bg-red-50 text-red-700 text-xs rounded-xl px-3 py-2">
                  {modalError}
                </div>
              )}

              {/* Category Chips */}
              <div className="flex flex-col gap-1">
                <span className="text-xs font-label text-slate-500">
                  {t.nutrition.mealCategory}
                </span>
                <div className="grid grid-cols-4 gap-1.5">
                  {MEAL_CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setMealCategory(cat)}
                      className={`h-9 rounded-xl text-xs font-semibold transition-colors truncate px-1 ${
                        mealCategory === cat
                          ? 'bg-orange-500 text-white shadow-sm'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {t.nutrition.categories[cat]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-label text-slate-500">
                    {t.bodyWeight.dateLabel}
                  </span>
                  <input
                    type="date"
                    value={mealDate}
                    onChange={(e) => setMealDate(e.target.value)}
                    className="h-9 rounded-xl bg-slate-50 px-2.5 text-xs ring-1 ring-slate-200"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-label text-slate-500">
                    {t.nutrition.mealTime}
                  </span>
                  <input
                    type="time"
                    value={mealTime}
                    onChange={(e) => setMealTime(e.target.value)}
                    className="h-9 rounded-xl bg-slate-50 px-2.5 text-xs ring-1 ring-slate-200 tabular-nums"
                  />
                </label>
              </div>

              {/* Food Items */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-title text-sm font-bold text-slate-900">
                    {t.nutrition.foodItems}
                  </span>
                  <button
                    type="button"
                    onClick={addFoodDraftRow}
                    className="h-8 px-3 rounded-xl bg-slate-900 text-white text-xs font-semibold inline-flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{t.nutrition.addFoodItem}</span>
                  </button>
                </div>

                {foodDrafts.map((food, idx) => (
                  <div
                    key={idx}
                    className="bg-slate-50 rounded-2xl p-3 ring-1 ring-slate-200 flex flex-col gap-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-slate-500">
                        {t.nutrition.itemNumberPrefix}
                        {idx + 1}
                      </span>
                      {foodDrafts.length > 1 && (
                        <button
                          type="button"
                          aria-label={t.common.delete}
                          onClick={() => removeFoodDraftRow(idx)}
                          className="text-slate-400 hover:text-red-600 p-0.5"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-[1fr_100px] gap-2">
                      <input
                        type="text"
                        placeholder={t.nutrition.foodNamePlaceholder}
                        value={food.foodName}
                        onChange={(e) => updateFoodDraft(idx, { foodName: e.target.value })}
                        className="h-9 rounded-xl bg-white px-2.5 text-xs ring-1 ring-slate-200"
                      />
                      <input
                        type="number"
                        min={0}
                        placeholder={t.nutrition.caloriesPlaceholder}
                        value={food.calories}
                        onChange={(e) => updateFoodDraft(idx, { calories: e.target.value })}
                        className="h-9 rounded-xl bg-white px-2.5 text-xs ring-1 ring-slate-200 tabular-nums"
                      />
                    </div>

                    <input
                      type="text"
                      placeholder={t.nutrition.descriptionPlaceholder}
                      value={food.description}
                      onChange={(e) => updateFoodDraft(idx, { description: e.target.value })}
                      className="h-8 rounded-xl bg-white px-2.5 text-xs ring-1 ring-slate-200"
                    />

                    <PhotoUploadControl
                      photoId={food.removeExistingPhoto ? undefined : food.photoId}
                      pendingFile={food.pendingFile}
                      onSelectFile={(file) =>
                        updateFoodDraft(idx, { pendingFile: file, removeExistingPhoto: false })
                      }
                      onRemovePhoto={() =>
                        updateFoodDraft(idx, {
                          pendingFile: null,
                          removeExistingPhoto: Boolean(food.photoId)
                        })
                      }
                      label={food.foodName || `${t.nutrition.itemNumberPrefix}${idx + 1}`}
                    />
                  </div>
                ))}
              </div>

              <label className="flex flex-col gap-1">
                <span className="text-xs font-label text-slate-500">{t.nutrition.mealNotes}</span>
                <input
                  type="text"
                  placeholder={t.nutrition.mealNotesPlaceholder}
                  value={mealNotes}
                  onChange={(e) => setMealNotes(e.target.value)}
                  className="h-9 rounded-xl bg-slate-50 px-3 text-xs ring-1 ring-slate-200"
                />
              </label>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setIsMealModalOpen(false)}
                  className="h-10 rounded-xl bg-slate-100 text-slate-700 font-semibold text-xs"
                >
                  {t.common.cancel}
                </button>
                <button
                  type="submit"
                  disabled={isSavingMeal}
                  className="h-10 rounded-xl bg-orange-500 text-white font-semibold text-xs hover:bg-orange-600 transition-colors shadow-sm disabled:opacity-50"
                >
                  {isSavingMeal
                    ? t.common.saving
                    : editingMealId
                    ? t.common.save
                    : t.nutrition.saveMeal}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
};
