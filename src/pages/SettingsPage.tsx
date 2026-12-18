import React, { useState, useEffect } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, seedInitialDataIfNeeded } from '../db/db';
import { useFeedback } from '../context/FeedbackContext';
import { useAppLanguage } from '../utils/useAppLanguage';
import {
  ChevronLeft,
  Download,
  Upload,
  Trash2,
  User,
  ShieldCheck,
  AlertTriangle,
  Save,
  Globe
} from 'lucide-react';
import {
  buildBackupData,
  exportDatabaseBackup,
  importDatabaseBackup,
  validateAndParseBackup
} from '../utils/backupExport';
import { PWAInstallButton } from '../components/PWAInstallButton';
import {
  LANGUAGE_OPTIONS,
  getOnboardingTranslations,
  normalizeFitnessGoal
} from '../utils/onboardingTranslations';
import type { AppLanguage, SubRouteType } from '../types/fitness';

interface SettingsPageProps {
  onNavigateSub: (sub: SubRouteType) => void;
  onDataCleared?: () => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({
  onNavigateSub,
  onDataCleared
}) => {
  const { runOperation, notifyError, notifySuccess } = useFeedback();
  const { lang, dir, t, setLanguage } = useAppLanguage();
  const settingsList = useLiveQuery(() => db.settings.toArray());
  const profileList = useLiveQuery(() => db.userProfile.toArray());
  const settings = settingsList?.[0];
  const profile = profileList?.[0];

  const [monthlyGoal, setMonthlyGoal] = useState<string>('15');
  const [weeklyGoal, setWeeklyGoal] = useState<string>('4');
  const [calorieGoalInput, setCalorieGoalInput] = useState<string>('');
  const [minReps, setMinReps] = useState<string>('8');
  const [maxReps, setMaxReps] = useState<string>('15');
  const [nutritionEnabled, setNutritionEnabled] = useState<boolean>(true);
  const [inspirationEnabled, setInspirationEnabled] = useState<boolean>(true);
  const [religiousRemindersEnabled, setReligiousRemindersEnabled] = useState<boolean>(true);
  const [restDuration, setRestDuration] = useState<string>('90');
  const [importMode, setImportMode] = useState<'replace' | 'merge'>('replace');

  const [settingsError, setSettingsError] = useState<string | null>(null);
  const [isSavingPrefs, setIsSavingPrefs] = useState(false);
  const [isBackupBusy, setIsBackupBusy] = useState(false);
  const [isClearingData, setIsClearingData] = useState(false);

  const [storagePersisted, setStoragePersisted] = useState<boolean | null>(null);
  const [pendingReplaceJson, setPendingReplaceJson] = useState<string | null>(null);
  const [showClearConfirmModal, setShowClearConfirmModal] = useState(false);

  const onboardingT = getOnboardingTranslations(lang);
  const localizedGoal = onboardingT.goals[normalizeFitnessGoal(profile?.primaryFitnessGoal)];

  useEffect(() => {
    if (settings) {
      setMonthlyGoal(String(settings.monthlyAttendanceGoal ?? 15));
      setWeeklyGoal(String(settings.weeklyWorkoutTarget || settings.weeklyAttendanceGoal || 4));
      setCalorieGoalInput(
        settings.dailyCalorieGoal && settings.dailyCalorieGoal > 0
          ? String(settings.dailyCalorieGoal)
          : ''
      );
      setMinReps(String(settings.minRepTarget ?? 8));
      setMaxReps(String(settings.maxRepTarget ?? 12));
      setNutritionEnabled(settings.calorieTrackingEnabled);
      setInspirationEnabled(settings.dailyInspirationEnabled);
      setReligiousRemindersEnabled(settings.religiousRemindersEnabled ?? true);
      setRestDuration(String(settings.defaultRestDurationSeconds || 90));
    }
  }, [settings]);

  useEffect(() => {
    if (navigator.storage?.persisted) {
      navigator.storage
        .persisted()
        .then((res) => setStoragePersisted(res))
        .catch(() => setStoragePersisted(null));
    }
  }, []);

  const handleRequestPersistence = async () => {
    if (!navigator.storage?.persist) {
      notifyError(t.settings.persistUnavailable);
      return;
    }
    try {
      const granted = await navigator.storage.persist();
      setStoragePersisted(granted);
      if (granted) {
        notifySuccess(t.settings.persistGranted);
      } else {
        notifyError(t.settings.persistDeclined);
      }
    } catch {
      setStoragePersisted(false);
      notifyError(t.settings.persistFailed);
    }
  };

  const handleToggleSetting = async (
    field: 'calorieTrackingEnabled' | 'dailyInspirationEnabled' | 'religiousRemindersEnabled',
    nextVal: boolean,
    label: string
  ) => {
    if (!settings?.id) return;
    const prevVal = Boolean(settings[field]);

    if (field === 'calorieTrackingEnabled') setNutritionEnabled(nextVal);
    if (field === 'dailyInspirationEnabled') setInspirationEnabled(nextVal);
    if (field === 'religiousRemindersEnabled') setReligiousRemindersEnabled(nextVal);

    const res = await runOperation({
      pendingMessage: t.common.saving,
      successMessage: `${label}: ${nextVal ? t.common.enabled : t.common.disabled}`,
      errorMessage: t.common.operationFailed,
      undoPendingMessage: t.common.restoringState,
      undoMessage: `${label}: ${t.common.changeUndone}`,
      execute: async () => {
        await db.settings.update(settings.id!, {
          [field]: nextVal,
          updatedAt: new Date().toISOString()
        });
      },
      onUndo: async () => {
        await db.settings.update(settings.id!, {
          [field]: prevVal,
          updatedAt: new Date().toISOString()
        });
      }
    });

    if (!res.ok) {
      if (field === 'calorieTrackingEnabled') setNutritionEnabled(prevVal);
      if (field === 'dailyInspirationEnabled') setInspirationEnabled(prevVal);
      if (field === 'religiousRemindersEnabled') setReligiousRemindersEnabled(prevVal);
    }
  };

  const handleSaveTrainingPreferences = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSavingPrefs || !settings?.id) return;

    const mGoal = Number(monthlyGoal);
    const wGoal = Number(weeklyGoal);
    const minR = Number(minReps);
    const maxR = Number(maxReps);
    const restS = Number(restDuration);
    const calRaw = calorieGoalInput.trim();
    const calVal = calRaw ? Number(calRaw) : null;

    if (Number.isNaN(mGoal) || mGoal < 1 || mGoal > 31) {
      setSettingsError(t.settings.errMonthlyRange);
      return;
    }
    if (Number.isNaN(wGoal) || wGoal < 1 || wGoal > 7) {
      setSettingsError(t.settings.errWeeklyRange);
      return;
    }
    if (Number.isNaN(minR) || minR < 1 || Number.isNaN(maxR) || maxR < minR) {
      setSettingsError(t.settings.errRepsRange);
      return;
    }
    if (Number.isNaN(restS) || restS < 10) {
      setSettingsError(t.settings.errRestMin10);
      return;
    }
    if (calVal !== null && (Number.isNaN(calVal) || calVal <= 0)) {
      setSettingsError(t.settings.errCaloriePositive);
      return;
    }

    setSettingsError(null);
    setIsSavingPrefs(true);
    const now = new Date().toISOString();

    await runOperation({
      pendingMessage: t.settings.pendingSavePrefs,
      successMessage: t.settings.settingsSavedSuccess,
      errorMessage: t.settings.errSavePrefs,
      undoPendingMessage: t.settings.undoPrevSettings,
      undoMessage: t.settings.settingsUndone,
      execute: async () => {
        const prevSettings = await db.settings.get(settings.id!);
        const prevProfile = (await db.userProfile.toArray())[0] || null;

        await db.transaction('rw', [db.settings, db.userProfile], async () => {
          await db.settings.update(settings.id!, {
            monthlyAttendanceGoal: mGoal,
            weeklyWorkoutTarget: wGoal,
            weeklyAttendanceGoal: wGoal,
            minRepTarget: minR,
            maxRepTarget: maxR,
            defaultRestDurationSeconds: restS,
            dailyCalorieGoal: calVal,
            updatedAt: now
          });

          if (prevProfile?.id) {
            await db.userProfile.update(prevProfile.id, {
              monthlyWorkoutTarget: mGoal,
              weeklyWorkoutTarget: wGoal,
              dailyCalorieTarget: calVal ?? undefined,
              updatedAt: now
            });
          }
        });

        return { prevSettings, prevProfile };
      },
      onUndo: async ({ prevSettings, prevProfile }) => {
        await db.transaction('rw', [db.settings, db.userProfile], async () => {
          if (prevSettings) await db.settings.put(prevSettings);
          if (prevProfile) await db.userProfile.put(prevProfile);
        });
      }
    });

    setIsSavingPrefs(false);
  };

  const handleClearCalorieGoal = async () => {
    if (!settings?.id || isSavingPrefs) return;
    const prevSettings = await db.settings.get(settings.id);
    const prevProfile = (await db.userProfile.toArray())[0] || null;
    setCalorieGoalInput('');

    await runOperation({
      pendingMessage: t.settings.pendingClearCal,
      successMessage: t.settings.successClearCal,
      undoPendingMessage: t.settings.undoRestoreCal,
      undoMessage: t.settings.calRestored,
      execute: async () => {
        const now = new Date().toISOString();
        await db.transaction('rw', [db.settings, db.userProfile], async () => {
          await db.settings.update(settings.id!, {
            dailyCalorieGoal: null,
            updatedAt: now
          });
          if (prevProfile?.id) {
            await db.userProfile.update(prevProfile.id, {
              dailyCalorieTarget: undefined,
              updatedAt: now
            });
          }
        });
      },
      onUndo: async () => {
        await db.transaction('rw', [db.settings, db.userProfile], async () => {
          if (prevSettings) await db.settings.put(prevSettings);
          if (prevProfile) await db.userProfile.put(prevProfile);
        });
      }
    });
  };

  const handleExportBackup = async () => {
    if (isBackupBusy) return;
    setIsBackupBusy(true);
    await runOperation({
      pendingMessage: t.settings.pendingExport,
      successMessage: t.settings.successExport,
      errorMessage: t.settings.errExport,
      execute: async () => {
        await exportDatabaseBackup();
      }
    });
    setIsBackupBusy(false);
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || isBackupBusy) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const jsonContent = event.target?.result as string;
      try {
        validateAndParseBackup(jsonContent);
      } catch {
        notifyError(t.settings.errInvalidBackupFile);
        return;
      }

      if (importMode === 'replace') {
        setPendingReplaceJson(jsonContent);
        return;
      }

      setIsBackupBusy(true);
      await runOperation({
        pendingMessage: t.settings.pendingMerge,
        successMessage: t.settings.successMerge,
        errorMessage: t.settings.errMerge,
        execute: async () => {
          await importDatabaseBackup(jsonContent, 'merge');
        }
      });
      setIsBackupBusy(false);
    };
    reader.onerror = () => {
      notifyError(t.settings.errReadFile);
    };
    reader.readAsText(file);
  };

  const confirmReplaceImport = async () => {
    if (!pendingReplaceJson || isBackupBusy) return;
    const jsonToImport = pendingReplaceJson;
    setPendingReplaceJson(null);
    setIsBackupBusy(true);

    await runOperation({
      pendingMessage: t.settings.pendingRestore,
      successMessage: t.settings.successRestore,
      errorMessage: t.settings.errRestore,
      undoPendingMessage: t.settings.undoRevertRestore,
      undoMessage: t.settings.prevDataRestored,
      execute: async () => {
        const prevSnapshot = JSON.stringify(await buildBackupData());
        await importDatabaseBackup(jsonToImport, 'replace');
        return prevSnapshot;
      },
      onUndo: async (prevSnapshot) => {
        await importDatabaseBackup(prevSnapshot, 'replace');
      }
    });

    setIsBackupBusy(false);
  };

  const executeClearAllData = async () => {
    if (isClearingData) return;
    setIsClearingData(true);

    const res = await runOperation({
      pendingMessage: t.settings.pendingEraseAll,
      successMessage: t.settings.successEraseAll,
      errorMessage: t.settings.errEraseAll,
      execute: async () => {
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
        await seedInitialDataIfNeeded();
        if (typeof window !== 'undefined') {
          try {
            window.localStorage.removeItem('emaan_fit_language');
            window.localStorage.removeItem('emaan_fit_rest_sound');
          } catch {
            // Ignore storage errors
          }
        }
      }
    });

    setIsClearingData(false);
    setShowClearConfirmModal(false);
    if (res.ok) {
      void setLanguage('en');
      onDataCleared?.();
    }
  };

  return (
    <main dir={dir} className="flex-1 px-4 pt-4 pb-24 flex flex-col gap-4 max-w-md mx-auto w-full">
      {/* Header */}
      <header className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => onNavigateSub('main')}
          aria-label={t.settings.backToMore}
          className="w-8 h-8 rounded-xl bg-white ring-1 ring-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors"
        >
          <ChevronLeft
            className={`w-4 h-4 text-slate-700 ${dir === 'rtl' ? 'rotate-180' : ''}`}
          />
        </button>
        <h1 className="font-headline text-2xl font-bold text-slate-900 tracking-tight">
          {t.settings.title}
        </h1>
      </header>

      {/* Profile Link Banner */}
      <section className="bg-white rounded-2xl p-4 ring-1 ring-slate-200 flex items-center justify-between gap-2 shadow-[0_2px_10px_rgba(0,0,0,0.04)]">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center shrink-0">
            <User className="w-5 h-5" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-title text-base font-bold text-slate-900 truncate">
              {profile?.name || t.profile.title}
            </span>
            <span className="font-label text-xs text-slate-500 truncate">{localizedGoal}</span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onNavigateSub('profile')}
          className="h-9 px-3.5 rounded-xl bg-slate-900 text-white font-label text-xs font-semibold hover:bg-slate-800 transition-colors shrink-0"
        >
          {t.settings.editProfile}
        </button>
      </section>

      {/* Language Selector */}
      <section className="bg-white rounded-2xl p-4 ring-1 ring-slate-200 flex flex-col gap-2 shadow-[0_2px_10px_rgba(0,0,0,0.04)]">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-emerald-700" />
          <label
            htmlFor="settings-language"
            className="font-title text-base font-bold text-slate-900"
          >
            {t.settings.languageSection}
          </label>
        </div>
        <span className="text-xs font-label text-slate-500">{t.settings.languageLabel}</span>
        <select
          id="settings-language"
          value={lang}
          onChange={(e) => {
            void setLanguage(e.target.value as AppLanguage);
          }}
          className="h-10 rounded-xl bg-slate-50 px-3 text-sm ring-1 ring-slate-200 font-medium text-slate-900"
        >
          {LANGUAGE_OPTIONS.map((opt) => (
            <option key={opt.code} value={opt.code}>
              {opt.nativeLabel}
              {opt.englishLabel !== opt.nativeLabel ? ` (${opt.englishLabel})` : ''}
            </option>
          ))}
        </select>
      </section>

      {/* Training & Calorie Preferences Form */}
      <form
        onSubmit={handleSaveTrainingPreferences}
        className="bg-white rounded-2xl p-4 ring-1 ring-slate-200 flex flex-col gap-3 shadow-[0_2px_10px_rgba(0,0,0,0.04)]"
      >
        <h2 className="font-title text-base font-bold text-slate-900">
          {t.settings.trainingGoalsAndPrefs}
        </h2>

        {settingsError && (
          <div className="bg-red-50 text-red-700 text-xs rounded-xl px-3 py-2 ring-1 ring-red-200">
            {settingsError}
          </div>
        )}

        <div className="grid grid-cols-2 gap-3">
          <label className="flex flex-col gap-1">
            <span className="font-label text-xs text-slate-500">{t.settings.monthlyDays}</span>
            <input
              type="number"
              min={1}
              max={31}
              value={monthlyGoal}
              onChange={(e) => setMonthlyGoal(e.target.value)}
              className="h-9 rounded-xl bg-slate-50 border-0 ring-1 ring-slate-200 px-3 text-sm tabular-nums"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-label text-xs text-slate-500">{t.settings.weeklyTarget}</span>
            <input
              type="number"
              min={1}
              max={7}
              value={weeklyGoal}
              onChange={(e) => setWeeklyGoal(e.target.value)}
              className="h-9 rounded-xl bg-slate-50 border-0 ring-1 ring-slate-200 px-3 text-sm tabular-nums"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-label text-xs text-slate-500">{t.settings.minRepTarget}</span>
            <input
              type="number"
              min={1}
              value={minReps}
              onChange={(e) => setMinReps(e.target.value)}
              className="h-9 rounded-xl bg-slate-50 border-0 ring-1 ring-slate-200 px-3 text-sm tabular-nums"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-label text-xs text-slate-500">{t.settings.maxRepTarget}</span>
            <input
              type="number"
              min={1}
              value={maxReps}
              onChange={(e) => setMaxReps(e.target.value)}
              className="h-9 rounded-xl bg-slate-50 border-0 ring-1 ring-slate-200 px-3 text-sm tabular-nums"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-label text-xs text-slate-500">{t.settings.restTimerSec}</span>
            <input
              type="number"
              min={10}
              step={5}
              value={restDuration}
              onChange={(e) => setRestDuration(e.target.value)}
              className="h-9 rounded-xl bg-slate-50 border-0 ring-1 ring-slate-200 px-3 text-sm tabular-nums"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-label text-xs text-slate-500">{t.settings.weightUnit}</span>
            <input
              type="text"
              value={t.common.kg}
              readOnly
              className="h-9 rounded-xl bg-slate-100 border-0 ring-1 ring-slate-200 px-3 text-sm text-slate-500"
            />
          </label>
        </div>

        <div className="flex flex-col gap-1 pt-1">
          <span className="font-label text-xs text-slate-500">
            {t.settings.dailyCalorieOptional}
          </span>
          <div className="flex items-center gap-2">
            <input
              type="number"
              min={0}
              placeholder={t.settings.notSetOptional}
              value={calorieGoalInput}
              onChange={(e) => setCalorieGoalInput(e.target.value)}
              className="flex-1 h-9 rounded-xl bg-slate-50 border-0 ring-1 ring-slate-200 px-3 text-sm tabular-nums"
            />
            {calorieGoalInput !== '' && (
              <button
                type="button"
                onClick={handleClearCalorieGoal}
                className="h-9 px-3 rounded-xl bg-slate-100 text-slate-700 font-label text-xs font-semibold hover:bg-slate-200"
              >
                {t.common.clear}
              </button>
            )}
          </div>
        </div>

        <button
          type="submit"
          disabled={isSavingPrefs}
          className="h-10 w-full rounded-xl bg-slate-900 text-white font-label text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-slate-800 transition-colors disabled:opacity-50"
        >
          <Save className="w-3.5 h-3.5" />
          <span>{isSavingPrefs ? t.common.saving : t.settings.savePrefsBtn}</span>
        </button>
      </form>

      {/* Feature Toggles */}
      <section className="bg-white rounded-2xl p-4 ring-1 ring-slate-200 flex flex-col gap-3 shadow-[0_2px_10px_rgba(0,0,0,0.04)]">
        <h2 className="font-title text-base font-bold text-slate-900">
          {t.settings.featuresAndInspiration}
        </h2>
        <div className="flex items-center justify-between gap-2">
          <span className="font-label text-xs text-slate-700">
            {t.settings.calorieTrackingLabel}
          </span>
          <label className="inline-flex items-center gap-2 cursor-pointer shrink-0">
            <input
              type="checkbox"
              checked={nutritionEnabled}
              onChange={(e) =>
                handleToggleSetting(
                  'calorieTrackingEnabled',
                  e.target.checked,
                  t.settings.calorieTrackingLabel
                )
              }
              className="rounded text-emerald-600 w-4 h-4"
            />
            <span className="font-label text-xs font-semibold">
              {nutritionEnabled ? t.common.enabled : t.common.disabled}
            </span>
          </label>
        </div>
        <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
          <span className="font-label text-xs text-slate-700">
            {t.settings.dailyInspirationLabel}
          </span>
          <label className="inline-flex items-center gap-2 cursor-pointer shrink-0">
            <input
              type="checkbox"
              checked={inspirationEnabled}
              onChange={(e) =>
                handleToggleSetting(
                  'dailyInspirationEnabled',
                  e.target.checked,
                  t.settings.dailyInspirationLabel
                )
              }
              className="rounded text-emerald-600 w-4 h-4"
            />
            <span className="font-label text-xs font-semibold">
              {inspirationEnabled ? t.common.show : t.common.disabled}
            </span>
          </label>
        </div>
        <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
          <span className="font-label text-xs text-slate-700">{t.settings.quranHadithLabel}</span>
          <label className="inline-flex items-center gap-2 cursor-pointer shrink-0">
            <input
              type="checkbox"
              checked={religiousRemindersEnabled}
              onChange={(e) =>
                handleToggleSetting(
                  'religiousRemindersEnabled',
                  e.target.checked,
                  t.settings.quranHadithLabel
                )
              }
              className="rounded text-emerald-600 w-4 h-4"
            />
            <span className="font-label text-xs font-semibold">
              {religiousRemindersEnabled ? t.common.show : t.common.disabled}
            </span>
          </label>
        </div>
      </section>

      {/* App Installation & Offline Persistence */}
      <section className="bg-white rounded-2xl p-4 ring-1 ring-slate-200 flex flex-col gap-3 shadow-[0_2px_10px_rgba(0,0,0,0.04)]">
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-col">
            <h2 className="font-title text-base font-bold text-slate-900">
              {t.settings.offlineAppAndStorage}
            </h2>
            <span className="text-xs text-slate-500">
              {storagePersisted === true ? t.settings.storagePersisted : t.settings.allDataPrivate}
            </span>
          </div>
          <PWAInstallButton />
        </div>

        {storagePersisted === false && (
          <button
            type="button"
            onClick={handleRequestPersistence}
            className="h-9 w-full rounded-xl bg-slate-100 text-slate-800 font-label text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-slate-200"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-700" />
            <span>{t.settings.requestPersistBtn}</span>
          </button>
        )}

        <p className="text-xs text-slate-500 leading-relaxed bg-slate-50 rounded-xl p-3">
          {t.settings.storagePrivacyNote}
        </p>
      </section>

      {/* Data Management */}
      <section className="bg-white rounded-2xl p-4 ring-1 ring-slate-200 flex flex-col gap-3 shadow-[0_2px_10px_rgba(0,0,0,0.04)]">
        <h2 className="font-title text-base font-bold text-slate-900">
          {t.settings.dataManagementTitle}
        </h2>
        <div className="flex items-center justify-between gap-2 bg-slate-50 rounded-xl p-2">
          <span className="font-label text-xs text-slate-600 ps-1">
            {t.settings.importModeLabel}
          </span>
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => setImportMode('replace')}
              className={`h-8 px-3 rounded-lg text-xs font-semibold ${
                importMode === 'replace'
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-700 ring-1 ring-slate-200'
              }`}
            >
              {t.common.replace}
            </button>
            <button
              type="button"
              onClick={() => setImportMode('merge')}
              className={`h-8 px-3 rounded-lg text-xs font-semibold ${
                importMode === 'merge'
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-700 ring-1 ring-slate-200'
              }`}
            >
              {t.common.merge}
            </button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            disabled={isBackupBusy}
            onClick={handleExportBackup}
            className="h-10 rounded-xl bg-slate-100 text-slate-900 inline-flex items-center justify-center gap-2 font-label text-xs font-semibold hover:bg-slate-200 transition-colors disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            <span>{isBackupBusy ? t.common.working : t.settings.exportJson}</span>
          </button>
          <label
            className={`h-10 rounded-xl bg-slate-100 text-slate-900 inline-flex items-center justify-center gap-2 font-label text-xs font-semibold hover:bg-slate-200 transition-colors cursor-pointer ${
              isBackupBusy ? 'opacity-50 pointer-events-none' : ''
            }`}
          >
            <Upload className="w-4 h-4" />
            <span>{t.settings.importJson}</span>
            <input type="file" accept=".json" onChange={handleImportFile} className="hidden" />
          </label>
        </div>
        <button
          type="button"
          onClick={() => setShowClearConfirmModal(true)}
          className="h-10 w-full rounded-xl bg-red-50 text-red-700 inline-flex items-center justify-center gap-2 font-label text-xs font-semibold hover:bg-red-100 transition-colors"
        >
          <Trash2 className="w-4 h-4" />
          <span>{t.settings.clearAllDataBtn}</span>
        </button>
      </section>

      {/* Replace Backup Confirmation Modal */}
      {pendingReplaceJson && (
        <div
          dir={dir}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-3xl max-w-sm w-full p-5 flex flex-col gap-3 shadow-2xl">
            <div className="flex items-center gap-2 text-amber-700">
              <AlertTriangle className="w-5 h-5 shrink-0" />
              <h3 className="font-title text-base font-bold text-slate-900">
                {t.settings.replaceModalTitle}
              </h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">{t.settings.replaceModalDesc}</p>
            <button
              type="button"
              onClick={handleExportBackup}
              className="h-9 w-full rounded-xl bg-slate-100 text-slate-900 text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-slate-200"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{t.settings.exportBackupFirstBtn}</span>
            </button>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => setPendingReplaceJson(null)}
                className="h-9 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold"
              >
                {t.common.cancel}
              </button>
              <button
                type="button"
                disabled={isBackupBusy}
                onClick={confirmReplaceImport}
                className="h-9 rounded-xl bg-red-600 text-white text-xs font-semibold hover:bg-red-700 disabled:opacity-50"
              >
                {t.settings.yesReplaceAllBtn}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Clear All Data Confirmation Modal */}
      {showClearConfirmModal && (
        <div
          dir={dir}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-3xl max-w-sm w-full p-5 flex flex-col gap-3 shadow-2xl">
            <div className="flex items-center gap-2 text-red-700">
              <AlertTriangle className="w-5 h-5 shrink-0" />
              <h3 className="font-title text-base font-bold text-slate-900">
                {t.settings.eraseModalTitle}
              </h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">{t.settings.eraseModalDesc}</p>
            <button
              type="button"
              onClick={handleExportBackup}
              className="h-9 w-full rounded-xl bg-slate-100 text-slate-900 text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-slate-200"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{t.settings.exportBeforeEraseBtn}</span>
            </button>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowClearConfirmModal(false)}
                className="h-9 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold"
              >
                {t.common.cancel}
              </button>
              <button
                type="button"
                disabled={isClearingData}
                onClick={executeClearAllData}
                className="h-9 rounded-xl bg-red-600 text-white text-xs font-semibold hover:bg-red-700 disabled:opacity-50"
              >
                {isClearingData ? t.settings.erasing : t.settings.eraseEverythingBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
