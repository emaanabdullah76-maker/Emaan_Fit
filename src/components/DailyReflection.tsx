import React, { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { Check, ChevronDown, ChevronUp, Edit2, Trash2 } from 'lucide-react';
import { db, getLocalDateString } from '../db/db';
import { useFeedback } from '../context/FeedbackContext';
import { useAppLanguage } from '../utils/useAppLanguage';
import type { DailyReflection as DailyReflectionType } from '../types/fitness';

export const DailyReflection: React.FC = () => {
  const { t, dir } = useAppLanguage();
  const { runOperation } = useFeedback();
  const todayStr = getLocalDateString();
  const reflections = useLiveQuery(async () => {
    const all = await db.dailyReflections.toArray();
    return all.sort((a, b) => b.reflectionDate.localeCompare(a.reflectionDate));
  });

  const todayReflection = reflections?.find((r) => r.reflectionDate === todayStr);
  const pastReflections = reflections?.filter((r) => r.reflectionDate !== todayStr) || [];

  const [draftText, setDraftText] = useState('');
  const [isEditingToday, setIsEditingToday] = useState(false);
  const [showPast, setShowPast] = useState(false);
  const [editingPastId, setEditingPastId] = useState<number | null>(null);
  const [editingPastText, setEditingPastText] = useState('');
  const [isBusy, setIsBusy] = useState(false);

  const handleSaveToday = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draftText.trim();
    if (!cleaned || isBusy) return;
    setIsBusy(true);

    const previous = todayReflection ? { ...todayReflection } : null;
    try {
      const res = await runOperation({
        pendingMessage: t.common.loading,
        successMessage: t.dashboard.reflectionSaved,
        errorMessage: t.common.error,
        undoPendingMessage: t.common.loading,
        undoMessage: t.common.undo,
        execute: async () => {
          const nowIso = new Date().toISOString();
          if (previous?.id) {
            await db.dailyReflections.update(previous.id, {
              gratitudeText: cleaned,
              updatedAt: nowIso
            });
            return { createdId: null as number | null };
          } else {
            const id = await db.dailyReflections.add({
              reflectionDate: todayStr,
              gratitudeText: cleaned,
              createdAt: nowIso,
              updatedAt: nowIso
            });
            return { createdId: Number(id) };
          }
        },
        onUndo: async ({ createdId }) => {
          if (previous) {
            await db.dailyReflections.put(previous);
          } else if (createdId) {
            await db.dailyReflections.delete(createdId);
          }
        }
      });

      if (res.ok) {
        setIsEditingToday(false);
        setDraftText('');
      }
    } finally {
      setIsBusy(false);
    }
  };

  const handleDeleteReflection = async (item: DailyReflectionType) => {
    if (!item.id || isBusy) return;
    setIsBusy(true);
    const snapshot = { ...item };

    try {
      const res = await runOperation({
        pendingMessage: t.common.loading,
        successMessage: t.common.delete,
        errorMessage: t.common.error,
        undoPendingMessage: t.common.loading,
        undoMessage: t.common.undo,
        execute: async () => {
          await db.dailyReflections.delete(snapshot.id!);
        },
        onUndo: async () => {
          await db.dailyReflections.put(snapshot);
        }
      });

      if (res.ok && snapshot.reflectionDate === todayStr) {
        setIsEditingToday(false);
        setDraftText('');
      }
    } finally {
      setIsBusy(false);
    }
  };

  const handleSavePastEdit = async (item: DailyReflectionType) => {
    if (!item.id || isBusy) return;
    const cleaned = editingPastText.trim();
    if (!cleaned) return;
    setIsBusy(true);
    const snapshot = { ...item };

    try {
      const res = await runOperation({
        pendingMessage: t.common.loading,
        successMessage: t.common.success,
        errorMessage: t.common.error,
        undoPendingMessage: t.common.loading,
        undoMessage: t.common.undo,
        execute: async () => {
          await db.dailyReflections.update(snapshot.id!, {
            gratitudeText: cleaned,
            updatedAt: new Date().toISOString()
          });
        },
        onUndo: async () => {
          await db.dailyReflections.put(snapshot);
        }
      });

      if (res.ok) {
        setEditingPastId(null);
        setEditingPastText('');
      }
    } finally {
      setIsBusy(false);
    }
  };

  return (
    <section
      dir={dir}
      aria-label={t.dashboard.dailyReflection}
      className="bg-white rounded-2xl p-4 shadow-[0_2px_10px_rgba(0,0,0,0.04)] ring-1 ring-slate-200 flex flex-col gap-3"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex flex-col">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="font-semibold text-slate-700">{t.dashboard.dailyReflection}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{todayStr}</span>
          </div>
          <h3 className="font-title text-sm font-bold text-slate-900 mt-0.5">
            {t.dashboard.reflectionPrompt}
          </h3>
        </div>

        {todayReflection && !isEditingToday && (
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
            <Check className="w-3.5 h-3.5" />
            <span>{t.common.done}</span>
          </span>
        )}
      </div>

      {/* Today's Reflection: View vs Create/Edit */}
      {todayReflection && !isEditingToday ? (
        <div className="flex flex-col gap-2.5">
          <p className="font-body text-sm text-slate-700 leading-relaxed bg-slate-50 rounded-xl px-3 py-2.5">
            {todayReflection.gratitudeText}
          </p>
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              disabled={isBusy}
              onClick={() => {
                setDraftText(todayReflection.gratitudeText);
                setIsEditingToday(true);
              }}
              className="h-9 px-3 rounded-xl bg-slate-100 text-slate-800 font-label text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-slate-200 transition-colors disabled:opacity-50"
            >
              <Edit2 className="w-3.5 h-3.5" />
              <span>{t.common.edit}</span>
            </button>
            <button
              type="button"
              disabled={isBusy}
              onClick={() => handleDeleteReflection(todayReflection)}
              className="h-9 px-3 rounded-xl bg-red-50 text-red-700 font-label text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-red-100 transition-colors disabled:opacity-50"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{t.common.delete}</span>
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSaveToday} className="flex flex-col gap-2.5">
          <textarea
            rows={2}
            value={draftText}
            onChange={(e) => setDraftText(e.target.value)}
            placeholder={t.dashboard.reflectionPlaceholder}
            className="w-full rounded-xl bg-slate-50 px-3 py-2 text-sm text-slate-900 ring-1 ring-slate-200 focus:ring-2 focus:ring-emerald-600 focus:outline-none resize-none"
          />
          <div className="flex items-center gap-2">
            {isEditingToday && (
              <button
                type="button"
                onClick={() => {
                  setIsEditingToday(false);
                  setDraftText('');
                }}
                className="h-9 px-4 rounded-xl bg-slate-100 text-slate-700 font-label text-xs font-semibold"
              >
                {t.common.cancel}
              </button>
            )}
            <button
              type="submit"
              disabled={!draftText.trim() || isBusy}
              className="flex-1 h-9 px-4 rounded-xl bg-slate-900 text-white font-label text-xs font-semibold hover:bg-slate-800 transition-colors disabled:opacity-40"
            >
              {isBusy ? t.common.loading : t.dashboard.saveReflection}
            </button>
          </div>
        </form>
      )}

      {/* Previous Reflections Drawer */}
      {pastReflections.length > 0 && (
        <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => setShowPast((v) => !v)}
            className="flex items-center justify-between text-xs font-label font-semibold text-slate-600 hover:text-slate-900 py-1"
          >
            <span>{t.dashboard.dailyReflection} ({pastReflections.length})</span>
            {showPast ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {showPast && (
            <div className="flex flex-col gap-2 max-h-56 overflow-y-auto pr-0.5">
              {pastReflections.map((item) => (
                <div
                  key={item.id}
                  className="bg-slate-50 rounded-xl p-2.5 flex flex-col gap-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                      {item.reflectionDate}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => {
                          setEditingPastId(item.id || null);
                          setEditingPastText(item.gratitudeText);
                        }}
                        aria-label={t.common.edit}
                        className="p-1 text-slate-400 hover:text-slate-800 disabled:opacity-50"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleDeleteReflection(item)}
                        aria-label={t.common.delete}
                        className="p-1 text-slate-400 hover:text-red-600 disabled:opacity-50"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {editingPastId === item.id ? (
                    <div className="flex flex-col gap-1.5">
                      <textarea
                        rows={2}
                        value={editingPastText}
                        onChange={(e) => setEditingPastText(e.target.value)}
                        className="w-full rounded-lg bg-white px-2.5 py-1.5 text-xs ring-1 ring-slate-200 resize-none"
                      />
                      <div className="flex justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => setEditingPastId(null)}
                          className="h-7 px-2.5 rounded-lg bg-white ring-1 ring-slate-200 text-xs font-semibold text-slate-600"
                        >
                          {t.common.cancel}
                        </button>
                        <button
                          type="button"
                          disabled={isBusy || !editingPastText.trim()}
                          onClick={() => handleSavePastEdit(item)}
                          className="h-7 px-2.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold disabled:opacity-50"
                        >
                          {t.common.save}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs text-slate-700 leading-relaxed">{item.gratitudeText}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
};
