import React from 'react';
import { ChevronLeft, Dumbbell, Utensils } from 'lucide-react';
import { useAppLanguage } from '../utils/useAppLanguage';
import type { SubRouteType } from '../types/fitness';

interface EmptyStatesPageProps {
  onNavigateSub: (sub: SubRouteType) => void;
}

export const EmptyStatesPage: React.FC<EmptyStatesPageProps> = ({ onNavigateSub }) => {
  const { t, dir } = useAppLanguage();

  return (
    <main dir={dir} className="flex-1 px-4 pt-4 pb-24 flex flex-col gap-4 max-w-md mx-auto w-full">
      <header className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => onNavigateSub('main')}
          aria-label={t.emptyStates.backToMore}
          className="w-8 h-8 rounded-full bg-white ring-1 ring-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors"
        >
          <ChevronLeft
            className={`w-4 h-4 text-slate-700 ${dir === 'rtl' ? 'rotate-180' : ''}`}
          />
        </button>
        <h1 className="font-headline text-2xl font-bold text-slate-900 tracking-tight">
          {t.emptyStates.title}
        </h1>
      </header>

      <section className="bg-white rounded-2xl p-6 ring-1 ring-slate-200 flex flex-col items-center text-center gap-3">
        <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center">
          <Dumbbell className="w-6 h-6" />
        </div>
        <h2 className="font-title text-lg font-bold text-slate-900">
          {t.emptyStates.workoutsTitle}
        </h2>
        <p className="font-body text-sm text-slate-500">{t.emptyStates.workoutsDesc}</p>
      </section>

      <section className="bg-white rounded-2xl p-6 ring-1 ring-slate-200 flex flex-col items-center text-center gap-3">
        <div className="w-12 h-12 rounded-full bg-orange-50 text-orange-700 flex items-center justify-center">
          <Utensils className="w-6 h-6" />
        </div>
        <h2 className="font-title text-lg font-bold text-slate-900">
          {t.emptyStates.nutritionTitle}
        </h2>
        <p className="font-body text-sm text-slate-500">{t.emptyStates.nutritionDesc}</p>
      </section>
    </main>
  );
};
