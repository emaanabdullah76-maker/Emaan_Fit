import { db, getLocalDateString } from '../db/db';

export async function buildBackupData() {
  const workoutSessions = await db.workoutSessions.toArray();
  const exercises = await db.exercises.toArray();
  const exerciseSets = await db.exerciseSets.toArray();
  const exerciseLibrary = await db.exerciseLibrary.toArray();
  const bodyWeightMeasurements = await db.bodyWeightMeasurements.toArray();
  const nutritionMeals = await db.nutritionMeals.toArray();
  const foodItems = await db.foodItems.toArray();
  const settings = await db.settings.toArray();
  const userProfile = await db.userProfile.toArray();
  const dailyReflections = await db.dailyReflections.toArray();

  const rawPhotos = await db.localPhotos.toArray();
  const localPhotos = await Promise.all(
    rawPhotos.map(async (p) => {
      const base64 = await blobToBase64(p.blob);
      return {
        ...p,
        blobData: base64,
        blob: undefined
      };
    })
  );

  return {
    version: 3,
    exportDate: new Date().toISOString(),
    data: {
      workoutSessions,
      exercises,
      exerciseSets,
      exerciseLibrary,
      bodyWeightMeasurements,
      nutritionMeals,
      foodItems,
      localPhotos,
      settings,
      userProfile,
      dailyReflections
    }
  };
}

export async function exportDatabaseBackup() {
  const backupData = await buildBackupData();
  const jsonStr = JSON.stringify(backupData, null, 2);
  const blob = new Blob([jsonStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `EmaanFit_Backup_${getLocalDateString()}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

function base64ToBlob(base64: string, mimeType: string): Blob {
  const parts = base64.split(',');
  const rawBase64 = parts.length > 1 ? parts[1] : parts[0];
  const byteString = atob(rawBase64);
  const ab = new ArrayBuffer(byteString.length);
  const ia = new Uint8Array(ab);
  for (let i = 0; i < byteString.length; i++) {
    ia[i] = byteString.charCodeAt(i);
  }
  return new Blob([ab], { type: mimeType });
}

export function validateAndParseBackup(jsonContent: string) {
  let parsed: any;
  try {
    parsed = JSON.parse(jsonContent);
  } catch {
    throw new Error('Backup file is not valid JSON.');
  }

  if (
    !parsed ||
    typeof parsed !== 'object' ||
    !parsed.data ||
    typeof parsed.data !== 'object' ||
    ![1, 2, 3].includes(Number(parsed.version))
  ) {
    throw new Error('Invalid or unsupported backup file format.');
  }

  const {
    workoutSessions,
    exercises,
    exerciseSets,
    exerciseLibrary,
    bodyWeightMeasurements,
    nutritionMeals,
    foodItems,
    localPhotos,
    settings,
    userProfile,
    dailyReflections
  } = parsed.data;

  const arrayFields = [
    workoutSessions,
    exercises,
    exerciseSets,
    exerciseLibrary,
    bodyWeightMeasurements,
    nutritionMeals,
    foodItems,
    localPhotos,
    settings,
    userProfile,
    dailyReflections
  ];
  for (const field of arrayFields) {
    if (field !== undefined && !Array.isArray(field)) {
      throw new Error('Backup data contains invalid table structure.');
    }
  }

  if (workoutSessions) {
    for (const s of workoutSessions) {
      if (!s || typeof s.workoutDate !== 'string') {
        throw new Error('Backup contains an invalid workout session.');
      }
    }
  }
  if (localPhotos) {
    for (const p of localPhotos) {
      if (!p || !p.blobData || typeof p.mimeType !== 'string') {
        throw new Error('Backup contains invalid photo attachment data.');
      }
      base64ToBlob(p.blobData, p.mimeType);
    }
  }

  return parsed;
}

export async function importDatabaseBackup(jsonContent: string, mode: 'replace' | 'merge') {
  const parsed = validateAndParseBackup(jsonContent);

  const {
    workoutSessions,
    exercises,
    exerciseSets,
    exerciseLibrary,
    bodyWeightMeasurements,
    nutritionMeals,
    foodItems,
    localPhotos,
    settings,
    userProfile,
    dailyReflections
  } = parsed.data;

  await db.transaction(
    'rw',
    [
      db.workoutSessions,
      db.exercises,
      db.exerciseSets,
      db.exerciseLibrary,
      db.bodyWeightMeasurements,
      db.nutritionMeals,
      db.foodItems,
      db.localPhotos,
      db.settings,
      db.userProfile,
      db.dailyReflections
    ],
    async () => {
      if (mode === 'replace') {
        await db.workoutSessions.clear();
        await db.exercises.clear();
        await db.exerciseSets.clear();
        await db.exerciseLibrary.clear();
        await db.bodyWeightMeasurements.clear();
        await db.nutritionMeals.clear();
        await db.foodItems.clear();
        await db.localPhotos.clear();
        await db.settings.clear();
        await db.userProfile.clear();
        await db.dailyReflections.clear();

        if (workoutSessions?.length) {
          await db.workoutSessions.bulkPut(
            workoutSessions.map((s: any) => ({
              ...s,
              muscleGroups: Array.isArray(s.muscleGroups) ? s.muscleGroups : []
            }))
          );
        }
        if (exercises?.length) await db.exercises.bulkPut(exercises);
        if (exerciseSets?.length) {
          await db.exerciseSets.bulkPut(
            exerciseSets.map((st: any) => ({
              ...st,
              plannedWeightKg: st.plannedWeightKg ?? st.weightKg,
              plannedRepetitions: st.plannedRepetitions ?? st.repetitions,
              completed: st.completed ?? true
            }))
          );
        }
        if (exerciseLibrary?.length) await db.exerciseLibrary.bulkPut(exerciseLibrary);
        if (bodyWeightMeasurements?.length) {
          await db.bodyWeightMeasurements.bulkPut(bodyWeightMeasurements);
        }
        if (nutritionMeals?.length) await db.nutritionMeals.bulkPut(nutritionMeals);
        if (foodItems?.length) await db.foodItems.bulkPut(foodItems);
        if (settings?.length) await db.settings.bulkPut(settings);
        if (userProfile?.length) await db.userProfile.bulkPut(userProfile);
        if (dailyReflections?.length) await db.dailyReflections.bulkPut(dailyReflections);
        if (localPhotos?.length) {
          const restoredPhotos = localPhotos.map((p: any) => ({
            ...p,
            blob: base64ToBlob(p.blobData, p.mimeType),
            blobData: undefined
          }));
          await db.localPhotos.bulkPut(restoredPhotos);
        }
        return;
      }

      // MERGE MODE: Avoid duplicate records and preserve ID relationships safely
      if (settings?.length) {
        const existingSettings = await db.settings.toArray();
        if (existingSettings.length === 0) {
          const { id: _id, ...rest } = settings[0];
          await db.settings.add(rest);
        }
      }
      if (userProfile?.length) {
        const existingProfiles = await db.userProfile.toArray();
        if (existingProfiles.length === 0) {
          const { id: _id, ...rest } = userProfile[0];
          await db.userProfile.add(rest);
        }
      }

      if (exerciseLibrary?.length) {
        const existingLib = await db.exerciseLibrary.toArray();
        const libKeys = new Set(
          existingLib.map((e) => `${e.name.trim().toLowerCase()}::${e.muscleGroup.toLowerCase()}`)
        );
        for (const item of exerciseLibrary) {
          const key = `${String(item.name || '').trim().toLowerCase()}::${String(item.muscleGroup || '').toLowerCase()}`;
          if (!libKeys.has(key)) {
            const { id: _id, ...rest } = item;
            await db.exerciseLibrary.add(rest);
            libKeys.add(key);
          }
        }
      }

      if (dailyReflections?.length) {
        const existingRefs = await db.dailyReflections.toArray();
        const refDates = new Set(existingRefs.map((r) => r.reflectionDate));
        for (const r of dailyReflections) {
          if (!refDates.has(r.reflectionDate)) {
            const { id: _id, ...rest } = r;
            await db.dailyReflections.add(rest);
            refDates.add(r.reflectionDate);
          }
        }
      }

      if (bodyWeightMeasurements?.length) {
        const existingWeights = await db.bodyWeightMeasurements.toArray();
        const weightKeys = new Set(
          existingWeights.map((w) => `${w.measurementDate}::${w.weightKg}::${w.notes || ''}`)
        );
        for (const w of bodyWeightMeasurements) {
          const key = `${w.measurementDate}::${w.weightKg}::${w.notes || ''}`;
          if (!weightKeys.has(key)) {
            const { id: _id, ...rest } = w;
            await db.bodyWeightMeasurements.add(rest);
            weightKeys.add(key);
          }
        }
      }

      const backupPhotoById = new Map<number, any>();
      for (const p of localPhotos || []) {
        if (p.id !== undefined) backupPhotoById.set(p.id, p);
      }

      if (workoutSessions?.length) {
        const existingSessions = await db.workoutSessions.toArray();
        const sessionKeys = new Set(
          existingSessions.map(
            (s) => `${s.workoutDate}::${s.startTime}::${s.createdAt || ''}`
          )
        );
        for (const s of workoutSessions) {
          const key = `${s.workoutDate}::${s.startTime}::${s.createdAt || ''}`;
          if (sessionKeys.has(key)) continue;

          const oldSessionId = s.id;
          const { id: _sid, ...sessionData } = s;
          const newSessionId = Number(
            await db.workoutSessions.add({
              ...sessionData,
              muscleGroups: Array.isArray(s.muscleGroups) ? s.muscleGroups : []
            })
          );
          sessionKeys.add(key);

          const childExercises = (exercises || []).filter((ex: any) => ex.workoutId === oldSessionId);
          for (const ex of childExercises) {
            const oldExId = ex.id;
            const oldPhotoId = ex.photoId;
            const { id: _eid, photoId: _pid, ...exData } = ex;
            const newExId = Number(
              await db.exercises.add({
                ...exData,
                workoutId: newSessionId
              })
            );

            if (oldPhotoId && backupPhotoById.has(oldPhotoId)) {
              const p = backupPhotoById.get(oldPhotoId);
              const { id: _pOld, blobData, ...pMeta } = p;
              const newPhotoId = Number(
                await db.localPhotos.add({
                  ...pMeta,
                  relatedType: 'exercise',
                  relatedId: newExId,
                  blob: base64ToBlob(blobData, p.mimeType)
                })
              );
              await db.exercises.update(newExId, { photoId: newPhotoId });
            }

            const childSets = (exerciseSets || []).filter(
              (st: any) => st.exerciseId === oldExId
            );
            for (const st of childSets) {
              const { id: _stId, ...stData } = st;
              await db.exerciseSets.add({
                ...stData,
                exerciseId: newExId,
                plannedWeightKg: st.plannedWeightKg ?? st.weightKg,
                plannedRepetitions: st.plannedRepetitions ?? st.repetitions,
                completed: st.completed ?? true
              });
            }
          }
        }
      }

      if (nutritionMeals?.length) {
        const existingMeals = await db.nutritionMeals.toArray();
        const mealKeys = new Set(
          existingMeals.map(
            (m) => `${m.mealDate}::${m.mealTime}::${m.category}::${m.createdAt || ''}`
          )
        );
        for (const m of nutritionMeals) {
          const key = `${m.mealDate}::${m.mealTime}::${m.category}::${m.createdAt || ''}`;
          if (mealKeys.has(key)) continue;

          const oldMealId = m.id;
          const { id: _mid, ...mealData } = m;
          const newMealId = Number(await db.nutritionMeals.add(mealData));
          mealKeys.add(key);

          const childFoods = (foodItems || []).filter((f: any) => f.mealId === oldMealId);
          for (const f of childFoods) {
            const oldPhotoId = f.photoId;
            const { id: _fid, photoId: _pid, ...foodData } = f;
            const newFoodId = Number(
              await db.foodItems.add({
                ...foodData,
                mealId: newMealId
              })
            );

            if (oldPhotoId && backupPhotoById.has(oldPhotoId)) {
              const p = backupPhotoById.get(oldPhotoId);
              const { id: _pOld, blobData, ...pMeta } = p;
              const newPhotoId = Number(
                await db.localPhotos.add({
                  ...pMeta,
                  relatedType: 'food',
                  relatedId: newFoodId,
                  blob: base64ToBlob(blobData, p.mimeType)
                })
              );
              await db.foodItems.update(newFoodId, { photoId: newPhotoId });
            }
          }
        }
      }
    }
  );
}
