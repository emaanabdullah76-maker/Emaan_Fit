import React from 'react';
import { Scale, FileText, Settings, ChevronRight, User } from 'lucide-react';
import { PWAInstallButton } from '../components/PWAInstallButton';
import { useAppLanguage } from '../utils/useAppLanguage';
import type { SubRouteType } from '../types/fitness';

interface MorePageProps {
  onNavigateSub: (sub: SubRouteType) => void;
}

export const MorePage: React.FC<MorePageProps> = ({ onNavigateSub }) => {
  const { t, dir } = useAppLanguage();

  const menuItems = [
    {
      id: 'profile' as SubRouteType,
      label: t.more.profile,
      description: t.more.profileDesc,
      icon: <User className="w-5 h-5 text-indigo-700" />,
      bgClass: 'bg-indigo-50 text-indigo-900'
    },
    {
      id: 'body-weight' as SubRouteType,
      label: t.more.bodyWeight,
      description: t.more.bodyWeightDesc,
      icon: <Scale className="w-5 h-5 text-emerald-700" />,
      bgClass: 'bg-emerald-50 text-emerald-900'
    },
    {
      id: 'reports' as SubRouteType,
      label: t.more.reports,
      description: t.more.reportsDesc,
      icon: <FileText className="w-5 h-5 text-slate-700" />,
      bgClass: 'bg-slate-100 text-slate-900'
    },
    {
      id: 'settings' as SubRouteType,
      label: t.more.settings,
      description: t.more.settingsDesc,
      icon: <Settings className="w-5 h-5 text-slate-700" />,
      bgClass: 'bg-slate-100 text-slate-900'
    }
  ];

  return (
    <main dir={dir} className="flex-1 px-4 pt-4 pb-24 flex flex-col gap-4 max-w-md mx-auto w-full">
      <header className="flex flex-col gap-0.5">
        <span className="font-label text-xs text-slate-500">{t.more.taglineHeader}</span>
        <h1 className="font-headline text-2xl font-bold text-slate-900 tracking-tight">
          {t.more.title}
        </h1>
      </header>

      <section className="bg-white rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.04)] ring-1 ring-slate-200 divide-y divide-slate-100 overflow-hidden">
        {menuItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigateSub(item.id)}
            className="w-full p-4 flex items-center justify-between gap-3 text-start hover:bg-slate-50 transition-colors"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={`w-9 h-9 rounded-xl ${item.bgClass} flex items-center justify-center shrink-0`}
              >
                {item.icon}
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-title text-base font-bold text-slate-900">{item.label}</span>
                <span className="font-label text-xs text-slate-500 truncate">
                  {item.description}
                </span>
              </div>
            </div>
            <ChevronRight
              className={`w-5 h-5 text-slate-400 shrink-0 ${dir === 'rtl' ? 'rotate-180' : ''}`}
            />
          </button>
        ))}
      </section>

      <section className="bg-white rounded-2xl p-4 ring-1 ring-slate-200 flex items-center justify-between gap-3">
        <div className="flex flex-col min-w-0">
          <span className="font-title text-sm font-bold text-slate-900">EMAAN FIT</span>
          <span className="text-xs text-slate-500 truncate">{t.more.taglineFooter}</span>
        </div>
        <PWAInstallButton />
      </section>

      {/* Developer Contact (More page only) */}
      <section
        aria-label={t.more.developerContact}
        className="bg-white rounded-2xl p-4 ring-1 ring-slate-200 shadow-[0_2px_10px_rgba(0,0,0,0.03)] flex flex-col gap-3"
      >
        <h2 className="font-label text-xs font-semibold text-slate-500 tracking-wide">
          {t.more.developerContact}
        </h2>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-full overflow-hidden ring-1 ring-slate-200 bg-slate-100 shrink-0 flex items-center justify-center">
              <img
                src="/pwa-192x192.png"
                alt="AB EMAAN"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-title text-sm font-bold text-slate-900 truncate">
                AB EMAAN
              </span>
              <span className="font-label text-xs text-slate-500 truncate">
                {t.more.developerRole}
              </span>
            </div>
          </div>

          <a
            href={DEVELOPER_FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.more.contactOnFacebook}
            title={t.more.facebookLabel}
            className="w-11 h-11 rounded-full bg-white ring-1 ring-slate-200 hover:bg-slate-50 hover:ring-slate-300 text-slate-700 hover:text-[#1877F2] flex items-center justify-center transition-colors shrink-0 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="w-5 h-5 fill-current"
            >
              <path d="M13.5 21v-8.2h2.75l.41-3.2H13.5V7.56c0-.93.26-1.56 1.59-1.56h1.7V3.14c-.3-.04-1.31-.13-2.49-.13-2.47 0-4.16 1.5-4.16 4.27v2.32H7.33v3.2h2.81V21h3.36z" />
            </svg>
          </a>
        </div>
      </section>
    </main>
  );
};

export const DEVELOPER_FACEBOOK_URL = 'https://facebook.com/share/19tZwuYcXu';
