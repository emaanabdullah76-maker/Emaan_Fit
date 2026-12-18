import type { AppLanguage } from '../types/fitness';

export interface AppTranslationBundle {
  common: {
    save: string;
    cancel: string;
    delete: string;
    edit: string;
    close: string;
    back: string;
    done: string;
    add: string;
    search: string;
    loading: string;
    success: string;
    error: string;
    undo: string;
    confirm: string;
    yes: string;
    no: string;
    days: string;
    hours: string;
    mins: string;
    secs: string;
    kg: string;
    cal: string;
    reps: string;
    sets: string;
    optional: string;
    required: string;
    all: string;
    none: string;
    details: string;
    completed: string;
    skipped: string;
    pr: string;
    previous: string;
    custom: string;
    saving: string;
    working: string;
    initializing: string;
    actionNotifications: string;
    dismissNotification: string;
    restoringState: string;
    changeUndone: string;
    couldNotUndo: string;
    operationFailed: string;
    clear: string;
    enabled: string;
    disabled: string;
    show: string;
    replace: string;
    merge: string;
  };
  nav: {
    dashboard: string;
    workouts: string;
    calendar: string;
    nutrition: string;
    more: string;
  };
  dashboard: {
    welcome: string;
    welcomeBack: string;
    monthlyAttendance: string;
    daysLeft: string;
    weeklyProgress: string;
    monSun: string;
    gymDays: string;
    sessions: string;
    trainingHours: string;
    currentWeight: string;
    targetWeight: string;
    goal: string;
    lastWorkout: string;
    noWorkoutsYet: string;
    startWorkout: string;
    activeWorkoutInProgress: string;
    resumeWorkout: string;
    todaysNutrition: string;
    caloriesLogged: string;
    remaining: string;
    overGoal: string;
    logMeal: string;
    dailyInspiration: string;
    dailyReflection: string;
    reflectionPrompt: string;
    reflectionPlaceholder: string;
    saveReflection: string;
    reflectionSaved: string;
  };
  workouts: {
    title: string;
    subtitle: string;
    startNewWorkout: string;
    workoutHistory: string;
    exerciseLibrary: string;
    searchWorkouts: string;
    allMuscleGroups: string;
    clearFilters: string;
    noWorkoutsFound: string;
    selectDate: string;
    workoutDate: string;
    startTime: string;
    endTime: string;
    durationMinutes: string;
    muscleGroups: string;
    notes: string;
    notesPlaceholder: string;
    editWorkout: string;
    deleteWorkout: string;
    confirmDeleteTitle: string;
    confirmDeleteMsg: string;
    viewDetails: string;
    noExercisesInWorkout: string;
    addSet: string;
  };
  prep: {
    title: string;
    step1Title: string;
    step1Subtitle: string;
    step2Title: string;
    step2Subtitle: string;
    step3Title: string;
    step3Subtitle: string;
    dateLabel: string;
    selectMusclesPrompt: string;
    searchExercisePlaceholder: string;
    addExercise: string;
    addCustomExercise: string;
    customExerciseName: string;
    customMuscleGroup: string;
    targetRepRange: string;
    minReps: string;
    maxReps: string;
    restTime: string;
    startWorkoutBtn: string;
    nextStep: string;
    prevStep: string;
    noExercisesSelected: string;
    addedCount: string;
    selectedExercisesCount: string;
    selectFromLibraryDesc: string;
    moveUp: string;
    moveDown: string;
    removeExercise: string;
    nextConfigureSets: string;
    customExerciseBtn: string;
    customNamePlaceholder: string;
    addAndSelect: string;
    allGroupsToggle: string;
    selectedToggle: string;
    noMatchingExercises: string;
    restTimerAllTitle: string;
    restTimerCanChangeNote: string;
    targetPrefix: string;
    defaultPrefix: string;
    previousColon: string;
    setCol: string;
    weightKgCol: string;
    repsCol: string;
    notesOptionalPlaceholder: string;
    addEditExercisesBtn: string;
    reviewWorkoutBtn: string;
    reviewTitle: string;
    musclesLabel: string;
    exercisesLabel: string;
    totalSetsLabel: string;
    restColon: string;
    focusColon: string;
    dateColon: string;
    setPrefixShort: string;
    errRestRange: string;
    errMinRepsAtLeast1: string;
    errMaxRepsGteMin: string;
    errCustomNameRequired: string;
    errAlreadyExists: string;
    errExerciseNameEmpty: string;
    pendingAddCustom: string;
    successAdded: string;
    errCreateCustom: string;
    undoRemoveCustom: string;
    undoCustomDone: string;
    pendingUpdateEx: string;
    successUpdatedEx: string;
    errUpdateEx: string;
    undoRestoreEx: string;
    undoEditDone: string;
    pendingStartWorkout: string;
    successStartWorkout: string;
    errStartWorkout: string;
    undoCancelStart: string;
    undoStartDone: string;
  };
  active: {
    title: string;
    inProgress: string;
    finishWorkout: string;
    cancelWorkout: string;
    confirmFinishTitle: string;
    confirmFinishMsg: string;
    confirmCancelTitle: string;
    confirmCancelMsg: string;
    restTimer: string;
    restFinished: string;
    restFinishedToast: string;
    startRest: string;
    skipRest: string;
    addSet: string;
    removeSet: string;
    setNumber: string;
    targetReps: string;
    planned: string;
    actualWeight: string;
    actualReps: string;
    completeExercise: string;
    completedStatus: string;
    skippedStatus: string;
    skipExercise: string;
    notesLabel: string;
    notesPlaceholder: string;
    mediaLabel: string;
    nextExercise: string;
    previousExercise: string;
    exerciseProgress: string;
    workoutCompletedSuccess: string;
    loadingWorkout: string;
    running: string;
    pause: string;
    reset: string;
    soundBell: string;
    soundChime: string;
    soundClick: string;
    soundSilent: string;
    testAlarm: string;
    currentExerciseStrip: string;
    ofWord: string;
    adjusted: string;
    noExercisesYet: string;
    discardActiveBtn: string;
    addExModalTitle: string;
    createCustomExTitle: string;
    createAndAddBtn: string;
    searchLibraryPlaceholder: string;
    discardModalTitle: string;
    discardModalDesc: string;
    keepTrainingBtn: string;
    yesDiscardBtn: string;
    discarding: string;
    skipModalTitle: string;
    skipModalDescPrefix: string;
    skipModalDescSuffix: string;
    yesSkipBtn: string;
    incompleteModalTitle: string;
    incompleteModalDescPrefix: string;
    incompleteModalDescSuffix: string;
    keepWorkingBtn: string;
    markFinishedBtn: string;
    finishModalTitle: string;
    durationLabel: string;
    setsDoneLabel: string;
    skippedSummaryNote: string;
    finalNotesLabel: string;
    finalNotesPlaceholder: string;
    continueTrainingBtn: string;
    saveAndCompleteBtn: string;
    pendingAddEx: string;
    successAddEx: string;
    errAddEx: string;
    undoRemoveEx: string;
    successRemoveEx: string;
    pendingReorder: string;
    successReorder: string;
    undoOrder: string;
    successOrderRestored: string;
    pendingRemoveEx: string;
    undoRestoreEx: string;
    successRestoredEx: string;
    pendingAddSet: string;
    successAddSet: string;
    undoRemoveSet: string;
    successSetRemoved: string;
    pendingRemoveSet: string;
    successSetDeleted: string;
    undoRestoreSet: string;
    successSetRestored: string;
    errSaveSet: string;
    pendingMarkDone: string;
    pendingUpdateSet: string;
    setDoneRestStarted: string;
    setUnmarked: string;
    undoSetStatus: string;
    successSetStatusRestored: string;
    pendingUpdateEx: string;
    reopenedMsg: string;
    undoStatus: string;
    statusRestored: string;
    pendingCompleteEx: string;
    completedMsg: string;
    undoCompletion: string;
    completionUndone: string;
    pendingFinishingEx: string;
    markedFinishedMsg: string;
    revertingMsg: string;
    exerciseRestoredMsg: string;
    pendingSkippingEx: string;
    skippedMsg: string;
    skipUndoneMsg: string;
    pendingSavingMedia: string;
    successMediaSaved: string;
    errSaveMedia: string;
    undoMedia: string;
    mediaUndone: string;
    pendingRemovingPhoto: string;
    successPhotoRemoved: string;
    undoPhoto: string;
    photoRestored: string;
    errSaveNotes: string;
    pendingSavingWorkout: string;
    errFinishWorkout: string;
    undoReopenWorkout: string;
    workoutReopened: string;
    pendingDiscardingWorkout: string;
    successDiscarded: string;
    errDiscardWorkout: string;
    undoRestoreWorkout: string;
    workoutRestored: string;
  };
  libraryModal: {
    errDuplicateName: string;
    errDeleteFailed: string;
    pendingDelete: string;
    successDeleted: string;
    undoRestoring: string;
    undoRestored: string;
  };
  pwa: {
    installedOnDevice: string;
    installApp: string;
    installOnIOS: string;
    iosTitle: string;
    iosStep1: string;
    iosStep2: string;
    iosStep3: string;
    gotIt: string;
    installGuide: string;
    manualTitle: string;
    manualDesc: string;
    offlineBanner: string;
  };
  media: {
    playVideo: string;
    viewPhoto: string;
    closePreview: string;
    cameraUnavailable: string;
    cameraPermissionErr: string;
    unsupportedFile: string;
    streamNotReady: string;
    captureFailed: string;
    videoNotSupported: string;
    videoTooLarge: string;
    uploadPhotoVideo: string;
    upload: string;
    replace: string;
    camera: string;
    removeMedia: string;
    flipCamera: string;
    flip: string;
    closeCamera: string;
    retryCamera: string;
    startingCamera: string;
    photoMode: string;
    videoMode: string;
    takePhoto: string;
    stopAndSaveVideo: string;
    startRecording: string;
  };
  calendar: {
    title: string;
    subtitle: string;
    monthlyProgress: string;
    attended: string;
    today: string;
    restDay: string;
    jumpToToday: string;
    workoutsOnDate: string;
    noWorkoutsOnDate: string;
    duration: string;
    daysOfWeek: string[];
    months: string[];
  };
  nutrition: {
    title: string;
    subtitle: string;
    todaysMeals: string;
    dailyGoal: string;
    totalCalories: string;
    remainingCalories: string;
    overBy: string;
    logMealBtn: string;
    mealTime: string;
    mealCategory: string;
    categories: {
      Breakfast: string;
      Lunch: string;
      Dinner: string;
      Snack: string;
    };
    foodItems: string;
    foodName: string;
    foodCalories: string;
    foodDescription: string;
    addFoodItem: string;
    mealNotes: string;
    mealNotesPlaceholder: string;
    saveMeal: string;
    editMeal: string;
    deleteMeal: string;
    confirmDeleteMeal: string;
    noMealsDate: string;
    noMealsDesc: string;
    photoLabel: string;
    disabledTitle: string;
    disabledDesc: string;
    openSettings: string;
    enableNow: string;
    todayLabel: string;
    dailyCalories: string;
    setGoal: string;
    mealsCountTitle: string;
    jumpToToday: string;
    noMealsToday: string;
    noMealsOnDate: string;
    addMealBtn: string;
    itemSingular: string;
    itemPlural: string;
    itemNumberPrefix: string;
    foodNamePlaceholder: string;
    caloriesPlaceholder: string;
    descriptionPlaceholder: string;
    errDateTime: string;
    errAtLeastOneFood: string;
    errCaloriesRange: string;
    errInvalidImage: string;
    pendingSaveMeal: string;
    errSaveMeal: string;
    undoRestoreMeal: string;
    undoRemoveMeal: string;
    mealUndone: string;
    mealRemoved: string;
    pendingDeleteMeal: string;
    errDeleteMeal: string;
    mealNotFound: string;
    mealRestored: string;
    pendingRemoveFood: string;
    errRemoveFood: string;
    foodNotFound: string;
    foodRestored: string;
    pendingEnableNutrition: string;
    successEnableNutrition: string;
    errEnableNutrition: string;
    undoSetting: string;
    nutritionDisabledMsg: string;
  };
  bodyWeight: {
    title: string;
    subtitle: string;
    currentWeight: string;
    startingWeight: string;
    targetWeight: string;
    totalChange: string;
    toTarget: string;
    addMeasurement: string;
    weightKgLabel: string;
    dateLabel: string;
    notesLabel: string;
    saveMeasurement: string;
    editMeasurement: string;
    deleteMeasurement: string;
    confirmDeleteWeight: string;
    historyTitle: string;
    chartTitle: string;
    noMeasurementsYet: string;
    gained: string;
    lost: string;
    maintained: string;
    latest: string;
    previous: string;
    totalChangeLabel: string;
    targetReached: string;
    aboveTarget: string;
    belowTarget: string;
    noTargetSet: string;
    editGoal: string;
    setTarget: string;
    weightPlaceholder: string;
    notesPlaceholder: string;
    noChartDataYet: string;
    errInvalidWeight: string;
    pendingSaveWeight: string;
    errSaveWeight: string;
    undoRemoveWeight: string;
    weightUndone: string;
    pendingUpdateWeight: string;
    successUpdateWeight: string;
    errUpdateWeight: string;
    undoRestoreWeight: string;
    editUndone: string;
    pendingDeleteWeight: string;
    successDeleteWeight: string;
    errDeleteWeight: string;
    weightRestored: string;
  };
  reports: {
    title: string;
    subtitle: string;
    exportPdf: string;
    exporting: string;
    period: string;
    currentMonth: string;
    previousMonth: string;
    customRange: string;
    startDate: string;
    endDate: string;
    summaryStats: string;
    totalWorkouts: string;
    attendanceRate: string;
    totalTrainingTime: string;
    avgDuration: string;
    weightChange: string;
    nutritionAverage: string;
    recentSessions: string;
    noDataPeriod: string;
    invalidRangeError: string;
    creating: string;
    reportPreviewTitle: string;
    toWord: string;
    localPdf: string;
    attendanceLabel: string;
    sessionsAndTime: string;
    weightLogs: string;
    mealsLogged: string;
    disabledStatus: string;
    pdfDescription: string;
    completedWorkoutsCount: string;
    noCompletedWorkouts: string;
    pendingPdf: string;
    successPdf: string;
    errPdf: string;
    pdfTitle: string;
    pdfPeriod: string;
    pdfGenerated: string;
    pdfAthlete: string;
    pdfMetricCol: string;
    pdfValueCol: string;
    pdfDateRange: string;
    pdfAttendanceDays: string;
    pdfTotalSessions: string;
    pdfTotalDuration: string;
    pdfBodyWeightPeriod: string;
    pdfChangeWord: string;
    pdfNoWeightInPeriod: string;
    pdfNoWeightRecorded: string;
    pdfNutritionLogging: string;
    pdfMealsLoggedCount: string;
    pdfGoalPrefix: string;
    pdfWorkoutDetails: string;
    pdfNoCompletedSessions: string;
    pdfSessionNotes: string;
    pdfExerciseCol: string;
    pdfSetCol: string;
    pdfPlannedCol: string;
    pdfActualCol: string;
    pdfStatusCol: string;
    pdfLogged: string;
    pdfIncomplete: string;
    pdfDone: string;
    pdfBodyWeightProgress: string;
    pdfNoWeightShort: string;
    pdfDateCol: string;
    pdfWeightKgCol: string;
    pdfTargetKgCol: string;
    pdfNotesCol: string;
    pdfNutritionSummary: string;
    pdfNoMealsPeriod: string;
    pdfNoItems: string;
    pdfCategoryCol: string;
    pdfTimeCol: string;
    pdfFoodItemsCol: string;
    pdfMealCaloriesCol: string;
    pdfDailyTotalCol: string;
    pdfDailyGoalCol: string;
    pdfBalanceCol: string;
    pdfNotSet: string;
    pdfUnder: string;
    pdfOver: string;
    pdfFooterBrand: string;
    pdfPageOf: string;
    pdfOfWord: string;
    pdfCoverSubtitle: string;
    pdfRunningHeader: string;
    pdfSectionProfile: string;
    pdfSectionAttendance: string;
    pdfSectionSessions: string;
    pdfSectionExerciseDetails: string;
    pdfSectionBodyWeight: string;
    pdfSectionNutrition: string;
    pdfSectionReflections: string;
    pdfSectionFinalSummary: string;
    pdfFieldCol: string;
    pdfProfileName: string;
    pdfProfileAge: string;
    pdfYearsUnit: string;
    pdfProfileHeight: string;
    pdfCmUnit: string;
    pdfProfileGender: string;
    pdfProfileGoal: string;
    pdfStartingWeight: string;
    pdfCurrentWeight: string;
    pdfTargetWeight: string;
    pdfWeeklyTarget: string;
    pdfMonthlyTarget: string;
    pdfDailyCalorieGoal: string;
    pdfAvgSessionDuration: string;
    pdfMuscleFocus: string;
    pdfExercisesAndSets: string;
    pdfExercisesWord: string;
    pdfCompletedSetsWord: string;
    pdfDurationCol: string;
    pdfMusclesCol: string;
    pdfExercisesCountCol: string;
    pdfRepTargetPrefix: string;
    pdfRepsUnit: string;
    pdfWeightMeasurementsCount: string;
    pdfPeriodStartWeight: string;
    pdfPeriodLatestWeight: string;
    pdfNetChange: string;
    pdfSinglePointNote: string;
    pdfAvgDailyCalories: string;
    pdfTotalPeriodCalories: string;
    pdfDaysLoggedCount: string;
    pdfMealsSectionLabel: string;
    pdfDailyTotalsSectionLabel: string;
    pdfReflectionCol: string;
    pdfNoRecordPeriod: string;
    pdfSummaryAttendanceLine: string;
    pdfSummaryWeightLine: string;
    pdfSummaryNutritionLine: string;
    pdfSummaryReflectionsLine: string;
    pdfReflectionsCountWord: string;
  };
  profile: {
    title: string;
    subtitle: string;
    personalInfo: string;
    name: string;
    namePlaceholder: string;
    age: string;
    agePlaceholder: string;
    height: string;
    heightPlaceholder: string;
    gender: string;
    genderUnset: string;
    genderMale: string;
    genderFemale: string;
    genderPreferNot: string;
    bodyInfo: string;
    currentWeight: string;
    targetWeight: string;
    startingWeight: string;
    fitnessGoal: string;
    trainingGoals: string;
    weeklyTarget: string;
    monthlyTarget: string;
    calorieTarget: string;
    language: string;
    saveProfileBtn: string;
    profileSavedSuccess: string;
    validationRequired: string;
    undoPendingProfile: string;
    undoProfileDone: string;
  };
  settings: {
    title: string;
    subtitle: string;
    attendanceAndTargets: string;
    monthlyGoalLabel: string;
    weeklyGoalLabel: string;
    calorieGoalLabel: string;
    minRepsLabel: string;
    maxRepsLabel: string;
    defaultRestLabel: string;
    featuresSection: string;
    calorieTrackingLabel: string;
    dailyInspirationLabel: string;
    religiousRemindersLabel: string;
    languageSection: string;
    languageLabel: string;
    backupSection: string;
    backupDesc: string;
    exportBackupBtn: string;
    importBackupBtn: string;
    storageSection: string;
    storagePersisted: string;
    persistStorageBtn: string;
    clearDataSection: string;
    clearDataWarning: string;
    clearAllDataBtn: string;
    confirmClearTitle: string;
    confirmClearMsg: string;
    typeToConfirm: string;
    settingsSavedSuccess: string;
    backToMore: string;
    editProfile: string;
    trainingGoalsAndPrefs: string;
    monthlyDays: string;
    weeklyTarget: string;
    minRepTarget: string;
    maxRepTarget: string;
    restTimerSec: string;
    weightUnit: string;
    dailyCalorieOptional: string;
    notSetOptional: string;
    savePrefsBtn: string;
    featuresAndInspiration: string;
    quranHadithLabel: string;
    offlineAppAndStorage: string;
    allDataPrivate: string;
    requestPersistBtn: string;
    storagePrivacyNote: string;
    dataManagementTitle: string;
    importModeLabel: string;
    exportJson: string;
    importJson: string;
    replaceModalTitle: string;
    replaceModalDesc: string;
    exportBackupFirstBtn: string;
    yesReplaceAllBtn: string;
    eraseModalTitle: string;
    eraseModalDesc: string;
    exportBeforeEraseBtn: string;
    eraseEverythingBtn: string;
    erasing: string;
    persistUnavailable: string;
    persistGranted: string;
    persistDeclined: string;
    persistFailed: string;
    errMonthlyRange: string;
    errWeeklyRange: string;
    errRepsRange: string;
    errRestMin10: string;
    errCaloriePositive: string;
    pendingSavePrefs: string;
    errSavePrefs: string;
    undoPrevSettings: string;
    settingsUndone: string;
    pendingClearCal: string;
    successClearCal: string;
    undoRestoreCal: string;
    calRestored: string;
    pendingExport: string;
    successExport: string;
    errExport: string;
    errInvalidBackupFile: string;
    pendingMerge: string;
    successMerge: string;
    errMerge: string;
    errReadFile: string;
    pendingRestore: string;
    successRestore: string;
    errRestore: string;
    undoRevertRestore: string;
    prevDataRestored: string;
    pendingEraseAll: string;
    successEraseAll: string;
    errEraseAll: string;
  };
  more: {
    title: string;
    subtitle: string;
    taglineHeader: string;
    taglineFooter: string;
    profile: string;
    profileDesc: string;
    bodyWeight: string;
    bodyWeightDesc: string;
    reports: string;
    reportsDesc: string;
    settings: string;
    settingsDesc: string;
    emptyStates: string;
    emptyStatesDesc: string;
    developerContact: string;
    developerRole: string;
    contactOnFacebook: string;
    facebookLabel: string;
    version: string;
  };
  emptyStates: {
    title: string;
    subtitle: string;
    backToMore: string;
    dashboardTitle: string;
    dashboardDesc: string;
    workoutsTitle: string;
    workoutsDesc: string;
    calendarTitle: string;
    calendarDesc: string;
    nutritionTitle: string;
    nutritionDesc: string;
    weightTitle: string;
    weightDesc: string;
    reportsTitle: string;
    reportsDesc: string;
  };
}

export const APP_TRANSLATIONS: Record<AppLanguage, AppTranslationBundle> = {
  en: {
    common: {
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      edit: 'Edit',
      close: 'Close',
      back: 'Back',
      done: 'Done',
      add: 'Add',
      search: 'Search',
      loading: 'Loading...',
      success: 'Saved successfully',
      error: 'An error occurred',
      undo: 'Undo',
      confirm: 'Confirm',
      yes: 'Yes',
      no: 'No',
      days: 'days',
      hours: 'hours',
      mins: 'mins',
      secs: 's',
      kg: 'kg',
      cal: 'kcal',
      reps: 'reps',
      sets: 'sets',
      optional: 'Optional',
      required: 'Required',
      all: 'All',
      none: 'None',
      details: 'Details',
      completed: 'Completed',
      skipped: 'Skipped',
      pr: 'PR',
      previous: 'Previous',
      custom: 'Custom',
      saving: 'Saving...',
      working: 'Working...',
      initializing: 'Initializing EMAAN FIT...',
      actionNotifications: 'Action notifications',
      dismissNotification: 'Dismiss notification',
      restoringState: 'Restoring previous state...',
      changeUndone: 'Change undone',
      couldNotUndo: 'Could not undo the action.',
      operationFailed: 'Operation failed. Please try again.',
      clear: 'Clear',
      enabled: 'Enabled',
      disabled: 'Disabled',
      show: 'Show',
      replace: 'Replace',
      merge: 'Merge'
    },
    nav: {
      dashboard: 'Dashboard',
      workouts: 'Workouts',
      calendar: 'Calendar',
      nutrition: 'Nutrition',
      more: 'More'
    },
    dashboard: {
      welcome: 'Welcome',
      welcomeBack: 'Welcome back',
      monthlyAttendance: 'Monthly Attendance',
      daysLeft: 'left',
      weeklyProgress: 'Weekly Workout Progress',
      monSun: 'Mon – Sun',
      gymDays: 'Gym days',
      sessions: 'Sessions',
      trainingHours: 'Training hours',
      currentWeight: 'Weight',
      targetWeight: 'Target',
      goal: 'Goal',
      lastWorkout: 'Last Workout',
      noWorkoutsYet: 'No completed workouts yet. Start your journey today!',
      startWorkout: 'Start Workout',
      activeWorkoutInProgress: 'Active Workout in Progress',
      resumeWorkout: 'Resume Workout',
      todaysNutrition: "Today's Nutrition",
      caloriesLogged: 'Logged Calories',
      remaining: 'Remaining',
      overGoal: 'Over by',
      logMeal: 'Log Meal',
      dailyInspiration: 'Daily Inspiration',
      dailyReflection: 'Daily Gratitude Reflection',
      reflectionPrompt: 'What blessing or fitness milestone are you grateful for today?',
      reflectionPlaceholder: 'Write your daily reflection...',
      saveReflection: 'Save Reflection',
      reflectionSaved: 'Reflection saved'
    },
    workouts: {
      title: 'Workouts',
      subtitle: 'Track your training and gym performance',
      startNewWorkout: 'Start Workout',
      workoutHistory: 'Workout History',
      exerciseLibrary: 'Exercise Library',
      searchWorkouts: 'Search exercises, muscle groups, notes...',
      allMuscleGroups: 'All Groups',
      clearFilters: 'Clear Filters',
      noWorkoutsFound: 'No workouts found matching your search.',
      selectDate: 'Date',
      workoutDate: 'Workout Date',
      startTime: 'Start Time',
      endTime: 'End Time',
      durationMinutes: 'Duration',
      muscleGroups: 'Targeted Muscles',
      notes: 'Notes',
      notesPlaceholder: 'Add workout notes or equipment used...',
      editWorkout: 'Edit Workout',
      deleteWorkout: 'Delete Workout',
      confirmDeleteTitle: 'Delete Workout Session',
      confirmDeleteMsg: 'Are you sure you want to delete this workout? This action cannot be undone.',
      viewDetails: 'View Details',
      noExercisesInWorkout: 'No exercises recorded for this workout.',
      addSet: 'Add Set'
    },
    prep: {
      title: 'Prepare Workout',
      step1Title: 'Target Muscles',
      step1Subtitle: 'Choose the muscle groups you want to train',
      step2Title: 'Select Exercises',
      step2Subtitle: 'Pick exercises from your library or add a custom one',
      step3Title: 'Configure Sets & Reps',
      step3Subtitle: 'Set planned sets, rep range, and rest time for each exercise',
      dateLabel: 'Workout Date',
      selectMusclesPrompt: 'Select at least one muscle group to begin',
      searchExercisePlaceholder: 'Search exercises or muscle...',
      addExercise: 'Add Exercise',
      addCustomExercise: 'Add Custom Exercise',
      customExerciseName: 'Exercise Name',
      customMuscleGroup: 'Muscle Group',
      targetRepRange: 'Repetition Target Range',
      minReps: 'Min Reps',
      maxReps: 'Max Reps',
      restTime: 'Rest Duration',
      startWorkoutBtn: 'Start Workout Now',
      nextStep: 'Next Step',
      prevStep: 'Back',
      noExercisesSelected: 'Please select at least one exercise to continue.',
      addedCount: 'Added',
      selectedExercisesCount: 'Selected Exercises',
      selectFromLibraryDesc: 'Select exercises from the library below or add a custom exercise.',
      moveUp: 'Move exercise up',
      moveDown: 'Move exercise down',
      removeExercise: 'Remove exercise',
      nextConfigureSets: 'Next: Configure Sets',
      customExerciseBtn: 'Custom Exercise',
      customNamePlaceholder: 'Exercise name (e.g., Incline Dumbbell Press)',
      addAndSelect: 'Add & Select',
      allGroupsToggle: 'All Groups',
      selectedToggle: 'Selected',
      noMatchingExercises: 'No matching exercises found. Try adding a custom exercise above.',
      restTimerAllTitle: 'Rest Timer (All Exercises)',
      restTimerCanChangeNote: 'Can also be changed anytime during workout',
      targetPrefix: 'Target',
      defaultPrefix: 'default',
      previousColon: 'Previous',
      setCol: 'Set',
      weightKgCol: 'Weight (kg)',
      repsCol: 'Reps',
      notesOptionalPlaceholder: 'Exercise notes (optional)',
      addEditExercisesBtn: 'Add / Edit Exercises',
      reviewWorkoutBtn: 'Review Workout',
      reviewTitle: 'Review Workout',
      musclesLabel: 'Muscles',
      exercisesLabel: 'Exercises',
      totalSetsLabel: 'Total Sets',
      restColon: 'Rest:',
      focusColon: 'Focus:',
      dateColon: 'Date:',
      setPrefixShort: 'S',
      errRestRange: 'Rest time must be between 5 and 600 seconds.',
      errMinRepsAtLeast1: 'Minimum reps must be at least 1.',
      errMaxRepsGteMin: 'Maximum reps must be greater than or equal to minimum reps.',
      errCustomNameRequired: 'Please enter a name for the custom exercise.',
      errAlreadyExists: 'This exercise already exists in that muscle group.',
      errExerciseNameEmpty: 'Exercise name cannot be empty.',
      pendingAddCustom: 'Adding custom exercise...',
      successAdded: 'Added',
      errCreateCustom: 'Failed to create custom exercise.',
      undoRemoveCustom: 'Removing custom exercise...',
      undoCustomDone: 'Custom exercise undone',
      pendingUpdateEx: 'Updating exercise...',
      successUpdatedEx: 'Updated',
      errUpdateEx: 'Failed to update exercise.',
      undoRestoreEx: 'Restoring exercise...',
      undoEditDone: 'Exercise edit undone',
      pendingStartWorkout: 'Starting workout...',
      successStartWorkout: 'Workout started',
      errStartWorkout: 'Failed to start workout session.',
      undoCancelStart: 'Cancelling workout start...',
      undoStartDone: 'Workout start undone'
    },
    active: {
      title: 'Active Workout',
      inProgress: 'In Progress',
      finishWorkout: 'Finish Workout',
      cancelWorkout: 'Cancel Workout',
      confirmFinishTitle: 'Finish Workout',
      confirmFinishMsg: 'Complete and record this workout session now?',
      confirmCancelTitle: 'Discard Workout',
      confirmCancelMsg: 'Are you sure you want to discard this active workout? Unsaved progress will be lost.',
      restTimer: 'Rest Timer',
      restFinished: 'Rest Finished!',
      restFinishedToast: 'Rest finished — ready for next set',
      startRest: 'Start Rest',
      skipRest: 'Skip Rest',
      addSet: 'Add Set',
      removeSet: 'Remove Set',
      setNumber: 'Set',
      targetReps: 'Target',
      planned: 'Planned',
      actualWeight: 'Weight (kg)',
      actualReps: 'Reps',
      completeExercise: 'Complete Exercise',
      completedStatus: 'Completed',
      skippedStatus: 'Skipped',
      skipExercise: 'Skip Exercise',
      notesLabel: 'Exercise Notes',
      notesPlaceholder: 'Exercise notes...',
      mediaLabel: 'Exercise Photo/Video',
      nextExercise: 'Next Exercise',
      previousExercise: 'Previous',
      exerciseProgress: 'Exercise',
      workoutCompletedSuccess: 'Workout completed and saved!',
      loadingWorkout: 'Loading active workout...',
      running: 'Running',
      pause: 'Pause',
      reset: 'Reset',
      soundBell: 'Gym Bell (5× Loud)',
      soundChime: 'Gym Chime (5× Loud)',
      soundClick: 'Crisp Click (5×)',
      soundSilent: 'Silent',
      testAlarm: 'Test Alarm',
      currentExerciseStrip: 'Current Exercise',
      ofWord: 'of',
      adjusted: 'Adjusted',
      noExercisesYet: 'No exercises in this session yet.',
      discardActiveBtn: 'Discard Active Workout',
      addExModalTitle: 'Add Exercise to Workout',
      createCustomExTitle: 'Create Custom Exercise',
      createAndAddBtn: 'Create & Add',
      searchLibraryPlaceholder: 'Search exercise library...',
      discardModalTitle: 'Discard Active Workout?',
      discardModalDesc: 'This removes the current in-progress session without counting it toward attendance. You will have 4 seconds to undo if needed.',
      keepTrainingBtn: 'Keep Training',
      yesDiscardBtn: 'Yes, Discard',
      discarding: 'Discarding...',
      skipModalTitle: 'Skip Exercise?',
      skipModalDescPrefix: 'Skip',
      skipModalDescSuffix: 'Its sets will remain incomplete and recorded accurately without marking them done.',
      yesSkipBtn: 'Yes, Skip',
      incompleteModalTitle: 'Incomplete Sets Remaining',
      incompleteModalDescPrefix: 'Some sets in',
      incompleteModalDescSuffix: 'are not marked done. Mark exercise finished anyway? Incomplete sets will stay unmarked.',
      keepWorkingBtn: 'Keep Working',
      markFinishedBtn: 'Mark Finished',
      finishModalTitle: 'Finish Workout Summary',
      durationLabel: 'Duration',
      setsDoneLabel: 'Sets Done',
      skippedSummaryNote: 'exercise(s) marked skipped. Incomplete exercises and sets will be preserved accurately in history.',
      finalNotesLabel: 'Final Workout Notes (optional)',
      finalNotesPlaceholder: "How did the session feel? Alhamdulillah for today's strength...",
      continueTrainingBtn: 'Continue Training',
      saveAndCompleteBtn: 'Save & Complete',
      pendingAddEx: 'Adding exercise...',
      successAddEx: 'Exercise added to workout',
      errAddEx: 'Failed to add exercise.',
      undoRemoveEx: 'Removing exercise...',
      successRemoveEx: 'Exercise removed',
      pendingReorder: 'Reordering exercises...',
      successReorder: 'Exercise order updated',
      undoOrder: 'Restoring order...',
      successOrderRestored: 'Order restored',
      pendingRemoveEx: 'Removing exercise...',
      undoRestoreEx: 'Restoring exercise...',
      successRestoredEx: 'Exercise restored',
      pendingAddSet: 'Adding set...',
      successAddSet: 'Set added',
      undoRemoveSet: 'Removing added set...',
      successSetRemoved: 'Added set removed',
      pendingRemoveSet: 'Removing set...',
      successSetDeleted: 'Set removed',
      undoRestoreSet: 'Restoring set...',
      successSetRestored: 'Set restored',
      errSaveSet: 'Failed to save set value.',
      pendingMarkDone: 'Marking set done...',
      pendingUpdateSet: 'Updating set...',
      setDoneRestStarted: 'Set done · Rest started',
      setUnmarked: 'Set unmarked',
      undoSetStatus: 'Reverting set status...',
      successSetStatusRestored: 'Set status restored',
      pendingUpdateEx: 'Updating exercise...',
      reopenedMsg: 'Exercise reopened',
      undoStatus: 'Restoring status...',
      statusRestored: 'Status restored',
      pendingCompleteEx: 'Completing exercise...',
      completedMsg: 'Exercise completed',
      undoCompletion: 'Reverting completion...',
      completionUndone: 'Exercise completion undone',
      pendingFinishingEx: 'Finishing exercise...',
      markedFinishedMsg: 'Exercise marked finished',
      revertingMsg: 'Reverting...',
      exerciseRestoredMsg: 'Exercise restored',
      pendingSkippingEx: 'Skipping exercise...',
      skippedMsg: 'Exercise skipped',
      skipUndoneMsg: 'Skip undone',
      pendingSavingMedia: 'Saving media...',
      successMediaSaved: 'Exercise media saved',
      errSaveMedia: 'Failed to save media.',
      undoMedia: 'Reverting media...',
      mediaUndone: 'Media change undone',
      pendingRemovingPhoto: 'Removing photo...',
      successPhotoRemoved: 'Photo removed',
      undoPhoto: 'Restoring photo...',
      photoRestored: 'Photo restored',
      errSaveNotes: 'Could not save exercise notes.',
      pendingSavingWorkout: 'Saving completed workout...',
      errFinishWorkout: 'Failed to finish workout.',
      undoReopenWorkout: 'Reopening active workout...',
      workoutReopened: 'Active workout reopened',
      pendingDiscardingWorkout: 'Discarding active workout...',
      successDiscarded: 'Active workout discarded',
      errDiscardWorkout: 'Failed to discard workout.',
      undoRestoreWorkout: 'Restoring active workout...',
      workoutRestored: 'Active workout restored'
    },
    libraryModal: {
      errDuplicateName: 'An exercise with this name already exists in that muscle group.',
      errDeleteFailed: 'Failed to remove exercise.',
      pendingDelete: 'Removing exercise...',
      successDeleted: 'Removed from library',
      undoRestoring: 'Restoring exercise...',
      undoRestored: 'Exercise restored'
    },
    pwa: {
      installedOnDevice: 'Installed on Device',
      installApp: 'Install App',
      installOnIOS: 'Install on iOS',
      iosTitle: 'Install on iPhone / iPad',
      iosStep1: '1. Tap the Share button in the Safari toolbar.',
      iosStep2: '2. Scroll down and tap Add to Home Screen.',
      iosStep3: '3. Tap Add to use EMAAN FIT offline.',
      gotIt: 'Got It',
      installGuide: 'Install Guide',
      manualTitle: 'Install EMAAN FIT App',
      manualDesc: 'Open your browser menu and select Install App or Add to Home screen to run EMAAN FIT as an offline app.',
      offlineBanner: 'Offline mode — all workouts, logs, and photos remain saved locally.'
    },
    media: {
      playVideo: 'Play video',
      viewPhoto: 'View photo',
      closePreview: 'Close media preview',
      cameraUnavailable: 'Live camera access is unavailable in this browser.',
      cameraPermissionErr: 'Could not open camera. Please allow camera permission in your browser settings.',
      unsupportedFile: 'Unsupported file.',
      streamNotReady: 'Camera stream is not ready yet.',
      captureFailed: 'Could not capture photo.',
      videoNotSupported: 'Video recording is not supported on this device browser.',
      videoTooLarge: 'Video too large.',
      uploadPhotoVideo: 'Upload Photo / Video',
      upload: 'Upload',
      replace: 'Replace',
      camera: 'Camera',
      removeMedia: 'Remove media',
      flipCamera: 'Flip camera',
      flip: 'Flip',
      closeCamera: 'Close camera',
      retryCamera: 'Retry Camera',
      startingCamera: 'Starting camera...',
      photoMode: 'Photo',
      videoMode: 'Video',
      takePhoto: 'Take Photo',
      stopAndSaveVideo: 'Stop & Save Video',
      startRecording: 'Start Recording'
    },
    calendar: {
      title: 'Calendar',
      subtitle: 'Monthly attendance and training consistency',
      monthlyProgress: 'Month Progress',
      attended: 'Attended',
      today: 'Today',
      restDay: 'Rest Day',
      jumpToToday: 'Today',
      workoutsOnDate: 'Workouts on this day',
      noWorkoutsOnDate: 'No workouts logged for this day.',
      duration: 'Duration',
      daysOfWeek: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      months: [
        'January',
        'February',
        'March',
        'April',
        'May',
        'June',
        'July',
        'August',
        'September',
        'October',
        'November',
        'December'
      ]
    },
    nutrition: {
      title: 'Nutrition',
      subtitle: 'Log meals and monitor daily calorie intake',
      todaysMeals: "Today's Meals",
      dailyGoal: 'Daily Calorie Goal',
      totalCalories: 'Total Calories',
      remainingCalories: 'Remaining',
      overBy: 'Over by',
      logMealBtn: 'Log Meal',
      mealTime: 'Time',
      mealCategory: 'Meal Category',
      categories: {
        Breakfast: 'Breakfast',
        Lunch: 'Lunch',
        Dinner: 'Dinner',
        Snack: 'Snack'
      },
      foodItems: 'Food Items',
      foodName: 'Food / Dish Name',
      foodCalories: 'Calories (kcal)',
      foodDescription: 'Portion / Description',
      addFoodItem: 'Add Food',
      mealNotes: 'Meal Notes (optional)',
      mealNotesPlaceholder: 'Notes about this meal...',
      saveMeal: 'Save Meal',
      editMeal: 'Edit Meal',
      deleteMeal: 'Delete Meal',
      confirmDeleteMeal: 'Are you sure you want to delete this meal?',
      noMealsDate: 'No meals logged for this date.',
      noMealsDesc: 'Tap "Add Meal" to record your food and calories.',
      photoLabel: 'Meal Photo',
      disabledTitle: 'Nutrition Tracking Disabled',
      disabledDesc: 'Nutrition and calorie logging are currently turned off. You can enable them anytime in Settings.',
      openSettings: 'Open Settings',
      enableNow: 'Enable Now',
      todayLabel: 'Today',
      dailyCalories: 'Daily Calories',
      setGoal: 'Set Goal',
      mealsCountTitle: 'Meals',
      jumpToToday: 'Jump to Today',
      noMealsToday: 'No meals recorded today.',
      noMealsOnDate: 'No meals recorded on',
      addMealBtn: 'Add Meal',
      itemSingular: 'item',
      itemPlural: 'items',
      itemNumberPrefix: 'Item #',
      foodNamePlaceholder: 'Food name (e.g., Grilled Chicken)',
      caloriesPlaceholder: 'kcal (0)',
      descriptionPlaceholder: 'Description / portion (optional)',
      errDateTime: 'Please enter both a meal date and time.',
      errAtLeastOneFood: 'Please enter at least one food item with a name.',
      errCaloriesRange: 'Calories must be between 0 and 25,000.',
      errInvalidImage: 'Invalid image file.',
      pendingSaveMeal: 'Saving meal...',
      errSaveMeal: 'Could not save meal.',
      undoRestoreMeal: 'Restoring previous meal...',
      undoRemoveMeal: 'Removing saved meal...',
      mealUndone: 'Meal changes undone',
      mealRemoved: 'Meal removed',
      pendingDeleteMeal: 'Deleting meal...',
      errDeleteMeal: 'Failed to delete meal.',
      mealNotFound: 'Meal could not be found.',
      mealRestored: 'Meal restored',
      pendingRemoveFood: 'Removing food item...',
      errRemoveFood: 'Failed to remove food item.',
      foodNotFound: 'Food item could not be found.',
      foodRestored: 'Food item restored',
      pendingEnableNutrition: 'Enabling nutrition tracking...',
      successEnableNutrition: 'Nutrition tracking enabled',
      errEnableNutrition: 'Could not enable nutrition tracking.',
      undoSetting: 'Restoring setting...',
      nutritionDisabledMsg: 'Nutrition tracking disabled'
    },
    bodyWeight: {
      title: 'Body Weight',
      subtitle: 'Track your weight changes and progress',
      currentWeight: 'Current Weight',
      startingWeight: 'Starting Weight',
      targetWeight: 'Target Weight',
      totalChange: 'Total Change',
      toTarget: 'To Target',
      addMeasurement: 'Add Measurement',
      weightKgLabel: 'Weight (kg)',
      dateLabel: 'Date',
      notesLabel: 'Notes (optional)',
      saveMeasurement: 'Save',
      editMeasurement: 'Edit Measurement',
      deleteMeasurement: 'Delete Measurement',
      confirmDeleteWeight: 'Are you sure you want to delete this weight entry?',
      historyTitle: 'Measurement History',
      chartTitle: 'Weight Progress',
      noMeasurementsYet: 'No measurements logged yet.',
      gained: 'gained',
      lost: 'lost',
      maintained: 'maintained',
      latest: 'Latest',
      previous: 'Previous',
      totalChangeLabel: 'Total Change',
      targetReached: 'Target reached',
      aboveTarget: 'above target',
      belowTarget: 'below target',
      noTargetSet: 'No target weight set yet.',
      editGoal: 'Edit Goal',
      setTarget: 'Set Target',
      weightPlaceholder: 'e.g. 70.5',
      notesPlaceholder: 'Notes (optional, e.g., morning fasted)',
      noChartDataYet: 'Log weight measurements below to view your progress chart.',
      errInvalidWeight: 'Please enter a valid weight in kg.',
      pendingSaveWeight: 'Saving measurement...',
      errSaveWeight: 'Failed to save measurement.',
      undoRemoveWeight: 'Removing measurement...',
      weightUndone: 'Measurement undone',
      pendingUpdateWeight: 'Updating measurement...',
      successUpdateWeight: 'Measurement updated',
      errUpdateWeight: 'Failed to update measurement.',
      undoRestoreWeight: 'Restoring measurement...',
      editUndone: 'Measurement edit undone',
      pendingDeleteWeight: 'Deleting measurement...',
      successDeleteWeight: 'Measurement deleted',
      errDeleteWeight: 'Failed to delete measurement.',
      weightRestored: 'Measurement restored'
    },
    reports: {
      title: 'Reports',
      subtitle: 'Analyze performance and export PDF reports',
      exportPdf: 'Export PDF',
      exporting: 'Creating...',
      period: 'Report Period',
      currentMonth: 'This Month',
      previousMonth: 'Last Month',
      customRange: 'Custom',
      startDate: 'Start Date',
      endDate: 'End Date',
      summaryStats: 'Period Summary',
      totalWorkouts: 'Total Workouts',
      attendanceRate: 'Attendance Rate',
      totalTrainingTime: 'Total Training Time',
      avgDuration: 'Avg Session Length',
      weightChange: 'Weight Change',
      nutritionAverage: 'Avg Daily Calories',
      recentSessions: 'Sessions in Period',
      noDataPeriod: 'No workout data found for the selected date range.',
      invalidRangeError: 'Start date must be before or equal to end date.',
      creating: 'Creating...',
      reportPreviewTitle: 'EMAAN FIT Report Preview',
      toWord: 'to',
      localPdf: 'Local PDF',
      attendanceLabel: 'Attendance',
      sessionsAndTime: 'Sessions & Time',
      weightLogs: 'Weight Logs',
      mealsLogged: 'Meals Logged',
      disabledStatus: 'Disabled',
      pdfDescription: 'PDF reports include your fitness profile, attendance progress, workout sessions and sets, body-weight chart, nutrition summary, personal reflections, and a final progress summary.',
      completedWorkoutsCount: 'Completed Workouts',
      noCompletedWorkouts: 'No completed workouts in this period.',
      pendingPdf: 'Generating PDF report...',
      successPdf: 'PDF report downloaded',
      errPdf: 'Failed to generate PDF report.',
      pdfTitle: 'EMAAN FIT — Fitness Progress Journal',
      pdfPeriod: 'Period',
      pdfGenerated: 'Generated',
      pdfAthlete: 'Athlete',
      pdfMetricCol: 'Summary Metric',
      pdfValueCol: 'Recorded Value',
      pdfDateRange: 'Date Range',
      pdfAttendanceDays: 'Attendance Days',
      pdfTotalSessions: 'Total Completed Sessions',
      pdfTotalDuration: 'Total Workout Duration',
      pdfBodyWeightPeriod: 'Body Weight (Period)',
      pdfChangeWord: 'change',
      pdfNoWeightInPeriod: 'No measurements in period',
      pdfNoWeightRecorded: 'No measurements recorded',
      pdfNutritionLogging: 'Nutrition Logging',
      pdfMealsLoggedCount: 'meal(s) logged',
      pdfGoalPrefix: 'Goal',
      pdfWorkoutDetails: 'Workout Details',
      pdfNoCompletedSessions: 'No completed workout sessions recorded during this period.',
      pdfSessionNotes: 'Session Notes',
      pdfExerciseCol: 'Exercise',
      pdfSetCol: 'Set',
      pdfPlannedCol: 'Planned',
      pdfActualCol: 'Actual',
      pdfStatusCol: 'Status',
      pdfLogged: 'Logged',
      pdfIncomplete: 'Incomplete',
      pdfDone: 'Done',
      pdfBodyWeightProgress: 'Body Weight Progress',
      pdfNoWeightShort: 'No body weight measurements logged in this period.',
      pdfDateCol: 'Date',
      pdfWeightKgCol: 'Weight (kg)',
      pdfTargetKgCol: 'Target (kg)',
      pdfNotesCol: 'Notes',
      pdfNutritionSummary: 'Nutrition Summary',
      pdfNoMealsPeriod: 'No meals recorded during this period.',
      pdfNoItems: 'No items',
      pdfCategoryCol: 'Category',
      pdfTimeCol: 'Time',
      pdfFoodItemsCol: 'Food Items',
      pdfMealCaloriesCol: 'Meal Calories',
      pdfDailyTotalCol: 'Daily Total',
      pdfDailyGoalCol: 'Daily Goal',
      pdfBalanceCol: 'Balance',
      pdfNotSet: 'Not set',
      pdfUnder: 'under',
      pdfOver: 'over',
      pdfFooterBrand: 'EMAAN FIT · Personal Progress Journal',
      pdfPageOf: 'Page',
      pdfOfWord: 'of',
      pdfCoverSubtitle: 'Personal training, body composition, nutrition, and reflection record.',
      pdfRunningHeader: 'EMAAN FIT · Fitness Progress Journal',
      pdfSectionProfile: 'Personal Fitness Profile & Goals',
      pdfSectionAttendance: 'Workout Attendance & Progress',
      pdfSectionSessions: 'Workout Session History',
      pdfSectionExerciseDetails: 'Exercise Details & Individual Sets',
      pdfSectionBodyWeight: 'Body-Weight Progress & Chart',
      pdfSectionNutrition: 'Nutrition & Calorie Summary',
      pdfSectionReflections: 'Personal Reflections',
      pdfSectionFinalSummary: 'Final Progress Summary',
      pdfFieldCol: 'Profile Item',
      pdfProfileName: 'Athlete Name',
      pdfProfileAge: 'Age',
      pdfYearsUnit: 'years',
      pdfProfileHeight: 'Height',
      pdfCmUnit: 'cm',
      pdfProfileGender: 'Gender',
      pdfProfileGoal: 'Primary Fitness Goal',
      pdfStartingWeight: 'Starting Weight',
      pdfCurrentWeight: 'Current Weight',
      pdfTargetWeight: 'Target Weight',
      pdfWeeklyTarget: 'Weekly Workout Target',
      pdfMonthlyTarget: 'Monthly Attendance Target',
      pdfDailyCalorieGoal: 'Daily Calorie Goal',
      pdfAvgSessionDuration: 'Average Session Duration',
      pdfMuscleFocus: 'Muscle Focus',
      pdfExercisesAndSets: 'Exercises & Completed Sets',
      pdfExercisesWord: 'exercises',
      pdfCompletedSetsWord: 'completed sets',
      pdfDurationCol: 'Duration',
      pdfMusclesCol: 'Muscle Groups',
      pdfExercisesCountCol: 'Exercises',
      pdfRepTargetPrefix: 'Target',
      pdfRepsUnit: 'reps',
      pdfWeightMeasurementsCount: 'Measurements Logged',
      pdfPeriodStartWeight: 'First Weight in Period',
      pdfPeriodLatestWeight: 'Latest Weight in Period',
      pdfNetChange: 'Period Weight Change',
      pdfSinglePointNote: 'One body-weight measurement was recorded in this period; a progress chart appears when two or more entries are logged.',
      pdfAvgDailyCalories: 'Average Daily Calories',
      pdfTotalPeriodCalories: 'Total Recorded Calories',
      pdfDaysLoggedCount: 'Days Logged',
      pdfMealsSectionLabel: 'Meal Log',
      pdfDailyTotalsSectionLabel: 'Daily Calorie Summary',
      pdfReflectionCol: 'Reflection Entry',
      pdfNoRecordPeriod: 'No completed workouts, body-weight measurements, nutrition logs, or personal reflections were recorded in this reporting period.',
      pdfSummaryAttendanceLine: 'Training Attendance',
      pdfSummaryWeightLine: 'Body Weight',
      pdfSummaryNutritionLine: 'Nutrition',
      pdfSummaryReflectionsLine: 'Personal Reflections',
      pdfReflectionsCountWord: 'recorded reflection entries'
    },
    profile: {
      title: 'My Profile',
      subtitle: 'Manage personal details and fitness targets',
      personalInfo: 'About You',
      name: 'Name or Nickname',
      namePlaceholder: 'e.g. Alex',
      age: 'Age',
      agePlaceholder: 'e.g. 26',
      height: 'Height (cm)',
      heightPlaceholder: 'e.g. 178',
      gender: 'Gender',
      genderUnset: 'Select gender (optional)',
      genderMale: 'Male',
      genderFemale: 'Female',
      genderPreferNot: 'Prefer not to say',
      bodyInfo: 'Your Body',
      currentWeight: 'Current Body Weight (kg)',
      targetWeight: 'Target Body Weight (kg)',
      startingWeight: 'Starting Body Weight (optional)',
      fitnessGoal: 'Your Fitness Goal',
      trainingGoals: 'Your Training Goals',
      weeklyTarget: 'Weekly Workout Target (days)',
      monthlyTarget: 'Monthly Attendance Target (days)',
      calorieTarget: 'Daily Calorie Target (kcal)',
      language: 'Application Language',
      saveProfileBtn: 'Save Profile Changes',
      profileSavedSuccess: 'Profile saved successfully',
      validationRequired: 'Please fill in all required fields marked in red.',
      undoPendingProfile: 'Restoring previous profile...',
      undoProfileDone: 'Profile changes undone'
    },
    settings: {
      title: 'Settings',
      subtitle: 'Customize application preferences and storage',
      attendanceAndTargets: 'Goals & Targets',
      monthlyGoalLabel: 'Monthly Attendance Target (days)',
      weeklyGoalLabel: 'Weekly Workout Target (days)',
      calorieGoalLabel: 'Daily Calorie Target (kcal)',
      minRepsLabel: 'Default Minimum Reps',
      maxRepsLabel: 'Default Maximum Reps',
      defaultRestLabel: 'Default Rest Time (seconds)',
      featuresSection: 'Features & Notifications',
      calorieTrackingLabel: 'Nutrition & Calorie Tracking',
      dailyInspirationLabel: 'Daily Inspiration Card',
      religiousRemindersLabel: 'Quran & Hadith Inspiration',
      languageSection: 'Language',
      languageLabel: 'Application Language',
      backupSection: 'Data Backup & Restore',
      backupDesc: 'Export an offline JSON backup or restore an existing backup file.',
      exportBackupBtn: 'Export JSON',
      importBackupBtn: 'Import JSON',
      storageSection: 'Offline App & Storage',
      storagePersisted: 'Persistent local storage active',
      persistStorageBtn: 'Request Persistent Browser Storage',
      clearDataSection: 'Danger Zone',
      clearDataWarning: 'Permanently erase all local workouts, meals, weights, and profile data from this device.',
      clearAllDataBtn: 'Clear All Application Data',
      confirmClearTitle: 'Erase All Local Data?',
      confirmClearMsg: 'This permanently removes your profile, workouts, body weight history, meals, reflections, and photos from this device.',
      typeToConfirm: 'Type DELETE to confirm:',
      settingsSavedSuccess: 'Settings saved successfully',
      backToMore: 'Back to More',
      editProfile: 'Edit Profile',
      trainingGoalsAndPrefs: 'Training Goals & Preferences',
      monthlyDays: 'Monthly Days',
      weeklyTarget: 'Weekly Target',
      minRepTarget: 'Min Rep Target',
      maxRepTarget: 'Max Rep Target',
      restTimerSec: 'Rest Timer (s)',
      weightUnit: 'Weight Unit',
      dailyCalorieOptional: 'Daily Calorie Goal (optional)',
      notSetOptional: 'Not set (optional)',
      savePrefsBtn: 'Save Preferences',
      featuresAndInspiration: 'Features & Inspiration',
      quranHadithLabel: 'Quran & Hadith Inspiration',
      offlineAppAndStorage: 'Offline App & Storage',
      allDataPrivate: 'All data stays private on this device',
      requestPersistBtn: 'Request Persistent Browser Storage',
      storagePrivacyNote: 'Because EMAAN FIT stores all records and photos privately on your device without cloud accounts, clearing browser site data or losing your device can erase local data. Export a JSON backup regularly.',
      dataManagementTitle: 'Data Management & Backup',
      importModeLabel: 'Import Mode:',
      exportJson: 'Export JSON',
      importJson: 'Import JSON',
      replaceModalTitle: 'Replace Existing Data?',
      replaceModalDesc: 'Importing in Replace mode will overwrite your current local workouts, meals, body weight logs, reflections, and photos.',
      exportBackupFirstBtn: 'Export Current Backup First',
      yesReplaceAllBtn: 'Yes, Replace All',
      eraseModalTitle: 'Erase All Local Data?',
      eraseModalDesc: 'This permanently removes your profile, workouts, body weight history, meals, reflections, and photos from this device.',
      exportBeforeEraseBtn: 'Export Backup Before Erasing',
      eraseEverythingBtn: 'Erase Everything',
      erasing: 'Erasing...',
      persistUnavailable: 'Persistent storage API is not available in this browser.',
      persistGranted: 'Persistent browser storage enabled',
      persistDeclined: 'Browser declined automatic storage persistence.',
      persistFailed: 'Failed to request persistent browser storage.',
      errMonthlyRange: 'Monthly days goal must be between 1 and 31.',
      errWeeklyRange: 'Weekly target must be between 1 and 7 days.',
      errRepsRange: 'Rep targets must be >= 1 and Max reps must be >= Min reps.',
      errRestMin10: 'Default rest timer must be at least 10 seconds.',
      errCaloriePositive: 'Daily calorie goal must be positive or left empty.',
      pendingSavePrefs: 'Saving preferences...',
      errSavePrefs: 'Failed to save settings.',
      undoPrevSettings: 'Restoring previous settings...',
      settingsUndone: 'Settings changes undone',
      pendingClearCal: 'Clearing calorie goal...',
      successClearCal: 'Daily calorie goal cleared',
      undoRestoreCal: 'Restoring calorie goal...',
      calRestored: 'Calorie goal restored',
      pendingExport: 'Exporting JSON backup...',
      successExport: 'Backup exported successfully',
      errExport: 'Failed to export backup.',
      errInvalidBackupFile: 'Invalid backup JSON file.',
      pendingMerge: 'Merging backup...',
      successMerge: 'Backup merged without duplicates',
      errMerge: 'Failed to merge backup.',
      errReadFile: 'Could not read the selected file.',
      pendingRestore: 'Restoring backup...',
      successRestore: 'Backup restored successfully',
      errRestore: 'Failed to restore backup.',
      undoRevertRestore: 'Reverting backup restore...',
      prevDataRestored: 'Previous data restored',
      pendingEraseAll: 'Erasing all local data...',
      successEraseAll: 'All local data cleared',
      errEraseAll: 'Failed to clear local data.'
    },
    more: {
      title: 'More',
      subtitle: 'Profile, preferences, reports and utilities',
      taglineHeader: 'EMAAN FIT · Discipline in action. Gratitude in the heart.',
      taglineFooter: 'Stronger Every Day. Grateful Every Step.',
      profile: 'Profile',
      profileDesc: 'Personal info, body goals & workout targets',
      bodyWeight: 'Body Weight',
      bodyWeightDesc: 'Weight measurements, history & progress chart',
      reports: 'Reports',
      reportsDesc: 'Monthly & custom summaries, PDF export',
      settings: 'Settings',
      settingsDesc: 'Goals, inspiration, backup & offline storage',
      emptyStates: 'Empty States',
      emptyStatesDesc: 'Preview application states when no data is recorded',
      developerContact: 'Developer Contact',
      developerRole: 'Creator & Developer',
      contactOnFacebook: 'Open AB EMAAN Facebook profile',
      facebookLabel: 'Facebook',
      version: 'EMAAN FIT v2.0 · Offline Ready'
    },
    emptyStates: {
      title: 'Empty States Showcase',
      subtitle: 'Visual preview of screens before data is recorded',
      backToMore: 'Back to More',
      dashboardTitle: 'Dashboard Empty State',
      dashboardDesc: 'Displayed when no workouts or attendance records exist yet.',
      workoutsTitle: 'No Workouts Yet',
      workoutsDesc: 'When you start your first workout, your statistics, attendance calendar, and progress trends will appear here.',
      calendarTitle: 'Calendar Empty State',
      calendarDesc: 'Displayed for rest days or months with no training sessions.',
      nutritionTitle: 'No Nutrition Logs Today',
      nutritionDesc: 'Log your meals and food calories to track your daily nutrition targets effortlessly.',
      weightTitle: 'Weight Empty State',
      weightDesc: 'Displayed when no body weight measurements have been logged.',
      reportsTitle: 'Reports Empty State',
      reportsDesc: 'Displayed when no workout records exist in the selected period.'
    }
  },

  ckb: {
    common: {
      save: 'پاشەکەوتکردن',
      cancel: 'هەڵوەشاندنەوە',
      delete: 'سڕینەوە',
      edit: 'دەستکاری',
      close: 'داخستن',
      back: 'گەڕانەوە',
      done: 'تەواو',
      add: 'زیادکردن',
      search: 'گەڕان',
      loading: 'بارکردن...',
      success: 'بە سەرکەوتوویی پاشەکەوت کرا',
      error: 'هەڵەیەک ڕوویدا',
      undo: 'پاشگەزبوونەوە',
      confirm: 'پەسەندکردن',
      yes: 'بەڵێ',
      no: 'نەخێر',
      days: 'ڕۆژ',
      hours: 'کاتژمێر',
      mins: 'خولەک',
      secs: 'چرکە',
      kg: 'کگم',
      cal: 'کالۆری',
      reps: 'دووبارە',
      sets: 'سێت',
      optional: 'ئارەزوومەندانە',
      required: 'پێویستە',
      all: 'هەموو',
      none: 'هیچ',
      details: 'وردەکاری',
      completed: 'تەواوکراو',
      skipped: 'پەڕێندراو',
      pr: 'تۆماری نوێ',
      previous: 'پێشوو',
      custom: 'تایبەت',
      saving: 'پاشەکەوتکردن...',
      working: 'کارکردن...',
      initializing: 'ئامادەکردنی EMAAN FIT...',
      actionNotifications: 'ئاگادارکردنەوەی کردارەکان',
      dismissNotification: 'داخستنی ئاگادارکردنەوە',
      restoringState: 'گەڕاندنەوەی دۆخی پێشوو...',
      changeUndone: 'گۆڕانکاری هەڵوەشێنرایەوە',
      couldNotUndo: 'نەتوانرا کردارەکە هەڵبوەشێنرێتەوە.',
      operationFailed: 'کردارەکە سەرکەوتوو نەبوو. تکایە دووبارە هەوڵبدە.',
      clear: 'سڕینەوە',
      enabled: 'چالاکە',
      disabled: 'ناچالاکە',
      show: 'نیشاندان',
      replace: 'گۆڕینەوە',
      merge: 'تێکەڵکردن'
    },
    nav: {
      dashboard: 'سەرەکی',
      workouts: 'مەشقەکان',
      calendar: 'ڕۆژمێر',
      nutrition: 'خۆراک',
      more: 'زیاتر'
    },
    dashboard: {
      welcome: 'بەخێربێیت',
      welcomeBack: 'بەخێربێیتەوە',
      monthlyAttendance: 'ئامادەبوونی مانگانە',
      daysLeft: 'ڕۆژ ماوە',
      weeklyProgress: 'پێشکەوتنی مەشقی هەفتانە',
      monSun: 'دووشەممە – یەکشەممە',
      gymDays: 'ڕۆژانی هۆڵ',
      sessions: 'مەشقەکان',
      trainingHours: 'کاتژمێری ڕاهێنان',
      currentWeight: 'کێش',
      targetWeight: 'ئامانج',
      goal: 'ئامانج',
      lastWorkout: 'دواین مەشق',
      noWorkoutsYet: 'هێشتا هیچ مەشقێک تەواو نەکراوە. ئەمڕۆ دەست بە گەشتەکەت بکە!',
      startWorkout: 'دەستپێکردنی مەشق',
      activeWorkoutInProgress: 'مەشقێکی چالاک لە کاردایە',
      resumeWorkout: 'بەردەوامبوون لە مەشق',
      todaysNutrition: 'خۆراکی ئەمڕۆ',
      caloriesLogged: 'کالۆری تۆمارکراو',
      remaining: 'ماوە',
      overGoal: 'زیاد لە ئامانج بە',
      logMeal: 'تۆمارکردنی ژەم',
      dailyInspiration: 'ئیلهامبەخشی ڕۆژانە',
      dailyReflection: 'سوپاسگوزاری و تێڕامانی ڕۆژانە',
      reflectionPrompt: 'ئەمڕۆ سوپاسگوزاری کام نیعمەت یان دەستکەوتی وەرزشیت؟',
      reflectionPlaceholder: 'تێڕامانی ڕۆژانەت بنووسە...',
      saveReflection: 'پاشەکەوتکردنی تێڕامان',
      reflectionSaved: 'تێڕامان پاشەکەوت کرا'
    },
    workouts: {
      title: 'مەشقەکان',
      subtitle: 'بەدواداچوون بۆ ڕاهێنان و ئاستی وەرزشیت بکە',
      startNewWorkout: 'دەستپێکردنی مەشق',
      workoutHistory: 'مێژووی مەشقەکان',
      exerciseLibrary: 'کتێبخانەی مەشقەکان',
      searchWorkouts: 'گەڕان بەدوای مەشق، ماسولکە، یان تێبینی...',
      allMuscleGroups: 'هەموو بەشەکان',
      clearFilters: 'سڕینەوەی فلتەرەکان',
      noWorkoutsFound: 'هیچ مەشقێک نەدۆزرایەوە کە لەگەڵ گەڕانەکەتدا بێتەوە.',
      selectDate: 'بەروار',
      workoutDate: 'بەرواری مەشق',
      startTime: 'کاتی دەستپێک',
      endTime: 'کاتی کۆتایی',
      durationMinutes: 'ماوە',
      muscleGroups: 'ماسولکە ئامانجدارەکان',
      notes: 'تێبینییەکان',
      notesPlaceholder: 'تێبینی لەسەر مەشق یان ئامێرەکان بنووسە...',
      editWorkout: 'دەستکاری مەشق',
      deleteWorkout: 'سڕینەوەی مەشق',
      confirmDeleteTitle: 'سڕینەوەی دانیشتنی مەشق',
      confirmDeleteMsg: 'ئایا دڵنیایت لە سڕینەوەی ئەم مەشقە؟ ئەم کارە ناگەڕێتەوە.',
      viewDetails: 'بینینی وردەکاری',
      noExercisesInWorkout: 'هیچ مەشقێک بۆ ئەم دانیشتنە تۆمار نەکراوە.',
      addSet: 'زیادکردنی سێت'
    },
    prep: {
      title: 'ئامادەکاری مەشق',
      step1Title: 'گرووپی ماسولکە',
      step1Subtitle: 'ئەو ماسولکانە هەڵبژێرە کە ڕاهێنانیان پێدەکەیت',
      step2Title: 'هەڵبژاردنی مەشقەکان',
      step2Subtitle: 'مەشقەکان لە کتێبخانە هەڵبژێرە یان مەشقی تایبەت زیادبکە',
      step3Title: 'ڕێکخستنی سێت و دووبارەکردنەوە',
      step3Subtitle: 'دیاریکردنی سێت، مەودای دووبارە، و کاتی پشوو بۆ هەر مەشقێک',
      dateLabel: 'بەرواری مەشق',
      selectMusclesPrompt: 'تکایە بەلایەنی کەمەوە یەک گرووپی ماسولکە هەڵبژێرە',
      searchExercisePlaceholder: 'گەڕان لە مەشقەکاندا...',
      addExercise: 'زیادکردنی مەشق',
      addCustomExercise: 'زیادکردنی مەشقی تایبەت',
      customExerciseName: 'ناوی مەشق',
      customMuscleGroup: 'گرووپی ماسولکە',
      targetRepRange: 'مەودای دووبارەکردنەوەی ئامانج',
      minReps: 'کەمترین دووبارە',
      maxReps: 'زۆرترین دووبارە',
      restTime: 'کاتی پشوو',
      startWorkoutBtn: 'دەستپێکردنی مەشق ئێستا',
      nextStep: 'هەنگاوی دواتر',
      prevStep: 'گەڕانەوە',
      noExercisesSelected: 'تکایە بەلایەنی کەمەوە یەک مەشق هەڵبژێرە بۆ بەردەوامبوون.',
      addedCount: 'زیادکراو',
      selectedExercisesCount: 'مەشقە هەڵبژێردراوەکان',
      selectFromLibraryDesc: 'مەشقەکان لە کتێبخانەی خوارەوە هەڵبژێرە یان مەشقی تایبەت زیادبکە.',
      moveUp: 'بردنە سەرەوە',
      moveDown: 'بردنە خوارەوە',
      removeExercise: 'لابردنی مەشق',
      nextConfigureSets: 'دواتر: ڕێکخستنی سێتەکان',
      customExerciseBtn: 'مەشقی تایبەت',
      customNamePlaceholder: 'ناوی مەشق (وەک: پەستانی سینگ)',
      addAndSelect: 'زیادکردن و هەڵبژاردن',
      allGroupsToggle: 'هەموو بەشەکان',
      selectedToggle: 'هەڵبژێردراو',
      noMatchingExercises: 'هیچ مەشقێکی گونجاو نەدۆزرایەوە. لە سەرەوە مەشقی تایبەت زیادبکە.',
      restTimerAllTitle: 'کاتژمێری پشوو (هەموو مەشقەکان)',
      restTimerCanChangeNote: 'لە کاتی مەشقیشدا دەتوانرێت بگۆڕدرێت',
      targetPrefix: 'ئامانج',
      defaultPrefix: 'بنەڕەتی',
      previousColon: 'پێشوو',
      setCol: 'سێت',
      weightKgCol: 'کێش (کگم)',
      repsCol: 'دووبارە',
      notesOptionalPlaceholder: 'تێبینی مەشق (ئارەزوومەندانە)',
      addEditExercisesBtn: 'زیادکردن / گۆڕینی مەشقەکان',
      reviewWorkoutBtn: 'پێداچوونەوەی مەشق',
      reviewTitle: 'پێداچوونەوەی مەشق',
      musclesLabel: 'ماسولکەکان',
      exercisesLabel: 'مەشقەکان',
      totalSetsLabel: 'کۆی سێتەکان',
      restColon: 'پشوو:',
      focusColon: 'تەرکیز:',
      dateColon: 'بەروار:',
      setPrefixShort: 'س',
      errRestRange: 'کاتی پشوو دەبێت لە نێوان ٥ بۆ ٦٠٠ چرکە بێت.',
      errMinRepsAtLeast1: 'کەمترین دووبارەکردنەوە دەبێت لانیکەم ١ بێت.',
      errMaxRepsGteMin: 'زۆرترین دووبارەکردنەوە دەبێت گەورەتر یان یەکسان بێت بە کەمترین.',
      errCustomNameRequired: 'تکایە ناوێک بۆ مەشقە تایبەتەکە بنووسە.',
      errAlreadyExists: 'ئەم مەشقە پێشتر لەو گرووپەدا هەیە.',
      errExerciseNameEmpty: 'ناوی مەشق نابێت بەتاڵ بێت.',
      pendingAddCustom: 'زیادکردنی مەشقی تایبەت...',
      successAdded: 'زیادکرا',
      errCreateCustom: 'دروستکردنی مەشقی تایبەت سەرکەوتوو نەبوو.',
      undoRemoveCustom: 'لابردنی مەشقی تایبەت...',
      undoCustomDone: 'مەشقی تایبەت هەڵوەشێنرایەوە',
      pendingUpdateEx: 'نوێکردنەوەی مەشق...',
      successUpdatedEx: 'نوێکرایەوە',
      errUpdateEx: 'نوێکردنەوەی مەشق سەرکەوتوو نەبوو.',
      undoRestoreEx: 'گەڕاندنەوەی مەشق...',
      undoEditDone: 'دەستکاری مەشق هەڵوەشێنرایەوە',
      pendingStartWorkout: 'دەستپێکردنی مەشق...',
      successStartWorkout: 'مەشق دەستیپێکرد',
      errStartWorkout: 'دەستپێکردنی مەشق سەرکەوتوو نەبوو.',
      undoCancelStart: 'هەڵوەشاندنەوەی دەستپێکی مەشق...',
      undoStartDone: 'دەستپێکی مەشق هەڵوەشێنرایەوە'
    },
    active: {
      title: 'مەشقی چالاک',
      inProgress: 'لە کاردایە',
      finishWorkout: 'کۆتایی مەشق',
      cancelWorkout: 'هەڵوەشاندنەوەی مەشق',
      confirmFinishTitle: 'کۆتاییهێنان بە مەشق',
      confirmFinishMsg: 'ئایا دەتەوێت ئەم دانیشتنەی مەشق تەواو و تۆمار بکەیت؟',
      confirmCancelTitle: 'پشتگوێخستنی مەشق',
      confirmCancelMsg: 'ئایا دڵنیایت لە هەڵوەشاندنەوەی ئەم مەشقە؟ پێشکەوتنی پاشەکەوتنەکراو لەدەستدەچێت.',
      restTimer: 'کاتی پشوو',
      restFinished: 'کاتی پشوو تەواو بوو!',
      restFinishedToast: 'کاتی پشوو تەواو بوو — ئامادەبە بۆ سێتی دواتر',
      startRest: 'دەستپێکردنی پشوو',
      skipRest: 'پەڕاندنی پشوو',
      addSet: 'زیادکردنی سێت',
      removeSet: 'سڕینەوەی سێت',
      setNumber: 'سێت',
      targetReps: 'ئامانج',
      planned: 'پلاندانراو',
      actualWeight: 'کێش (کگم)',
      actualReps: 'دووبارە',
      completeExercise: 'تەواوکردنی مەشق',
      completedStatus: 'تەواوکراو',
      skippedStatus: 'پەڕێندراو',
      skipExercise: 'پەڕاندنی مەشق',
      notesLabel: 'تێبینی مەشق',
      notesPlaceholder: 'تێبینی مەشق...',
      mediaLabel: 'وێنە / ڤیدیۆی مەشق',
      nextExercise: 'مەشقی دواتر',
      previousExercise: 'پێشوو',
      exerciseProgress: 'مەشق',
      workoutCompletedSuccess: 'مەشقەکە بە سەرکەوتوویی تەواو کرا و پاشەکەوت کرا!',
      loadingWorkout: 'بارکردنی مەشقی چالاک...',
      running: 'لە کاردایە',
      pause: 'وەستان',
      reset: 'سفرکردنەوە',
      soundBell: 'زەنگی هۆڵ (٥× بەرز)',
      soundChime: 'دەنگی هۆڵ (٥× بەرز)',
      soundClick: 'کلیکی ڕوون (٥×)',
      soundSilent: 'بێدەنگ',
      testAlarm: 'تاقیکردنەوەی زەنگ',
      currentExerciseStrip: 'مەشقی ئێستا',
      ofWord: 'لە',
      adjusted: 'دەستکاریکراو',
      noExercisesYet: 'هێشتا هیچ مەشقێک لەم دانیشتنەدا نییە.',
      discardActiveBtn: 'پشتگوێخستنی مەشقی چالاک',
      addExModalTitle: 'زیادکردنی مەشق بۆ ڕاهێنانەکە',
      createCustomExTitle: 'دروستکردنی مەشقی تایبەت',
      createAndAddBtn: 'دروستکردن و زیادکردن',
      searchLibraryPlaceholder: 'گەڕان لە کتێبخانەی مەشقەکان...',
      discardModalTitle: 'مەشقی چالاک پشتگوێ دەخەیت؟',
      discardModalDesc: 'ئەمە دانیشتنی ئێستا لادەبات بەبێ ئەوەی وەک ئامادەبوون هەژمار بکرێت. ٤ چرکەت هەیە بۆ گەڕاندنەوە.',
      keepTrainingBtn: 'بەردەوامبە لە ڕاهێنان',
      yesDiscardBtn: 'بەڵێ، پشتگوێی بخە',
      discarding: 'سڕینەوە...',
      skipModalTitle: 'پەڕاندنی مەشق؟',
      skipModalDescPrefix: 'پەڕاندنی',
      skipModalDescSuffix: '؟ سێتەکانی بە تەواونەکراوی دەمێننەوە و بە دروستی تۆمار دەکرێن.',
      yesSkipBtn: 'بەڵێ، بیپەڕێنە',
      incompleteModalTitle: 'سێتی تەواونەکراو ماونەتەوە',
      incompleteModalDescPrefix: 'هەندێک سێت لە',
      incompleteModalDescSuffix: 'هێشتا تەواو نەکراون. دەتەوێت مەشقەکە بە تەواوکراو دابنێیت؟',
      keepWorkingBtn: 'بەردەوامبوون لە کار',
      markFinishedBtn: 'نیشانکردن وەک تەواوبوو',
      finishModalTitle: 'پوختەی کۆتایی مەشق',
      durationLabel: 'ماوە',
      setsDoneLabel: 'سێتە تەواوبووەکان',
      skippedSummaryNote: 'مەشق پەڕێندرا. مەشق و سێتە تەواونەکراوەکان بە دروستی لە مێژوودا دەپارێزرێن.',
      finalNotesLabel: 'تێبینی کۆتایی مەشق (ئارەزوومەندانە)',
      finalNotesPlaceholder: 'مەشقەکە چۆن بوو؟ سوپاس بۆ خوا بۆ هێزی ئەمڕۆ...',
      continueTrainingBtn: 'بەردەوامبوون لە مەشق',
      saveAndCompleteBtn: 'پاشەکەوتکردن و تەواوکردن',
      pendingAddEx: 'زیادکردنی مەشق...',
      successAddEx: 'مەشق زیادکرا بۆ ڕاهێنان',
      errAddEx: 'زیادکردنی مەشق سەرکەوتوو نەبوو.',
      undoRemoveEx: 'لابردنی مەشق...',
      successRemoveEx: 'مەشق لابرا',
      pendingReorder: 'ڕێکخستنەوەی ڕیزبەندی...',
      successReorder: 'ڕیزبەندی مەشقەکان نوێکرایەوە',
      undoOrder: 'گەڕاندنەوەی ڕیزبەندی...',
      successOrderRestored: 'ڕیزبەندی گەڕێندرایەوە',
      pendingRemoveEx: 'لابردنی مەشق...',
      undoRestoreEx: 'گەڕاندنەوەی مەشق...',
      successRestoredEx: 'مەشق گەڕێندرایەوە',
      pendingAddSet: 'زیادکردنی سێت...',
      successAddSet: 'سێت زیادکرا',
      undoRemoveSet: 'لابردنی سێتی زیادکراو...',
      successSetRemoved: 'سێت لابرا',
      pendingRemoveSet: 'سڕینەوەی سێت...',
      successSetDeleted: 'سێت سڕایەوە',
      undoRestoreSet: 'گەڕاندنەوەی سێت...',
      successSetRestored: 'سێت گەڕێندرایەوە',
      errSaveSet: 'پاشەکەوتکردنی نرخی سێت سەرکەوتوو نەبوو.',
      pendingMarkDone: 'نیشانکردنی سێت وەک تەواو...',
      pendingUpdateSet: 'نوێکردنەوەی سێت...',
      setDoneRestStarted: 'سێت تەواو · پشوو دەستیپێکرد',
      setUnmarked: 'نیشانی سێت لابرا',
      undoSetStatus: 'گەڕاندنەوەی دۆخی سێت...',
      successSetStatusRestored: 'دۆخی سێت گەڕێندرایەوە',
      pendingUpdateEx: 'نوێکردنەوەی مەشق...',
      reopenedMsg: 'مەشق کرایەوە',
      undoStatus: 'گەڕاندنەوەی دۆخ...',
      statusRestored: 'دۆخ گەڕێندرایەوە',
      pendingCompleteEx: 'تەواوکردنی مەشق...',
      completedMsg: 'مەشق تەواو کرا',
      undoCompletion: 'هەڵوەشاندنەوەی تەواوکردن...',
      completionUndone: 'تەواوکردنی مەشق هەڵوەشێنرایەوە',
      pendingFinishingEx: 'تەواوکردنی مەشق...',
      markedFinishedMsg: 'مەشق بە تەواوبوو نیشانکرا',
      revertingMsg: 'گەڕاندنەوە...',
      exerciseRestoredMsg: 'مەشق گەڕێندرایەوە',
      pendingSkippingEx: 'پەڕاندنی مەشق...',
      skippedMsg: 'مەشق پەڕێندرا',
      skipUndoneMsg: 'پەڕاندن هەڵوەشێنرایەوە',
      pendingSavingMedia: 'پاشەکەوتکردنی میدیا...',
      successMediaSaved: 'میدیای مەشق پاشەکەوت کرا',
      errSaveMedia: 'پاشەکەوتکردنی میدیا سەرکەوتوو نەبوو.',
      undoMedia: 'گەڕاندنەوەی میدیا...',
      mediaUndone: 'گۆڕانکاری میدیا هەڵوەشێنرایەوە',
      pendingRemovingPhoto: 'لابردنی وێنە...',
      successPhotoRemoved: 'وێنە لابرا',
      undoPhoto: 'گەڕاندنەوەی وێنە...',
      photoRestored: 'وێنە گەڕێندرایەوە',
      errSaveNotes: 'نەتوانرا تێبینییەکان پاشەکەوت بکرێن.',
      pendingSavingWorkout: 'پاشەکەوتکردنی مەشقی تەواوبوو...',
      errFinishWorkout: 'تەواوکردنی مەشق سەرکەوتوو نەبوو.',
      undoReopenWorkout: 'کردنەوەی مەشقی چالاک...',
      workoutReopened: 'مەشقی چالاک کرایەوە',
      pendingDiscardingWorkout: 'پشتگوێخستنی مەشقی چالاک...',
      successDiscarded: 'مەشقی چالاک سڕایەوە',
      errDiscardWorkout: 'سڕینەوەی مەشق سەرکەوتوو نەبوو.',
      undoRestoreWorkout: 'گەڕاندنەوەی مەشقی چالاک...',
      workoutRestored: 'مەشقی چالاک گەڕێندرایەوە'
    },
    libraryModal: {
      errDuplicateName: 'مەشقێک بەم ناوە پێشتر لەو گرووپەدا هەیە.',
      errDeleteFailed: 'لابردنی مەشق سەرکەوتوو نەبوو.',
      pendingDelete: 'لابردنی مەشق...',
      successDeleted: 'لە کتێبخانە لابرا',
      undoRestoring: 'گەڕاندنەوەی مەشق...',
      undoRestored: 'مەشق گەڕێندرایەوە'
    },
    pwa: {
      installedOnDevice: 'لەسەر ئامێر دامەزراوە',
      installApp: 'دامەزراندنی ئەپ',
      installOnIOS: 'دامەزراندن لەسەر iOS',
      iosTitle: 'دامەزراندن لەسەر iPhone / iPad',
      iosStep1: '١. کرتە لە دوگمەی Share بکە لە شریتی Safari.',
      iosStep2: '٢. بڕۆ خوارەوە و کرتە لە Add to Home Screen بکە.',
      iosStep3: '٣. کرتە لە Add بکە بۆ بەکارهێنانی EMAAN FIT بە ئۆفلاین.',
      gotIt: 'تێگەیشتم',
      installGuide: 'ڕێنمایی دامەزراندن',
      manualTitle: 'دامەزراندنی ئەپی EMAAN FIT',
      manualDesc: 'مینیوی وێبگەڕەکەت بکەرەوە و Install App یان Add to Home screen هەڵبژێرە بۆ کارپێکردنی EMAAN FIT بە ئۆفلاین.',
      offlineBanner: 'دۆخی ئۆفلاین — هەموو مەشق، تۆمار و وێنەکان لەسەر ئامێرەکەت پارێزراون.'
    },
    media: {
      playVideo: 'لێدانی ڤیدیۆ',
      viewPhoto: 'بینینی وێنە',
      closePreview: 'داخستنی پێشبینین',
      cameraUnavailable: 'دەستگەیشتن بە کامێرای ڕاستەوخۆ لەم وێبگەڕەدا بەردەست نییە.',
      cameraPermissionErr: 'نەتوانرا کامێرا بکرێتەوە. تکایە ڕێگەپێدانی کامێرا لە ڕێکخستنەکانی وێبگەڕ چالاک بکە.',
      unsupportedFile: 'فایل پشتگیری نەکراوە.',
      streamNotReady: 'پەخشی کامێرا هێشتا ئامادە نییە.',
      captureFailed: 'نەتوانرا وێنە بگیرێت.',
      videoNotSupported: 'تۆمارکردنی ڤیدیۆ لەم وێبگەڕەدا پشتگیری ناکرێت.',
      videoTooLarge: 'قەبارەی ڤیدیۆ زۆر گەورەیە.',
      uploadPhotoVideo: 'بارکردنی وێنە / ڤیدیۆ',
      upload: 'بارکردن',
      replace: 'گۆڕین',
      camera: 'کامێرا',
      removeMedia: 'سڕینەوەی میدیا',
      flipCamera: 'سوڕاندنی کامێرا',
      flip: 'سوڕاندن',
      closeCamera: 'داخستنی کامێرا',
      retryCamera: 'هەوڵدانەوەی کامێرا',
      startingCamera: 'کردنەوەی کامێرا...',
      photoMode: 'وێنە',
      videoMode: 'ڤیدیۆ',
      takePhoto: 'وێنەگرتن',
      stopAndSaveVideo: 'وەستان و پاشەکەوتکردن',
      startRecording: 'دەستپێکردنی تۆمارکردن'
    },
    calendar: {
      title: 'ڕۆژمێر',
      subtitle: 'ئامادەبوونی مانگانە و بەردەوامی لە هۆڵ',
      monthlyProgress: 'پێشکەوتنی مانگ',
      attended: 'ئامادەبوو',
      today: 'ئەمڕۆ',
      restDay: 'ڕۆژی پشوو',
      jumpToToday: 'ئەمڕۆ',
      workoutsOnDate: 'مەشقەکانی ئەم ڕۆژە',
      noWorkoutsOnDate: 'هیچ مەشقێک لەم ڕۆژەدا تۆمار نەکراوە.',
      duration: 'ماوە',
      daysOfWeek: ['دووشەممە', 'سێشەممە', 'چوارشەممە', 'پێنجشەممە', 'هەینی', 'شەممە', 'یەکشەممە'],
      months: [
        'کانوونی دووەم',
        'شوبات',
        'ئازار',
        'نیسان',
        'ئایار',
        'حوزەیران',
        'تەممووز',
        'ئاب',
        'ئەیلوول',
        'تشرینی یەکەم',
        'تشرینی دووەم',
        'کانوونی یەکەم'
      ]
    },
    nutrition: {
      title: 'خۆراک',
      subtitle: 'تۆمارکردنی ژەمەکان و چاودێری کالۆری ڕۆژانە',
      todaysMeals: 'ژەمەکانی ئەمڕۆ',
      dailyGoal: 'ئامانجی کالۆری ڕۆژانە',
      totalCalories: 'کۆی گشتی کالۆری',
      remainingCalories: 'ماوە',
      overBy: 'زیاد لە ئامانج بە',
      logMealBtn: 'تۆمارکردنی ژەم',
      mealTime: 'کات',
      mealCategory: 'جۆری ژەم',
      categories: {
        Breakfast: 'بەیانیان',
        Lunch: 'نیوەڕوان',
        Dinner: 'شێوان',
        Snack: 'سووکەژەم'
      },
      foodItems: 'بڕگەکانی خۆراک',
      foodName: 'ناوی خۆراک / خواردن',
      foodCalories: 'کالۆری (ککال)',
      foodDescription: 'بڕ یان پێکهاتە',
      addFoodItem: 'زیادکردنی خۆراک',
      mealNotes: 'تێبینی ژەم (ئارەزوومەندانە)',
      mealNotesPlaceholder: 'تێبینی لەسەر ژەمەکە...',
      saveMeal: 'پاشەکەوتکردنی ژەم',
      editMeal: 'دەستکاری ژەم',
      deleteMeal: 'سڕینەوەی ژەم',
      confirmDeleteMeal: 'ئایا دڵنیایت لە سڕینەوەی ئەم ژەمە؟',
      noMealsDate: 'هیچ ژەمێک بۆ ئەم بەروارە تۆمار نەکراوە.',
      noMealsDesc: 'کلیک لەسەر "زیادکردنی ژەم" بکە بۆ تۆمارکردنی خۆراکەکەت.',
      photoLabel: 'وێنەی ژەم',
      disabledTitle: 'چاودێری خۆراک ناچالاکە',
      disabledDesc: 'تۆمارکردنی خۆراک و کالۆری لە ئێستادا ناچالاک کراوە. هەر کاتێک بتەوێت دەتوانیت لە ڕێکخستنەکاندا چالاکی بکەیت.',
      openSettings: 'کردنەوەی ڕێکخستنەکان',
      enableNow: 'ئێستا چالاکی بکە',
      todayLabel: 'ئەمڕۆ',
      dailyCalories: 'کالۆری ڕۆژانە',
      setGoal: 'دیاریکردنی ئامانج',
      mealsCountTitle: 'ژەمەکان',
      jumpToToday: 'گەڕانەوە بۆ ئەمڕۆ',
      noMealsToday: 'ئەمڕۆ هیچ ژەمێک تۆمار نەکراوە.',
      noMealsOnDate: 'هیچ ژەمێک تۆمار نەکراوە لە',
      addMealBtn: 'زیادکردنی ژەم',
      itemSingular: 'بڕگە',
      itemPlural: 'بڕگە',
      itemNumberPrefix: 'بڕگەی #',
      foodNamePlaceholder: 'ناوی خۆراک (وەک: سنگی مریشک)',
      caloriesPlaceholder: 'کالۆری (٠)',
      descriptionPlaceholder: 'پێناسە / بڕ (ئارەزوومەندانە)',
      errDateTime: 'تکایە هەردوو بەروار و کاتی ژەم بنووسە.',
      errAtLeastOneFood: 'تکایە لانیکەم یەک بڕگەی خۆراک بە ناوەوە بنووسە.',
      errCaloriesRange: 'کالۆری دەبێت لە نێوان ٠ بۆ ٢٥,٠٠٠ بێت.',
      errInvalidImage: 'فایلی وێنە نادروستە.',
      pendingSaveMeal: 'پاشەکەوتکردنی ژەم...',
      errSaveMeal: 'نەتوانرا ژەمەکە پاشەکەوت بکرێت.',
      undoRestoreMeal: 'گەڕاندنەوەی ژەمی پێشوو...',
      undoRemoveMeal: 'لابردنی ژەمی پاشەکەوتکراو...',
      mealUndone: 'گۆڕانکاری ژەم هەڵوەشێنرایەوە',
      mealRemoved: 'ژەم لابرا',
      pendingDeleteMeal: 'سڕینەوەی ژەم...',
      errDeleteMeal: 'سڕینەوەی ژەم سەرکەوتوو نەبوو.',
      mealNotFound: 'ژەمەکە نەدۆزرایەوە.',
      mealRestored: 'ژەم گەڕێندرایەوە',
      pendingRemoveFood: 'لابردنی بڕگەی خۆراک...',
      errRemoveFood: 'لابردنی خۆراک سەرکەوتوو نەبوو.',
      foodNotFound: 'خۆراکەکە نەدۆزرایەوە.',
      foodRestored: 'خۆراک گەڕێندرایەوە',
      pendingEnableNutrition: 'چالاککردنی چاودێری خۆراک...',
      successEnableNutrition: 'چاودێری خۆراک چالاک کرا',
      errEnableNutrition: 'نەتوانرا چاودێری خۆراک چالاک بکرێت.',
      undoSetting: 'گەڕاندنەوەی ڕێکخستن...',
      nutritionDisabledMsg: 'چاودێری خۆراک ناچالاک کرا'
    },
    bodyWeight: {
      title: 'کێشی لەش',
      subtitle: 'بەدواداچوون بۆ گۆڕانکارییەکانی کێشت بکە',
      currentWeight: 'کێشی ئێستا',
      startingWeight: 'کێشی دەستپێک',
      targetWeight: 'کێشی ئامانج',
      totalChange: 'کۆی گۆڕانکاری',
      toTarget: 'ماوە بۆ ئامانج',
      addMeasurement: 'تۆمارکردنی کێش',
      weightKgLabel: 'کێش (کگم)',
      dateLabel: 'بەروار',
      notesLabel: 'تێبینی (ئارەزوومەندانە)',
      saveMeasurement: 'پاشەکەوتکردن',
      editMeasurement: 'دەستکاری تۆمار',
      deleteMeasurement: 'سڕینەوەی تۆمار',
      confirmDeleteWeight: 'ئایا دڵنیایت لە سڕینەوەی ئەم تۆماری کێشە؟',
      historyTitle: 'مێژووی پێوانەکان',
      chartTitle: 'پێشکەوتنی کێش',
      noMeasurementsYet: 'هێشتا هیچ پێوانەیەکی کێش تۆمار نەکراوە.',
      gained: 'زیادیکردووە',
      lost: 'کەمیکردووە',
      maintained: 'پارێزراوە',
      latest: 'دواین',
      previous: 'پێشوو',
      totalChangeLabel: 'کۆی گۆڕانکاری',
      targetReached: 'گەیشتوویتە ئامانج',
      aboveTarget: 'سەرووی ئامانج',
      belowTarget: 'خوارووی ئامانج',
      noTargetSet: 'هێشتا کێشی ئامانج دیاری نەکراوە.',
      editGoal: 'گۆڕینی ئامانج',
      setTarget: 'دیاریکردنی ئامانج',
      weightPlaceholder: 'وەک: ٧٠.٥',
      notesPlaceholder: 'تێبینی (ئارەزوومەندانە، وەک: بەیانیان بە بێ نان)',
      noChartDataYet: 'لە خوارەوە پێوانەی کێش تۆمار بکە بۆ بینینی چارتی پێشکەوتن.',
      errInvalidWeight: 'تکایە کێشێکی دروست بە کگم بنووسە.',
      pendingSaveWeight: 'پاشەکەوتکردنی پێوانە...',
      errSaveWeight: 'پاشەکەوتکردنی پێوانە سەرکەوتوو نەبوو.',
      undoRemoveWeight: 'لابردنی پێوانە...',
      weightUndone: 'پێوانە هەڵوەشێنرایەوە',
      pendingUpdateWeight: 'نوێکردنەوەی پێوانە...',
      successUpdateWeight: 'پێوانە نوێکرایەوە',
      errUpdateWeight: 'نوێکردنەوەی پێوانە سەرکەوتوو نەبوو.',
      undoRestoreWeight: 'گەڕاندنەوەی پێوانە...',
      editUndone: 'دەستکاری پێوانە هەڵوەشێنرایەوە',
      pendingDeleteWeight: 'سڕینەوەی پێوانە...',
      successDeleteWeight: 'پێوانە سڕایەوە',
      errDeleteWeight: 'سڕینەوەی پێوانە سەرکەوتوو نەبوو.',
      weightRestored: 'پێوانە گەڕێندرایەوە'
    },
    reports: {
      title: 'ڕاپۆرتەکان',
      subtitle: 'شیکاری ئاست و دابەزاندنی ڕاپۆرتی PDF',
      exportPdf: 'دەرهێنانی PDF',
      exporting: 'دروستکردن...',
      period: 'ماوەی ڕاپۆرت',
      currentMonth: 'ئەم مانگە',
      previousMonth: 'مانگی پێشوو',
      customRange: 'ماوەی دیاریکراو',
      startDate: 'بەرواری دەستپێک',
      endDate: 'بەرواری کۆتایی',
      summaryStats: 'پوختەی ماوەکە',
      totalWorkouts: 'کۆی مەشقەکان',
      attendanceRate: 'ڕێژەی ئامادەبوون',
      totalTrainingTime: 'کۆی کاتی مەشق',
      avgDuration: 'تێکڕای ماوەی هەر دانیشتنێک',
      weightChange: 'گۆڕانکاری کێش',
      nutritionAverage: 'تێکڕای کالۆری ڕۆژانە',
      recentSessions: 'دانیشتنەکان لەم ماوەیەدا',
      noDataPeriod: 'هیچ داتایەکی مەشق لەم ماوەیەدا نەدۆزرایەوە.',
      invalidRangeError: 'بەرواری دەستپێک دەبێت پێش یان هاوشێوەی بەرواری کۆتایی بێت.',
      creating: 'دروستکردن...',
      reportPreviewTitle: 'پێشبینینی ڕاپۆرتی EMAAN FIT',
      toWord: 'بۆ',
      localPdf: 'PDF ی ناوخۆیی',
      attendanceLabel: 'ئامادەبوون',
      sessionsAndTime: 'دانیشتن و کات',
      weightLogs: 'تۆمارەکانی کێش',
      mealsLogged: 'ژەمە تۆمارکراوەکان',
      disabledStatus: 'ناچالاکە',
      pdfDescription: 'ڕاپۆرتی PDF پڕۆفایل و ئامانجەکان، ئامادەبوون، دانیشتن و سێتەکانی مەشق، هێڵکاری کێشی لەش، پوختەی خۆراک، تێڕامانە کەسییەکان و پوختەی کۆتایی پێشکەوتن لەخۆدەگرێت.',
      completedWorkoutsCount: 'مەشقە تەواوبووەکان',
      noCompletedWorkouts: 'هیچ مەشقێکی تەواوبوو لەم ماوەیەدا نییە.',
      pendingPdf: 'دروستکردنی ڕاپۆرتی PDF...',
      successPdf: 'ڕاپۆرتی PDF دابەزێنرا',
      errPdf: 'دروستکردنی ڕاپۆرتی PDF سەرکەوتوو نەبوو.',
      pdfTitle: 'EMAAN FIT — دەفتەری پێشکەوتنی وەرزشی',
      pdfPeriod: 'ماوە',
      pdfGenerated: 'بەرواری دروستکردن',
      pdfAthlete: 'وەرزشکار',
      pdfMetricCol: 'پێوەر',
      pdfValueCol: 'نرخی تۆمارکراو',
      pdfDateRange: 'مەودای بەروار',
      pdfAttendanceDays: 'ڕۆژانی ئامادەبوون',
      pdfTotalSessions: 'کۆی دانیشتنە تەواوبووەکان',
      pdfTotalDuration: 'کۆی ماوەی مەشق',
      pdfBodyWeightPeriod: 'کێشی لەش (ماوەکە)',
      pdfChangeWord: 'گۆڕانکاری',
      pdfNoWeightInPeriod: 'هیچ پێوانەیەک لەم ماوەیەدا نییە',
      pdfNoWeightRecorded: 'هیچ پێوانەیەک تۆمار نەکراوە',
      pdfNutritionLogging: 'تۆمارکردنی خۆراک',
      pdfMealsLoggedCount: 'ژەم تۆمارکراوە',
      pdfGoalPrefix: 'ئامانج',
      pdfWorkoutDetails: 'وردەکاری مەشقەکان',
      pdfNoCompletedSessions: 'هیچ دانیشتنێکی تەواوبوو لەم ماوەیەدا تۆمار نەکراوە.',
      pdfSessionNotes: 'تێبینی دانیشتن',
      pdfExerciseCol: 'مەشق',
      pdfSetCol: 'سێت',
      pdfPlannedCol: 'پلان',
      pdfActualCol: 'ڕاستەقینە',
      pdfStatusCol: 'دۆخ',
      pdfLogged: 'تۆمارکراو',
      pdfIncomplete: 'تەواونەکراو',
      pdfDone: 'تەواو',
      pdfBodyWeightProgress: 'پێشکەوتنی کێشی لەش',
      pdfNoWeightShort: 'هیچ پێوانەیەکی کێش لەم ماوەیەدا تۆمار نەکراوە.',
      pdfDateCol: 'بەروار',
      pdfWeightKgCol: 'کێش (کگم)',
      pdfTargetKgCol: 'ئامانج (کگم)',
      pdfNotesCol: 'تێبینی',
      pdfNutritionSummary: 'پوختەی خۆراک',
      pdfNoMealsPeriod: 'هیچ ژەمێک لەم ماوەیەدا تۆمار نەکراوە.',
      pdfNoItems: 'بێ بڕگە',
      pdfCategoryCol: 'جۆر',
      pdfTimeCol: 'کات',
      pdfFoodItemsCol: 'خۆراکەکان',
      pdfMealCaloriesCol: 'کالۆری ژەم',
      pdfDailyTotalCol: 'کۆی ڕۆژانە',
      pdfDailyGoalCol: 'ئامانجی ڕۆژانە',
      pdfBalanceCol: 'جیاوازی',
      pdfNotSet: 'دیاری نەکراوە',
      pdfUnder: 'کەمتر',
      pdfOver: 'زیاتر',
      pdfFooterBrand: 'EMAAN FIT · دەفتەری پێشکەوتنی کەسی',
      pdfPageOf: 'لاپەڕە',
      pdfOfWord: 'لە',
      pdfCoverSubtitle: 'تۆماری ڕاهێنان، گۆڕانکاری جەستە، خۆراک و تێڕامانی کەسی.',
      pdfRunningHeader: 'EMAAN FIT · دەفتەری پێشکەوتنی وەرزشی',
      pdfSectionProfile: 'پڕۆفایلی وەرزشی و ئامانجەکان',
      pdfSectionAttendance: 'ئامادەبوون و پێشکەوتنی مەشق',
      pdfSectionSessions: 'مێژووی دانیشتنەکانی مەشق',
      pdfSectionExerciseDetails: 'وردەکاری مەشقەکان و سێتەکان',
      pdfSectionBodyWeight: 'پێشکەوتنی کێشی لەش و هێڵکاری',
      pdfSectionNutrition: 'پوختەی خۆراک و کالۆری',
      pdfSectionReflections: 'تێڕامانە کەسییەکان',
      pdfSectionFinalSummary: 'پوختەی کۆتایی پێشکەوتن',
      pdfFieldCol: 'زانیاری پڕۆفایل',
      pdfProfileName: 'ناوی وەرزشکار',
      pdfProfileAge: 'تەمەن',
      pdfYearsUnit: 'ساڵ',
      pdfProfileHeight: 'باڵا',
      pdfCmUnit: 'سم',
      pdfProfileGender: 'ڕەگەز',
      pdfProfileGoal: 'ئامانجی سەرەکی',
      pdfStartingWeight: 'کێشی دەستپێک',
      pdfCurrentWeight: 'کێشی ئێستا',
      pdfTargetWeight: 'کێشی ئامانج',
      pdfWeeklyTarget: 'ئامانجی مەشقی هەفتانە',
      pdfMonthlyTarget: 'ئامانجی ئامادەبوونی مانگانە',
      pdfDailyCalorieGoal: 'ئامانجی کالۆری ڕۆژانە',
      pdfAvgSessionDuration: 'تێکڕای ماوەی دانیشتن',
      pdfMuscleFocus: 'ماسولکە ڕاهێنراوەکان',
      pdfExercisesAndSets: 'مەشق و سێتە تەواوبووەکان',
      pdfExercisesWord: 'مەشق',
      pdfCompletedSetsWord: 'سێتی تەواوبوو',
      pdfDurationCol: 'ماوە',
      pdfMusclesCol: 'ماسولکەکان',
      pdfExercisesCountCol: 'مەشقەکان',
      pdfRepTargetPrefix: 'ئامانج',
      pdfRepsUnit: 'دووبارە',
      pdfWeightMeasurementsCount: 'ژمارەی پێوانەکان',
      pdfPeriodStartWeight: 'یەکەم کێش لە ماوەکەدا',
      pdfPeriodLatestWeight: 'دوایین کێشی تۆمارکراو',
      pdfNetChange: 'گۆڕانکاری کێش لە ماوەکەدا',
      pdfSinglePointNote: 'لەم ماوەیەدا تەنها یەک پێوانەی کێش تۆمارکراوە؛ هێڵکاری کاتێک دەردەکەوێت کە دوو پێوانە یان زیاتر تۆمار بکرێت.',
      pdfAvgDailyCalories: 'تێکڕای کالۆری ڕۆژانە',
      pdfTotalPeriodCalories: 'کۆی کالۆری تۆمارکراو',
      pdfDaysLoggedCount: 'ڕۆژە تۆمارکراوەکان',
      pdfMealsSectionLabel: 'تۆماری ژەمەکان',
      pdfDailyTotalsSectionLabel: 'پوختەی کالۆری ڕۆژانە',
      pdfReflectionCol: 'تێڕامان',
      pdfNoRecordPeriod: 'لەم ماوەیەدا هیچ مەشق، پێوانەی کێش، تۆماری خۆراک یان تێڕامانێکی کەسی تۆمار نەکراوە.',
      pdfSummaryAttendanceLine: 'ئامادەبوون و ڕاهێنان',
      pdfSummaryWeightLine: 'کێشی لەش',
      pdfSummaryNutritionLine: 'خۆراک',
      pdfSummaryReflectionsLine: 'تێڕامانە کەسییەکان',
      pdfReflectionsCountWord: 'تۆماری تێڕامان'
    },
    profile: {
      title: 'پڕۆفایلی من',
      subtitle: 'بەڕێوەبردنی زانیارییە کەسییەکان و ئامانجەکانت',
      personalInfo: 'دەربارەی تۆ',
      name: 'ناو یان نازناو',
      namePlaceholder: 'وەک: ئاراس',
      age: 'تەمەن',
      agePlaceholder: 'وەک: ٢٦',
      height: 'باڵا (سم)',
      heightPlaceholder: 'وەک: ١٧٨',
      gender: 'ڕەگەز',
      genderUnset: 'ڕەگەز دیاریبکە (ئارەزوومەندانە)',
      genderMale: 'نێر',
      genderFemale: 'مێ',
      genderPreferNot: 'پێم باش نییە بڵێم',
      bodyInfo: 'جەستەی تۆ',
      currentWeight: 'کێشی ئێستای جەستە (کگم)',
      targetWeight: 'کێشی ئامانج (کگم)',
      startingWeight: 'کێشی دەستپێک (ئارەزوومەندانە)',
      fitnessGoal: 'ئامانجی وەرزشیت',
      trainingGoals: 'ئامانجەکانی ڕاهێنان',
      weeklyTarget: 'ئامانجی مەشقی هەفتانە (ڕۆژ)',
      monthlyTarget: 'ئامانجی ئامادەبوونی مانگانە (ڕۆژ)',
      calorieTarget: 'ئامانجی کالۆری ڕۆژانە (ککال)',
      language: 'زمانی بەرنامە',
      saveProfileBtn: 'پاشەکەوتکردنی گۆڕانکارییەکان',
      profileSavedSuccess: 'پڕۆفایل بە سەرکەوتوویی پاشەکەوت کرا!',
      validationRequired: 'تکایە خانە پێویستەکان پڕبکەرەوە کە بە سوور دیاریکراون.',
      undoPendingProfile: 'گەڕاندنەوەی پڕۆفایلی پێشوو...',
      undoProfileDone: 'گۆڕانکاری پڕۆفایل هەڵوەشێنرایەوە'
    },
    settings: {
      title: 'ڕێکخستنەکان',
      subtitle: 'دەستکاریکردنی تایبەتمەندییەکان و پاشەکەوتکردن',
      attendanceAndTargets: 'ئامانجەکان و بەها بنەڕەتییەکان',
      monthlyGoalLabel: 'ئامانجی ئامادەبوونی مانگانە (ڕۆژ)',
      weeklyGoalLabel: 'ئامانجی مەشقی هەفتانە (ڕۆژ)',
      calorieGoalLabel: 'ئامانجی کالۆری ڕۆژانە (ککال)',
      minRepsLabel: 'کەمترین دووبارەی بنەڕەتی',
      maxRepsLabel: 'زۆرترین دووبارەی بنەڕەتی',
      defaultRestLabel: 'کاتی پشووی بنەڕەتی (چرکە)',
      featuresSection: 'تایبەتمەندییەکان و بەشەکان',
      calorieTrackingLabel: 'چاودێری خۆراک و کالۆری',
      dailyInspirationLabel: 'کارتەی ئیلهامبەخشی ڕۆژانە',
      religiousRemindersLabel: 'ئیلهامی قورئان و فەرموودە',
      languageSection: 'زمان',
      languageLabel: 'زمانی بەرنامە',
      backupSection: 'پاشەکەوت و گەڕاندنەوەی داتا',
      backupDesc: 'پاشەکەوتکردنی داتاکانت وەک فایلی JSON یان هێنانی فایلی کۆن.',
      exportBackupBtn: 'دەرهێنانی JSON',
      importBackupBtn: 'هێنانەوەی JSON',
      storageSection: 'ئەپی ئۆفلاین و پاشەکەوت',
      storagePersisted: 'پاشەکەوتکردنی هەمیشەیی ناوخۆیی کارایە',
      persistStorageBtn: 'داواکردنی پاشەکەوتی هەمیشەیی وێبگەڕ',
      clearDataSection: 'ناوچەی مەترسیدار',
      clearDataWarning: 'سڕینەوەی هەمیشەیی هەموو مەشقەکان، ژەمەکان، کێش و پڕۆفایل لەسەر ئەم ئامێرە.',
      clearAllDataBtn: 'سڕینەوەی هەموو داتاکانی بەرنامە',
      confirmClearTitle: 'هەموو داتا ناوخۆییەکان دەسڕیتەوە؟',
      confirmClearMsg: 'ئەمە پڕۆفایل، مەشق، کێش، ژەمەکان، تێڕامان و وێنەکانت بە هەمیشەیی لەم ئامێرە دەسڕێتەوە.',
      typeToConfirm: 'بۆ پەسەندکردن وشەی DELETE بنووسە:',
      settingsSavedSuccess: 'ڕێکخستنەکان بە سەرکەوتوویی پاشەکەوت کران!',
      backToMore: 'گەڕانەوە بۆ زیاتر',
      editProfile: 'دەستکاری پڕۆفایل',
      trainingGoalsAndPrefs: 'ئامانجەکانی مەشق و هەڵبژاردەکان',
      monthlyDays: 'ڕۆژانی مانگ',
      weeklyTarget: 'ئامانجی هەفتانە',
      minRepTarget: 'کەمترین دووبارە',
      maxRepTarget: 'زۆرترین دووبارە',
      restTimerSec: 'کاتی پشوو (چرکە)',
      weightUnit: 'یەکەی کێش',
      dailyCalorieOptional: 'ئامانجی کالۆری ڕۆژانە (ئارەزوومەندانە)',
      notSetOptional: 'دیاری نەکراوە (ئارەزوومەندانە)',
      savePrefsBtn: 'پاشەکەوتکردنی ڕێکخستنەکان',
      featuresAndInspiration: 'تایبەتمەندییەکان و ئیلهام',
      quranHadithLabel: 'ئیلهامی قورئان و فەرموودە',
      offlineAppAndStorage: 'ئەپی ئۆفلاین و پاشەکەوت',
      allDataPrivate: 'هەموو داتاکان بە نهێنی لەسەر ئەم ئامێرە دەمێننەوە',
      requestPersistBtn: 'داواکردنی پاشەکەوتی هەمیشەیی وێبگەڕ',
      storagePrivacyNote: 'لەبەرئەوەی EMAAN FIT هەموو تۆمار و وێنەکان بە تایبەتی لەسەر ئامێرەکەت پاشەکەوت دەکات، سڕینەوەی داتای وێبگەڕ لەوانەیە بیسڕێتەوە. ناوە ناوە پاشەکەوتی JSON دەربهێنە.',
      dataManagementTitle: 'بەڕێوەبردنی داتا و پاشەکەوت',
      importModeLabel: 'شێوازی هێنان:',
      exportJson: 'دەرهێنانی JSON',
      importJson: 'هێنانی JSON',
      replaceModalTitle: 'داتای ئێستا بگۆڕیت؟',
      replaceModalDesc: 'هێنان بە شێوازی گۆڕینەوە هەموو مەشق، ژەم، کێش، تێڕامان و وێنەکانی ئێستات دەسڕێتەوە و دەیانگۆڕێتەوە.',
      exportBackupFirstBtn: 'سەرەتا پاشەکەوتی ئێستا دەربهێنە',
      yesReplaceAllBtn: 'بەڵێ، هەمووی بگۆڕە',
      eraseModalTitle: 'هەموو داتا ناوخۆییەکان دەسڕیتەوە؟',
      eraseModalDesc: 'ئەمە پڕۆفایل، مەشق، کێش، ژەمەکان، تێڕامان و وێنەکانت بە هەمیشەیی لەم ئامێرە دەسڕێتەوە.',
      exportBeforeEraseBtn: 'پاشەکەوت دەربهێنە پێش سڕینەوە',
      eraseEverythingBtn: 'هەمووی بسڕەوە',
      erasing: 'سڕینەوە...',
      persistUnavailable: 'خزمەتگوزاری پاشەکەوتی هەمیشەیی لەم وێبگەڕەدا بەردەست نییە.',
      persistGranted: 'پاشەکەوتی هەمیشەیی وێبگەڕ چالاک کرا',
      persistDeclined: 'وێبگەڕ پاشەکەوتی هەمیشەیی ڕەتکردەوە.',
      persistFailed: 'داواکردنی پاشەکەوتی هەمیشەیی سەرکەوتوو نەبوو.',
      errMonthlyRange: 'ئامانجی ڕۆژانی مانگ دەبێت لە نێوان ١ بۆ ٣١ بێت.',
      errWeeklyRange: 'ئامانجی هەفتانە دەبێت لە نێوان ١ بۆ ٧ ڕۆژ بێت.',
      errRepsRange: 'دووبارەکردنەوە دەبێت >= ١ بێت و زۆرترین >= کەمترین بێت.',
      errRestMin10: 'کاتی پشووی بنەڕەتی دەبێت لانیکەم ١٠ چرکە بێت.',
      errCaloriePositive: 'ئامانجی کالۆری ڕۆژانە دەبێت ئەرێنی بێت یان بەتاڵ بێت.',
      pendingSavePrefs: 'پاشەکەوتکردنی هەڵبژاردەکان...',
      errSavePrefs: 'پاشەکەوتکردنی ڕێکخستنەکان سەرکەوتوو نەبوو.',
      undoPrevSettings: 'گەڕاندنەوەی ڕێکخستنە پێشووەکان...',
      settingsUndone: 'گۆڕانکاری ڕێکخستنەکان هەڵوەشێنرایەوە',
      pendingClearCal: 'سڕینەوەی ئامانجی کالۆری...',
      successClearCal: 'ئامانجی کالۆری ڕۆژانە سڕایەوە',
      undoRestoreCal: 'گەڕاندنەوەی ئامانجی کالۆری...',
      calRestored: 'ئامانجی کالۆری گەڕێندرایەوە',
      pendingExport: 'دەرهێنانی پاشەکەوتی JSON...',
      successExport: 'پاشەکەوت بە سەرکەوتوویی دەرهێنرا',
      errExport: 'دەرهێنانی پاشەکەوت سەرکەوتوو نەبوو.',
      errInvalidBackupFile: 'فایلی پاشەکەوتی JSON نادروستە.',
      pendingMerge: 'تێکەڵکردنی پاشەکەوت...',
      successMerge: 'پاشەکەوت بەبێ دووبارەبوونەوە تێکەڵ کرا',
      errMerge: 'تێکەڵکردنی پاشەکەوت سەرکەوتوو نەبوو.',
      errReadFile: 'نەتوانرا فایلە هەڵبژێردراوەکە بخوێنرێتەوە.',
      pendingRestore: 'گەڕاندنەوەی پاشەکەوت...',
      successRestore: 'پاشەکەوت بە سەرکەوتوویی گەڕێندرایەوە',
      errRestore: 'گەڕاندنەوەی پاشەکەوت سەرکەوتوو نەبوو.',
      undoRevertRestore: 'گەڕاندنەوە بۆ دۆخی پێش هێنان...',
      prevDataRestored: 'داتای پێشوو گەڕێندرایەوە',
      pendingEraseAll: 'سڕینەوەی هەموو داتا ناوخۆییەکان...',
      successEraseAll: 'هەموو داتا ناوخۆییەکان سڕانەوە',
      errEraseAll: 'سڕینەوەی داتاکان سەرکەوتوو نەبوو.'
    },
    more: {
      title: 'زیاتر',
      subtitle: 'پڕۆفایل، ڕێکخستنەکان، ڕاپۆرتەکان و بەشەکانی تر',
      taglineHeader: 'EMAAN FIT · ڕێکوپێکی لە کاردا. سوپاسگوزاری لە دڵدا.',
      taglineFooter: 'بەهێزتر هەموو ڕۆژێک. سوپاسگوزار هەموو هەنگاوێک.',
      profile: 'پڕۆفایل',
      profileDesc: 'زانیاری کەسی، ئامانجی جەستە و ڕاهێنانەکان',
      bodyWeight: 'کێشی لەش',
      bodyWeightDesc: 'پێوانەکانی کێش، مێژوو و هێڵکاری پێشکەوتن',
      reports: 'ڕاپۆرتەکان',
      reportsDesc: 'پوختەی مانگانە و تایبەت، دەرهێنانی PDF',
      settings: 'ڕێکخستنەکان',
      settingsDesc: 'ئامانجەکان، ئیلهام، پاشەکەوت و ئۆفلاین',
      emptyStates: 'دۆخە بەتاڵەکان',
      emptyStatesDesc: 'پێشبینینی شاشەکان کاتێک هێشتا هیچ داتایەک تۆمار نەکراوە',
      developerContact: 'پەیوەندی بە گەشەپێدەر',
      developerRole: 'دروستکەر و گەشەپێدەری ئەپ',
      contactOnFacebook: 'کردنەوەی پڕۆفایلی فەیسبووکی AB EMAAN',
      facebookLabel: 'فەیسبووک',
      version: 'EMAAN FIT وەشانی ٢.٠ · ئامادەیە بۆ ئۆفلاین'
    },
    emptyStates: {
      title: 'پیشاندانی دۆخە بەتاڵەکان',
      subtitle: 'شێوازی بینینی شاشەکان پێش تۆمارکردنی داتا',
      backToMore: 'گەڕانەوە بۆ زیاتر',
      dashboardTitle: 'دۆخی بەتاڵی سەرەکی',
      dashboardDesc: 'کاتێک دەردەکەوێت کە هێشتا هیچ مەشق یان ئامادەبوونێک تۆمار نەکراوە.',
      workoutsTitle: 'هێشتا هیچ مەشقێک نییە',
      workoutsDesc: 'کاتێک یەکەم مەشقت دەستپێدەکەیت، ئامارەکان، ڕۆژمێری ئامادەبوون و هێڵەکانی پێشکەوتن لێرە دەردەکەون.',
      calendarTitle: 'دۆخی بەتاڵی ڕۆژمێر',
      calendarDesc: 'بۆ ڕۆژانی پشوو یان مانگێک کە مەشقی تێدا نەکراوە نیشان دەدرێت.',
      nutritionTitle: 'ئەمڕۆ هیچ تۆماری خۆراک نییە',
      nutritionDesc: 'ژەمەکان و کالۆری خۆراکەکانت تۆمار بکە بۆ بەدواداچوونی ئامانجەکانی خۆراکی ڕۆژانەت بە ئاسانی.',
      weightTitle: 'دۆخی بەتاڵی کێش',
      weightDesc: 'کاتێک دەردەکەوێت کە هێشتا هیچ پێوانەیەکی کێش تۆمار نەکراوە.',
      reportsTitle: 'دۆخی بەتاڵی ڕاپۆرتەکان',
      reportsDesc: 'کاتێک دەردەکەوێت کە لە ماوەی دیاریکراودا هیچ مەشقێک نەبووە.'
    }
  },

  ps: {
    common: {
      save: 'ساتل',
      cancel: 'لغوه کول',
      delete: 'ړنګول',
      edit: 'سمول',
      close: 'بندول',
      back: 'شاته',
      done: 'بشپړ شو',
      add: 'اضافه کول',
      search: 'لټون',
      loading: 'بارول کیږي...',
      success: 'په بریالیتوب سره وساتل شو',
      error: 'تېروتنه رامنځته شوه',
      undo: 'بیرته ګرځول',
      confirm: 'تایید',
      yes: 'هو',
      no: 'نه',
      days: 'ورځې',
      hours: 'ساعتونه',
      mins: 'دقیقې',
      secs: 'ثانیې',
      kg: 'کلوګرام',
      cal: 'کالوري',
      reps: 'تکرارونه',
      sets: 'سیټونه',
      optional: 'اختیاري',
      required: 'لازمي',
      all: 'ټول',
      none: 'هیڅ',
      details: 'تفصیلات',
      completed: 'بشپړ شوی',
      skipped: 'پریښودل شوی',
      pr: 'ریکارډ',
      previous: 'مخکینی',
      custom: 'ځانګړی',
      saving: 'ساتل کیږي...',
      working: 'کار کوي...',
      initializing: 'د EMAAN FIT چمتو کول...',
      actionNotifications: 'د عمل خبرتیاوې',
      dismissNotification: 'خبرتیا بندول',
      restoringState: 'پخوانی حالت بیرته راوستل...',
      changeUndone: 'بدلون لغوه شو',
      couldNotUndo: 'دا عمل بیرته ونه ګرځول شو.',
      operationFailed: 'عملیات ناکام شو. مهرباني وکړئ بیا هڅه وکړئ.',
      clear: 'پاکول',
      enabled: 'فعال',
      disabled: 'غیرفعال',
      show: 'ښکاره کول',
      replace: 'بدلول',
      merge: 'یوځای کول'
    },
    nav: {
      dashboard: 'ډشبورډ',
      workouts: 'تمرینونه',
      calendar: 'کلیزه',
      nutrition: 'تغذیه',
      more: 'نور'
    },
    dashboard: {
      welcome: 'ښه راغلاست',
      welcomeBack: 'ښه راغلاست',
      monthlyAttendance: 'میاشتنۍ حاضري',
      daysLeft: 'ورځې پاتې',
      weeklyProgress: 'د اونیز تمرین پرمختګ',
      monSun: 'دوشنبه – یکشنبه',
      gymDays: 'د جم ورځې',
      sessions: 'تمرینونه',
      trainingHours: 'د تمرین ساعتونه',
      currentWeight: 'وزن',
      targetWeight: 'هدف',
      goal: 'هدف',
      lastWorkout: 'وروستی تمرین',
      noWorkoutsYet: 'تر اوسه کوم بشپړ شوی تمرین نشته. نن خپل سفر پیل کړئ!',
      startWorkout: 'تمرین پیل کړئ',
      activeWorkoutInProgress: 'فعال تمرین روان دی',
      resumeWorkout: 'تمرین ته دوام ورکړئ',
      todaysNutrition: 'د نن ورځې تغذیه',
      caloriesLogged: 'ثبت شوې کالوري',
      remaining: 'پاتې',
      overGoal: 'له هدف څخه زیات په',
      logMeal: 'خواړه ثبت کړئ',
      dailyInspiration: 'ورځنۍ انګیزه',
      dailyReflection: 'ورځنی شکر او فکر',
      reflectionPrompt: 'نن د کوم نعمت یا روغتیايي لاسته راوړنې لپاره شکرګزار یاست؟',
      reflectionPlaceholder: 'خپل ورځنی فکر دلته ولیکئ...',
      saveReflection: 'فکر ساتل',
      reflectionSaved: 'فکر وساتل شو'
    },
    workouts: {
      title: 'تمرینونه',
      subtitle: 'خپل تمرین او فټنس تعقیب کړئ',
      startNewWorkout: 'تمرین پیل کړئ',
      workoutHistory: 'د تمرینونو تاریخچه',
      exerciseLibrary: 'د تمرینونو کتابتون',
      searchWorkouts: 'د تمرین، عضلو، یا یادښت لټون...',
      allMuscleGroups: 'ټولې عضلې',
      clearFilters: 'فلټرونه پاک کړئ',
      noWorkoutsFound: 'ستاسو د لټون سره سم کوم تمرین ونه موندل شو.',
      selectDate: 'نېټه',
      workoutDate: 'د تمرین نېټه',
      startTime: 'د پیل وخت',
      endTime: 'د پای وخت',
      durationMinutes: 'موده',
      muscleGroups: 'هدف شوې عضلې',
      notes: 'یادښتونه',
      notesPlaceholder: 'د تمرین یادښتونه یا وسایل ولیکئ...',
      editWorkout: 'تمرین سم کړئ',
      deleteWorkout: 'تمرین ړنګ کړئ',
      confirmDeleteTitle: 'د تمرین غونډه ړنګول',
      confirmDeleteMsg: 'ایا تاسو ډاډه یاست چې غواړئ دا تمرین ړنګ کړئ؟ دا عمل نه بیرته ګرځي.',
      viewDetails: 'تفصیلات وګورئ',
      noExercisesInWorkout: 'د دې تمرین لپاره هیڅ حرکت نه دی ثبت شوی.',
      addSet: 'سیټ اضافه کړئ'
    },
    prep: {
      title: 'د تمرین چمتووالی',
      step1Title: 'هدف عضلې',
      step1Subtitle: 'هغه عضلې غوره کړئ چې کار پرې کوئ',
      step2Title: 'تمرینونه غوره کړئ',
      step2Subtitle: 'له کتابتون څخه تمرینونه وټاکئ یا نوی اضافه کړئ',
      step3Title: 'سیټونه او تکرارونه تنظیم کړئ',
      step3Subtitle: 'د هر تمرین لپاره د سیټونو، تکرارونو او دمې وخت وټاکئ',
      dateLabel: 'د تمرین نېټه',
      selectMusclesPrompt: 'مهرباني وکړئ لږترلږه د عضلاتو یوه ډله وټاکئ',
      searchExercisePlaceholder: 'په تمرینونو کې لټون...',
      addExercise: 'تمرین اضافه کړئ',
      addCustomExercise: 'ځانګړی تمرین اضافه کړئ',
      customExerciseName: 'د تمرین نوم',
      customMuscleGroup: 'د عضلاتو ډله',
      targetRepRange: 'د هدف تکرارونو حد',
      minReps: 'لږترلږه تکرار',
      maxReps: 'زیات نه زیات تکرار',
      restTime: 'د دمې وخت',
      startWorkoutBtn: 'اوس تمرین پیل کړئ',
      nextStep: 'بل ګام',
      prevStep: 'شاته',
      noExercisesSelected: 'مهرباني وکړئ د دوام لپاره لږترلږه یو تمرین غوره کړئ.',
      addedCount: 'اضافه شوی',
      selectedExercisesCount: 'غوره شوي تمرینونه',
      selectFromLibraryDesc: 'لاندې له کتابتون څخه تمرینونه غوره کړئ یا ځانګړی تمرین اضافه کړئ.',
      moveUp: 'پورته کول',
      moveDown: 'ښکته کول',
      removeExercise: 'تمرین لرې کول',
      nextConfigureSets: 'بل: سیټونه تنظیم کړئ',
      customExerciseBtn: 'ځانګړی تمرین',
      customNamePlaceholder: 'د تمرین نوم (لکه: بینچ پریس)',
      addAndSelect: 'اضافه او انتخاب',
      allGroupsToggle: 'ټولې ډلې',
      selectedToggle: 'غوره شوي',
      noMatchingExercises: 'هیڅ مناسب تمرین ونه موندل شو. پورته ځانګړی تمرین اضافه کړئ.',
      restTimerAllTitle: 'د دمې وخت (ټول تمرینونه)',
      restTimerCanChangeNote: 'د تمرین پر مهال هم هر وخت بدلیدلی شي',
      targetPrefix: 'هدف',
      defaultPrefix: 'اساسي',
      previousColon: 'مخکینی',
      setCol: 'سیټ',
      weightKgCol: 'وزن (کلوګرام)',
      repsCol: 'تکرارونه',
      notesOptionalPlaceholder: 'د تمرین یادښت (اختیاري)',
      addEditExercisesBtn: 'تمرینونه اضافه / سم کړئ',
      reviewWorkoutBtn: 'تمرین وګورئ',
      reviewTitle: 'د تمرین کتنه',
      musclesLabel: 'عضلې',
      exercisesLabel: 'تمرینونه',
      totalSetsLabel: 'ټول سیټونه',
      restColon: 'دمه:',
      focusColon: 'تمرکز:',
      dateColon: 'نېټه:',
      setPrefixShort: 'س',
      errRestRange: 'د دمې وخت باید د ۵ او ۶۰۰ ثانیو ترمنځ وي.',
      errMinRepsAtLeast1: 'لږترلږه تکرارونه باید ۱ یا زیات وي.',
      errMaxRepsGteMin: 'زیات تکرارونه باید له لږترلږه څخه زیات یا برابر وي.',
      errCustomNameRequired: 'مهرباني وکړئ د ځانګړي تمرین لپاره نوم ولیکئ.',
      errAlreadyExists: 'دا تمرین لا دمخه په دې عضلاتو ډله کې شتون لري.',
      errExerciseNameEmpty: 'د تمرین نوم تش نشي پاتې کیدای.',
      pendingAddCustom: 'ځانګړی تمرین اضافه کیږي...',
      successAdded: 'اضافه شو',
      errCreateCustom: 'ځانګړی تمرین جوړ نشو.',
      undoRemoveCustom: 'ځانګړی تمرین لرې کیږي...',
      undoCustomDone: 'ځانګړی تمرین لغوه شو',
      pendingUpdateEx: 'تمرین تازه کیږي...',
      successUpdatedEx: 'تازه شو',
      errUpdateEx: 'تمرین تازه نشو.',
      undoRestoreEx: 'تمرین بیرته راوستل کیږي...',
      undoEditDone: 'د تمرین سمون لغوه شو',
      pendingStartWorkout: 'تمرین پیل کیږي...',
      successStartWorkout: 'تمرین پیل شو',
      errStartWorkout: 'د تمرین غونډه پیل نشوه.',
      undoCancelStart: 'د تمرین پیل لغوه کیږي...',
      undoStartDone: 'د تمرین پیل لغوه شو'
    },
    active: {
      title: 'فعال تمرین',
      inProgress: 'روان دی',
      finishWorkout: 'تمرین پای ته ورسوئ',
      cancelWorkout: 'تمرین لغوه کړئ',
      confirmFinishTitle: 'تمرین پای ته رسول',
      confirmFinishMsg: 'ایا غواړئ دا تمرین غونډه بشپړه او ثبت کړئ؟',
      confirmCancelTitle: 'تمرین لغوه کول',
      confirmCancelMsg: 'ایا تاسو ډاډه یاست؟ ستاسو ناسوځل شوی پرمختګ به له لاسه ووځي.',
      restTimer: 'د دمې وخت',
      restFinished: 'د دمې وخت پای ته ورسېد!',
      restFinishedToast: 'دمه پای ته ورسېده — راتلونکي سیټ ته چمتو شئ',
      startRest: 'دمه پیل کړئ',
      skipRest: 'له دمې تېر شئ',
      addSet: 'سیټ اضافه کړئ',
      removeSet: 'سیټ لرې کړئ',
      setNumber: 'سیټ',
      targetReps: 'هدف',
      planned: 'پلان شوی',
      actualWeight: 'وزن (کلوګرام)',
      actualReps: 'تکرارونه',
      completeExercise: 'تمرین بشپړ کړئ',
      completedStatus: 'بشپړ شوی',
      skippedStatus: 'پریښودل شوی',
      skipExercise: 'له تمرین تېر شئ',
      notesLabel: 'د تمرین یادښت',
      notesPlaceholder: 'د تمرین یادښتونه...',
      mediaLabel: 'د تمرین عکس / ویډیو',
      nextExercise: 'بل تمرین',
      previousExercise: 'مخکینی',
      exerciseProgress: 'تمرین',
      workoutCompletedSuccess: 'تمرین په بریالیتوب سره بشپړ او ثبت شو!',
      loadingWorkout: 'فعال تمرین بارول کیږي...',
      running: 'روان دی',
      pause: 'درول',
      reset: 'بیا پیل',
      soundBell: 'د جم زنګ (۵× لوړ)',
      soundChime: 'د جم غږ (۵× لوړ)',
      soundClick: 'واضح کلیک (۵×)',
      soundSilent: 'بې غږه',
      testAlarm: 'غږ آزموینه',
      currentExerciseStrip: 'اوسنی تمرین',
      ofWord: 'له',
      adjusted: 'سم شوی',
      noExercisesYet: 'په دې غونډه کې تر اوسه هیڅ تمرین نشته.',
      discardActiveBtn: 'فعال تمرین لغوه کول',
      addExModalTitle: 'تمرین غونډې ته اضافه کړئ',
      createCustomExTitle: 'ځانګړی تمرین جوړ کړئ',
      createAndAddBtn: 'جوړ او اضافه کړئ',
      searchLibraryPlaceholder: 'د تمرینونو په کتابتون کې لټون...',
      discardModalTitle: 'فعال تمرین لغوه کوئ؟',
      discardModalDesc: 'دا اوسنۍ غونډه پرته له دې چې حاضرۍ کې حساب شي لرې کوي. د بیرته راګرځولو لپاره ۴ ثانیې وخت لرئ.',
      keepTrainingBtn: 'تمرین ته دوام ورکړئ',
      yesDiscardBtn: 'هو، لغوه یې کړئ',
      discarding: 'لغوه کیږي...',
      skipModalTitle: 'له تمرین تېر شئ؟',
      skipModalDescPrefix: 'تېرېدل له',
      skipModalDescSuffix: '؟ سیټونه به یې نابشپړ پاتې شي او په سمه توګه به ثبت شي.',
      yesSkipBtn: 'هو، تېر شئ',
      incompleteModalTitle: 'نابشپړ سیټونه پاتې دي',
      incompleteModalDescPrefix: 'په',
      incompleteModalDescSuffix: 'کې ځینې سیټونه لا نه دي بشپړ شوي. ایا تمرین پای ته رسیدلی وبولئ؟',
      keepWorkingBtn: 'کار ته دوام ورکړئ',
      markFinishedBtn: 'بشپړ نښه کړئ',
      finishModalTitle: 'د تمرین پای لنډیز',
      durationLabel: 'موده',
      setsDoneLabel: 'بشپړ شوي سیټونه',
      skippedSummaryNote: 'تمرینونه پریښودل شوي نښه شول. نابشپړ تمرینونه او سیټونه په سمه توګه تاریخچه کې ساتل کیږي.',
      finalNotesLabel: 'د تمرین وروستي یادښتونه (اختیاري)',
      finalNotesPlaceholder: 'تمرین څنګه وو؟ د نن ورځې د ځواک لپاره الحمدلله...',
      continueTrainingBtn: 'تمرین ته دوام ورکړئ',
      saveAndCompleteBtn: 'وساتئ او بشپړ کړئ',
      pendingAddEx: 'تمرین اضافه کیږي...',
      successAddEx: 'تمرین غونډې ته اضافه شو',
      errAddEx: 'تمرین اضافه نشو.',
      undoRemoveEx: 'تمرین لرې کیږي...',
      successRemoveEx: 'تمرین لرې شو',
      pendingReorder: 'ترتیب بدلیږي...',
      successReorder: 'د تمرینونو ترتیب تازه شو',
      undoOrder: 'ترتیب بیرته راوستل کیږي...',
      successOrderRestored: 'ترتیب بیرته راوستل شو',
      pendingRemoveEx: 'تمرین لرې کیږي...',
      undoRestoreEx: 'تمرین بیرته راوستل کیږي...',
      successRestoredEx: 'تمرین بیرته راوستل شو',
      pendingAddSet: 'سیټ اضافه کیږي...',
      successAddSet: 'سیټ اضافه شو',
      undoRemoveSet: 'اضافه شوی سیټ لرې کیږي...',
      successSetRemoved: 'اضافه شوی سیټ لرې شو',
      pendingRemoveSet: 'سیټ لرې کیږي...',
      successSetDeleted: 'سیټ لرې شو',
      undoRestoreSet: 'سیټ بیرته راوستل کیږي...',
      successSetRestored: 'سیټ بیرته راوستل شو',
      errSaveSet: 'د سیټ ارزښت ونه ساتل شو.',
      pendingMarkDone: 'سیټ بشپړ نښه کیږي...',
      pendingUpdateSet: 'سیټ تازه کیږي...',
      setDoneRestStarted: 'سیټ بشپړ شو · دمه پیل شوه',
      setUnmarked: 'د سیټ نښه لرې شوه',
      undoSetStatus: 'د سیټ حالت بیرته راګرځول...',
      successSetStatusRestored: 'د سیټ حالت بیرته راوستل شو',
      pendingUpdateEx: 'تمرین تازه کیږي...',
      reopenedMsg: 'تمرین بیرته پرانیستل شو',
      undoStatus: 'حالت بیرته راوستل...',
      statusRestored: 'حالت بیرته راوستل شو',
      pendingCompleteEx: 'تمرین بشپړیږي...',
      completedMsg: 'تمرین بشپړ شو',
      undoCompletion: 'بشپړول لغوه کیږي...',
      completionUndone: 'د تمرین بشپړول لغوه شول',
      pendingFinishingEx: 'تمرین پای ته رسیږي...',
      markedFinishedMsg: 'تمرین بشپړ نښه شو',
      revertingMsg: 'بیرته ګرځول کیږي...',
      exerciseRestoredMsg: 'تمرین بیرته راوستل شو',
      pendingSkippingEx: 'له تمرین تېرېدل...',
      skippedMsg: 'تمرین پریښودل شو',
      skipUndoneMsg: 'تېرېدل لغوه شول',
      pendingSavingMedia: 'رسنۍ ساتل کیږي...',
      successMediaSaved: 'د تمرین رسنۍ وساتل شوه',
      errSaveMedia: 'رسنۍ ونه ساتل شوه.',
      undoMedia: 'رسنۍ بیرته ګرځول...',
      mediaUndone: 'د رسنۍ بدلون لغوه شو',
      pendingRemovingPhoto: 'عکس لرې کیږي...',
      successPhotoRemoved: 'عکس لرې شو',
      undoPhoto: 'عکس بیرته راوستل...',
      photoRestored: 'عکس بیرته راوستل شو',
      errSaveNotes: 'د تمرین یادښتونه ونه ساتل شول.',
      pendingSavingWorkout: 'بشپړ شوی تمرین ساتل کیږي...',
      errFinishWorkout: 'تمرین پای ته ونه رسېد.',
      undoReopenWorkout: 'فعال تمرین بیرته پرانیستل...',
      workoutReopened: 'فعال تمرین بیرته پرانیستل شو',
      pendingDiscardingWorkout: 'فعال تمرین لغوه کیږي...',
      successDiscarded: 'فعال تمرین لغوه شو',
      errDiscardWorkout: 'فعال تمرین لغوه نشو.',
      undoRestoreWorkout: 'فعال تمرین بیرته راوستل...',
      workoutRestored: 'فعال تمرین بیرته راوستل شو'
    },
    libraryModal: {
      errDuplicateName: 'د دې نوم سره تمرین دمخه په دې عضلو ډله کې شتون لري.',
      errDeleteFailed: 'تمرین لرې نشو.',
      pendingDelete: 'تمرین لرې کیږي...',
      successDeleted: 'له کتابتون څخه لرې شو',
      undoRestoring: 'تمرین بیرته راوستل کیږي...',
      undoRestored: 'تمرین بیرته راوستل شو'
    },
    pwa: {
      installedOnDevice: 'په وسیله کې نصب شوی',
      installApp: 'اپ نصب کړئ',
      installOnIOS: 'په iOS کې نصب کړئ',
      iosTitle: 'په iPhone / iPad کې نصب کول',
      iosStep1: '۱. په Safari پټه کې د Share تڼۍ کیکاږئ.',
      iosStep2: '۲. لاندې لاړ شئ او Add to Home Screen کیکاږئ.',
      iosStep3: '۳. د آفلاین EMAAN FIT کارولو لپاره Add کیکاږئ.',
      gotIt: 'پوه شوم',
      installGuide: 'د نصب لارښود',
      manualTitle: 'د EMAAN FIT اپ نصب کول',
      manualDesc: 'د براوزر مینو پرانیزئ او Install App یا Add to Home screen وټاکئ ترڅو EMAAN FIT آفلاین وکاروئ.',
      offlineBanner: 'آفلاین حالت — ټول تمرینونه، یادښتونه او عکسونه ستاسو په وسیله کې خوندي پاتې کیږي.'
    },
    media: {
      playVideo: 'ویډیو چلول',
      viewPhoto: 'عکس کتل',
      closePreview: 'مخکتنه بندول',
      cameraUnavailable: 'په دې براوزر کې ژوندۍ کمره شتون نلري.',
      cameraPermissionErr: 'کمره ونه پرانیستل شوه. مهرباني وکړئ د براوزر ترتیباتو کې د کمرې اجازه ورکړئ.',
      unsupportedFile: 'ناسم فایل.',
      streamNotReady: 'د کمرې جریان لا چمتو نه دی.',
      captureFailed: 'عکس ونه نیول شو.',
      videoNotSupported: 'د ویډیو ثبتول په دې براوزر کې نه ملاتړ کیږي.',
      videoTooLarge: 'ویډیو ډېره لویه ده.',
      uploadPhotoVideo: 'عکس / ویډیو پورته کړئ',
      upload: 'پورته کول',
      replace: 'بدلول',
      camera: 'کمره',
      removeMedia: 'رسنۍ لرې کول',
      flipCamera: 'کمره اړول',
      flip: 'اړول',
      closeCamera: 'کمره بندول',
      retryCamera: 'بیا هڅه وکړئ',
      startingCamera: 'کمره پیل کیږي...',
      photoMode: 'عکس',
      videoMode: 'ویډیو',
      takePhoto: 'عکس واخلئ',
      stopAndSaveVideo: 'ودروئ او ویډیو وساتئ',
      startRecording: 'ثبت پیل کړئ'
    },
    calendar: {
      title: 'کلیزه',
      subtitle: 'میاشتنۍ حاضري او د ورزش دوام',
      monthlyProgress: 'د میاشتې پرمختګ',
      attended: 'حاضر شوی',
      today: 'نن',
      restDay: 'د دمې ورځ',
      jumpToToday: 'نن ورځ',
      workoutsOnDate: 'د دې ورځې تمرینونه',
      noWorkoutsOnDate: 'په دې نېټه کوم تمرین نه دی ثبت شوی.',
      duration: 'موده',
      daysOfWeek: ['دوشنبه', 'سه‌شنبه', 'چارشنبه', 'پنجشنبه', 'جمعه', 'شنبه', 'یکشنبه'],
      months: [
        'جنوري',
        'فبروري',
        'مارچ',
        'اپریل',
        'می',
        'جون',
        'جولای',
        'اګست',
        'سپتمبر',
        'اکتوبر',
        'نومبر',
        'دسمبر'
      ]
    },
    nutrition: {
      title: 'تغذیه',
      subtitle: 'خواړه ثبت کړئ او د ورځنۍ کالوري څارنه وکړئ',
      todaysMeals: 'د نن ورځې خواړه',
      dailyGoal: 'د ورځنۍ کالوري هدف',
      totalCalories: 'ټولې کالوري',
      remainingCalories: 'پاتې کالوري',
      overBy: 'له هدف پورته په',
      logMealBtn: 'خواړه ثبت کړئ',
      mealTime: 'وخت',
      mealCategory: 'د خوړو کټګوري',
      categories: {
        Breakfast: 'ناری',
        Lunch: 'غرمه',
        Dinner: 'ماښام',
        Snack: 'سپک خواړه'
      },
      foodItems: 'د خوړو توکي',
      foodName: 'د خوړو نوم',
      foodCalories: 'کالوري (ککال)',
      foodDescription: 'مقدار یا تشریح',
      addFoodItem: 'خواړه اضافه کړئ',
      mealNotes: 'د خوړو یادښتونه (اختیاري)',
      mealNotesPlaceholder: 'د دې خوړو په اړه یادښت...',
      saveMeal: 'خواړه وساتئ',
      editMeal: 'خواړه سم کړئ',
      deleteMeal: 'خواړه ړنګ کړئ',
      confirmDeleteMeal: 'ایا تاسو ډاډه یاست چې دا خواړه ړنګ کړئ؟',
      noMealsDate: 'د دې نېټې لپاره خواړه نه دي ثبت شوي.',
      noMealsDesc: 'د خپلو خوړو ثبتولو لپاره "خواړه اضافه کړئ" کیکاږئ.',
      photoLabel: 'د خوړو عکس',
      disabledTitle: 'د تغذیې څارنه بنده ده',
      disabledDesc: 'د تغذیې او کالوري ثبتول اوس بند دي. تاسو کولی شئ هر وخت یې په ترتیباتو کې فعال کړئ.',
      openSettings: 'ترتیبات خلاص کړئ',
      enableNow: 'اوس یې فعال کړئ',
      todayLabel: 'نن',
      dailyCalories: 'ورځنۍ کالوري',
      setGoal: 'هدف وټاکئ',
      mealsCountTitle: 'خواړه',
      jumpToToday: 'نن ورځې ته لاړ شئ',
      noMealsToday: 'نن هیڅ خواړه نه دي ثبت شوي.',
      noMealsOnDate: 'هیڅ خواړه نه دي ثبت شوي په',
      addMealBtn: 'خواړه اضافه کړئ',
      itemSingular: 'توکی',
      itemPlural: 'توکي',
      itemNumberPrefix: 'توکی #',
      foodNamePlaceholder: 'د خوړو نوم (لکه: پخه شوې چرګه)',
      caloriesPlaceholder: 'ککال (٠)',
      descriptionPlaceholder: 'توضیح / اندازه (اختیاري)',
      errDateTime: 'مهرباني وکړئ د خوړو نېټه او وخت دواړه دننه کړئ.',
      errAtLeastOneFood: 'مهرباني وکړئ لږترلږه د یو خوراکي توکي نوم ولیکئ.',
      errCaloriesRange: 'کالوري باید د ٠ او ٢٥,٠٠٠ ترمنځ وي.',
      errInvalidImage: 'ناسم انځور فایل.',
      pendingSaveMeal: 'خواړه ساتل کیږي...',
      errSaveMeal: 'خواړه ونه ساتل شول.',
      undoRestoreMeal: 'پخواني خواړه بیرته راوستل کیږي...',
      undoRemoveMeal: 'ساتل شوي خواړه لرې کیږي...',
      mealUndone: 'د خوړو بدلونونه لغوه شول',
      mealRemoved: 'خواړه لرې شول',
      pendingDeleteMeal: 'خواړه ړنګیږي...',
      errDeleteMeal: 'خواړه ړنګ نشول.',
      mealNotFound: 'خواړه ونه موندل شول.',
      mealRestored: 'خواړه بیرته راوستل شول',
      pendingRemoveFood: 'خوراکي توکی لرې کیږي...',
      errRemoveFood: 'خوراکي توکی لرې نشو.',
      foodNotFound: 'خوراکي توکی ونه موندل شو.',
      foodRestored: 'خوراکي توکی بیرته راوستل شو',
      pendingEnableNutrition: 'د تغذیې څارنه فعالیږي...',
      successEnableNutrition: 'د تغذیې څارنه فعاله شوه',
      errEnableNutrition: 'د تغذیې څارنه فعاله نشوه.',
      undoSetting: 'ترتیب بیرته راګرځول...',
      nutritionDisabledMsg: 'د تغذیې څارنه بنده شوه'
    },
    bodyWeight: {
      title: 'د بدن وزن',
      subtitle: 'د خپل وزن بدلونونه او پرمختګ تعقیب کړئ',
      currentWeight: 'اوسنی وزن',
      startingWeight: 'لومړنی وزن',
      targetWeight: 'هدف وزن',
      totalChange: 'ټول بدلون',
      toTarget: 'هدف ته پاتې',
      addMeasurement: 'وزن ثبت کړئ',
      weightKgLabel: 'وزن (کلوګرام)',
      dateLabel: 'نېټه',
      notesLabel: 'یادښتونه (اختیاري)',
      saveMeasurement: 'ساتل',
      editMeasurement: 'ثبت سم کړئ',
      deleteMeasurement: 'ثبت ړنګ کړئ',
      confirmDeleteWeight: 'ایا تاسو ډاډه یاست چې دا وزن ړنګ کړئ؟',
      historyTitle: 'د وزن تاریخچه',
      chartTitle: 'د وزن پرمختګ',
      noMeasurementsYet: 'تر اوسه هیڅ وزن نه دی ثبت شوی.',
      gained: 'زیات شوی',
      lost: 'کم شوی',
      maintained: 'ثابت',
      latest: 'وروستی',
      previous: 'مخکینی',
      totalChangeLabel: 'ټول بدلون',
      targetReached: 'هدف ته رسېدلی',
      aboveTarget: 'له هدف پورته',
      belowTarget: 'له هدف ښکته',
      noTargetSet: 'تر اوسه هدف وزن نه دی ټاکل شوی.',
      editGoal: 'هدف سم کړئ',
      setTarget: 'هدف وټاکئ',
      weightPlaceholder: 'لکه: ٧٠.٥',
      notesPlaceholder: 'یادښتونه (اختیاري، لکه: سهار نهاره)',
      noChartDataYet: 'د پرمختګ چارټ لیدلو لپاره لاندې خپل وزن ثبت کړئ.',
      errInvalidWeight: 'مهرباني وکړئ په کلوګرام کې سم وزن ولیکئ.',
      pendingSaveWeight: 'وزن ساتل کیږي...',
      errSaveWeight: 'وزن ونه ساتل شو.',
      undoRemoveWeight: 'وزن لرې کیږي...',
      weightUndone: 'وزن لغوه شو',
      pendingUpdateWeight: 'وزن تازه کیږي...',
      successUpdateWeight: 'وزن تازه شو',
      errUpdateWeight: 'وزن تازه نشو.',
      undoRestoreWeight: 'وزن بیرته راوستل کیږي...',
      editUndone: 'د وزن سمون لغوه شو',
      pendingDeleteWeight: 'وزن ړنګیږي...',
      successDeleteWeight: 'وزن ړنګ شو',
      errDeleteWeight: 'وزن ړنګ نشو.',
      weightRestored: 'وزن بیرته راوستل شو'
    },
    reports: {
      title: 'راپورونه',
      subtitle: 'د فعالیت تحلیل او د PDF راپور ترلاسه کول',
      exportPdf: 'PDF صادر کړئ',
      exporting: 'جوړول...',
      period: 'د راپور موده',
      currentMonth: 'دا میاشت',
      previousMonth: 'تېره میاشت',
      customRange: 'ځانګړی',
      startDate: 'د پیل نېټه',
      endDate: 'د پای نېټه',
      summaryStats: 'د مودې لنډیز',
      totalWorkouts: 'ټول تمرینونه',
      attendanceRate: 'د حاضرۍ فیصدي',
      totalTrainingTime: 'د تمرین ټول وخت',
      avgDuration: 'د غونډې منځنۍ موده',
      weightChange: 'د وزن بدلون',
      nutritionAverage: 'ورځنۍ منځنۍ کالوري',
      recentSessions: 'په دې موده کې تمرینونه',
      noDataPeriod: 'په ټاکلې موده کې هیڅ معلومات ونه موندل شول.',
      invalidRangeError: 'د پیل نېټه باید د پای نېټې څخه مخکې یا برابره وي.',
      creating: 'جوړول...',
      reportPreviewTitle: 'د EMAAN FIT راپور مخکتنه',
      toWord: 'تر',
      localPdf: 'محلي PDF',
      attendanceLabel: 'حاضري',
      sessionsAndTime: 'غونډې او وخت',
      weightLogs: 'د وزن ثبتونه',
      mealsLogged: 'ثبت شوي خواړه',
      disabledStatus: 'بند دی',
      pdfDescription: 'د PDF راپور کې ستاسو فټنس پروفایل، حاضري، د تمرین غونډې او سیټونه، د وزن چارټ، د تغذیې لنډیز، شخصي یادښتونه او وروستی پرمختګ شامل دي.',
      completedWorkoutsCount: 'بشپړ شوي تمرینونه',
      noCompletedWorkouts: 'په دې موده کې بشپړ شوي تمرینونه نشته.',
      pendingPdf: 'د PDF راپور جوړیږي...',
      successPdf: 'د PDF راپور ډاونلوډ شو',
      errPdf: 'د PDF راپور جوړ نشو.',
      pdfTitle: 'EMAAN FIT — د فټنس پرمختګ کتابچه',
      pdfPeriod: 'موده',
      pdfGenerated: 'تولید شوی',
      pdfAthlete: 'ورزشکار',
      pdfMetricCol: 'لنډیز معیار',
      pdfValueCol: 'ثبت شوی ارزښت',
      pdfDateRange: 'د نېټې موده',
      pdfAttendanceDays: 'د حاضرۍ ورځې',
      pdfTotalSessions: 'ټولې بشپړې غونډې',
      pdfTotalDuration: 'د تمرین ټول وخت',
      pdfBodyWeightPeriod: 'د بدن وزن (موده)',
      pdfChangeWord: 'بدلون',
      pdfNoWeightInPeriod: 'په دې موده کې اندازه نشته',
      pdfNoWeightRecorded: 'هیڅ اندازه نه ده ثبت شوې',
      pdfNutritionLogging: 'د تغذیې ثبتول',
      pdfMealsLoggedCount: 'خواړه ثبت شوي',
      pdfGoalPrefix: 'هدف',
      pdfWorkoutDetails: 'د تمرینونو تفصیلات',
      pdfNoCompletedSessions: 'په دې موده کې بشپړ شوي تمرینونه نشته.',
      pdfSessionNotes: 'د غونډې یادښتونه',
      pdfExerciseCol: 'تمرین',
      pdfSetCol: 'سیټ',
      pdfPlannedCol: 'پلان',
      pdfActualCol: 'اصلي',
      pdfStatusCol: 'حالت',
      pdfLogged: 'ثبت شوی',
      pdfIncomplete: 'نابشپړ',
      pdfDone: 'تکمیل',
      pdfBodyWeightProgress: 'د بدن وزن پرمختګ',
      pdfNoWeightShort: 'په دې موده کې د وزن اندازه نه ده ثبت شوې.',
      pdfDateCol: 'نېټه',
      pdfWeightKgCol: 'وزن (کگم)',
      pdfTargetKgCol: 'هدف (کگم)',
      pdfNotesCol: 'یادښتونه',
      pdfNutritionSummary: 'د تغذیې لنډیز',
      pdfNoMealsPeriod: 'په دې موده کې خواړه نه دي ثبت شوي.',
      pdfNoItems: 'توکي نشته',
      pdfCategoryCol: 'کټګوري',
      pdfTimeCol: 'وخت',
      pdfFoodItemsCol: 'خوراکي توکي',
      pdfMealCaloriesCol: 'د خوړو کالوري',
      pdfDailyTotalCol: 'ورځنی مجموع',
      pdfDailyGoalCol: 'ورځنی هدف',
      pdfBalanceCol: 'توازن',
      pdfNotSet: 'ټاکل شوی نه دی',
      pdfUnder: 'کم',
      pdfOver: 'زیات',
      pdfFooterBrand: 'EMAAN FIT · شخصي پرمختګ کتابچه',
      pdfPageOf: 'مخ',
      pdfOfWord: 'له',
      pdfCoverSubtitle: 'د شخصي تمرین، د بدن وزن، تغذیې او ورځني شکر یادښتونو ثبت.',
      pdfRunningHeader: 'EMAAN FIT · د فټنس پرمختګ کتابچه',
      pdfSectionProfile: 'شخصي فټنس پروفایل او اهداف',
      pdfSectionAttendance: 'د تمرین حاضري او پرمختګ',
      pdfSectionSessions: 'د تمرین غونډو تاریخچه',
      pdfSectionExerciseDetails: 'د تمرینونو تفصیل او سیټونه',
      pdfSectionBodyWeight: 'د بدن وزن پرمختګ او چارټ',
      pdfSectionNutrition: 'د تغذیې او کالوري لنډیز',
      pdfSectionReflections: 'شخصي فکرونه او شکر',
      pdfSectionFinalSummary: 'وروستی پرمختګ لنډیز',
      pdfFieldCol: 'د پروفایل برخه',
      pdfProfileName: 'د ورزشکار نوم',
      pdfProfileAge: 'عمر',
      pdfYearsUnit: 'کاله',
      pdfProfileHeight: 'قد',
      pdfCmUnit: 'سم',
      pdfProfileGender: 'جنسیت',
      pdfProfileGoal: 'اصلي هدف',
      pdfStartingWeight: 'د پیل وزن',
      pdfCurrentWeight: 'اوسنی وزن',
      pdfTargetWeight: 'هدف وزن',
      pdfWeeklyTarget: 'اونیز تمرین هدف',
      pdfMonthlyTarget: 'میاشتنۍ حاضري هدف',
      pdfDailyCalorieGoal: 'د ورځنۍ کالوري هدف',
      pdfAvgSessionDuration: 'د غونډې منځنۍ موده',
      pdfMuscleFocus: 'تمرکز شوي عضلات',
      pdfExercisesAndSets: 'تمرینونه او بشپړ سیټونه',
      pdfExercisesWord: 'تمرینونه',
      pdfCompletedSetsWord: 'بشپړ سیټونه',
      pdfDurationCol: 'موده',
      pdfMusclesCol: 'عضلات',
      pdfExercisesCountCol: 'تمرینونه',
      pdfRepTargetPrefix: 'هدف',
      pdfRepsUnit: 'تکرار',
      pdfWeightMeasurementsCount: 'ثبت شوې اندازې',
      pdfPeriodStartWeight: 'د مودې لومړی وزن',
      pdfPeriodLatestWeight: 'وروستی ثبت شوی وزن',
      pdfNetChange: 'په موده کې د وزن بدلون',
      pdfSinglePointNote: 'په دې موده کې یوازې یوه د وزن اندازه ثبت شوې؛ چارټ هغه وخت ښکاري چې دوه یا ډیرې اندازې ثبت شي.',
      pdfAvgDailyCalories: 'ورځنۍ منځنۍ کالوري',
      pdfTotalPeriodCalories: 'ثبت شوې ټولې کالوري',
      pdfDaysLoggedCount: 'ثبت شوې ورځې',
      pdfMealsSectionLabel: 'د خوړو جدول',
      pdfDailyTotalsSectionLabel: 'ورځنۍ کالوري لنډیز',
      pdfReflectionCol: 'شخصي یادښت',
      pdfNoRecordPeriod: 'په دې موده کې هیڅ بشپړ شوی تمرین، وزن، تغذیه یا شخصي یادښت نه دی ثبت شوی.',
      pdfSummaryAttendanceLine: 'حاضري او تمرین',
      pdfSummaryWeightLine: 'د بدن وزن',
      pdfSummaryNutritionLine: 'تغذیه',
      pdfSummaryReflectionsLine: 'شخصي فکرونه',
      pdfReflectionsCountWord: 'ثبت شوي فکرونه'
    },
    profile: {
      title: 'زما پروفایل',
      subtitle: 'خپل شخصي معلومات او فټنس اهداف تنظیم کړئ',
      personalInfo: 'ستاسو په اړه',
      name: 'نوم یا مستعار نوم',
      namePlaceholder: 'لکه: احمد',
      age: 'عمر',
      agePlaceholder: 'لکه: ۲۶',
      height: 'قد (سانتي متر)',
      heightPlaceholder: 'لکه: ۱۷۸',
      gender: 'جنسیت',
      genderUnset: 'جنسیت وټاکئ (اختیاري)',
      genderMale: 'نارینه',
      genderFemale: 'ښځینه',
      genderPreferNot: 'نه غواړم ووایم',
      bodyInfo: 'ستاسو بدن',
      currentWeight: 'د بدن اوسنی وزن (کلوګرام)',
      targetWeight: 'د بدن هدف وزن (کلوګرام)',
      startingWeight: 'د پیل وزن (اختیاري)',
      fitnessGoal: 'ستاسو فټنس هدف',
      trainingGoals: 'د تمرین اهداف',
      weeklyTarget: 'اونیز تمرین هدف (ورځې)',
      monthlyTarget: 'میاشتنۍ حاضري هدف (ورځې)',
      calorieTarget: 'د ورځنۍ کالوري هدف (ککال)',
      language: 'د اپلیکیشن ژبه',
      saveProfileBtn: 'پروفایل بدلونونه وساتئ',
      profileSavedSuccess: 'پروفایل په بریالیتوب سره وساتل شو',
      validationRequired: 'مهرباني وکړئ لازمي برخې ډکې کړئ چې په سور رنګ نښه شوي.',
      undoPendingProfile: 'پخوانی پروفایل بیرته راوستل...',
      undoProfileDone: 'د پروفایل بدلونونه لغوه شول'
    },
    settings: {
      title: 'ترتیبات',
      subtitle: 'د اپلیکیشن غوره توبونه او ډیټابیس تنظیم کړئ',
      attendanceAndTargets: 'اهداف او لومړني ارزښتونه',
      monthlyGoalLabel: 'میاشتنۍ حاضري هدف (ورځې)',
      weeklyGoalLabel: 'اونیز تمرین هدف (ورځې)',
      calorieGoalLabel: 'د ورځنۍ کالوري هدف (ککال)',
      minRepsLabel: 'لږترلږه تکرارونه',
      maxRepsLabel: 'زیات نه زیات تکرارونه',
      defaultRestLabel: 'د دمې لومړنی وخت (ثانیې)',
      featuresSection: 'ځانګړتیاوې او خبرتیاوې',
      calorieTrackingLabel: 'د تغذیې او کالوري څارنه',
      dailyInspirationLabel: 'ورځنۍ انګیزه کارت',
      religiousRemindersLabel: 'د قرآن او حدیث انګیزه',
      languageSection: 'ژبه',
      languageLabel: 'د اپلیکیشن ژبه',
      backupSection: 'د معلوماتو شاتړ او بیا رغونه',
      backupDesc: 'خپل معلومات په JSON بڼه کې خوندي کړئ یا پخوانی فایل راوړئ.',
      exportBackupBtn: 'JSON صادر کړئ',
      importBackupBtn: 'JSON وارد کړئ',
      storageSection: 'آفلاین اپ او ذخیره',
      storagePersisted: 'دايمي محلي ذخیره فعاله ده',
      persistStorageBtn: 'د براوزر دايمي ذخیره وغواړئ',
      clearDataSection: 'د خطر سیمه',
      clearDataWarning: 'له دې وسیلې څخه ټول تمرینونه، خواړه، وزن او پروفایل د تل لپاره پاک کړئ.',
      clearAllDataBtn: 'د اپلیکیشن ټول معلومات پاک کړئ',
      confirmClearTitle: 'ټول محلي معلومات ړنګوئ؟',
      confirmClearMsg: 'دا ستاسو پروفایل، تمرینونه، د وزن تاریخچه، خواړه، فکرونه او عکسونه له دې وسیلې څخه د تل لپاره لرې کوي.',
      typeToConfirm: 'د تایید لپاره DELETE ولیکئ:',
      settingsSavedSuccess: 'ترتیبات په بریالیتوب سره وساتل شول',
      backToMore: 'نور ته شاته لاړ شئ',
      editProfile: 'پروفایل سم کړئ',
      trainingGoalsAndPrefs: 'د تمرین اهداف او ترتیبات',
      monthlyDays: 'میاشتنۍ ورځې',
      weeklyTarget: 'اونیز هدف',
      minRepTarget: 'لږترلږه تکرار',
      maxRepTarget: 'زیات تکرار',
      restTimerSec: 'د دمې وخت (ثانیې)',
      weightUnit: 'د وزن واحد',
      dailyCalorieOptional: 'ورځنۍ کالوري هدف (اختیاري)',
      notSetOptional: 'ټاکل شوی نه دی (اختیاري)',
      savePrefsBtn: 'ترتیبات وساتئ',
      featuresAndInspiration: 'ځانګړتیاوې او انګیزه',
      quranHadithLabel: 'د قرآن او حدیث انګیزه',
      offlineAppAndStorage: 'آفلاین اپ او ذخیره',
      allDataPrivate: 'ټول معلومات په دې وسیله کې محرم پاتې کیږي',
      requestPersistBtn: 'د براوزر دايمي ذخیره وغواړئ',
      storagePrivacyNote: 'ځکه EMAAN FIT ټول معلومات او عکسونه ستاسو په وسیله کې پرته له کلاوډ ساتي، د براوزر ډیټا پاکول ممکن معلومات ړنګ کړي. منظم JSON شاتړ واخلئ.',
      dataManagementTitle: 'د معلوماتو مدیریت او شاتړ',
      importModeLabel: 'د واردولو بڼه:',
      exportJson: 'JSON صادر کړئ',
      importJson: 'JSON وارد کړئ',
      replaceModalTitle: 'موجود معلومات بدلوئ؟',
      replaceModalDesc: 'په بدلولو حالت کې واردول به ستاسو اوسني تمرینونه، خواړه، د وزن ثبتونه، فکرونه او عکسونه بدل کړي.',
      exportBackupFirstBtn: 'لومړی اوسنی شاتړ صادر کړئ',
      yesReplaceAllBtn: 'هو، ټول بدل کړئ',
      eraseModalTitle: 'ټول محلي معلومات ړنګوئ؟',
      eraseModalDesc: 'دا ستاسو پروفایل، تمرینونه، د وزن تاریخچه، خواړه، فکرونه او عکسونه له دې وسیلې څخه د تل لپاره لرې کوي.',
      exportBeforeEraseBtn: 'د ړنګولو مخکې شاتړ صادر کړئ',
      eraseEverythingBtn: 'ټول پاک کړئ',
      erasing: 'پاکول...',
      persistUnavailable: 'د دايمي ذخیرې API په دې براوزر کې شتون نلري.',
      persistGranted: 'د براوزر دايمي ذخیره فعاله شوه',
      persistDeclined: 'براوزر اتومات دايمي ذخیره رد کړه.',
      persistFailed: 'د دايمي ذخیرې غوښتنه ناکامه شوه.',
      errMonthlyRange: 'میاشتنی هدف باید د ۱ او ۳۱ ورځو ترمنځ وي.',
      errWeeklyRange: 'اونیز هدف باید د ۱ او ۷ ورځو ترمنځ وي.',
      errRepsRange: 'تکرارونه باید >= ۱ وي او زیات تکرار >= لږترلږه تکرار وي.',
      errRestMin10: 'د دمې لومړنی وخت باید لږترلږه ۱۰ ثانیې وي.',
      errCaloriePositive: 'ورځنی کالوري هدف باید مثبت وي یا تش پریښودل شي.',
      pendingSavePrefs: 'ترتیبات ساتل کیږي...',
      errSavePrefs: 'ترتیبات ونه ساتل شول.',
      undoPrevSettings: 'پخواني ترتیبات بیرته راوستل کیږي...',
      settingsUndone: 'د ترتیباتو بدلونونه لغوه شول',
      pendingClearCal: 'د کالوري هدف پاکول...',
      successClearCal: 'د کالوري هدف پاک شو',
      undoRestoreCal: 'د کالوري هدف بیرته راوستل...',
      calRestored: 'د کالوري هدف بیرته راوستل شو',
      pendingExport: 'د JSON شاتړ صادریږي...',
      successExport: 'شاتړ په بریالیتوب سره صادر شو',
      errExport: 'شاتړ صادر نشو.',
      errInvalidBackupFile: 'ناسم د JSON شاتړ فایل.',
      pendingMerge: 'شاتړ یوځای کیږي...',
      successMerge: 'شاتړ پرته له تکرار یوځای شو',
      errMerge: 'شاتړ یوځای نشو.',
      errReadFile: 'ټاکل شوی فایل ونه لوستل شو.',
      pendingRestore: 'شاتړ بیرته راوستل کیږي...',
      successRestore: 'شاتړ په بریالیتوب سره بیرته راوستل شو',
      errRestore: 'شاتړ بیرته ونه راوستل شو.',
      undoRevertRestore: 'د بیرته راوستلو لغوه کول...',
      prevDataRestored: 'پخواني معلومات بیرته راوستل شول',
      pendingEraseAll: 'ټول محلي معلومات پاکیږي...',
      successEraseAll: 'ټول محلي معلومات پاک شول',
      errEraseAll: 'محلي معلومات پاک نشول.'
    },
    more: {
      title: 'نور',
      subtitle: 'پروفایل، ترتیبات، راپورونه او نورې اسانتیاوې',
      taglineHeader: 'EMAAN FIT · په عمل کې نظم. په زړه کې شکر.',
      taglineFooter: 'هره ورځ پیاوړی. په هر ګام کې شکرګزار.',
      profile: 'پروفایل',
      profileDesc: 'شخصي معلومات، د بدن اهداف او د تمرین هدفونه',
      bodyWeight: 'د بدن وزن',
      bodyWeightDesc: 'د وزن اندازه، تاریخچه او د پرمختګ چارټ',
      reports: 'راپورونه',
      reportsDesc: 'میاشتنی او ځانګړی لنډیز، PDF صادرات',
      settings: 'ترتیبات',
      settingsDesc: 'اهداف، انګیزه، شاتړ او آفلاین ذخیره',
      emptyStates: 'خالي حالتونه',
      emptyStatesDesc: 'د سکرینونو بڼه مخکې له دې چې معلومات ثبت شي',
      developerContact: 'د پراختیا ورکوونکي اړیکه',
      developerRole: 'جوړوونکی او پراختیا ورکوونکی',
      contactOnFacebook: 'د AB EMAAN فیسبوک پروفایل خلاص کړئ',
      facebookLabel: 'فیسبوک',
      version: 'EMAAN FIT نسخه ۲.۰ · آفلاین چمتو'
    },
    emptyStates: {
      title: 'د خالي حالتونو مخکتنه',
      subtitle: 'د معلوماتو ثبتولو مخکې د سکرینونو کتنه',
      backToMore: 'نور ته شاته',
      dashboardTitle: 'د ډشبورډ خالي حالت',
      dashboardDesc: 'هغه وخت ښکاري کله چې هیڅ تمرین یا حاضري نه وي ثبت شوې.',
      workoutsTitle: 'تر اوسه هیڅ تمرین نشته',
      workoutsDesc: 'کله چې تاسو خپل لومړنی تمرین پیل کړئ، ستاسو احصایې، د حاضرۍ کلیزه او پرمختګ به دلته ښکاره شي.',
      calendarTitle: 'د کلیزې خالي حالت',
      calendarDesc: 'د دمې د ورځو لپاره یا داسې میاشت چې تمرین پکې نه وي ښکاري.',
      nutritionTitle: 'نن د تغذیې هیڅ ثبت نشته',
      nutritionDesc: 'خپل خواړه او کالوري په اسانۍ سره د ورځني تغذیې اهدافو تعقیبولو لپاره ثبت کړئ.',
      weightTitle: 'د وزن خالي حالت',
      weightDesc: 'هغه وخت ښکاري کله چې د وزن اندازه نه وي ثبت شوې.',
      reportsTitle: 'د راپورونو خالي حالت',
      reportsDesc: 'هغه وخت ښکاري کله چې په ټاکلې موده کې هیڅ معلومات نه وي.'
    }
  },

  ar: {
    common: {
      save: 'حفظ',
      cancel: 'إلغاء',
      delete: 'حذف',
      edit: 'تعديل',
      close: 'إغلاق',
      back: 'رجوع',
      done: 'تم',
      add: 'إضافة',
      search: 'بحث',
      loading: 'جاري التحميل...',
      success: 'تم الحفظ بنجاح',
      error: 'حدث خطأ',
      undo: 'تراجع',
      confirm: 'تأكيد',
      yes: 'نعم',
      no: 'لا',
      days: 'أيام',
      hours: 'ساعات',
      mins: 'دقائق',
      secs: 'ثانية',
      kg: 'كجم',
      cal: 'سعرة',
      reps: 'تكرارات',
      sets: 'مجموعات',
      optional: 'اختياري',
      required: 'مطلوب',
      all: 'الكل',
      none: 'لا يوجد',
      details: 'التفاصيل',
      completed: 'مكتمل',
      skipped: 'تم التخطي',
      pr: 'رقم قياسي',
      previous: 'السابق',
      custom: 'مخصص',
      saving: 'جاري الحفظ...',
      working: 'جاري التنفيذ...',
      initializing: 'جاري تجهيز EMAAN FIT...',
      actionNotifications: 'إشعارات العمليات',
      dismissNotification: 'إغلاق الإشعار',
      restoringState: 'جاري استعادة الحالة السابقة...',
      changeUndone: 'تم التراجع عن التغيير',
      couldNotUndo: 'تعذر التراجع عن الإجراء.',
      operationFailed: 'فشلت العملية. يرجى المحاولة مرة أخرى.',
      clear: 'مسح',
      enabled: 'مفعل',
      disabled: 'معطل',
      show: 'إظهار',
      replace: 'استبدال',
      merge: 'دمج'
    },
    nav: {
      dashboard: 'الرئيسية',
      workouts: 'التمارين',
      calendar: 'التقويم',
      nutrition: 'التغذية',
      more: 'المزيد'
    },
    dashboard: {
      welcome: 'أهلاً بك',
      welcomeBack: 'مرحباً بعودتك',
      monthlyAttendance: 'الحضور الشهري',
      daysLeft: 'أيام متبقية',
      weeklyProgress: 'تقدم التمارين الأسبوعي',
      monSun: 'الإثنين – الأحد',
      gymDays: 'أيام النادي',
      sessions: 'الجلسات',
      trainingHours: 'ساعات التدريب',
      currentWeight: 'الوزن',
      targetWeight: 'الهدف',
      goal: 'الهدف',
      lastWorkout: 'آخر تمرين',
      noWorkoutsYet: 'لم تسجل أي تمرين مكتمل بعد. ابدأ رحلتك اليوم!',
      startWorkout: 'بدء التمرين',
      activeWorkoutInProgress: 'هناك تمرين نشط قيد التنفيذ',
      resumeWorkout: 'متابعة التمرين',
      todaysNutrition: 'تغذية اليوم',
      caloriesLogged: 'السعرات المسجلة',
      remaining: 'المتبقي',
      overGoal: 'تجاوز الهدف بمقدار',
      logMeal: 'تسجيل وجبة',
      dailyInspiration: 'إلهام اليوم',
      dailyReflection: 'تأمل وامتنان اليوم',
      reflectionPrompt: 'ما النعمة أو الإنجاز الرياضي الذي تشعر بالامتنان له اليوم؟',
      reflectionPlaceholder: 'اكتب تأملك اليومي هنا...',
      saveReflection: 'حفظ التأمل',
      reflectionSaved: 'تم حفظ التأمل'
    },
    workouts: {
      title: 'التمارين',
      subtitle: 'تتبع تدريباتك وأداءك الرياضي',
      startNewWorkout: 'بدء تمرين جديد',
      workoutHistory: 'سجل التمارين',
      exerciseLibrary: 'مكتبة التمارين',
      searchWorkouts: 'البحث عن تمرين أو عضلة أو ملاحظة...',
      allMuscleGroups: 'جميع المجموعات',
      clearFilters: 'إعادة تعيين الفلاتر',
      noWorkoutsFound: 'لم يتم العثور على تمارين مطابقة لبحثك.',
      selectDate: 'التاريخ',
      workoutDate: 'تاريخ التمرين',
      startTime: 'وقت البدء',
      endTime: 'وقت الانتهاء',
      durationMinutes: 'المدة',
      muscleGroups: 'العضلات المستهدفة',
      notes: 'الملاحظات',
      notesPlaceholder: 'اكتب ملاحظات حول التمرين أو الأوزان...',
      editWorkout: 'تعديل التمرين',
      deleteWorkout: 'حذف التمرين',
      confirmDeleteTitle: 'حذف جلسة التمرين',
      confirmDeleteMsg: 'هل أنت متأكد من رغبتك في حذف هذا التمرين؟ لا يمكن التراجع عن هذا الإجراء.',
      viewDetails: 'عرض التفاصيل',
      noExercisesInWorkout: 'لم تسجل أي تمارين في هذه الجلسة.',
      addSet: 'إضافة جولة'
    },
    prep: {
      title: 'إعداد التمرين',
      step1Title: 'العضلات المستهدفة',
      step1Subtitle: 'حدد مجموعات العضلات التي ستدربها',
      step2Title: 'اختيار التمارين',
      step2Subtitle: 'اختر التمارين من المكتبة أو أضف تمريناً مخصصاً',
      step3Title: 'تكوين الجولات والتكرارات',
      step3Subtitle: 'حدد الجولات المخططة ونطاق التكرارات ووقت الراحة لكل تمرين',
      dateLabel: 'تاريخ التمرين',
      selectMusclesPrompt: 'يرجى اختيار مجموعة عضلية واحدة على الأقل للمتابعة',
      searchExercisePlaceholder: 'ابحث في مكتبة التمارين...',
      addExercise: 'إضافة تمرين',
      addCustomExercise: 'إضافة تمرين مخصص',
      customExerciseName: 'اسم التمرين',
      customMuscleGroup: 'المجموعة العضلية',
      targetRepRange: 'نطاق التكرارات المستهدف',
      minReps: 'الحد الأدنى للتكرار',
      maxReps: 'الحد الأقصى للتكرار',
      restTime: 'مدة الراحة',
      startWorkoutBtn: 'بدء التمرين الآن',
      nextStep: 'الخطوة التالية',
      prevStep: 'رجوع',
      noExercisesSelected: 'يرجى اختيار تمرين واحد على الأقل للمتابعة.',
      addedCount: 'تمت إضافته',
      selectedExercisesCount: 'التمارين المختارة',
      selectFromLibraryDesc: 'اختر التمارين من المكتبة أدناه أو أضف تمريناً مخصصاً.',
      moveUp: 'تحريك للأعلى',
      moveDown: 'تحريك للأسفل',
      removeExercise: 'إزالة التمرين',
      nextConfigureSets: 'التالي: إعداد الجولات',
      customExerciseBtn: 'تمرين مخصص',
      customNamePlaceholder: 'اسم التمرين (مثال: ضغط بنش مائل)',
      addAndSelect: 'إضافة واختيار',
      allGroupsToggle: 'جميع المجموعات',
      selectedToggle: 'المختارة',
      noMatchingExercises: 'لا توجد تمارين مطابقة. جرب إضافة تمرين مخصص أعلاه.',
      restTimerAllTitle: 'مؤقت الراحة (جميع التمارين)',
      restTimerCanChangeNote: 'يمكن تغييره أيضاً في أي وقت أثناء التمرين',
      targetPrefix: 'الهدف',
      defaultPrefix: 'افتراضي',
      previousColon: 'السابق',
      setCol: 'جولة',
      weightKgCol: 'الوزن (كجم)',
      repsCol: 'تكرارات',
      notesOptionalPlaceholder: 'ملاحظات التمرين (اختياري)',
      addEditExercisesBtn: 'إضافة / تعديل التمارين',
      reviewWorkoutBtn: 'مراجعة التمرين',
      reviewTitle: 'مراجعة التمرين',
      musclesLabel: 'العضلات',
      exercisesLabel: 'التمارين',
      totalSetsLabel: 'إجمالي الجولات',
      restColon: 'الراحة:',
      focusColon: 'التركيز:',
      dateColon: 'التاريخ:',
      setPrefixShort: 'ج',
      errRestRange: 'يجب أن يكون وقت الراحة بين 5 و 600 ثانية.',
      errMinRepsAtLeast1: 'يجب أن يكون الحد الأدنى للتكرارات 1 على الأقل.',
      errMaxRepsGteMin: 'يجب أن يكون الحد الأقصى أكبر من أو مساوياً للحد الأدنى.',
      errCustomNameRequired: 'يرجى إدخال اسم للتمرين المخصص.',
      errAlreadyExists: 'هذا التمرين موجود بالفعل في هذه المجموعة العضلية.',
      errExerciseNameEmpty: 'لا يمكن أن يكون اسم التمرين فارغاً.',
      pendingAddCustom: 'جاري إضافة تمرين مخصص...',
      successAdded: 'تمت الإضافة',
      errCreateCustom: 'تعذر إنشاء التمرين المخصص.',
      undoRemoveCustom: 'جاري إزالة التمرين المخصص...',
      undoCustomDone: 'تم التراجع عن التمرين المخصص',
      pendingUpdateEx: 'جاري تحديث التمرين...',
      successUpdatedEx: 'تم التحديث',
      errUpdateEx: 'تعذر تحديث التمرين.',
      undoRestoreEx: 'جاري استعادة التمرين...',
      undoEditDone: 'تم التراجع عن تعديل التمرين',
      pendingStartWorkout: 'جاري بدء التمرين...',
      successStartWorkout: 'بدأ التمرين',
      errStartWorkout: 'تعذر بدء جلسة التمرين.',
      undoCancelStart: 'جاري إلغاء بدء التمرين...',
      undoStartDone: 'تم التراجع عن بدء التمرين'
    },
    active: {
      title: 'التمرين النشط',
      inProgress: 'قيد التنفيذ',
      finishWorkout: 'إنهاء التمرين',
      cancelWorkout: 'إلغاء التمرين',
      confirmFinishTitle: 'إنهاء جلسة التمرين',
      confirmFinishMsg: 'هل ترغب في إنهاء وتوثيق جلسة التمرين هذه الآن؟',
      confirmCancelTitle: 'إلغاء التمرين',
      confirmCancelMsg: 'هل أنت متأكد من رغبتك في إلغاء هذا التمرين؟ ستفقد أي تقدم غير محفوظ.',
      restTimer: 'مؤقت الراحة',
      restFinished: 'انتهى وقت الراحة!',
      restFinishedToast: 'انتهت الراحة — استعد للجولة التالية',
      startRest: 'بدء الراحة',
      skipRest: 'تخطي الراحة',
      addSet: 'إضافة جولة',
      removeSet: 'حذف الجولة',
      setNumber: 'الجولة',
      targetReps: 'الهدف',
      planned: 'مخطط',
      actualWeight: 'الوزن (كجم)',
      actualReps: 'التكرارات',
      completeExercise: 'إكمال التمرين',
      completedStatus: 'مكتمل',
      skippedStatus: 'تم التخطي',
      skipExercise: 'تخطي التمرين',
      notesLabel: 'ملاحظات التمرين',
      notesPlaceholder: 'ملاحظات التمرين...',
      mediaLabel: 'صورة / فيديو للتمرين',
      nextExercise: 'التمرين التالي',
      previousExercise: 'السابق',
      exerciseProgress: 'التمرين',
      workoutCompletedSuccess: 'تم إكمال التمرين وحفظه بنجاح!',
      loadingWorkout: 'جاري تحميل التمرين النشط...',
      running: 'يعمل',
      pause: 'إيقاف مؤقت',
      reset: 'إعادة ضبط',
      soundBell: 'جرس النادي (5× عالٍ)',
      soundChime: 'رنين النادي (5× عالٍ)',
      soundClick: 'نقرة واضحة (5×)',
      soundSilent: 'صامت',
      testAlarm: 'تجربة التنبيه',
      currentExerciseStrip: 'التمرين الحالي',
      ofWord: 'من',
      adjusted: 'معدل',
      noExercisesYet: 'لا توجد تمارين في هذه الجلسة بعد.',
      discardActiveBtn: 'إهمال التمرين النشط',
      addExModalTitle: 'إضافة تمرين للجلسة',
      createCustomExTitle: 'إنشاء تمرين مخصص',
      createAndAddBtn: 'إنشاء وإضافة',
      searchLibraryPlaceholder: 'ابحث في مكتبة التمارين...',
      discardModalTitle: 'إهمال التمرين النشط؟',
      discardModalDesc: 'سيؤدي هذا إلى إزالة الجلسة الحالية دون احتسابها في الحضور. لديك 4 ثوانٍ للتراجع إذا لزم الأمر.',
      keepTrainingBtn: 'مواصلة التدريب',
      yesDiscardBtn: 'نعم، إهمال',
      discarding: 'جاري الحذف...',
      skipModalTitle: 'تخطي التمرين؟',
      skipModalDescPrefix: 'تخطي',
      skipModalDescSuffix: '؟ ستبقى جولاته غير مكتملة وسيتم توثيقها بدقة.',
      yesSkipBtn: 'نعم، تخطي',
      incompleteModalTitle: 'جولات غير مكتملة متبقية',
      incompleteModalDescPrefix: 'بعض الجولات في',
      incompleteModalDescSuffix: 'غير محددة كمكتملة. هل تريد إنهاء التمرين على أي حال؟',
      keepWorkingBtn: 'مواصلة العمل',
      markFinishedBtn: 'تحديد كمنتهٍ',
      finishModalTitle: 'ملخص إنهاء التمرين',
      durationLabel: 'المدة',
      setsDoneLabel: 'الجولات المنجزة',
      skippedSummaryNote: 'تمرين تم تخطيه. سيتم حفظ التمارين والجولات غير المكتملة بدقة في السجل.',
      finalNotesLabel: 'ملاحظات التمرين النهائية (اختياري)',
      finalNotesPlaceholder: 'كيف كانت الجلسة؟ الحمد لله على قوة اليوم...',
      continueTrainingBtn: 'مواصلة التدريب',
      saveAndCompleteBtn: 'حفظ وإنهاء',
      pendingAddEx: 'جاري إضافة التمرين...',
      successAddEx: 'تمت إضافة التمرين للجلسة',
      errAddEx: 'تعذر إضافة التمرين.',
      undoRemoveEx: 'جاري إزالة التمرين...',
      successRemoveEx: 'تمت إزالة التمرين',
      pendingReorder: 'جاري إعادة ترتيب التمارين...',
      successReorder: 'تم تحديث ترتيب التمارين',
      undoOrder: 'جاري استعادة الترتيب...',
      successOrderRestored: 'تمت استعادة الترتيب',
      pendingRemoveEx: 'جاري إزالة التمرين...',
      undoRestoreEx: 'جاري استعادة التمرين...',
      successRestoredEx: 'تمت استعادة التمرين',
      pendingAddSet: 'جاري إضافة جولة...',
      successAddSet: 'تمت إضافة جولة',
      undoRemoveSet: 'جاري إزالة الجولة المضافة...',
      successSetRemoved: 'تمت إزالة الجولة المضافة',
      pendingRemoveSet: 'جاري إزالة الجولة...',
      successSetDeleted: 'تمت إزالة الجولة',
      undoRestoreSet: 'جاري استعادة الجولة...',
      successSetRestored: 'تمت استعادة الجولة',
      errSaveSet: 'تعذر حفظ قيمة الجولة.',
      pendingMarkDone: 'جاري تحديد الجولة كمكتملة...',
      pendingUpdateSet: 'جاري تحديث الجولة...',
      setDoneRestStarted: 'اكتملت الجولة · بدأت الراحة',
      setUnmarked: 'تم إلغاء تحديد الجولة',
      undoSetStatus: 'جاري التراجع عن حالة الجولة...',
      successSetStatusRestored: 'تمت استعادة حالة الجولة',
      pendingUpdateEx: 'جاري تحديث التمرين...',
      reopenedMsg: 'تمت إعادة فتح التمرين',
      undoStatus: 'جاري استعادة الحالة...',
      statusRestored: 'تمت استعادة الحالة',
      pendingCompleteEx: 'جاري إكمال التمرين...',
      completedMsg: 'اكتمل التمرين',
      undoCompletion: 'جاري التراجع عن الإكمال...',
      completionUndone: 'تم التراجع عن إكمال التمرين',
      pendingFinishingEx: 'جاري إنهاء التمرين...',
      markedFinishedMsg: 'تم تحديد التمرين كمنتهٍ',
      revertingMsg: 'جاري التراجع...',
      exerciseRestoredMsg: 'تمت استعادة التمرين',
      pendingSkippingEx: 'جاري تخطي التمرين...',
      skippedMsg: 'تم تخطي التمرين',
      skipUndoneMsg: 'تم التراجع عن التخطي',
      pendingSavingMedia: 'جاري حفظ الوسائط...',
      successMediaSaved: 'تم حفظ وسائط التمرين',
      errSaveMedia: 'تعذر حفظ الوسائط.',
      undoMedia: 'جاري التراجع عن الوسائط...',
      mediaUndone: 'تم التراجع عن تغيير الوسائط',
      pendingRemovingPhoto: 'جاري إزالة الصورة...',
      successPhotoRemoved: 'تمت إزالة الصورة',
      undoPhoto: 'جاري استعادة الصورة...',
      photoRestored: 'تمت استعادة الصورة',
      errSaveNotes: 'تعذر حفظ ملاحظات التمرين.',
      pendingSavingWorkout: 'جاري حفظ التمرين المكتمل...',
      errFinishWorkout: 'تعذر إنهاء التمرين.',
      undoReopenWorkout: 'جاري إعادة فتح التمرين النشط...',
      workoutReopened: 'تمت إعادة فتح التمرين النشط',
      pendingDiscardingWorkout: 'جاري إهمال التمرين النشط...',
      successDiscarded: 'تم إهمال التمرين النشط',
      errDiscardWorkout: 'تعذر إهمال التمرين.',
      undoRestoreWorkout: 'جاري استعادة التمرين النشط...',
      workoutRestored: 'تمت استعادة التمرين النشط'
    },
    libraryModal: {
      errDuplicateName: 'يوجد تمرين بهذا الاسم بالفعل في تلك المجموعة العضلية.',
      errDeleteFailed: 'تعذرت إزالة التمرين.',
      pendingDelete: 'جاري إزالة التمرين...',
      successDeleted: 'تمت الإزالة من المكتبة',
      undoRestoring: 'جاري استعادة التمرين...',
      undoRestored: 'تمت استعادة التمرين'
    },
    pwa: {
      installedOnDevice: 'مثبت على الجهاز',
      installApp: 'تثبيت التطبيق',
      installOnIOS: 'تثبيت على iOS',
      iosTitle: 'التثبيت على iPhone / iPad',
      iosStep1: '1. اضغط على زر المشاركة (Share) في شريط Safari.',
      iosStep2: '2. مرر للأسفل واختر إضافة إلى الشاشة الرئيسية (Add to Home Screen).',
      iosStep3: '3. اضغط إضافة (Add) لاستخدام EMAAN FIT دون إنترنت.',
      gotIt: 'فهمت',
      installGuide: 'دليل التثبيت',
      manualTitle: 'تثبيت تطبيق EMAAN FIT',
      manualDesc: 'افتح قائمة المتصفح واختر تثبيت التطبيق (Install App) أو إضافة إلى الشاشة الرئيسية لتشغيل EMAAN FIT كتطبيق يعمل دون إنترنت.',
      offlineBanner: 'وضع عدم الاتصال — تبقى جميع التمارين والسجلات والصور محفوظة محلياً.'
    },
    media: {
      playVideo: 'تشغيل الفيديو',
      viewPhoto: 'عرض الصورة',
      closePreview: 'إغلاق المعاينة',
      cameraUnavailable: 'الوصول المباشر للكاميرا غير متاح في هذا المتصفح.',
      cameraPermissionErr: 'تعذر فتح الكاميرا. يرجى السماح بإذن الكاميرا في إعدادات المتصفح.',
      unsupportedFile: 'ملف غير مدعوم.',
      streamNotReady: 'بث الكاميرا غير جاهز بعد.',
      captureFailed: 'تعذر التقاط الصورة.',
      videoNotSupported: 'تسجيل الفيديو غير مدعوم في متصفح هذا الجهاز.',
      videoTooLarge: 'حجم الفيديو كبير جداً.',
      uploadPhotoVideo: 'رفع صورة / فيديو',
      upload: 'رفع',
      replace: 'استبدال',
      camera: 'كاميرا',
      removeMedia: 'إزالة الوسائط',
      flipCamera: 'تبديل الكاميرا',
      flip: 'تبديل',
      closeCamera: 'إغلاق الكاميرا',
      retryCamera: 'إعادة المحاولة',
      startingCamera: 'جاري تشغيل الكاميرا...',
      photoMode: 'صورة',
      videoMode: 'فيديو',
      takePhoto: 'التقاط صورة',
      stopAndSaveVideo: 'إيقاف وحفظ الفيديو',
      startRecording: 'بدء التسجيل'
    },
    calendar: {
      title: 'التقويم',
      subtitle: 'الحضور الشهري والالتزام الرياضي',
      monthlyProgress: 'تقدم الشهر',
      attended: 'تم الحضور',
      today: 'اليوم',
      restDay: 'يوم راحة',
      jumpToToday: 'اليوم',
      workoutsOnDate: 'تمارين هذا اليوم',
      noWorkoutsOnDate: 'لم يتم تسجيل أي تمرين في هذا اليوم.',
      duration: 'المدة',
      daysOfWeek: ['الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت', 'الأحد'],
      months: [
        'يناير',
        'فبراير',
        'مارس',
        'أبريل',
        'مايو',
        'يونيو',
        'يوليو',
        'أغسطس',
        'سبتمبر',
        'أكتوبر',
        'نوفمبر',
        'ديسمبر'
      ]
    },
    nutrition: {
      title: 'التغذية',
      subtitle: 'تسجيل الوجبات ومتابعة السعرات اليومية',
      todaysMeals: 'وجبات اليوم',
      dailyGoal: 'هدف السعرات اليومي',
      totalCalories: 'إجمالي السعرات',
      remainingCalories: 'السعرات المتبقية',
      overBy: 'تجاوز الهدف بمقدار',
      logMealBtn: 'تسجيل وجبة',
      mealTime: 'الوقت',
      mealCategory: 'نوع الوجبة',
      categories: {
        Breakfast: 'فطور',
        Lunch: 'غداء',
        Dinner: 'عشاء',
        Snack: 'وجبة خفيفة'
      },
      foodItems: 'أصناف الوجبة',
      foodName: 'اسم الصنف أو الطعام',
      foodCalories: 'السعرات (سعرة)',
      foodDescription: 'الكمية أو الوصف',
      addFoodItem: 'إضافة صنف',
      mealNotes: 'ملاحظات الوجبة (اختياري)',
      mealNotesPlaceholder: 'ملاحظات حول هذه الوجبة...',
      saveMeal: 'حفظ الوجبة',
      editMeal: 'تعديل الوجبة',
      deleteMeal: 'حذف الوجبة',
      confirmDeleteMeal: 'هل أنت متأكد من رغبتك في حذف هذه الوجبة؟',
      noMealsDate: 'لم يتم تسجيل وجبات في هذا التاريخ.',
      noMealsDesc: 'اضغط على "إضافة وجبة" لتدوين طعامك وسعراتك.',
      photoLabel: 'صورة الوجبة',
      disabledTitle: 'تتبع التغذية معطل',
      disabledDesc: 'تسجيل التغذية والسعرات الحرارية متوقف حالياً. يمكنك تفعيله في أي وقت من الإعدادات.',
      openSettings: 'فتح الإعدادات',
      enableNow: 'تفعيل الآن',
      todayLabel: 'اليوم',
      dailyCalories: 'السعرات اليومية',
      setGoal: 'تحديد الهدف',
      mealsCountTitle: 'الوجبات',
      jumpToToday: 'الانتقال لليوم',
      noMealsToday: 'لم تسجل أي وجبات اليوم.',
      noMealsOnDate: 'لم تسجل أي وجبات في',
      addMealBtn: 'إضافة وجبة',
      itemSingular: 'صنف',
      itemPlural: 'أصناف',
      itemNumberPrefix: 'صنف #',
      foodNamePlaceholder: 'اسم الطعام (مثال: دجاج مشوي)',
      caloriesPlaceholder: 'سعرة (0)',
      descriptionPlaceholder: 'الوصف / الكمية (اختياري)',
      errDateTime: 'يرجى إدخال تاريخ ووقت الوجبة.',
      errAtLeastOneFood: 'يرجى إدخال صنف طعام واحد على الأقل مع اسمه.',
      errCaloriesRange: 'يجب أن تكون السعرات بين 0 و 25,000.',
      errInvalidImage: 'ملف صورة غير صالح.',
      pendingSaveMeal: 'جاري حفظ الوجبة...',
      errSaveMeal: 'تعذر حفظ الوجبة.',
      undoRestoreMeal: 'جاري استعادة الوجبة السابقة...',
      undoRemoveMeal: 'جاري إزالة الوجبة المحفوظة...',
      mealUndone: 'تم التراجع عن تعديلات الوجبة',
      mealRemoved: 'تمت إزالة الوجبة',
      pendingDeleteMeal: 'جاري حذف الوجبة...',
      errDeleteMeal: 'تعذر حذف الوجبة.',
      mealNotFound: 'لم يتم العثور على الوجبة.',
      mealRestored: 'تمت استعادة الوجبة',
      pendingRemoveFood: 'جاري إزالة صنف الطعام...',
      errRemoveFood: 'تعذرت إزالة صنف الطعام.',
      foodNotFound: 'لم يتم العثور على صنف الطعام.',
      foodRestored: 'تمت استعادة صنف الطعام',
      pendingEnableNutrition: 'جاري تفعيل تتبع التغذية...',
      successEnableNutrition: 'تم تفعيل تتبع التغذية',
      errEnableNutrition: 'تعذر تفعيل تتبع التغذية.',
      undoSetting: 'جاري استعادة الإعداد...',
      nutritionDisabledMsg: 'تم تعطيل تتبع التغذية'
    },
    bodyWeight: {
      title: 'وزن الجسم',
      subtitle: 'متابعة تغيرات وزنك وتطورك البدني',
      currentWeight: 'الوزن الحالي',
      startingWeight: 'وزن البداية',
      targetWeight: 'الوزن المستهدف',
      totalChange: 'إجمالي التغير',
      toTarget: 'المتبقي للهدف',
      addMeasurement: 'إضافة قياس',
      weightKgLabel: 'الوزن (كجم)',
      dateLabel: 'التاريخ',
      notesLabel: 'ملاحظات (اختياري)',
      saveMeasurement: 'حفظ',
      editMeasurement: 'تعديل القياس',
      deleteMeasurement: 'حذف القياس',
      confirmDeleteWeight: 'هل أنت متأكد من حذف قياس الوزن هذا؟',
      historyTitle: 'سجل القياسات',
      chartTitle: 'تقدم الوزن',
      noMeasurementsYet: 'لم تسجل أي قياسات وزن بعد.',
      gained: 'زيادة',
      lost: 'نقصان',
      maintained: 'ثبات',
      latest: 'الأحدث',
      previous: 'السابق',
      totalChangeLabel: 'إجمالي التغير',
      targetReached: 'تم الوصول للهدف',
      aboveTarget: 'أعلى من الهدف',
      belowTarget: 'أقل من الهدف',
      noTargetSet: 'لم يتم تحديد وزن مستهدف بعد.',
      editGoal: 'تعديل الهدف',
      setTarget: 'تحديد الهدف',
      weightPlaceholder: 'مثال: 70.5',
      notesPlaceholder: 'ملاحظات (اختياري، مثال: صباحاً على الريق)',
      noChartDataYet: 'سجل قياسات الوزن أدناه لعرض مخطط التقدم.',
      errInvalidWeight: 'يرجى إدخال وزن صحيح بالكيلوجرام.',
      pendingSaveWeight: 'جاري حفظ القياس...',
      errSaveWeight: 'تعذر حفظ القياس.',
      undoRemoveWeight: 'جاري إزالة القياس...',
      weightUndone: 'تم التراجع عن القياس',
      pendingUpdateWeight: 'جاري تحديث القياس...',
      successUpdateWeight: 'تم تحديث القياس',
      errUpdateWeight: 'تعذر تحديث القياس.',
      undoRestoreWeight: 'جاري استعادة القياس...',
      editUndone: 'تم التراجع عن تعديل القياس',
      pendingDeleteWeight: 'جاري حذف القياس...',
      successDeleteWeight: 'تم حذف القياس',
      errDeleteWeight: 'تعذر حذف القياس.',
      weightRestored: 'تمت استعادة القياس'
    },
    reports: {
      title: 'التقارير',
      subtitle: 'تحليل الأداء وتنزيل تقارير PDF المطبوعة',
      exportPdf: 'تصدير PDF',
      exporting: 'جاري الإنشاء...',
      period: 'فترة التقرير',
      currentMonth: 'هذا الشهر',
      previousMonth: 'الشهر الماضي',
      customRange: 'مخصص',
      startDate: 'تاريخ البدء',
      endDate: 'تاريخ الانتهاء',
      summaryStats: 'ملخص الفترة',
      totalWorkouts: 'إجمالي التمارين',
      attendanceRate: 'نسبة الحضور',
      totalTrainingTime: 'إجمالي وقت التدريب',
      avgDuration: 'متوسط مدة الجلسة',
      weightChange: 'تغير الوزن',
      nutritionAverage: 'متوسط السعرات اليومية',
      recentSessions: 'الجلسات خلال الفترة',
      noDataPeriod: 'لا توجد بيانات تمارين مسجلة خلال الفترة المحددة.',
      invalidRangeError: 'يجب أن يكون تاريخ البدء قبل تاريخ الانتهاء أو مساوياً له.',
      creating: 'جاري الإنشاء...',
      reportPreviewTitle: 'معاينة تقرير EMAAN FIT',
      toWord: 'إلى',
      localPdf: 'PDF محلي',
      attendanceLabel: 'الحضور',
      sessionsAndTime: 'الجلسات والوقت',
      weightLogs: 'سجلات الوزن',
      mealsLogged: 'الوجبات المسجلة',
      disabledStatus: 'معطل',
      pdfDescription: 'تتضمن ملفات PDF المصدرة ملفك الرياضي وتقدم الحضور وجلسات وجولات التمارين ومخطط وزن الجسم وملخص التغذية والتأملات الشخصية والملخص النهائي.',
      completedWorkoutsCount: 'التمارين المكتملة',
      noCompletedWorkouts: 'لا توجد تمارين مكتملة في هذه الفترة.',
      pendingPdf: 'جاري إنشاء تقرير PDF...',
      successPdf: 'تم تنزيل تقرير PDF',
      errPdf: 'تعذر إنشاء تقرير PDF.',
      pdfTitle: 'EMAAN FIT — سجل التقدم الرياضي',
      pdfPeriod: 'الفترة',
      pdfGenerated: 'تاريخ الإنشاء',
      pdfAthlete: 'الرياضي',
      pdfMetricCol: 'المؤشر',
      pdfValueCol: 'القيمة المسجلة',
      pdfDateRange: 'نطاق التاريخ',
      pdfAttendanceDays: 'أيام الحضور',
      pdfTotalSessions: 'إجمالي الجلسات المكتملة',
      pdfTotalDuration: 'إجمالي مدة التدريب',
      pdfBodyWeightPeriod: 'وزن الجسم (الفترة)',
      pdfChangeWord: 'التغير',
      pdfNoWeightInPeriod: 'لا توجد قياسات في هذه الفترة',
      pdfNoWeightRecorded: 'لم تسجل قياسات',
      pdfNutritionLogging: 'تسجيل التغذية',
      pdfMealsLoggedCount: 'وجبة مسجلة',
      pdfGoalPrefix: 'الهدف',
      pdfWorkoutDetails: 'تفاصيل التمارين',
      pdfNoCompletedSessions: 'لم تسجل جلسات تمارين مكتملة خلال هذه الفترة.',
      pdfSessionNotes: 'ملاحظات الجلسة',
      pdfExerciseCol: 'التمرين',
      pdfSetCol: 'الجولة',
      pdfPlannedCol: 'المخطط',
      pdfActualCol: 'الفعلي',
      pdfStatusCol: 'الحالة',
      pdfLogged: 'مسجل',
      pdfIncomplete: 'غير مكتمل',
      pdfDone: 'منجز',
      pdfBodyWeightProgress: 'تقدم وزن الجسم',
      pdfNoWeightShort: 'لم تسجل قياسات وزن في هذه الفترة.',
      pdfDateCol: 'التاريخ',
      pdfWeightKgCol: 'الوزن (كجم)',
      pdfTargetKgCol: 'الهدف (كجم)',
      pdfNotesCol: 'ملاحظات',
      pdfNutritionSummary: 'ملخص التغذية',
      pdfNoMealsPeriod: 'لم تسجل وجبات خلال هذه الفترة.',
      pdfNoItems: 'لا توجد أصناف',
      pdfCategoryCol: 'الفئة',
      pdfTimeCol: 'الوقت',
      pdfFoodItemsCol: 'الأصناف',
      pdfMealCaloriesCol: 'سعرات الوجبة',
      pdfDailyTotalCol: 'الإجمالي اليومي',
      pdfDailyGoalCol: 'الهدف اليومي',
      pdfBalanceCol: 'الرصيد',
      pdfNotSet: 'غير محدد',
      pdfUnder: 'أقل',
      pdfOver: 'أعلى',
      pdfFooterBrand: 'EMAAN FIT · سجل التقدم الشخصي',
      pdfPageOf: 'صفحة',
      pdfOfWord: 'من',
      pdfCoverSubtitle: 'سجل شخصي للتدريب وتطور الوزن والتغذية والتأملات اليومية.',
      pdfRunningHeader: 'EMAAN FIT · سجل التقدم الرياضي',
      pdfSectionProfile: 'الملف الرياضي والأهداف الشخصية',
      pdfSectionAttendance: 'الحضور وتقدم التدريب',
      pdfSectionSessions: 'سجل جلسات التمرين',
      pdfSectionExerciseDetails: 'تفاصيل التمارين والجولات',
      pdfSectionBodyWeight: 'تطور وزن الجسم والمخطط البياني',
      pdfSectionNutrition: 'ملخص التغذية والسعرات',
      pdfSectionReflections: 'التأملات الشخصية',
      pdfSectionFinalSummary: 'ملخص التقدم النهائي',
      pdfFieldCol: 'بيانات الملف',
      pdfProfileName: 'اسم الرياضي',
      pdfProfileAge: 'العمر',
      pdfYearsUnit: 'سنة',
      pdfProfileHeight: 'الطول',
      pdfCmUnit: 'سم',
      pdfProfileGender: 'الجنس',
      pdfProfileGoal: 'الهدف الرياضي الأساسي',
      pdfStartingWeight: 'وزن البداية',
      pdfCurrentWeight: 'الوزن الحالي',
      pdfTargetWeight: 'الوزن المستهدف',
      pdfWeeklyTarget: 'هدف التمارين الأسبوعي',
      pdfMonthlyTarget: 'هدف الحضور الشهري',
      pdfDailyCalorieGoal: 'هدف السعرات اليومي',
      pdfAvgSessionDuration: 'متوسط مدة الجلسة',
      pdfMuscleFocus: 'العضلات المستهدفة',
      pdfExercisesAndSets: 'التمارين والجولات المكتملة',
      pdfExercisesWord: 'تمرين',
      pdfCompletedSetsWord: 'جولة مكتملة',
      pdfDurationCol: 'المدة',
      pdfMusclesCol: 'المجموعات العضلية',
      pdfExercisesCountCol: 'التمارين',
      pdfRepTargetPrefix: 'الهدف',
      pdfRepsUnit: 'تكرار',
      pdfWeightMeasurementsCount: 'عدد القياسات',
      pdfPeriodStartWeight: 'أول وزن في الفترة',
      pdfPeriodLatestWeight: 'أحدث وزن مسجل',
      pdfNetChange: 'صافي تغير الوزن',
      pdfSinglePointNote: 'تم تسجيل قياس واحد فقط للوزن خلال هذه الفترة؛ يظهر المخطط البياني عند تسجيل قياسين أو أكثر.',
      pdfAvgDailyCalories: 'متوسط السعرات اليومية',
      pdfTotalPeriodCalories: 'إجمالي السعرات المسجلة',
      pdfDaysLoggedCount: 'الأيام المسجلة',
      pdfMealsSectionLabel: 'سجل الوجبات',
      pdfDailyTotalsSectionLabel: 'التوازن اليومي للسعرات',
      pdfReflectionCol: 'التأمل اليومي',
      pdfNoRecordPeriod: 'لم يتم تسجيل أي تمارين مكتملة أو قياسات وزن أو وجبات أو تأملات شخصية خلال فترة التقرير هذه.',
      pdfSummaryAttendanceLine: 'الانتظام والتدريب',
      pdfSummaryWeightLine: 'وزن الجسم',
      pdfSummaryNutritionLine: 'التغذية',
      pdfSummaryReflectionsLine: 'التأملات الشخصية',
      pdfReflectionsCountWord: 'تأملات شخصية مسجلة'
    },
    profile: {
      title: 'ملفي الشخصي',
      subtitle: 'إدارة بياناتك الشخصية وأهدافك الرياضية',
      personalInfo: 'بياناتك',
      name: 'الاسم أو اللقب',
      namePlaceholder: 'مثال: يوسف',
      age: 'العمر',
      agePlaceholder: 'مثال: 26',
      height: 'الطول (سم)',
      heightPlaceholder: 'مثال: 178',
      gender: 'الجنس',
      genderUnset: 'اختر الجنس (اختياري)',
      genderMale: 'ذكر',
      genderFemale: 'أنثى',
      genderPreferNot: 'أفضل عدم التحديد',
      bodyInfo: 'قياسات الجسم',
      currentWeight: 'وزن الجسم الحالي (كجم)',
      targetWeight: 'وزن الجسم المستهدف (كجم)',
      startingWeight: 'وزن الجسم عند البداية (اختياري)',
      fitnessGoal: 'هدفك الرياضي',
      trainingGoals: 'أهداف التدريب',
      weeklyTarget: 'هدف التمارين الأسبوعي (أيام)',
      monthlyTarget: 'هدف الحضور الشهري (أيام)',
      calorieTarget: 'هدف السعرات اليومي (سعرة)',
      language: 'لغة التطبيق',
      saveProfileBtn: 'حفظ تغييرات الملف الشخصي',
      profileSavedSuccess: 'تم حفظ الملف الشخصي بنجاح',
      validationRequired: 'يرجى ملء جميع الحقول المطلوبة والمحددة باللون الأحمر.',
      undoPendingProfile: 'جاري استعادة الملف الشخصي السابق...',
      undoProfileDone: 'تم التراجع عن تغييرات الملف الشخصي'
    },
    settings: {
      title: 'الإعدادات',
      subtitle: 'تخصيص تفضيلات التطبيق والنسخ الاحتياطي',
      attendanceAndTargets: 'الأهداف والافتراضيات',
      monthlyGoalLabel: 'هدف الحضور الشهري (أيام)',
      weeklyGoalLabel: 'هدف التمارين الأسبوعي (أيام)',
      calorieGoalLabel: 'هدف السعرات اليومي (سعرة)',
      minRepsLabel: 'الحد الأدنى الافتراضي للتكرار',
      maxRepsLabel: 'الحد الأقصى الافتراضي للتكرار',
      defaultRestLabel: 'مدة الراحة الافتراضية (ثوانٍ)',
      featuresSection: 'الميزات والبطاقات',
      calorieTrackingLabel: 'تتبع التغذية والسعرات',
      dailyInspirationLabel: 'بطاقة إلهام اليوم',
      religiousRemindersLabel: 'إلهام القرآن والحديث',
      languageSection: 'اللغة',
      languageLabel: 'لغة التطبيق',
      backupSection: 'النسخ الاحتياطي واستعادة البيانات',
      backupDesc: 'تصدير نسخة احتياطية محلية بصيغة JSON أو استيراد ملف سابق.',
      exportBackupBtn: 'تصدير JSON',
      importBackupBtn: 'استيراد JSON',
      storageSection: 'التطبيق دون إنترنت والتخزين',
      storagePersisted: 'التخزين المحلي الدائم يعمل بنجاح',
      persistStorageBtn: 'طلب التخزين الدائم من المتصفح',
      clearDataSection: 'منطقة الخطر',
      clearDataWarning: 'حذف جميع التمارين والوجبات والأوزان والملف الشخصي نهائياً من هذا الجهاز.',
      clearAllDataBtn: 'مسح جميع بيانات التطبيق',
      confirmClearTitle: 'مسح جميع البيانات المحلية؟',
      confirmClearMsg: 'سيؤدي هذا إلى إزالة ملفك الشخصي وتمارينك وسجل وزنك ووجباتك وتأملاتك وصورك نهائياً من هذا الجهاز.',
      typeToConfirm: 'اكتب DELETE للتأكيد:',
      settingsSavedSuccess: 'تم حفظ الإعدادات بنجاح',
      backToMore: 'رجوع إلى المزيد',
      editProfile: 'تعديل الملف الشخصي',
      trainingGoalsAndPrefs: 'أهداف التدريب والتفضيلات',
      monthlyDays: 'أيام الشهر',
      weeklyTarget: 'الهدف الأسبوعي',
      minRepTarget: 'أدنى تكرار مستهدف',
      maxRepTarget: 'أقصى تكرار مستهدف',
      restTimerSec: 'مؤقت الراحة (ث)',
      weightUnit: 'وحدة الوزن',
      dailyCalorieOptional: 'هدف السعرات اليومي (اختياري)',
      notSetOptional: 'غير محدد (اختياري)',
      savePrefsBtn: 'حفظ التفضيلات',
      featuresAndInspiration: 'الميزات والإلهام',
      quranHadithLabel: 'إلهام القرآن والحديث',
      offlineAppAndStorage: 'التطبيق دون إنترنت والتخزين',
      allDataPrivate: 'تبقى جميع البيانات خاصة على هذا الجهاز',
      requestPersistBtn: 'طلب التخزين الدائم من المتصفح',
      storagePrivacyNote: 'نظراً لأن EMAAN FIT يحفظ جميع السجلات والصور بخصوصية على جهازك دون حسابات سحابية، فقد يؤدي مسح بيانات المتصفح إلى فقدانها. صدّر نسخة JSON بانتظام.',
      dataManagementTitle: 'إدارة البيانات والنسخ الاحتياطي',
      importModeLabel: 'وضع الاستيراد:',
      exportJson: 'تصدير JSON',
      importJson: 'استيراد JSON',
      replaceModalTitle: 'استبدال البيانات الحالية؟',
      replaceModalDesc: 'سيؤدي الاستيراد بوضع الاستبدال إلى الكتابة فوق تمارينك ووجباتك وأوزانك وتأملاتك وصورك المحلية الحالية.',
      exportBackupFirstBtn: 'تصدير نسخة احتياطية أولاً',
      yesReplaceAllBtn: 'نعم، استبدل الكل',
      eraseModalTitle: 'مسح جميع البيانات المحلية؟',
      eraseModalDesc: 'سيؤدي هذا إلى إزالة ملفك الشخصي وتمارينك وسجل وزنك ووجباتك وتأملاتك وصورك نهائياً من هذا الجهاز.',
      exportBeforeEraseBtn: 'تصدير نسخة احتياطية قبل المسح',
      eraseEverythingBtn: 'مسح كل شيء',
      erasing: 'جاري المسح...',
      persistUnavailable: 'واجهة التخزين الدائم غير متوفرة في هذا المتصفح.',
      persistGranted: 'تم تفعيل التخزين الدائم للمتصفح',
      persistDeclined: 'رفض المتصفح التخزين الدائم التلقائي.',
      persistFailed: 'تعذر طلب التخزين الدائم للمتصفح.',
      errMonthlyRange: 'يجب أن يكون هدف الأيام الشهري بين 1 و 31.',
      errWeeklyRange: 'يجب أن يكون الهدف الأسبوعي بين 1 و 7 أيام.',
      errRepsRange: 'يجب أن يكون التكرار >= 1 والحد الأقصى >= الحد الأدنى.',
      errRestMin10: 'يجب أن يكون مؤقت الراحة الافتراضي 10 ثوانٍ على الأقل.',
      errCaloriePositive: 'يجب أن يكون هدف السعرات اليومي موجباً أو يُترك فارغاً.',
      pendingSavePrefs: 'جاري حفظ التفضيلات...',
      errSavePrefs: 'تعذر حفظ الإعدادات.',
      undoPrevSettings: 'جاري استعادة الإعدادات السابقة...',
      settingsUndone: 'تم التراجع عن تغييرات الإعدادات',
      pendingClearCal: 'جاري مسح هدف السعرات...',
      successClearCal: 'تم مسح هدف السعرات اليومي',
      undoRestoreCal: 'جاري استعادة هدف السعرات...',
      calRestored: 'تمت استعادة هدف السعرات',
      pendingExport: 'جاري تصدير نسخة JSON...',
      successExport: 'تم تصدير النسخة الاحتياطية بنجاح',
      errExport: 'تعذر تصدير النسخة الاحتياطية.',
      errInvalidBackupFile: 'ملف النسخة الاحتياطية JSON غير صالح.',
      pendingMerge: 'جاري دمج النسخة الاحتياطية...',
      successMerge: 'تم دمج النسخة الاحتياطية دون تكرار',
      errMerge: 'تعذر دمج النسخة الاحتياطية.',
      errReadFile: 'تعذرت قراءة الملف المحدد.',
      pendingRestore: 'جاري استعادة النسخة الاحتياطية...',
      successRestore: 'تمت استعادة النسخة الاحتياطية بنجاح',
      errRestore: 'تعذرت استعادة النسخة الاحتياطية.',
      undoRevertRestore: 'جاري التراجع عن استعادة النسخة الاحتياطية...',
      prevDataRestored: 'تمت استعادة البيانات السابقة',
      pendingEraseAll: 'جاري مسح جميع البيانات المحلية...',
      successEraseAll: 'تم مسح جميع البيانات المحلية',
      errEraseAll: 'تعذر مسح البيانات المحلية.'
    },
    more: {
      title: 'المزيد',
      subtitle: 'الملف الشخصي والإعدادات والتقارير والأدوات',
      taglineHeader: 'EMAAN FIT · انضباط في العمل. شكر في القلب.',
      taglineFooter: 'أقوى كل يوم. شاكر في كل خطوة.',
      profile: 'الملف الشخصي',
      profileDesc: 'المعلومات الشخصية وأهداف الجسم والتمارين',
      bodyWeight: 'وزن الجسم',
      bodyWeightDesc: 'قياسات الوزن والسجل ومخطط التقدم',
      reports: 'التقارير',
      reportsDesc: 'ملخصات شهرية ومخصصة وتصدير PDF',
      settings: 'الإعدادات',
      settingsDesc: 'الأهداف والإلهام والنسخ الاحتياطي دون إنترنت',
      emptyStates: 'الحالات الفارغة',
      emptyStatesDesc: 'معاينة مظهر الشاشات قبل تسجيل أي بيانات',
      developerContact: 'تواصل مع المطور',
      developerRole: 'مطور ومصمم التطبيق',
      contactOnFacebook: 'فتح حساب AB EMAAN على فيسبوك',
      facebookLabel: 'فيسبوك',
      version: 'EMAAN FIT الإصدار 2.0 · يعمل دون إنترنت'
    },
    emptyStates: {
      title: 'عرض الحالات الفارغة',
      subtitle: 'مظهر الشاشات عند عدم وجود بيانات مسجلة',
      backToMore: 'رجوع إلى المزيد',
      dashboardTitle: 'الشاشة الرئيسية فارغة',
      dashboardDesc: 'تظهر عندما لا توجد أي تمارين أو سجلات حضور مسجلة بعد.',
      workoutsTitle: 'لا توجد تمارين بعد',
      workoutsDesc: 'عندما تبدأ تمرينك الأول، ستظهر هنا إحصائياتك وتقويم الحضور ومسار تقدمك.',
      calendarTitle: 'التقويم فارغ',
      calendarDesc: 'يظهر في أيام الراحة أو الشهور التي لم تشهد أي تمارين.',
      nutritionTitle: 'لا توجد سجلات تغذية اليوم',
      nutritionDesc: 'سجل وجباتك وسعراتك الحرارية لمتابعة أهدافك الغذائية اليومية بسهولة.',
      weightTitle: 'الوزن فارغ',
      weightDesc: 'تظهر عندما لا توجد أي قياسات وزن مسجلة.',
      reportsTitle: 'التقارير فارغة',
      reportsDesc: 'تظهر عند عدم وجود أي سجلات تمارين في الفترة المحددة.'
    }
  }
};

export function getAppTranslations(lang: AppLanguage): AppTranslationBundle {
  return APP_TRANSLATIONS[lang] || APP_TRANSLATIONS.en;
}
