import React, { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/db';
import { useFeedback } from '../context/FeedbackContext';
import { MUSCLE_GROUP_OPTIONS } from './WorkoutPrepWizard';
import { ExerciseTargetThumbnail } from './MuscleAnatomyIllustration';
import { ExerciseDetailModal } from './ExerciseDetailModal';
import { resolveBuiltInExerciseAnatomy } from '../data/exerciseAnatomy';
import { translateAnatomyUi, translateMuscleLabel } from '../data/exerciseAnatomyTranslations';
import { useAppLanguage } from '../utils/useAppLanguage';
import { Check, Edit2, Info, Plus, Search, Trash2, X } from 'lucide-react';
import type { ExerciseLibraryItem } from '../types/fitness';

interface ExerciseLibraryModalProps {
  onClose: () => void;
}

export const ExerciseLibraryModal: React.FC<ExerciseLibraryModalProps> = ({ onClose }) => {
  const { runOperation } = useFeedback();
  const { lang, dir, t } = useAppLanguage();
  const ui = translateAnatomyUi(lang);

  const library = useLiveQuery(async () => {
    const all = await db.exerciseLibrary.toArray();
    return all.sort((a, b) => a.name.localeCompare(b.name));
  });

  const [search, setSearch] = useState('');
  const [groupFilter, setGroupFilter] = useState<string>('All');
  const [newName, setNewName] = useState('');
  const [newGroup, setNewGroup] = useState('General');
  const [formError, setFormError] = useState<string | null>(null);
  const [isBusy, setIsBusy] = useState(false);

  // Selected item for Exercise Details view
  const [detailItem, setDetailItem] = useState<ExerciseLibraryItem | null>(null);

  // Edit existing library exercise
  const [editingItem, setEditingItem] = useState<ExerciseLibraryItem | null>(null);
  const [editName, setEditName] = useState('');
  const [editGroup, setEditGroup] = useState('Chest');

  const filtered = (library || []).filter((item) => {
    const matchGroup = groupFilter === 'All' || item.muscleGroup === groupFilter;
    const anatomy = resolveBuiltInExerciseAnatomy(item.name, item.isCustom);
    const targetText = anatomy
      ? `${anatomy.primaryTargetLabel} ${translateMuscleLabel(lang, anatomy.primaryTargetLabel)}`
      : '';
    const q = search.trim().toLowerCase();
    const matchSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.muscleGroup.toLowerCase().includes(q) ||
      targetText.toLowerCase().includes(q);
    return matchGroup && matchSearch;
  });

  const handleAddExercise = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isBusy) return;
    const trimmed = newName.trim();
    if (!trimmed) {
      setFormError(t.prep.errCustomNameRequired);
      return;
    }

    const exists = (library || []).some(
      (item) =>
        item.name.trim().toLowerCase() === trimmed.toLowerCase() &&
        item.muscleGroup === newGroup
    );
    if (exists) {
      setFormError(t.prep.errAlreadyExists);
      return;
    }

    setFormError(null);
    setIsBusy(true);

    const res = await runOperation({
      pendingMessage: t.prep.pendingAddCustom,
      successMessage: `${t.prep.successAdded} "${trimmed}"`,
      errorMessage: t.prep.errCreateCustom,
      undoPendingMessage: t.prep.undoRemoveCustom,
      undoMessage: t.prep.undoCustomDone,
      execute: async () => {
        const id = await db.exerciseLibrary.add({
          name: trimmed,
          muscleGroup: newGroup,
          isCustom: true,
          createdAt: new Date().toISOString()
        });
        return Number(id);
      },
      onUndo: async (createdId) => {
        await db.exerciseLibrary.delete(createdId);
      }
    });

    setIsBusy(false);
    if (res.ok) {
      setNewName('');
    }
  };

  const startEdit = (item: ExerciseLibraryItem) => {
    setEditingItem(item);
    setEditName(item.name);
    setEditGroup(item.muscleGroup || 'General');
    setFormError(null);
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isBusy || !editingItem?.id) return;
    const trimmed = editName.trim();
    if (!trimmed) {
      setFormError(t.prep.errExerciseNameEmpty);
      return;
    }

    const duplicate = (library || []).some(
      (item) =>
        item.id !== editingItem.id &&
        item.name.trim().toLowerCase() === trimmed.toLowerCase() &&
        item.muscleGroup === editGroup
    );
    if (duplicate) {
      setFormError(t.libraryModal.errDuplicateName);
      return;
    }

    const prevItem = { ...editingItem };
    setFormError(null);
    setIsBusy(true);

    const res = await runOperation({
      pendingMessage: t.prep.pendingUpdateEx,
      successMessage: `${t.prep.successUpdatedEx} "${trimmed}"`,
      errorMessage: t.prep.errUpdateEx,
      undoPendingMessage: t.prep.undoRestoreEx,
      undoMessage: t.prep.undoEditDone,
      execute: async () => {
        await db.exerciseLibrary.update(prevItem.id!, {
          name: trimmed,
          muscleGroup: editGroup
        });
      },
      onUndo: async () => {
        await db.exerciseLibrary.put(prevItem);
      }
    });

    setIsBusy(false);
    if (res.ok) {
      setEditingItem(null);
    }
  };

  const handleDeleteExercise = async (item: ExerciseLibraryItem) => {
    if (isBusy || !item.id) return;
    const snapshot = { ...item };
    setIsBusy(true);

    await runOperation({
      pendingMessage: t.libraryModal.pendingDelete,
      successMessage: `${t.libraryModal.successDeleted}: "${item.name}"`,
      errorMessage: t.libraryModal.errDeleteFailed,
      undoPendingMessage: t.libraryModal.undoRestoring,
      undoMessage: `${t.libraryModal.undoRestored}: "${item.name}"`,
      execute: async () => {
        await db.exerciseLibrary.delete(snapshot.id!);
      },
      onUndo: async () => {
        await db.exerciseLibrary.put(snapshot);
      }
    });

    setIsBusy(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4">
      <div
        dir={dir}
        className="bg-white rounded-3xl max-w-md w-full p-5 flex flex-col gap-3.5 max-h-[88vh] overflow-hidden shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
          <div>
            <h3 className="font-headline text-lg font-bold text-slate-900">{t.workouts.exerciseLibrary}</h3>
            <p className="text-xs text-slate-500">
              {ui.shortDescription}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.common.close}
            className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {formError && (
          <div className="bg-red-50 text-red-700 text-xs rounded-xl px-3 py-2 ring-1 ring-red-200">
            {formError}
          </div>
        )}

        {/* Add New Custom Exercise Form */}
        <form
          onSubmit={handleAddExercise}
          className="bg-slate-50 rounded-2xl p-3 ring-1 ring-slate-200 flex flex-col gap-2"
        >
          <span className="font-label text-xs font-semibold text-slate-700">
            {t.prep.addCustomExercise}
          </span>
          <input
            type="text"
            placeholder={t.prep.customExerciseName}
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            className="h-9 rounded-xl bg-white px-3 text-xs ring-1 ring-slate-200"
          />
          <div className="grid grid-cols-[1fr_auto] gap-2">
            <select
              aria-label={t.prep.customMuscleGroup}
              value={newGroup}
              onChange={(e) => setNewGroup(e.target.value)}
              className="h-9 rounded-xl bg-white px-2.5 text-xs ring-1 ring-slate-200"
            >
              <option value="General">{ui.optionalGroup}</option>
              {MUSCLE_GROUP_OPTIONS.map((mg) => (
                <option key={mg} value={mg}>
                  {translateMuscleLabel(lang, mg)}
                </option>
              ))}
            </select>
            <button
              type="submit"
              disabled={isBusy}
              className="h-9 px-3.5 rounded-xl bg-slate-900 text-white text-xs font-semibold inline-flex items-center gap-1 hover:bg-slate-800 disabled:opacity-50"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{t.common.add}</span>
            </button>
          </div>
        </form>

        {/* Search & Filter */}
        <div className="grid grid-cols-[1fr_124px] gap-2">
          <div className="relative">
            <Search className={`w-4 h-4 text-slate-400 absolute ${dir === 'rtl' ? 'right-3' : 'left-3'} top-2.5`} />
            <input
              type="search"
              placeholder={t.prep.searchExercisePlaceholder}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={`h-9 w-full rounded-xl bg-slate-50 ${dir === 'rtl' ? 'pr-9 pl-3' : 'pl-9 pr-3'} text-xs ring-1 ring-slate-200`}
            />
          </div>
          <select
            aria-label={t.workouts.allMuscleGroups}
            value={groupFilter}
            onChange={(e) => setGroupFilter(e.target.value)}
            className="h-9 rounded-xl bg-slate-50 px-2 text-xs ring-1 ring-slate-200"
          >
            <option value="All">{t.workouts.allMuscleGroups}</option>
            {MUSCLE_GROUP_OPTIONS.map((mg) => (
              <option key={mg} value={mg}>
                {translateMuscleLabel(lang, mg)}
              </option>
            ))}
            <option value="General">{translateMuscleLabel(lang, 'General')}</option>
          </select>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto flex flex-col gap-1.5 pr-0.5">
          {filtered.length === 0 ? (
            <p className="text-xs text-slate-500 text-center py-6">{t.workouts.noWorkoutsFound}</p>
          ) : (
            filtered.map((item) => {
              const isEditing = editingItem?.id === item.id;
              const anatomy = resolveBuiltInExerciseAnatomy(item.name, item.isCustom);

              return (
                <div
                  key={item.id}
                  className="bg-slate-50 rounded-xl p-2.5 ring-1 ring-slate-200 flex flex-col gap-2"
                >
                  {isEditing ? (
                    <form onSubmit={handleSaveEdit} className="flex flex-col gap-2">
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="h-8 rounded-lg bg-white px-2.5 text-xs ring-1 ring-slate-200 font-semibold"
                        autoFocus
                      />
                      <div className="flex items-center gap-1.5">
                        <select
                          value={editGroup}
                          onChange={(e) => setEditGroup(e.target.value)}
                          className="h-8 flex-1 rounded-lg bg-white px-2 text-xs ring-1 ring-slate-200"
                        >
                          {item.isCustom && (
                            <option value="General">{ui.optionalGroup}</option>
                          )}
                          {MUSCLE_GROUP_OPTIONS.map((mg) => (
                            <option key={mg} value={mg}>
                              {translateMuscleLabel(lang, mg)}
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          onClick={() => setEditingItem(null)}
                          className="h-8 px-2.5 rounded-lg bg-white ring-1 ring-slate-200 text-xs font-semibold text-slate-600"
                        >
                          {t.common.cancel}
                        </button>
                        <button
                          type="submit"
                          disabled={isBusy}
                          className="h-8 px-2.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold inline-flex items-center gap-1"
                        >
                          <Check className="w-3.5 h-3.5" /> {t.common.save}
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div
                      onClick={() => setDetailItem(item)}
                      className="flex items-center justify-between gap-2.5 cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5 min-w-0 flex-1">
                        <ExerciseTargetThumbnail
                          exerciseName={item.name}
                          isCustom={item.isCustom}
                          size="sm"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="font-label text-xs font-semibold text-slate-900 truncate">
                            {item.name}
                          </div>
                          {anatomy ? (
                            <div className="flex items-center gap-1.5 text-[11px] font-medium truncate">
                              <span className="font-extrabold text-emerald-800 bg-emerald-100/90 px-1 py-0.2 rounded text-[10px] tabular-nums">
                                {anatomy.primaryPercentage}%
                              </span>
                              <span className="text-emerald-700 truncate">
                                {translateMuscleLabel(lang, anatomy.primaryTargetLabel)}
                              </span>
                              {anatomy.secondaryMuscles.length > 0 && (
                                <span className="text-slate-400 text-[10px] truncate">
                                  · {anatomy.secondaryMuscles[0].percentage}%{' '}
                                  {translateMuscleLabel(lang, anatomy.secondaryMuscles[0].label)}
                                </span>
                              )}
                            </div>
                          ) : (
                            <div className="text-[11px] text-slate-500 truncate">
                              {item.muscleGroup && item.muscleGroup !== 'General'
                                ? `${translateMuscleLabel(lang, item.muscleGroup)} · `
                                : ''}
                              {ui.customExercise}
                            </div>
                          )}
                        </div>
                      </div>
                      <div
                        className="flex items-center gap-0.5 shrink-0"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          onClick={() => setDetailItem(item)}
                          aria-label={`${ui.viewDetails}: ${item.name}`}
                          className="p-1.5 text-slate-400 hover:text-emerald-700 rounded-lg hover:bg-white"
                        >
                          <Info className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => startEdit(item)}
                          aria-label={`${t.common.edit}: ${item.name}`}
                          className="p-1.5 text-slate-400 hover:text-slate-800 rounded-lg hover:bg-white"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteExercise(item)}
                          aria-label={`${t.common.delete}: ${item.name}`}
                          className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg hover:bg-white"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>

      {detailItem && (
        <ExerciseDetailModal item={detailItem} onClose={() => setDetailItem(null)} />
      )}
    </div>
  );
};
