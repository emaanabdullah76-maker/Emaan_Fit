import React from 'react';
import { LayoutDashboard, Dumbbell, CalendarDays, Utensils, MoreHorizontal } from 'lucide-react';
import { useAppLanguage } from '../utils/useAppLanguage';
import type { TabType } from '../types/fitness';

interface NavbarProps {
  currentTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentTab, onTabChange }) => {
  const { t, dir } = useAppLanguage();

  const navItems: { id: TabType; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: t.nav.dashboard, icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'workouts', label: t.nav.workouts, icon: <Dumbbell className="w-5 h-5" /> },
    { id: 'calendar', label: t.nav.calendar, icon: <CalendarDays className="w-5 h-5" /> },
    { id: 'nutrition', label: t.nav.nutrition, icon: <Utensils className="w-5 h-5" /> },
    { id: 'more', label: t.nav.more, icon: <MoreHorizontal className="w-5 h-5" /> }
  ];

  return (
    <nav
      dir={dir}
      aria-label={t.nav.dashboard}
      className="fixed bottom-0 inset-x-0 z-40 max-w-md mx-auto h-16 bg-white/95 backdrop-blur-md border-t border-slate-200 px-1 grid grid-cols-5 items-center shadow-lg"
    >
      {navItems.map((item) => {
        const isActive = currentTab === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onTabChange(item.id)}
            aria-current={isActive ? 'page' : undefined}
            className={`min-h-[44px] min-w-0 flex flex-col items-center justify-center gap-0.5 transition-colors rounded-xl ${
              isActive ? 'text-slate-900 font-semibold' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <span className={isActive ? 'text-emerald-700' : ''}>{item.icon}</span>
            <span className="font-label text-[11px] truncate max-w-full whitespace-nowrap">
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
