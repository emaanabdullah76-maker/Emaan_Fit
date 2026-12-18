import React, { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, getLocalDateString } from '../db/db';
import { useFeedback } from '../context/FeedbackContext';
import { useAppLanguage } from '../utils/useAppLanguage';
import { ChevronLeft, Trash2, Edit2, X, Check } from 'lucide-react';
import { syncLatestWeightToProfile } from '../utils/undoSnapshots';
import type { BodyWeightMeasurement, SubRouteType } from '../types/fitness';

interface BodyWeightPageProps {
  onNavigateSub: (sub: SubRouteType) => void;
}

export const BodyWeightPage: React.FC<BodyWeightPageProps> = ({ onNavigateSub }) => {
  const { runOperation, notifyError } = useFeedback();
  const { t, dir } = useAppLanguage();
  const weightsRaw = useLiveQuery(() => db.bodyWeightMeasurements.toArray());
  const profileList = useLiveQuery(() => db.userProfile.toArray());
  const userProfile = profileList?.[0];

  const weights = (weightsRaw || []).slice().sort((a, b) => {
    if (a.measurementDate !== b.measurementDate) {
      return a.measurementDate.localeCompare(b.measurementDate);
    }
    return (a.id || 0) - (b.id || 0);
  });

  const [weightInput, setWeightInput] = useState('');
  const [dateInput, setDateInput] = useState(() => getLocalDateString());
  const [notesInput, setNotesInput] = useState('');
  const [selectedPointIdx, setSelectedPointIdx] = useState<number | null>(null);
  const [isBusy, setIsBusy] = useState(false);

  // Edit measurement modal state
  const [editingItem, setEditingItem] = useState<BodyWeightMeasurement | null>(null);
  const [editWeight, setEditWeight] = useState('');
  const [editDate, setEditDate] = useState('');
  const [editNotes, setEditNotes] = useState('');

  const hasWeights = weights.length > 0;
  const latest = hasWeights ? weights[weights.length - 1].weightKg : null;
  const previous = weights.length > 1 ? weights[weights.length - 2].weightKg : null;
  const first = hasWeights ? weights[0].weightKg : null;
  const totalChange =
    latest !== null && first !== null && weights.length > 1
      ? Number((latest - first).toFixed(1))
      : null;

  const targetWeight = userProfile?.targetWeightKg;
  const diffToTarget =
    latest !== null && targetWeight !== undefined
      ? Number((latest - targetWeight).toFixed(1))
      : null;

  const handleAddWeight = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isBusy) return;
    const kg = Number(weightInput);
    if (!weightInput.trim() || Number.isNaN(kg) || kg <= 0 || kg > 400) {
      notifyError(t.bodyWeight.errInvalidWeight);
      return;
    }

    const normalizedKg = Number(kg.toFixed(1));
    setIsBusy(true);

    const res = await runOperation({
      pendingMessage: t.bodyWeight.pendingSaveWeight,
      successMessage: `${normalizedKg} ${t.common.kg} · ${t.common.success}`,
      errorMessage: t.bodyWeight.errSaveWeight,
      undoPendingMessage: t.bodyWeight.undoRemoveWeight,
      undoMessage: t.bodyWeight.weightUndone,
      execute: async () => {
        const id = Number(
          await db.bodyWeightMeasurements.add({
            measurementDate: dateInput || getLocalDateString(),
            weightKg: normalizedKg,
            notes: notesInput.trim() || undefined,
            createdAt: new Date().toISOString()
          })
        );
        await syncLatestWeightToProfile();
        return id;
      },
      onUndo: async (createdId) => {
        await db.bodyWeightMeasurements.delete(createdId);
        await syncLatestWeightToProfile();
      }
    });

    setIsBusy(false);
    if (res.ok) {
      setWeightInput('');
      setNotesInput('');
    }
  };

  const openEditModal = (item: BodyWeightMeasurement) => {
    setEditingItem(item);
    setEditWeight(String(item.weightKg));
    setEditDate(item.measurementDate);
    setEditNotes(item.notes || '');
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem?.id || isBusy) return;
    const kg = Number(editWeight);
    if (Number.isNaN(kg) || kg <= 0 || kg > 400) {
      notifyError(t.bodyWeight.errInvalidWeight);
      return;
    }

    const prevItem = { ...editingItem };
    const normalizedKg = Number(kg.toFixed(1));
    setIsBusy(true);

    const res = await runOperation({
      pendingMessage: t.bodyWeight.pendingUpdateWeight,
      successMessage: t.bodyWeight.successUpdateWeight,
      errorMessage: t.bodyWeight.errUpdateWeight,
      undoPendingMessage: t.bodyWeight.undoRestoreWeight,
      undoMessage: t.bodyWeight.editUndone,
      execute: async () => {
        await db.bodyWeightMeasurements.update(prevItem.id!, {
          weightKg: normalizedKg,
          measurementDate: editDate || prevItem.measurementDate,
          notes: editNotes.trim() || undefined
        });
        await syncLatestWeightToProfile();
      },
      onUndo: async () => {
        await db.bodyWeightMeasurements.put(prevItem);
        await syncLatestWeightToProfile();
      }
    });

    setIsBusy(false);
    if (res.ok) {
      setEditingItem(null);
    }
  };

  const handleDeleteWeight = async (item: BodyWeightMeasurement) => {
    if (!item.id || isBusy) return;
    const snapshot = { ...item };
    setIsBusy(true);

    await runOperation({
      pendingMessage: t.bodyWeight.pendingDeleteWeight,
      successMessage: t.bodyWeight.successDeleteWeight,
      errorMessage: t.bodyWeight.errDeleteWeight,
      undoPendingMessage: t.bodyWeight.undoRestoreWeight,
      undoMessage: t.bodyWeight.weightRestored,
      execute: async () => {
        await db.bodyWeightMeasurements.delete(snapshot.id!);
        await syncLatestWeightToProfile();
      },
      onUndo: async () => {
        await db.bodyWeightMeasurements.put(snapshot);
        await syncLatestWeightToProfile();
      }
    });

    setIsBusy(false);
  };

  // Line Chart Geometry (SVG viewBox 320 x 140)
  const chartValues = weights.map((w) => w.weightKg);
  if (targetWeight !== undefined) chartValues.push(targetWeight);
  const rawMin = chartValues.length > 0 ? Math.min(...chartValues) : 50;
  const rawMax = chartValues.length > 0 ? Math.max(...chartValues) : 80;
  const pad = Math.max(1.5, (rawMax - rawMin) * 0.15);
  const minVal = rawMin - pad;
  const maxVal = rawMax + pad;
  const svgW = 320;
  const svgH = 140;
  const padL = 34;
  const padR = 12;
  const padT = 14;
  const padB = 22;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const getX = (idx: number, count: number) => {
    if (count <= 1) return padL + plotW / 2;
    return padL + (idx / (count - 1)) * plotW;
  };
  const getY = (val: number) => {
    const ratio = (val - minVal) / (maxVal - minVal || 1);
    return padT + plotH - ratio * plotH;
  };

  const polylinePoints = weights
    .map((w, idx) => `${getX(idx, weights.length).toFixed(1)},${getY(w.weightKg).toFixed(1)}`)
    .join(' ');

  const activePoint =
    selectedPointIdx !== null && weights[selectedPointIdx]
      ? weights[selectedPointIdx]
      : weights[weights.length - 1];

  return (
    <main dir={dir} className="flex-1 px-4 pt-4 pb-24 flex flex-col gap-4 max-w-md mx-auto w-full">
      {/* Header */}
      <header className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-3">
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
            {t.bodyWeight.title}
          </h1>
        </div>
        <span className="font-label text-xs font-semibold text-slate-500">{t.common.kg}</span>
      </header>

      {/* 3-Stat Row */}
      <section className="grid grid-cols-3 gap-2">
        <article className="bg-white rounded-2xl p-3.5 ring-1 ring-slate-200 flex flex-col shadow-[0_1px_6px_rgba(0,0,0,0.03)]">
          <span className="font-label text-xs text-slate-500">{t.bodyWeight.latest}</span>
          <span className="font-title text-base font-bold text-slate-900 tabular-nums">
            {latest !== null ? `${latest} ${t.common.kg}` : '--'}
          </span>
        </article>
        <article className="bg-white rounded-2xl p-3.5 ring-1 ring-slate-200 flex flex-col shadow-[0_1px_6px_rgba(0,0,0,0.03)]">
          <span className="font-label text-xs text-slate-500">{t.bodyWeight.previous}</span>
          <span className="font-title text-base font-bold text-slate-900 tabular-nums">
            {previous !== null ? `${previous} ${t.common.kg}` : '--'}
          </span>
        </article>
        <article className="bg-white rounded-2xl p-3.5 ring-1 ring-slate-200 flex flex-col shadow-[0_1px_6px_rgba(0,0,0,0.03)]">
          <span className="font-label text-xs text-slate-500">{t.bodyWeight.totalChangeLabel}</span>
          <span
            className={`font-title text-base font-bold tabular-nums ${
              totalChange === null
                ? 'text-slate-400'
                : totalChange <= 0
                ? 'text-emerald-700'
                : 'text-orange-600'
            }`}
          >
            {totalChange === null
              ? '--'
              : `${totalChange > 0 ? `+${totalChange}` : totalChange} ${t.common.kg}`}
          </span>
        </article>
      </section>

      {/* Target Weight Banner */}
      <section className="bg-white rounded-2xl px-4 py-3 ring-1 ring-slate-200 flex items-center justify-between gap-2">
        <div className="flex flex-col">
          <span className="font-label text-xs text-slate-500">{t.bodyWeight.targetWeight}</span>
          {targetWeight !== undefined ? (
            <span className="font-title text-sm font-bold text-slate-900 tabular-nums">
              {targetWeight} {t.common.kg}
              {diffToTarget !== null && (
                <span className="font-normal text-xs text-slate-500 ms-1.5">
                  (
                  {diffToTarget === 0
                    ? t.bodyWeight.targetReached
                    : diffToTarget > 0
                    ? `${diffToTarget} ${t.common.kg} ${t.bodyWeight.aboveTarget}`
                    : `${Math.abs(diffToTarget)} ${t.common.kg} ${t.bodyWeight.belowTarget}`}
                  )
                </span>
              )}
            </span>
          ) : (
            <span className="text-xs text-slate-500">{t.bodyWeight.noTargetSet}</span>
          )}
        </div>
        <button
          type="button"
          onClick={() => onNavigateSub('profile')}
          className="h-8 px-3 rounded-xl bg-slate-100 text-slate-800 text-xs font-semibold hover:bg-slate-200 shrink-0"
        >
          {targetWeight !== undefined ? t.bodyWeight.editGoal : t.bodyWeight.setTarget}
        </button>
      </section>

      {/* Progress Line Chart */}
      <section className="bg-white rounded-2xl p-4 shadow-[0_2px_10px_rgba(0,0,0,0.04)] ring-1 ring-slate-200 flex flex-col gap-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-title text-base font-bold text-slate-900">
            {t.bodyWeight.chartTitle}
          </span>
          {activePoint && (
            <span className="font-mono text-xs text-emerald-700 font-semibold tabular-nums">
              {activePoint.measurementDate}: {activePoint.weightKg} {t.common.kg}
            </span>
          )}
        </div>

        {!hasWeights ? (
          <div className="h-32 flex items-center justify-center text-xs text-slate-400 text-center">
            {t.bodyWeight.noChartDataYet}
          </div>
        ) : (
          <div className="w-full overflow-hidden" dir="ltr">
            <svg
              viewBox={`0 0 ${svgW} ${svgH}`}
              className="w-full h-36 select-none"
              role="img"
              aria-label={t.bodyWeight.chartTitle}
            >
              {[0, 0.5, 1].map((tick, i) => {
                const val = minVal + (maxVal - minVal) * (1 - tick);
                const y = padT + plotH * tick;
                return (
                  <g key={i}>
                    <line
                      x1={padL}
                      y1={y}
                      x2={svgW - padR}
                      y2={y}
                      stroke="#E2E8F0"
                      strokeWidth="1"
                    />
                    <text x={padL - 5} y={y + 3} textAnchor="end" fontSize="9" fill="#64748B">
                      {val.toFixed(0)}
                    </text>
                  </g>
                );
              })}

              {targetWeight !== undefined && (
                <g>
                  <line
                    x1={padL}
                    y1={getY(targetWeight)}
                    x2={svgW - padR}
                    y2={getY(targetWeight)}
                    stroke="#F97316"
                    strokeWidth="1.2"
                    strokeDasharray="4 3"
                  />
                  <text
                    x={svgW - padR}
                    y={getY(targetWeight) - 4}
                    textAnchor="end"
                    fontSize="8.5"
                    fill="#EA580C"
                  >
                    {t.dashboard.targetWeight} {targetWeight}
                    {t.common.kg}
                  </text>
                </g>
              )}

              {weights.length > 1 && (
                <polyline
                  fill="none"
                  stroke="#059669"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={polylinePoints}
                />
              )}

              {weights.map((w, idx) => {
                const cx = getX(idx, weights.length);
                const cy = getY(w.weightKg);
                const isSelected =
                  selectedPointIdx !== null
                    ? selectedPointIdx === idx
                    : idx === weights.length - 1;
                return (
                  <g
                    key={w.id || idx}
                    onClick={() => setSelectedPointIdx(idx)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isSelected ? 5 : 3.5}
                      fill={isSelected ? '#0F172A' : '#059669'}
                      stroke="#FFFFFF"
                      strokeWidth="1.5"
                    />
                  </g>
                );
              })}

              <text x={padL} y={svgH - 4} fontSize="9" fill="#64748B" textAnchor="start">
                {weights[0].measurementDate.slice(5)}
              </text>
              {weights.length > 1 && (
                <text
                  x={svgW - padR}
                  y={svgH - 4}
                  fontSize="9"
                  fill="#64748B"
                  textAnchor="end"
                >
                  {weights[weights.length - 1].measurementDate.slice(5)}
                </text>
              )}
            </svg>
          </div>
        )}
      </section>

      {/* Add Measurement Form */}
      <section className="bg-white rounded-2xl p-4 ring-1 ring-slate-200 flex flex-col gap-3">
        <span className="font-title text-base font-bold text-slate-900">
          {t.bodyWeight.addMeasurement}
        </span>
        <form onSubmit={handleAddWeight} className="flex flex-col gap-2.5">
          <div className="grid grid-cols-2 gap-2">
            <label className="flex flex-col gap-1">
              <span className="text-xs font-label text-slate-500">
                {t.bodyWeight.weightKgLabel}
              </span>
              <input
                type="number"
                step="0.1"
                min={1}
                placeholder={t.bodyWeight.weightPlaceholder}
                value={weightInput}
                onChange={(e) => setWeightInput(e.target.value)}
                required
                className="w-full h-9 rounded-xl bg-slate-50 border-0 ring-1 ring-slate-200 px-3 text-sm tabular-nums focus:ring-2 focus:ring-emerald-600"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-xs font-label text-slate-500">{t.bodyWeight.dateLabel}</span>
              <input
                type="date"
                value={dateInput}
                onChange={(e) => setDateInput(e.target.value)}
                required
                className="w-full h-9 rounded-xl bg-slate-50 border-0 ring-1 ring-slate-200 px-2.5 text-xs"
              />
            </label>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder={t.bodyWeight.notesPlaceholder}
              value={notesInput}
              onChange={(e) => setNotesInput(e.target.value)}
              className="flex-1 h-9 rounded-xl bg-slate-50 border-0 ring-1 ring-slate-200 px-3 text-xs"
            />
            <button
              type="submit"
              disabled={isBusy}
              className="h-9 px-4 rounded-xl bg-slate-900 text-white font-label text-xs font-semibold shrink-0 hover:bg-slate-800 transition-colors disabled:opacity-50"
            >
              {isBusy ? t.common.saving : t.bodyWeight.saveMeasurement}
            </button>
          </div>
        </form>
      </section>

      {/* History List */}
      <section className="bg-white rounded-2xl p-4 ring-1 ring-slate-200 divide-y divide-slate-100">
        <h2 className="font-title text-base font-bold text-slate-900 pb-2">
          {t.bodyWeight.historyTitle} ({weights.length})
        </h2>
        {!hasWeights ? (
          <div className="py-4 text-center text-xs text-slate-400">
            {t.bodyWeight.noMeasurementsYet}
          </div>
        ) : (
          weights
            .slice()
            .reverse()
            .map((w) => (
              <div key={w.id} className="py-3 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-baseline gap-2">
                    <span className="font-title text-base font-bold text-slate-900 tabular-nums">
                      {w.weightKg} {t.common.kg}
                    </span>
                    <span className="font-label text-xs text-slate-500 tabular-nums">
                      {w.measurementDate}
                    </span>
                  </div>
                  {w.notes && <p className="text-xs text-slate-500 truncate mt-0.5">{w.notes}</p>}
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => openEditModal(w)}
                    aria-label={t.bodyWeight.editMeasurement}
                    className="p-2 text-slate-400 hover:text-slate-800 rounded-lg"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => handleDeleteWeight(w)}
                    aria-label={t.bodyWeight.deleteMeasurement}
                    className="p-2 text-slate-400 hover:text-red-600 rounded-lg disabled:opacity-30"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
        )}
      </section>

      {/* Edit Measurement Modal */}
      {editingItem && (
        <div
          dir={dir}
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-3xl max-w-sm w-full p-5 flex flex-col gap-3 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <h3 className="font-title text-base font-bold text-slate-900">
                {t.bodyWeight.editMeasurement}
              </h3>
              <button
                type="button"
                aria-label={t.common.close}
                onClick={() => setEditingItem(null)}
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSaveEdit} className="flex flex-col gap-3">
              <div className="grid grid-cols-2 gap-2">
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-label text-slate-500">
                    {t.bodyWeight.weightKgLabel}
                  </span>
                  <input
                    type="number"
                    step="0.1"
                    min={1}
                    value={editWeight}
                    onChange={(e) => setEditWeight(e.target.value)}
                    required
                    className="h-9 rounded-xl bg-slate-50 px-3 text-sm ring-1 ring-slate-200 tabular-nums"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-label text-slate-500">
                    {t.bodyWeight.dateLabel}
                  </span>
                  <input
                    type="date"
                    value={editDate}
                    onChange={(e) => setEditDate(e.target.value)}
                    required
                    className="h-9 rounded-xl bg-slate-50 px-2.5 text-xs ring-1 ring-slate-200"
                  />
                </label>
              </div>
              <label className="flex flex-col gap-1">
                <span className="text-xs font-label text-slate-500">
                  {t.bodyWeight.notesLabel}
                </span>
                <input
                  type="text"
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                  className="h-9 rounded-xl bg-slate-50 px-3 text-xs ring-1 ring-slate-200"
                />
              </label>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="h-9 rounded-xl bg-slate-100 text-slate-700 font-semibold text-xs"
                >
                  {t.common.cancel}
                </button>
                <button
                  type="submit"
                  disabled={isBusy}
                  className="h-9 rounded-xl bg-emerald-600 text-white font-semibold text-xs inline-flex items-center justify-center gap-1 hover:bg-emerald-700 disabled:opacity-50"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>{isBusy ? t.common.saving : t.common.save}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
};
