import { useEffect, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/db';
import {
  getStoredPreferredLanguage,
  setStoredPreferredLanguage,
  isRtlLanguage
} from './onboardingTranslations';
import { getAppTranslations, type AppTranslationBundle } from './appTranslations';
import type { AppLanguage } from '../types/fitness';

const LANGUAGE_CHANGE_EVENT = 'emaan_fit_language_changed';

export async function setAppLanguage(newLang: AppLanguage): Promise<void> {
  // 1. Immediately update localStorage
  setStoredPreferredLanguage(newLang);

  // 2. Immediately update HTML tag attributes and typography
  if (typeof document !== 'undefined') {
    document.documentElement.lang = newLang;
    document.documentElement.dir = isRtlLanguage(newLang) ? 'rtl' : 'ltr';
  }

  // 3. Immediately dispatch local custom event to notify all components
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(LANGUAGE_CHANGE_EVENT, { detail: newLang }));
  }

  // 4. Asynchronously persist in Dexie database
  try {
    const profiles = await db.userProfile.toArray();
    if (profiles.length > 0 && profiles[0].id) {
      await db.userProfile.update(profiles[0].id, {
        preferredLanguage: newLang,
        updatedAt: new Date().toISOString()
      });
    }

    const settings = await db.settings.toArray();
    if (settings.length > 0 && settings[0].id) {
      await db.settings.update(settings[0].id, {
        preferredLanguage: newLang,
        updatedAt: new Date().toISOString()
      });
    }
  } catch (err) {
    console.error('Failed to persist language in database:', err);
  }
}

export function useAppLanguage(): {
  lang: AppLanguage;
  dir: 'ltr' | 'rtl';
  isRtl: boolean;
  t: AppTranslationBundle;
  setLanguage: (lang: AppLanguage) => Promise<void>;
} {
  const profile = useLiveQuery(() => db.userProfile.limit(1).toArray());
  const settings = useLiveQuery(() => db.settings.limit(1).toArray());

  const [activeLang, setActiveLang] = useState<AppLanguage>(() => {
    return getStoredPreferredLanguage();
  });

  useEffect(() => {
    const handleLangChange = (e: Event) => {
      const customEvent = e as CustomEvent<AppLanguage>;
      if (customEvent.detail) {
        setActiveLang(customEvent.detail);
      }
    };

    window.addEventListener(LANGUAGE_CHANGE_EVENT, handleLangChange);
    return () => {
      window.removeEventListener(LANGUAGE_CHANGE_EVENT, handleLangChange);
    };
  }, []);

  // Sync when database query loads if stored value differed
  useEffect(() => {
    const dbLang = profile?.[0]?.preferredLanguage || settings?.[0]?.preferredLanguage;
    if (dbLang && dbLang !== activeLang) {
      setActiveLang(dbLang);
      setStoredPreferredLanguage(dbLang);
      if (typeof document !== 'undefined') {
        document.documentElement.lang = dbLang;
        document.documentElement.dir = isRtlLanguage(dbLang) ? 'rtl' : 'ltr';
      }
    }
  }, [profile?.[0]?.preferredLanguage, settings?.[0]?.preferredLanguage]);

  // Keep documentElement in sync
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = activeLang;
      document.documentElement.dir = isRtlLanguage(activeLang) ? 'rtl' : 'ltr';
    }
  }, [activeLang]);

  const isRtl = isRtlLanguage(activeLang);

  return {
    lang: activeLang,
    dir: isRtl ? 'rtl' : 'ltr',
    isRtl,
    t: getAppTranslations(activeLang),
    setLanguage: setAppLanguage
  };
}
