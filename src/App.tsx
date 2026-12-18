/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { registerSW } from 'virtual:pwa-register';
import { db, ensureFreshStartIfRequested, seedInitialDataIfNeeded } from './db/db';
import { FeedbackProvider } from './context/FeedbackContext';
import { Navbar } from './components/Navbar';
import { OfflineIndicator } from './components/PWAInstallButton';
import { DashboardPage } from './pages/DashboardPage';
import { WorkoutsPage } from './pages/WorkoutsPage';
import { CalendarPage } from './pages/CalendarPage';
import { NutritionPage } from './pages/NutritionPage';
import { MorePage } from './pages/MorePage';
import { BodyWeightPage } from './pages/BodyWeightPage';
import { ReportsPage } from './pages/ReportsPage';
import { SettingsPage } from './pages/SettingsPage';
import { ProfilePage } from './pages/ProfilePage';
import { EmptyStatesPage } from './pages/EmptyStatesPage';
import { FirstTimeSetupModal } from './components/FirstTimeSetupModal';
import { setStoredPreferredLanguage } from './utils/onboardingTranslations';
import { useAppLanguage } from './utils/useAppLanguage';
import type { TabType, SubRouteType } from './types/fitness';

export default function App() {
  const { lang, dir, isRtl, t } = useAppLanguage();
  const [currentTab, setCurrentTab] = useState<TabType>('dashboard');
  const [currentSubRoute, setCurrentSubRoute] = useState<SubRouteType>('main');
  const [activeSessionId, setActiveSessionId] = useState<number | null>(null);
  const [startPrepSignal, setStartPrepSignal] = useState(0);
  const [showFirstTimeSetup, setShowFirstTimeSetup] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize DB, PWA service worker, persistent storage, and recover active session
  useEffect(() => {
    try {
      registerSW({ immediate: true });
    } catch {
      // Service worker registration optional in unsupported contexts
    }

    if (typeof navigator !== 'undefined' && navigator.storage?.persist) {
      navigator.storage.persist().catch(() => {});
    }

    async function init() {
      try {
        await ensureFreshStartIfRequested();
        await seedInitialDataIfNeeded();

        const profiles = await db.userProfile.toArray();
        if (profiles.length === 0) {
          setShowFirstTimeSetup(true);
        } else if (profiles[0]?.preferredLanguage) {
          setStoredPreferredLanguage(profiles[0].preferredLanguage);
        }

        const active = await db.workoutSessions.where('status').equals('in_progress').first();
        if (active && active.id) {
          setActiveSessionId(active.id);
        }
      } catch (err) {
        console.error('Failed to initialize database:', err);
      } finally {
        setIsInitialized(true);
      }
    }
    init();
  }, []);

  const handleTabChange = (tab: TabType) => {
    setCurrentTab(tab);
    if (tab !== 'more') {
      setCurrentSubRoute('main');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartWorkoutFromDashboard = () => {
    if (!activeSessionId) {
      setStartPrepSignal((n) => n + 1);
    }
    setCurrentTab('workouts');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSettings = () => {
    setCurrentTab('more');
    setCurrentSubRoute('settings');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDataCleared = () => {
    setActiveSessionId(null);
    setCurrentTab('dashboard');
    setCurrentSubRoute('main');
    setShowFirstTimeSetup(true);
  };

  if (!isInitialized) {
    return (
      <div
        dir={dir}
        lang={lang}
        className={`min-h-screen bg-slate-50 flex items-center justify-center ${
          isRtl ? 'font-noto-arabic' : 'font-body'
        } text-slate-500`}
      >
        {t.common.initializing}
      </div>
    );
  }

  return (
    <FeedbackProvider>
      <div
        dir={dir}
        lang={lang}
        className={`min-h-screen bg-slate-100 text-slate-900 ${
          isRtl ? 'font-noto-arabic' : 'font-body'
        } antialiased flex flex-col selection:bg-emerald-600 selection:text-white`}
      >
        <div className="min-h-screen flex flex-col max-w-md mx-auto w-full bg-slate-50 relative shadow-xl overflow-x-hidden">
          <OfflineIndicator />

          {currentTab === 'dashboard' && (
            <DashboardPage
              onNavigateTab={handleTabChange}
              onNavigateSub={setCurrentSubRoute}
              onStartWorkout={handleStartWorkoutFromDashboard}
              hasActiveSession={Boolean(activeSessionId)}
            />
          )}

          {currentTab === 'workouts' && (
            <WorkoutsPage
              activeSessionId={activeSessionId}
              setActiveSessionId={setActiveSessionId}
              startPrepSignal={startPrepSignal}
            />
          )}

          {currentTab === 'calendar' && <CalendarPage />}

          {currentTab === 'nutrition' && <NutritionPage onOpenSettings={handleOpenSettings} />}

          {currentTab === 'more' && currentSubRoute === 'main' && (
            <MorePage onNavigateSub={setCurrentSubRoute} />
          )}

          {currentTab === 'more' && currentSubRoute === 'profile' && (
            <ProfilePage onNavigateSub={setCurrentSubRoute} />
          )}

          {currentTab === 'more' && currentSubRoute === 'body-weight' && (
            <BodyWeightPage onNavigateSub={setCurrentSubRoute} />
          )}

          {currentTab === 'more' && currentSubRoute === 'reports' && (
            <ReportsPage onNavigateSub={setCurrentSubRoute} />
          )}

          {currentTab === 'more' && currentSubRoute === 'settings' && (
            <SettingsPage
              onNavigateSub={setCurrentSubRoute}
              onDataCleared={handleDataCleared}
            />
          )}

          {currentTab === 'more' && currentSubRoute === 'empty-states' && (
            <EmptyStatesPage onNavigateSub={setCurrentSubRoute} />
          )}

          <Navbar currentTab={currentTab} onTabChange={handleTabChange} />

          {showFirstTimeSetup && (
            <FirstTimeSetupModal
              onComplete={() => {
                setShowFirstTimeSetup(false);
                setCurrentTab('dashboard');
                setCurrentSubRoute('main');
              }}
              onReopenSetup={() => setShowFirstTimeSetup(true)}
            />
          )}
        </div>
      </div>
    </FeedbackProvider>
  );
}
