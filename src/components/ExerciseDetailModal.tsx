import React, { useEffect, useState } from 'react';
import { X, Plus, Activity, Layers } from 'lucide-react';
import {
  resolveBuiltInExerciseAnatomy,
  getMuscleTargetBreakdown,
  type AnatomicalView
} from '../data/exerciseAnatomy';
import {
  buildLocalizedExerciseDescription,
  translateAnatomyUi,
  translateEquipmentLabel,
  translateMuscleLabel
} from '../data/exerciseAnatomyTranslations';
import { useAppLanguage } from '../utils/useAppLanguage';
import {
  CustomExerciseGenericIcon,
  MuscleAnatomySvg,
  type OnFigurePercentageCallout
} from './MuscleAnatomyIllustration';
import type { ExerciseLibraryItem } from '../types/fitness';

interface ExerciseDetailModalProps {
  item: ExerciseLibraryItem;
  onClose: () => void;
  onAddToWorkout?: (item: ExerciseLibraryItem) => void;
}

export const ExerciseDetailModal: React.FC<ExerciseDetailModalProps> = ({
  item,
  onClose,
  onAddToWorkout
}) => {
  const { lang, dir } = useAppLanguage();
  const ui = translateAnatomyUi(lang);
  const anatomy = resolveBuiltInExerciseAnatomy(item.name, item.isCustom);

  const [viewSide, setViewSide] = useState<AnatomicalView>(anatomy?.view || 'front');

  useEffect(() => {
    setViewSide(anatomy?.view || 'front');
  }, [item.id, item.name, anatomy?.view]);

  const secondaryRegions = anatomy
    ? anatomy.secondaryMuscles.flatMap((m) => m.regions)
    : [];

  const breakdown = anatomy ? getMuscleTargetBreakdown(anatomy) : [];

  // Generate on-figure percentage callouts from the breakdown
  const figureCallouts: OnFigurePercentageCallout[] = anatomy
    ? breakdown.flatMap((target) =>
        target.regions.map((region) => ({
          region,
          label: translateMuscleLabel(lang, target.label),
          percentage: target.percentage,
          isPrimary: target.isPrimary
        }))
      )
    : [];

  return (
    <div
      className="fixed inset-0 z-[60] bg-black/45 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        dir={dir}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl max-w-md w-full p-5 flex flex-col gap-4 max-h-[92vh] overflow-y-auto shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="min-w-0">
            <span className="font-label text-[11px] font-bold text-emerald-700 tracking-wide uppercase block">
              {ui.exerciseDetails}
            </span>
            <h3 className="font-headline text-lg font-bold text-slate-900 leading-snug">
              {item.name}
            </h3>
            <span className="text-xs text-slate-500 font-medium">
              {anatomy
                ? `${translateMuscleLabel(lang, anatomy.primaryGroup)} · ${translateMuscleLabel(
                    lang,
                    anatomy.primaryTargetLabel
                  )}`
                : `${ui.customExercise} · ${
                    item.muscleGroup && item.muscleGroup !== 'General'
                      ? translateMuscleLabel(lang, item.muscleGroup)
                      : ui.optionalGroup
                  }`}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={ui.close}
            className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 shrink-0 hover:bg-slate-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Anatomical Plate (Built-in) or Clean Generic Icon (Custom) */}
        {anatomy ? (
          <div className="bg-slate-50 rounded-2xl p-3.5 ring-1 ring-slate-200 flex flex-col items-center gap-3">
            <div className="w-full flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                <span className="text-xs font-bold text-emerald-800">
                  {translateMuscleLabel(lang, anatomy.primaryTargetLabel)} ({anatomy.primaryPercentage}%)
                </span>
              </div>
              <div className="inline-flex items-center p-0.5 rounded-lg bg-white ring-1 ring-slate-200">
                <button
                  type="button"
                  onClick={() => setViewSide('front')}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors ${
                    viewSide === 'front'
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {ui.frontView}
                </button>
                <button
                  type="button"
                  onClick={() => setViewSide('back')}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors ${
                    viewSide === 'back'
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {ui.backView}
                </button>
              </div>
            </div>

            {/* Clear Muscular Human Body Figure */}
            <div className="w-48 h-64 flex items-center justify-center bg-white rounded-xl p-2 ring-1 ring-slate-200/80 shadow-xs">
              <MuscleAnatomySvg
                view={viewSide}
                primaryRegions={anatomy.primaryRegions}
                secondaryRegions={secondaryRegions}
                callouts={figureCallouts}
                className="w-full h-full"
                ariaLabel={`${item.name} ${viewSide} anatomy`}
              />
            </div>

            {/* Legend & On-Figure Explanation */}
            <div className="flex items-center justify-center gap-4 text-[11px] text-slate-600 pt-0.5">
              <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-800">
                <span className="w-3 h-3 rounded-sm bg-emerald-600 ring-1 ring-emerald-800 inline-block" />
                {ui.primaryLegend} ({anatomy.primaryPercentage}%)
              </span>
              {anatomy.secondaryMuscles.length > 0 && (
                <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
                  <span className="w-3 h-3 rounded-sm bg-emerald-300 ring-1 ring-emerald-600 inline-block" />
                  {ui.secondaryLegend}
                </span>
              )}
            </div>
          </div>
        ) : (
          <div className="bg-slate-50 rounded-2xl p-4 ring-1 ring-slate-200 flex items-center gap-3.5">
            <CustomExerciseGenericIcon className="w-16 h-16 shrink-0" />
            <div className="flex flex-col gap-0.5">
              <span className="font-title text-sm font-bold text-slate-900">
                {ui.customExercise}
              </span>
              <p className="text-xs text-slate-600 leading-relaxed">{ui.customNoTargetNote}</p>
            </div>
          </div>
        )}

        {/* Comparative Muscle Target Breakdown with Percentages & Bars */}
        {anatomy && breakdown.length > 0 && (
          <div className="bg-slate-50 rounded-2xl p-3.5 ring-1 ring-slate-200 flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-emerald-600" />
                <h4 className="text-xs font-bold text-slate-900">{ui.targetBreakdown}</h4>
              </div>
              <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
                {ui.targetFocus}
              </span>
            </div>

            <div className="flex flex-col gap-2 pt-0.5">
              {breakdown.map((share) => {
                const label = translateMuscleLabel(lang, share.label);
                return (
                  <div key={share.label} className="flex flex-col gap-1">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span
                          className={`w-2 h-2 rounded-full shrink-0 ${
                            share.isPrimary ? 'bg-emerald-600' : 'bg-emerald-400'
                          }`}
                        />
                        <span className="font-semibold text-slate-900 truncate">{label}</span>
                        <span
                          className={`text-[10px] px-1.5 py-0.2 rounded-md font-semibold shrink-0 ${
                            share.isPrimary
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-slate-200/80 text-slate-600'
                          }`}
                        >
                          {share.isPrimary ? ui.primaryLegend : ui.secondaryLegend}
                        </span>
                      </div>
                      <span
                        className={`font-black text-xs tabular-nums shrink-0 ${
                          share.isPrimary ? 'text-emerald-700' : 'text-slate-700'
                        }`}
                      >
                        {share.percentage}%
                      </span>
                    </div>

                    {/* Proportional activation bar */}
                    <div className="w-full h-2 rounded-full bg-slate-200/80 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          share.isPrimary
                            ? 'bg-gradient-to-r from-emerald-600 to-emerald-500'
                            : 'bg-emerald-400'
                        }`}
                        style={{ width: `${share.percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Structured Exercise Metadata */}
        {anatomy ? (
          <div className="flex flex-col gap-2.5 text-xs">
            <div className="grid grid-cols-2 gap-2.5">
              <div className="bg-slate-50 rounded-xl p-3 ring-1 ring-slate-200/80">
                <span className="text-[11px] text-slate-500 block">{ui.primaryTarget}</span>
                <strong className="text-emerald-700 font-semibold mt-0.5 block">
                  {translateMuscleLabel(lang, anatomy.primaryTargetLabel)} ({anatomy.primaryPercentage}%)
                </strong>
              </div>
              <div className="bg-slate-50 rounded-xl p-3 ring-1 ring-slate-200/80">
                <span className="text-[11px] text-slate-500 block">{ui.primaryMuscleGroup}</span>
                <strong className="text-slate-900 font-semibold mt-0.5 block">
                  {translateMuscleLabel(lang, anatomy.primaryGroup)}
                </strong>
              </div>
            </div>

            {anatomy.secondaryMuscles.length > 0 && (
              <div className="bg-slate-50 rounded-xl p-3 ring-1 ring-slate-200/80">
                <span className="text-[11px] text-slate-500 block">{ui.secondaryMuscles}</span>
                <strong className="text-slate-900 font-semibold mt-0.5 block">
                  {anatomy.secondaryMuscles
                    .map((m) => `${translateMuscleLabel(lang, m.label)} (${m.percentage}%)`)
                    .join(' · ')}
                </strong>
              </div>
            )}

            {anatomy.equipment && (
              <div className="bg-slate-50 rounded-xl p-3 ring-1 ring-slate-200/80">
                <span className="text-[11px] text-slate-500 block">{ui.equipment}</span>
                <strong className="text-slate-900 font-semibold mt-0.5 block">
                  {translateEquipmentLabel(lang, anatomy.equipment)}
                </strong>
              </div>
            )}

            <div className="bg-slate-50 rounded-xl p-3 ring-1 ring-slate-200/80">
              <span className="text-[11px] text-slate-500 block mb-1">{ui.shortDescription}</span>
              <p className="text-xs text-slate-700 leading-relaxed">
                {buildLocalizedExerciseDescription(
                  lang,
                  anatomy.description,
                  anatomy.primaryTargetLabel,
                  anatomy.equipment
                )}
              </p>
            </div>
          </div>
        ) : (
          <div className="bg-slate-50 rounded-xl p-3 ring-1 ring-slate-200/80 text-xs">
            <span className="text-[11px] text-slate-500 block">{ui.primaryMuscleGroup}</span>
            <strong className="text-slate-900 font-semibold mt-0.5 block">
              {item.muscleGroup && item.muscleGroup !== 'General'
                ? translateMuscleLabel(lang, item.muscleGroup)
                : ui.optionalGroup}
            </strong>
          </div>
        )}

        {/* Footer Actions */}
        <div className="flex items-center gap-2 pt-1">
          {onAddToWorkout && (
            <button
              type="button"
              onClick={() => {
                onAddToWorkout(item);
                onClose();
              }}
              className="flex-1 h-10 rounded-xl bg-slate-900 text-white font-label text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-slate-800 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{ui.addExercise}</span>
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className={`h-10 px-4 rounded-xl font-label text-xs font-semibold transition-colors ${
              onAddToWorkout
                ? 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                : 'w-full bg-slate-900 text-white hover:bg-slate-800'
            }`}
          >
            {ui.close}
          </button>
        </div>
      </div>
    </div>
  );
};
