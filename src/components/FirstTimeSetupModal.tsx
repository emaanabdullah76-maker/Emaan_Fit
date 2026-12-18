import React, { useState, useRef } from 'react';
import { db } from '../db/db';
import { useFeedback } from '../context/FeedbackContext';
import {
  CANONICAL_FITNESS_GOALS,
  LANGUAGE_OPTIONS,
  getOnboardingTranslations,
  isRtlLanguage,
  setStoredPreferredLanguage
} from '../utils/onboardingTranslations';
import { setAppLanguage } from '../utils/useAppLanguage';
import { Check, ChevronRight, Globe } from 'lucide-react';
import type { AppLanguage, CanonicalFitnessGoal } from '../types/fitness';

interface FirstTimeSetupModalProps {
  onComplete: () => void;
  onReopenSetup?: () => void;
}

const ONBOARDING_BACKGROUND_PHOTO = '/assets/aistudio/32240-2x_838f8a7b.jpg';

export const FirstTimeSetupModal: React.FC<FirstTimeSetupModalProps> = ({
  onComplete,
  onReopenSetup
}) => {
  const { runOperation } = useFeedback();
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const [screen, setScreen] = useState<'language' | 'profile'>('language');
  const [selectedLang, setSelectedLang] = useState<AppLanguage>('en');
  const [photoFailed, setPhotoFailed] = useState(false);

  // Section A: About You
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [heightCm, setHeightCm] = useState('');
  const [gender, setGender] = useState('');

  // Section B: Your Body
  const [currentWeightKg, setCurrentWeightKg] = useState('');
  const [targetWeightKg, setTargetWeightKg] = useState('');
  const [startingWeightKg, setStartingWeightKg] = useState('');

  // Section C: Your Fitness Goal
  const [primaryFitnessGoal, setPrimaryFitnessGoal] =
    useState<CanonicalFitnessGoal>('General Fitness');

  // Section D: Your Training Goals
  const [weeklyWorkoutTarget, setWeeklyWorkoutTarget] = useState('4');
  const [monthlyWorkoutTarget, setMonthlyWorkoutTarget] = useState('15');
  const [dailyCalorieTarget, setDailyCalorieTarget] = useState('');

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const t = getOnboardingTranslations(selectedLang);
  const isRtl = isRtlLanguage(selectedLang);

  const scrollToTop = () => {
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLanguageSelect = (lang: AppLanguage) => {
    setSelectedLang(lang);
    setStoredPreferredLanguage(lang);
    void setAppLanguage(lang);
    setErrorMsg(null);
  };

  const handleContinueFromLanguage = () => {
    setStoredPreferredLanguage(selectedLang);
    void setAppLanguage(selectedLang);
    setErrorMsg(null);
    setScreen('profile');
  };

  const validateProfileForm = (): boolean => {
    const v = t.validation;

    // Age
    if (!age.trim()) {
      setErrorMsg(v.ageRequired);
      return false;
    }
    const parsedAge = Number(age);
    if (Number.isNaN(parsedAge) || parsedAge < 10 || parsedAge > 110) {
      setErrorMsg(v.ageRange);
      return false;
    }

    // Height
    if (!heightCm.trim()) {
      setErrorMsg(v.heightRequired);
      return false;
    }
    const parsedHeight = Number(heightCm);
    if (Number.isNaN(parsedHeight) || parsedHeight < 80 || parsedHeight > 250) {
      setErrorMsg(v.heightRange);
      return false;
    }

    // Current body weight
    if (!currentWeightKg.trim()) {
      setErrorMsg(v.currentWeightRequired);
      return false;
    }
    const parsedCurrentWeight = Number(currentWeightKg);
    if (Number.isNaN(parsedCurrentWeight) || parsedCurrentWeight < 20 || parsedCurrentWeight > 350) {
      setErrorMsg(v.currentWeightRange);
      return false;
    }

    // Target body weight
    if (!targetWeightKg.trim()) {
      setErrorMsg(v.targetWeightRequired);
      return false;
    }
    const parsedTargetWeight = Number(targetWeightKg);
    if (Number.isNaN(parsedTargetWeight) || parsedTargetWeight < 20 || parsedTargetWeight > 350) {
      setErrorMsg(v.targetWeightRange);
      return false;
    }

    // Starting body weight (optional)
    if (startingWeightKg.trim()) {
      const parsedStartWeight = Number(startingWeightKg);
      if (Number.isNaN(parsedStartWeight) || parsedStartWeight < 20 || parsedStartWeight > 350) {
        setErrorMsg(v.startingWeightRange);
        return false;
      }
    }

    // Weekly workout target
    const parsedWeekly = Number(weeklyWorkoutTarget);
    if (
      !weeklyWorkoutTarget.trim() ||
      Number.isNaN(parsedWeekly) ||
      parsedWeekly < 1 ||
      parsedWeekly > 7
    ) {
      setErrorMsg(v.weeklyRange);
      return false;
    }

    // Monthly attendance target
    const parsedMonthly = Number(monthlyWorkoutTarget);
    if (
      !monthlyWorkoutTarget.trim() ||
      Number.isNaN(parsedMonthly) ||
      parsedMonthly < 1 ||
      parsedMonthly > 31
    ) {
      setErrorMsg(v.monthlyRange);
      return false;
    }

    // Daily calorie target (optional)
    if (dailyCalorieTarget.trim()) {
      const cal = Number(dailyCalorieTarget);
      if (Number.isNaN(cal) || cal < 0) {
        setErrorMsg(v.caloriesRange);
        return false;
      }
    }

    setErrorMsg(null);
    return true;
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSaving) return;

    if (!validateProfileForm()) {
      scrollToTop();
      return;
    }

    setIsSaving(true);
    setStoredPreferredLanguage(selectedLang);
    void setAppLanguage(selectedLang);

    const now = new Date().toISOString();
    const parsedAge = Number(age);
    const parsedHeight = Number(heightCm);
    const parsedCurrentWeight = Number(currentWeightKg);
    const parsedTargetWeight = Number(targetWeightKg);
    const parsedStartingWeight = startingWeightKg.trim() ? Number(startingWeightKg) : undefined;
    const parsedWeekly = Number(weeklyWorkoutTarget);
    const parsedMonthly = Number(monthlyWorkoutTarget);
    const parsedCalories =
      dailyCalorieTarget.trim() && Number(dailyCalorieTarget) > 0
        ? Number(dailyCalorieTarget)
        : undefined;

    const profileData = {
      name: name.trim() || undefined,
      age: parsedAge,
      heightCm: parsedHeight,
      gender: gender.trim() || undefined,
      currentWeightKg: parsedCurrentWeight,
      targetWeightKg: parsedTargetWeight,
      startingWeightKg: parsedStartingWeight,
      primaryFitnessGoal,
      weeklyWorkoutTarget: parsedWeekly,
      monthlyWorkoutTarget: parsedMonthly,
      dailyCalorieTarget: parsedCalories,
      preferredLanguage: selectedLang,
      createdAt: now,
      updatedAt: now
    };

    const res = await runOperation({
      pendingMessage: t.pendingSaveMsg,
      successMessage: t.successSaveMsg,
      errorMessage: t.errorSaveMsg,
      undoPendingMessage: t.undoPendingMsg,
      undoMessage: t.undoSuccessMsg,
      execute: async () => {
        const prevProfiles = await db.userProfile.toArray();
        const prevSettings = (await db.settings.toArray())[0];

        await db.transaction('rw', [db.userProfile, db.settings], async () => {
          await db.userProfile.clear();
          await db.userProfile.add(profileData);

          if (prevSettings?.id) {
            await db.settings.update(prevSettings.id, {
              monthlyAttendanceGoal: parsedMonthly,
              weeklyWorkoutTarget: parsedWeekly,
              weeklyAttendanceGoal: parsedWeekly,
              dailyCalorieGoal: parsedCalories ?? null,
              preferredLanguage: selectedLang,
              updatedAt: now
            });
          }
        });

        return { prevProfiles, prevSettings };
      },
      onUndo: async ({ prevProfiles, prevSettings }) => {
        await db.transaction('rw', [db.userProfile, db.settings], async () => {
          await db.userProfile.clear();
          if (prevProfiles.length > 0) {
            await db.userProfile.bulkPut(prevProfiles);
          }
          if (prevSettings?.id) {
            await db.settings.put(prevSettings);
          }
        });
        if (prevProfiles.length === 0) {
          onReopenSetup?.();
        }
      }
    });

    setIsSaving(false);
    if (res.ok) {
      onComplete();
    } else {
      setErrorMsg(t.errorSaveMsg);
      scrollToTop();
    }
  };

  if (screen === 'language') {
    return (
      <div
        dir={isRtl ? 'rtl' : 'ltr'}
        lang={selectedLang}
        className={`fixed inset-0 z-50 bg-white overflow-y-auto flex flex-col justify-between px-4 py-8 ${
          isRtl ? 'font-noto-arabic' : 'font-body'
        }`}
      >
        <div className="w-full max-w-md mx-auto flex flex-col gap-6 my-auto">
          <header className="text-center flex flex-col items-center gap-1.5">
            <span className="text-xs font-semibold tracking-wider text-emerald-700 uppercase">
              {t.brandName}
            </span>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              {t.languageStepTitle}
            </h1>
            <p className="text-sm text-slate-600 max-w-xs leading-relaxed">
              {t.languageStepSubtitle}
            </p>
            <p className="text-xs text-slate-400 mt-0.5">{t.tagline}</p>
          </header>

          <div className="flex flex-col gap-2.5" role="radiogroup" aria-label={t.languageStepTitle}>
            {LANGUAGE_OPTIONS.map((option) => {
              const active = selectedLang === option.code;
              const optionIsRtl = option.dir === 'rtl';
              return (
                <button
                  key={option.code}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => handleLanguageSelect(option.code)}
                  className={`w-full min-h-[56px] px-4 py-3 rounded-2xl border transition-all flex items-center justify-between gap-3 text-start ${
                    active
                      ? 'border-slate-900 bg-slate-50 ring-1 ring-slate-900'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60'
                  }`}
                >
                  <div className="flex flex-col">
                    <span
                      className={`text-base font-semibold text-slate-900 ${
                        optionIsRtl ? 'font-noto-arabic' : ''
                      }`}
                    >
                      {option.nativeLabel}
                    </span>
                    {option.englishLabel !== option.nativeLabel && (
                      <span className="text-xs text-slate-500">{option.englishLabel}</span>
                    )}
                  </div>
                  <div
                    className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      active ? 'bg-slate-900 text-white' : 'border border-slate-300 bg-white'
                    }`}
                  >
                    {active && <Check className="w-3.5 h-3.5" />}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 pt-1">
            <button
              type="button"
              onClick={handleContinueFromLanguage}
              className="w-full h-11 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition-colors inline-flex items-center justify-center gap-2 shadow-sm"
            >
              <span>{t.continueBtn}</span>
              <ChevronRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
            </button>
            <p className="text-center text-xs text-slate-500 leading-relaxed px-2">
              {t.languageNote}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={scrollContainerRef}
      dir={isRtl ? 'rtl' : 'ltr'}
      lang={selectedLang}
      className={`fixed inset-0 z-50 bg-white overflow-y-auto ${
        isRtl ? 'font-noto-arabic' : 'font-body'
      }`}
    >
      {/* Full-Bleed Edge-to-Edge Personal Photograph Background (Profile Creation Screen Only) */}
      <div aria-hidden="true" className="onboarding-photo-stage">
        {!photoFailed && (
          <img
            src={ONBOARDING_BACKGROUND_PHOTO}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setPhotoFailed(true)}
            className="onboarding-photo-img"
          />
        )}
        <div className="onboarding-photo-white-overlay" />
        <div className="onboarding-photo-fade-top" />
        <div className="onboarding-photo-fade-bottom" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 w-full max-w-md mx-auto px-4 pt-5 pb-10 flex flex-col gap-4">
        {/* Compact Top Bar with Language Selector Trigger */}
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold tracking-wider text-emerald-800 uppercase">
            {t.brandName}
          </span>
          <button
            type="button"
            onClick={() => {
              setErrorMsg(null);
              setScreen('language');
            }}
            className="h-8 px-3 rounded-lg bg-white/90 text-slate-700 ring-1 ring-slate-200 text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-white transition-colors"
          >
            <Globe className="w-3.5 h-3.5 text-slate-600" />
            <span>{t.changeLanguageBtn}</span>
          </button>
        </div>

        {/* Header */}
        <header className="text-center flex flex-col gap-1 pb-1">
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight leading-snug">
            {t.headerTitle}
          </h1>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{t.headerSubtitle}</p>
        </header>

        {errorMsg && (
          <div
            role="alert"
            className="bg-red-50/95 text-red-800 text-xs font-medium rounded-xl px-3.5 py-2.5 ring-1 ring-red-200"
          >
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSave} className="flex flex-col gap-3.5" noValidate>
          {/* Section A: About You */}
          <section className="bg-white/92 backdrop-blur-[2px] rounded-2xl p-4 ring-1 ring-slate-200/90 shadow-xs flex flex-col gap-3">
            <h2 className="text-sm font-bold text-slate-900">{t.sectionATitle}</h2>

            <div className="flex flex-col gap-1">
              <label htmlFor="setup-name" className="text-xs font-medium text-slate-600">
                {t.nameLabel}
              </label>
              <input
                id="setup-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.namePlaceholder}
                className="h-10 rounded-xl bg-white px-3 text-sm text-slate-900 ring-1 ring-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-900"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1">
                <label htmlFor="setup-age" className="text-xs font-medium text-slate-600">
                  {t.ageLabel}
                </label>
                <input
                  id="setup-age"
                  type="number"
                  inputMode="numeric"
                  min={10}
                  max={110}
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder={t.agePlaceholder}
                  className="h-10 rounded-xl bg-white px-3 text-sm text-slate-900 ring-1 ring-slate-200 tabular-nums focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="setup-height" className="text-xs font-medium text-slate-600">
                  {t.heightLabel}
                </label>
                <input
                  id="setup-height"
                  type="number"
                  inputMode="numeric"
                  min={80}
                  max={250}
                  value={heightCm}
                  onChange={(e) => setHeightCm(e.target.value)}
                  placeholder={t.heightPlaceholder}
                  className="h-10 rounded-xl bg-white px-3 text-sm text-slate-900 ring-1 ring-slate-200 tabular-nums focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="setup-gender" className="text-xs font-medium text-slate-600">
                {t.genderLabel}
              </label>
              <select
                id="setup-gender"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="h-10 rounded-xl bg-white px-3 text-sm text-slate-900 ring-1 ring-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-900"
              >
                <option value="">{t.genderUnset}</option>
                <option value="Male">{t.genderMale}</option>
                <option value="Female">{t.genderFemale}</option>
                <option value="Prefer not to say">{t.genderPreferNot}</option>
              </select>
            </div>
          </section>

          {/* Section B: Your Body */}
          <section className="bg-white/92 backdrop-blur-[2px] rounded-2xl p-4 ring-1 ring-slate-200/90 shadow-xs flex flex-col gap-3">
            <h2 className="text-sm font-bold text-slate-900">{t.sectionBTitle}</h2>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1">
                <label htmlFor="setup-current-weight" className="text-xs font-medium text-slate-600">
                  {t.currentWeightLabel}
                </label>
                <input
                  id="setup-current-weight"
                  type="number"
                  inputMode="decimal"
                  step="0.1"
                  min={20}
                  max={350}
                  value={currentWeightKg}
                  onChange={(e) => setCurrentWeightKg(e.target.value)}
                  placeholder={t.currentWeightPlaceholder}
                  className="h-10 rounded-xl bg-white px-3 text-sm text-slate-900 ring-1 ring-slate-200 tabular-nums focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="setup-target-weight" className="text-xs font-medium text-slate-600">
                  {t.targetWeightLabel}
                </label>
                <input
                  id="setup-target-weight"
                  type="number"
                  inputMode="decimal"
                  step="0.1"
                  min={20}
                  max={350}
                  value={targetWeightKg}
                  onChange={(e) => setTargetWeightKg(e.target.value)}
                  placeholder={t.targetWeightPlaceholder}
                  className="h-10 rounded-xl bg-white px-3 text-sm text-slate-900 ring-1 ring-slate-200 tabular-nums focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="setup-starting-weight" className="text-xs font-medium text-slate-600">
                {t.startingWeightLabel}
              </label>
              <input
                id="setup-starting-weight"
                type="number"
                inputMode="decimal"
                step="0.1"
                min={20}
                max={350}
                value={startingWeightKg}
                onChange={(e) => setStartingWeightKg(e.target.value)}
                placeholder={t.startingWeightPlaceholder}
                className="h-10 rounded-xl bg-white px-3 text-sm text-slate-900 ring-1 ring-slate-200 tabular-nums focus:outline-none focus:ring-2 focus:ring-slate-900"
              />
            </div>
          </section>

          {/* Section C: Your Fitness Goal */}
          <section className="bg-white/92 backdrop-blur-[2px] rounded-2xl p-4 ring-1 ring-slate-200/90 shadow-xs flex flex-col gap-2.5">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="text-sm font-bold text-slate-900">{t.sectionCTitle}</h2>
              <span className="text-xs text-slate-500">{t.sectionCSubtitle}</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {CANONICAL_FITNESS_GOALS.map((goalKey) => {
                const isSelected = primaryFitnessGoal === goalKey;
                return (
                  <button
                    key={goalKey}
                    type="button"
                    onClick={() => setPrimaryFitnessGoal(goalKey)}
                    className={`min-h-[42px] px-3 py-2 rounded-xl text-xs font-semibold transition-all text-start flex items-center justify-between gap-2 ${
                      isSelected
                        ? 'bg-slate-900 text-white ring-1 ring-slate-900'
                        : 'bg-white text-slate-800 ring-1 ring-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <span className="leading-snug">{t.goals[goalKey]}</span>
                    {isSelected && <Check className="w-3.5 h-3.5 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Section D: Your Training Goals */}
          <section className="bg-white/92 backdrop-blur-[2px] rounded-2xl p-4 ring-1 ring-slate-200/90 shadow-xs flex flex-col gap-3">
            <h2 className="text-sm font-bold text-slate-900">{t.sectionDTitle}</h2>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1">
                <label htmlFor="setup-weekly" className="text-xs font-medium text-slate-600">
                  {t.weeklyTargetLabel}
                </label>
                <input
                  id="setup-weekly"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={7}
                  value={weeklyWorkoutTarget}
                  onChange={(e) => setWeeklyWorkoutTarget(e.target.value)}
                  className="h-10 rounded-xl bg-white px-3 text-sm text-slate-900 ring-1 ring-slate-200 tabular-nums focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
                <span className="text-[11px] text-slate-500">{t.weeklyTargetUnit}</span>
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="setup-monthly" className="text-xs font-medium text-slate-600">
                  {t.monthlyTargetLabel}
                </label>
                <input
                  id="setup-monthly"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={31}
                  value={monthlyWorkoutTarget}
                  onChange={(e) => setMonthlyWorkoutTarget(e.target.value)}
                  className="h-10 rounded-xl bg-white px-3 text-sm text-slate-900 ring-1 ring-slate-200 tabular-nums focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
                <span className="text-[11px] text-slate-500">{t.monthlyTargetUnit}</span>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="setup-calories" className="text-xs font-medium text-slate-600">
                {t.dailyCalorieLabel}
              </label>
              <input
                id="setup-calories"
                type="number"
                inputMode="numeric"
                min={0}
                value={dailyCalorieTarget}
                onChange={(e) => setDailyCalorieTarget(e.target.value)}
                placeholder={t.dailyCaloriePlaceholder}
                className="h-10 rounded-xl bg-white px-3 text-sm text-slate-900 ring-1 ring-slate-200 tabular-nums focus:outline-none focus:ring-2 focus:ring-slate-900"
              />
            </div>
          </section>

          <button
            type="submit"
            disabled={isSaving}
            className="w-full h-11 rounded-xl bg-emerald-700 text-white font-semibold text-sm hover:bg-emerald-800 transition-colors shadow-sm disabled:opacity-50 mt-1"
          >
            {isSaving ? t.savingProfileBtn : t.createProfileBtn}
          </button>
        </form>
      </div>
    </div>
  );
};
