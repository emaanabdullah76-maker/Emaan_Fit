import React, { useState, useEffect } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/db';
import { useFeedback } from '../context/FeedbackContext';
import { useAppLanguage } from '../utils/useAppLanguage';
import {
  CANONICAL_FITNESS_GOALS,
  LANGUAGE_OPTIONS,
  getOnboardingTranslations,
  getStoredPreferredLanguage,
  isRtlLanguage,
  normalizeFitnessGoal
} from '../utils/onboardingTranslations';
import { ChevronLeft, Save } from 'lucide-react';
import type { AppLanguage, CanonicalFitnessGoal, SubRouteType } from '../types/fitness';

interface ProfilePageProps {
  onNavigateSub: (sub: SubRouteType) => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ onNavigateSub }) => {
  const { runOperation } = useFeedback();
  const { lang: appLang, setLanguage, t: appT } = useAppLanguage();
  const profileList = useLiveQuery(() => db.userProfile.toArray());
  const profile = profileList?.[0];

  const [preferredLanguage, setPreferredLanguage] = useState<AppLanguage>(() =>
    getStoredPreferredLanguage()
  );
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [heightCm, setHeightCm] = useState('');
  const [gender, setGender] = useState('');
  const [currentWeightKg, setCurrentWeightKg] = useState('');
  const [targetWeightKg, setTargetWeightKg] = useState('');
  const [startingWeightKg, setStartingWeightKg] = useState('');
  const [primaryFitnessGoal, setPrimaryFitnessGoal] =
    useState<CanonicalFitnessGoal>('General Fitness');
  const [weeklyWorkoutTarget, setWeeklyWorkoutTarget] = useState('4');
  const [monthlyWorkoutTarget, setMonthlyWorkoutTarget] = useState('15');
  const [dailyCalorieTarget, setDailyCalorieTarget] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setPreferredLanguage(appLang);
  }, [appLang]);

  useEffect(() => {
    if (profile) {
      setPreferredLanguage(profile.preferredLanguage || getStoredPreferredLanguage());
      setName(profile.name || '');
      setAge(profile.age !== undefined ? String(profile.age) : '');
      setHeightCm(profile.heightCm !== undefined ? String(profile.heightCm) : '');
      setGender(profile.gender || '');
      setCurrentWeightKg(
        profile.currentWeightKg !== undefined ? String(profile.currentWeightKg) : ''
      );
      setTargetWeightKg(
        profile.targetWeightKg !== undefined ? String(profile.targetWeightKg) : ''
      );
      setStartingWeightKg(
        profile.startingWeightKg !== undefined ? String(profile.startingWeightKg) : ''
      );
      setPrimaryFitnessGoal(normalizeFitnessGoal(profile.primaryFitnessGoal));
      setWeeklyWorkoutTarget(
        profile.weeklyWorkoutTarget ? String(profile.weeklyWorkoutTarget) : '4'
      );
      setMonthlyWorkoutTarget(
        profile.monthlyWorkoutTarget ? String(profile.monthlyWorkoutTarget) : '15'
      );
      setDailyCalorieTarget(
        profile.dailyCalorieTarget ? String(profile.dailyCalorieTarget) : ''
      );
    }
  }, [profile]);

  const t = getOnboardingTranslations(preferredLanguage);
  const isRtl = isRtlLanguage(preferredLanguage);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSaving) return;

    const v = t.validation;

    if (age.trim()) {
      const a = Number(age);
      if (Number.isNaN(a) || a < 10 || a > 110) {
        setValidationError(v.ageRange);
        return;
      }
    }
    if (heightCm.trim()) {
      const h = Number(heightCm);
      if (Number.isNaN(h) || h < 80 || h > 250) {
        setValidationError(v.heightRange);
        return;
      }
    }
    if (currentWeightKg.trim()) {
      const w = Number(currentWeightKg);
      if (Number.isNaN(w) || w < 20 || w > 350) {
        setValidationError(v.currentWeightRange);
        return;
      }
    }
    if (targetWeightKg.trim()) {
      const w = Number(targetWeightKg);
      if (Number.isNaN(w) || w < 20 || w > 350) {
        setValidationError(v.targetWeightRange);
        return;
      }
    }
    if (startingWeightKg.trim()) {
      const w = Number(startingWeightKg);
      if (Number.isNaN(w) || w < 20 || w > 350) {
        setValidationError(v.startingWeightRange);
        return;
      }
    }

    const weekly = Number(weeklyWorkoutTarget);
    const monthly = Number(monthlyWorkoutTarget);
    if (Number.isNaN(weekly) || weekly < 1 || weekly > 7) {
      setValidationError(v.weeklyRange);
      return;
    }
    if (Number.isNaN(monthly) || monthly < 1 || monthly > 31) {
      setValidationError(v.monthlyRange);
      return;
    }
    if (dailyCalorieTarget.trim()) {
      const cal = Number(dailyCalorieTarget);
      if (Number.isNaN(cal) || cal < 0) {
        setValidationError(v.caloriesRange);
        return;
      }
    }

    setValidationError(null);
    setIsSaving(true);
    void setLanguage(preferredLanguage);

    const now = new Date().toISOString();
    const updatedData = {
      name: name.trim() || undefined,
      age: age.trim() ? Number(age) : undefined,
      heightCm: heightCm.trim() ? Number(heightCm) : undefined,
      gender: gender.trim() || undefined,
      currentWeightKg: currentWeightKg.trim() ? Number(currentWeightKg) : undefined,
      targetWeightKg: targetWeightKg.trim() ? Number(targetWeightKg) : undefined,
      startingWeightKg: startingWeightKg.trim() ? Number(startingWeightKg) : undefined,
      primaryFitnessGoal,
      weeklyWorkoutTarget: weekly,
      monthlyWorkoutTarget: monthly,
      dailyCalorieTarget:
        dailyCalorieTarget.trim() && Number(dailyCalorieTarget) > 0
          ? Number(dailyCalorieTarget)
          : undefined,
      preferredLanguage,
      updatedAt: now
    };

    const res = await runOperation({
      pendingMessage: t.pendingSaveMsg,
      successMessage: appT.profile.profileSavedSuccess,
      errorMessage: t.errorSaveMsg,
      undoPendingMessage: appT.profile.undoPendingProfile,
      undoMessage: appT.profile.undoProfileDone,
      execute: async () => {
        const prevProfile = (await db.userProfile.toArray())[0] || null;
        const prevSettings = (await db.settings.toArray())[0] || null;
        let createdProfileId: number | null = null;

        await db.transaction('rw', [db.userProfile, db.settings], async () => {
          if (prevProfile?.id) {
            await db.userProfile.update(prevProfile.id, updatedData);
          } else {
            createdProfileId = Number(
              await db.userProfile.add({ ...updatedData, createdAt: now })
            );
          }

          if (prevSettings?.id) {
            await db.settings.update(prevSettings.id, {
              monthlyAttendanceGoal: updatedData.monthlyWorkoutTarget,
              weeklyWorkoutTarget: updatedData.weeklyWorkoutTarget,
              weeklyAttendanceGoal: updatedData.weeklyWorkoutTarget,
              dailyCalorieGoal: updatedData.dailyCalorieTarget ?? null,
              preferredLanguage,
              updatedAt: now
            });
          }
        });

        return { prevProfile, prevSettings, createdProfileId };
      },
      onUndo: async ({ prevProfile, prevSettings, createdProfileId }) => {
        await db.transaction('rw', [db.userProfile, db.settings], async () => {
          if (prevProfile) {
            await db.userProfile.put(prevProfile);
          } else if (createdProfileId) {
            await db.userProfile.delete(createdProfileId);
          }
          if (prevSettings?.id) {
            await db.settings.put(prevSettings);
          }
        });
        if (prevProfile?.preferredLanguage) {
          void setLanguage(prevProfile.preferredLanguage);
        }
      }
    });

    setIsSaving(false);
    if (!res.ok) {
      setValidationError(t.errorSaveMsg);
    }
  };

  return (
    <main
      dir={isRtl ? 'rtl' : 'ltr'}
      lang={preferredLanguage}
      className={`flex-1 px-4 pt-4 pb-24 flex flex-col gap-4 max-w-md mx-auto w-full ${
        isRtl ? 'font-noto-arabic' : ''
      }`}
    >
      <header className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigateSub('main')}
            aria-label={appT.common.back}
            className="w-8 h-8 rounded-xl bg-white ring-1 ring-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors"
          >
            <ChevronLeft className={`w-4 h-4 text-slate-700 ${isRtl ? 'rotate-180' : ''}`} />
          </button>
          <h1 className="font-headline text-2xl font-bold text-slate-900 tracking-tight">
            {t.profilePageTitle}
          </h1>
        </div>
      </header>

      <form onSubmit={handleSave} className="flex flex-col gap-4" noValidate>
        {validationError && (
          <div className="bg-red-50 text-red-700 text-xs rounded-xl px-3 py-2 ring-1 ring-red-200">
            {validationError}
          </div>
        )}

        {/* Language */}
        <section className="bg-white rounded-2xl p-4 ring-1 ring-slate-200 flex flex-col gap-2 shadow-[0_2px_10px_rgba(0,0,0,0.04)]">
          <label
            htmlFor="profile-language"
            className="text-xs font-label font-semibold text-slate-700"
          >
            {t.languageFieldLabel}
          </label>
          <select
            id="profile-language"
            value={preferredLanguage}
            onChange={(e) => {
              const lang = e.target.value as AppLanguage;
              setPreferredLanguage(lang);
              void setLanguage(lang);
            }}
            className="h-10 rounded-xl bg-slate-50 px-3 text-sm ring-1 ring-slate-200"
          >
            {LANGUAGE_OPTIONS.map((opt) => (
              <option key={opt.code} value={opt.code}>
                {opt.nativeLabel}
                {opt.englishLabel !== opt.nativeLabel ? ` (${opt.englishLabel})` : ''}
              </option>
            ))}
          </select>
        </section>

        {/* Personal Information */}
        <section className="bg-white rounded-2xl p-4 ring-1 ring-slate-200 flex flex-col gap-3 shadow-[0_2px_10px_rgba(0,0,0,0.04)]">
          <h2 className="font-title text-base font-bold text-slate-900">{t.sectionATitle}</h2>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-label text-slate-500">{t.nameLabel}</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-10 rounded-xl bg-slate-50 px-3 text-sm ring-1 ring-slate-200"
              placeholder={t.namePlaceholder}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-label text-slate-500">{t.ageLabel}</label>
              <input
                type="number"
                min={10}
                max={110}
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="h-10 rounded-xl bg-slate-50 px-3 text-sm ring-1 ring-slate-200 tabular-nums"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-label text-slate-500">{t.heightLabel}</label>
              <input
                type="number"
                min={80}
                max={250}
                value={heightCm}
                onChange={(e) => setHeightCm(e.target.value)}
                className="h-10 rounded-xl bg-slate-50 px-3 text-sm ring-1 ring-slate-200 tabular-nums"
              />
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-label text-slate-500">{t.genderLabel}</label>
            <select
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className="h-10 rounded-xl bg-slate-50 px-3 text-sm ring-1 ring-slate-200"
            >
              <option value="">{t.genderUnset}</option>
              <option value="Male">{t.genderMale}</option>
              <option value="Female">{t.genderFemale}</option>
              <option value="Prefer not to say">{t.genderPreferNot}</option>
            </select>
          </div>
        </section>

        {/* Body & Weight Goals */}
        <section className="bg-white rounded-2xl p-4 ring-1 ring-slate-200 flex flex-col gap-3 shadow-[0_2px_10px_rgba(0,0,0,0.04)]">
          <h2 className="font-title text-base font-bold text-slate-900">{t.sectionBTitle}</h2>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-label text-slate-500">{t.currentWeightLabel}</label>
              <input
                type="number"
                step="0.1"
                min={20}
                max={350}
                value={currentWeightKg}
                onChange={(e) => setCurrentWeightKg(e.target.value)}
                className="h-10 rounded-xl bg-slate-50 px-3 text-sm ring-1 ring-slate-200 tabular-nums"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-label text-slate-500">{t.targetWeightLabel}</label>
              <input
                type="number"
                step="0.1"
                min={20}
                max={350}
                value={targetWeightKg}
                onChange={(e) => setTargetWeightKg(e.target.value)}
                className="h-10 rounded-xl bg-slate-50 px-3 text-sm ring-1 ring-slate-200 tabular-nums"
              />
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-label text-slate-500">{t.startingWeightLabel}</label>
            <input
              type="number"
              step="0.1"
              min={20}
              max={350}
              value={startingWeightKg}
              onChange={(e) => setStartingWeightKg(e.target.value)}
              className="h-10 rounded-xl bg-slate-50 px-3 text-sm ring-1 ring-slate-200 tabular-nums"
            />
          </div>
        </section>

        {/* Fitness Goal & Targets */}
        <section className="bg-white rounded-2xl p-4 ring-1 ring-slate-200 flex flex-col gap-3 shadow-[0_2px_10px_rgba(0,0,0,0.04)]">
          <h2 className="font-title text-base font-bold text-slate-900">{t.sectionDTitle}</h2>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-label text-slate-500">{t.sectionCTitle}</label>
            <select
              value={primaryFitnessGoal}
              onChange={(e) => setPrimaryFitnessGoal(e.target.value as CanonicalFitnessGoal)}
              className="h-10 rounded-xl bg-slate-50 px-3 text-sm ring-1 ring-slate-200"
            >
              {CANONICAL_FITNESS_GOALS.map((goalKey) => (
                <option key={goalKey} value={goalKey}>
                  {t.goals[goalKey]}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-label text-slate-500">{t.weeklyTargetLabel}</label>
              <input
                type="number"
                min={1}
                max={7}
                value={weeklyWorkoutTarget}
                onChange={(e) => setWeeklyWorkoutTarget(e.target.value)}
                className="h-10 rounded-xl bg-slate-50 px-3 text-sm ring-1 ring-slate-200 tabular-nums"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-label text-slate-500">{t.monthlyTargetLabel}</label>
              <input
                type="number"
                min={1}
                max={31}
                value={monthlyWorkoutTarget}
                onChange={(e) => setMonthlyWorkoutTarget(e.target.value)}
                className="h-10 rounded-xl bg-slate-50 px-3 text-sm ring-1 ring-slate-200 tabular-nums"
              />
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-label text-slate-500">{t.dailyCalorieLabel}</label>
            <input
              type="number"
              min={0}
              value={dailyCalorieTarget}
              onChange={(e) => setDailyCalorieTarget(e.target.value)}
              placeholder={t.dailyCaloriePlaceholder}
              className="h-10 rounded-xl bg-slate-50 px-3 text-sm ring-1 ring-slate-200 tabular-nums"
            />
          </div>
        </section>

        <button
          type="submit"
          disabled={isSaving}
          className="h-10 rounded-xl bg-slate-900 text-white font-semibold text-xs hover:bg-slate-800 transition-colors shadow-sm flex items-center justify-center gap-2 disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          <span>{isSaving ? t.savingProfileBtn : t.saveProfileChangesBtn}</span>
        </button>
      </form>
    </main>
  );
};
