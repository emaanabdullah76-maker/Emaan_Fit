import type { AppLanguage } from '../types/fitness';

export interface AnatomyUiLabels {
  exerciseDetails: string;
  frontView: string;
  backView: string;
  primaryTarget: string;
  primaryMuscleGroup: string;
  secondaryMuscles: string;
  equipment: string;
  shortDescription: string;
  primaryLegend: string;
  secondaryLegend: string;
  targetBreakdown: string;
  targetFocus: string;
  customExercise: string;
  customNoTargetNote: string;
  noneLabel: string;
  optionalGroup: string;
  viewDetails: string;
  addExercise: string;
  close: string;
}

export const ANATOMY_UI_TRANSLATIONS: Record<AppLanguage, AnatomyUiLabels> = {
  en: {
    exerciseDetails: 'Exercise Details',
    frontView: 'Front',
    backView: 'Back',
    primaryTarget: 'Primary Target',
    primaryMuscleGroup: 'Muscle Group',
    secondaryMuscles: 'Secondary Muscles',
    equipment: 'Equipment',
    shortDescription: 'Exercise Guide',
    primaryLegend: 'Primary Target',
    secondaryLegend: 'Secondary Muscle',
    targetBreakdown: 'Muscle Target Breakdown',
    targetFocus: 'Target Activation',
    customExercise: 'Custom Exercise',
    customNoTargetNote: 'User-created exercise. No specific anatomical target is assigned automatically.',
    noneLabel: 'None',
    optionalGroup: 'Optional (General)',
    viewDetails: 'Details',
    addExercise: 'Add to Workout',
    close: 'Close'
  },
  ckb: {
    exerciseDetails: 'وردەکاری مەشق',
    frontView: 'پێشەوە',
    backView: 'پشتەوە',
    primaryTarget: 'ماسولکەی ئامانجی سەرەکی',
    primaryMuscleGroup: 'گرووپی ماسولکە',
    secondaryMuscles: 'ماسولکە لاوەکییەکان',
    equipment: 'ئامێر و کەرەستە',
    shortDescription: 'ڕێنمایی مەشق',
    primaryLegend: 'ئامانجی سەرەکی',
    secondaryLegend: 'ماسولکەی لاوەکی',
    targetBreakdown: 'دابەشبوونی ئامانجی ماسولکەکان',
    targetFocus: 'ڕێژەی چالاککردنی ماسولکەکان',
    customExercise: 'مەشقی تایبەت',
    customNoTargetNote: 'مەشقی دروستکراوی بەکارهێنەرە. ئامانجی وردی ماسولکە بە شێوەی خۆکار دیاری نەکراوە.',
    noneLabel: 'هیچ',
    optionalGroup: 'ئارەزوومەندانە (گشتی)',
    viewDetails: 'وردەکاری',
    addExercise: 'زیادکردن بۆ مەشق',
    close: 'داخستن'
  },
  ps: {
    exerciseDetails: 'د تمرین تفصیلات',
    frontView: 'مخکې',
    backView: 'شاته',
    primaryTarget: 'اصلي نښه شوې عضله',
    primaryMuscleGroup: 'د عضلاتو ګروپ',
    secondaryMuscles: 'ثانوي عضلات',
    equipment: 'وسایل',
    shortDescription: 'د تمرین لارښود',
    primaryLegend: 'اصلي هدف',
    secondaryLegend: 'ثانوي عضله',
    targetBreakdown: 'د عضلاتو د هدف ویش',
    targetFocus: 'د عضلاتو د فعالولو سلنه',
    customExercise: 'شخصي تمرین',
    customNoTargetNote: 'د کاروونکي له خوا جوړ شوی تمرین. کومه ځانګړې عضله په اتوماتیک ډول نه ده ټاکل شوې.',
    noneLabel: 'هیڅ',
    optionalGroup: 'اختیاري (عمومي)',
    viewDetails: 'تفصیلات',
    addExercise: 'تمرین ته اضافه کړئ',
    close: 'تړل'
  },
  ar: {
    exerciseDetails: 'تفاصيل التمرين',
    frontView: 'الأمام',
    backView: 'الخلف',
    primaryTarget: 'العضلة المستهدفة الأساسية',
    primaryMuscleGroup: 'المجموعة العضلية',
    secondaryMuscles: 'العضلات الثانوية',
    equipment: 'المعدات',
    shortDescription: 'شرح التمرين',
    primaryLegend: 'العضلة الأساسية',
    secondaryLegend: 'العضلة الثانوية',
    targetBreakdown: 'توزيع استهداف العضلات',
    targetFocus: 'نسبة التفعيل العضلي',
    customExercise: 'تمرين مخصص',
    customNoTargetNote: 'تمرين مضاف بواسطة المستخدم. لا يتم تعيين عضلة مستهدفة دقيقة تلقائياً.',
    noneLabel: 'لا يوجد',
    optionalGroup: 'اختياري (عام)',
    viewDetails: 'التفاصيل',
    addExercise: 'إضافة للتمرين',
    close: 'إغلاق'
  }
};

export type MuscleLabelKey =
  | 'Chest'
  | 'Mid Chest'
  | 'Upper Chest'
  | 'Lower Chest'
  | 'Lower & Inner Chest'
  | 'Back'
  | 'Latissimus Dorsi'
  | 'Middle Back'
  | 'Lower Back'
  | 'Lower Back & Posterior Chain'
  | 'Upper Back & Traps'
  | 'Shoulders'
  | 'Front Deltoids'
  | 'Side Deltoids'
  | 'Rear Deltoids'
  | 'Front & Side Deltoids'
  | 'Biceps'
  | 'Biceps Long Head'
  | 'Brachialis & Forearms'
  | 'Triceps'
  | 'Triceps Long Head'
  | 'Forearms'
  | 'Legs'
  | 'Quadriceps'
  | 'Quadriceps & Glutes'
  | 'Hamstrings'
  | 'Glutes'
  | 'Calves'
  | 'Abs'
  | 'Abdominals'
  | 'Lower Abdominals'
  | 'Obliques'
  | 'Full Body'
  | 'Full Body Posterior'
  | 'General';

export const MUSCLE_LABEL_TRANSLATIONS: Record<AppLanguage, Record<MuscleLabelKey, string>> = {
  en: {
    Chest: 'Chest',
    'Mid Chest': 'Chest (Mid Pectorals)',
    'Upper Chest': 'Upper Chest',
    'Lower Chest': 'Lower Chest',
    'Lower & Inner Chest': 'Lower & Inner Chest',
    Back: 'Back',
    'Latissimus Dorsi': 'Latissimus Dorsi',
    'Middle Back': 'Middle Back',
    'Lower Back': 'Lower Back',
    'Lower Back & Posterior Chain': 'Lower Back & Posterior Chain',
    'Upper Back & Traps': 'Upper Back & Traps',
    Shoulders: 'Shoulders',
    'Front Deltoids': 'Front Deltoids',
    'Side Deltoids': 'Side Deltoids',
    'Rear Deltoids': 'Rear Deltoids',
    'Front & Side Deltoids': 'Front & Side Deltoids',
    Biceps: 'Biceps',
    'Biceps Long Head': 'Biceps (Long Head)',
    'Brachialis & Forearms': 'Brachialis & Forearms',
    Triceps: 'Triceps',
    'Triceps Long Head': 'Triceps (Long Head)',
    Forearms: 'Forearms',
    Legs: 'Legs',
    Quadriceps: 'Quadriceps',
    'Quadriceps & Glutes': 'Quadriceps & Glutes',
    Hamstrings: 'Hamstrings',
    Glutes: 'Glutes',
    Calves: 'Calves',
    Abs: 'Abs',
    Abdominals: 'Abdominals',
    'Lower Abdominals': 'Lower Abdominals',
    Obliques: 'Obliques',
    'Full Body': 'Full Body',
    'Full Body Posterior': 'Glutes, Hamstrings & Lower Back',
    General: 'General'
  },
  ckb: {
    Chest: 'سنگ',
    'Mid Chest': 'سنگ (ناوەڕاست)',
    'Upper Chest': 'سەرەوەی سنگ',
    'Lower Chest': 'خوارەوەی سنگ',
    'Lower & Inner Chest': 'خوارەوە و ناوەوەی سنگ',
    Back: 'پشت',
    'Latissimus Dorsi': 'پشت (لاتسیموس دۆرسی)',
    'Middle Back': 'ناوەڕاستی پشت',
    'Lower Back': 'خوارەوەی پشت',
    'Lower Back & Posterior Chain': 'خوارەوەی پشت و زنجیرەی دواوە',
    'Upper Back & Traps': 'سەرەوەی پشت و تراپس',
    Shoulders: 'شان',
    'Front Deltoids': 'پێشەوەی شان',
    'Side Deltoids': 'تەنیشتی شان',
    'Rear Deltoids': 'دواوەی شان',
    'Front & Side Deltoids': 'پێشەوە و تەنیشتی شان',
    Biceps: 'بایسێپس',
    'Biceps Long Head': 'بایسێپس (سەری درێژ)',
    'Brachialis & Forearms': 'براکیالیس و مەچەک',
    Triceps: 'ترایسێپس',
    'Triceps Long Head': 'ترایسێپس (سەری درێژ)',
    Forearms: 'مەچەک و ساعد',
    Legs: 'قاچ',
    Quadriceps: 'پێشەوەی ڕان (کوادریسێپس)',
    'Quadriceps & Glutes': 'پێشەوەی ڕان و سمت',
    Hamstrings: 'دواوەی ڕان (هامسترینگ)',
    Glutes: 'ماسولکەی سمت',
    Calves: 'پووز (کالف)',
    Abs: 'سک',
    Abdominals: 'ماسولکەکانی سک',
    'Lower Abdominals': 'خوارەوەی سک',
    Obliques: 'تەنیشتەکانی سک',
    'Full Body': 'هەموو جەستە',
    'Full Body Posterior': 'سمت، دواوەی ڕان و خوارەوەی پشت',
    General: 'گشتی'
  },
  ps: {
    Chest: 'سینه',
    'Mid Chest': 'سینه (منځنۍ برخه)',
    'Upper Chest': 'پورتنۍ سینه',
    'Lower Chest': 'لاندنۍ سینه',
    'Lower & Inner Chest': 'لاندنۍ او داخلي سینه',
    Back: 'شا',
    'Latissimus Dorsi': 'پراخه شا (لاتسیموس)',
    'Middle Back': 'منځنۍ شا',
    'Lower Back': 'لاندنۍ شا',
    'Lower Back & Posterior Chain': 'لاندنۍ شا او شاتنۍ عضلات',
    'Upper Back & Traps': 'پورتنۍ شا او تراپس',
    Shoulders: 'اوږې',
    'Front Deltoids': 'مخکنۍ اوږې',
    'Side Deltoids': 'اړخیزې اوږې',
    'Rear Deltoids': 'شاتنۍ اوږې',
    'Front & Side Deltoids': 'مخکنۍ او اړخیزې اوږې',
    Biceps: 'بایسپس',
    'Biceps Long Head': 'بایسپس (اوږد سر)',
    'Brachialis & Forearms': 'براکیالیس او مړوند',
    Triceps: 'ټرایسپس',
    'Triceps Long Head': 'ټرایسپس (اوږد سر)',
    Forearms: 'مړوند',
    Legs: 'پښې',
    Quadriceps: 'د ورون مخکني عضلات',
    'Quadriceps & Glutes': 'مخکني ورون او ګلوټس',
    Hamstrings: 'د ورون شاتني عضلات',
    Glutes: 'ګلوټس',
    Calves: 'پنډۍ',
    Abs: 'خېټه',
    Abdominals: 'د خېټې عضلات',
    'Lower Abdominals': 'د خېټې لاندنۍ برخه',
    Obliques: 'د خېټې اړخیز عضلات',
    'Full Body': 'ټول بدن',
    'Full Body Posterior': 'ګلوټس، شاتني ورون او لاندنۍ شا',
    General: 'عمومي'
  },
  ar: {
    Chest: 'الصدر',
    'Mid Chest': 'وسط الصدر',
    'Upper Chest': 'أعلى الصدر',
    'Lower Chest': 'أسفل الصدر',
    'Lower & Inner Chest': 'أسفل وداخل الصدر',
    Back: 'الظهر',
    'Latissimus Dorsi': 'عضلات الظهر العريضة (المجنص)',
    'Middle Back': 'وسط الظهر',
    'Lower Back': 'أسفل الظهر',
    'Lower Back & Posterior Chain': 'أسفل الظهر والسلسلة الخلفية',
    'Upper Back & Traps': 'أعلى الظهر والترابيس',
    Shoulders: 'الأكتاف',
    'Front Deltoids': 'الكتف الأمامي',
    'Side Deltoids': 'الكتف الجانبي',
    'Rear Deltoids': 'الكتف الخلفي',
    'Front & Side Deltoids': 'الكتف الأمامي والجانبي',
    Biceps: 'البايسبس',
    'Biceps Long Head': 'البايسبس (الرأس الطويل)',
    'Brachialis & Forearms': 'العضلة العضدية والساعد',
    Triceps: 'الترايسبس',
    'Triceps Long Head': 'الترايسبس (الرأس الطويل)',
    Forearms: 'الساعد',
    Legs: 'الأرجل',
    Quadriceps: 'عضلات الفخذ الأمامية',
    'Quadriceps & Glutes': 'الفخذ الأمامي والأرداف',
    Hamstrings: 'عضلات الفخذ الخلفية',
    Glutes: 'عضلات الأرداف',
    Calves: 'عضلات السمانة (البطة)',
    Abs: 'البطن',
    Abdominals: 'عضلات البطن',
    'Lower Abdominals': 'أسفل البطن',
    Obliques: 'البطن الجانبية',
    'Full Body': 'كامل الجسم',
    'Full Body Posterior': 'الأرداف والفخذ الخلفي وأسفل الظهر',
    General: 'عام'
  }
};

export type EquipmentKey =
  | 'Barbell & Flat Bench'
  | 'Barbell & Incline Bench'
  | 'Barbell & Decline Bench'
  | 'Dumbbells & Bench'
  | 'Cable Machine'
  | 'Chest Press Machine'
  | 'Bodyweight'
  | 'Lat Pulldown Machine'
  | 'Barbell'
  | 'Pull-Up Bar'
  | 'Dumbbell'
  | 'Dumbbells'
  | 'EZ-Bar & Bench'
  | 'Dip Station'
  | 'Barbell & Squat Rack'
  | 'Leg Press Machine'
  | 'Leg Curl Machine'
  | 'Leg Extension Machine'
  | 'Calf Raise Machine'
  | 'Bodyweight / Dumbbells'
  | 'Exercise Mat'
  | 'Kettlebell';

export const EQUIPMENT_TRANSLATIONS: Record<AppLanguage, Record<EquipmentKey, string>> = {
  en: {
    'Barbell & Flat Bench': 'Barbell & Flat Bench',
    'Barbell & Incline Bench': 'Barbell & Incline Bench',
    'Barbell & Decline Bench': 'Barbell & Decline Bench',
    'Dumbbells & Bench': 'Dumbbells & Bench',
    'Cable Machine': 'Cable Machine',
    'Chest Press Machine': 'Chest Press Machine',
    Bodyweight: 'Bodyweight',
    'Lat Pulldown Machine': 'Lat Pulldown Machine',
    Barbell: 'Barbell',
    'Pull-Up Bar': 'Pull-Up Bar',
    Dumbbell: 'Dumbbell',
    Dumbbells: 'Dumbbells',
    'EZ-Bar & Bench': 'EZ-Bar & Bench',
    'Dip Station': 'Dip Station / Parallel Bars',
    'Barbell & Squat Rack': 'Barbell & Squat Rack',
    'Leg Press Machine': 'Leg Press Machine',
    'Leg Curl Machine': 'Leg Curl Machine',
    'Leg Extension Machine': 'Leg Extension Machine',
    'Calf Raise Machine': 'Calf Raise Machine / Step',
    'Bodyweight / Dumbbells': 'Bodyweight or Dumbbells',
    'Exercise Mat': 'Bodyweight / Exercise Mat',
    Kettlebell: 'Kettlebell'
  },
  ckb: {
    'Barbell & Flat Bench': 'باڕبێڵ و تەختەی ڕاست',
    'Barbell & Incline Bench': 'باڕبێڵ و تەختەی بەرز',
    'Barbell & Decline Bench': 'باڕبێڵ و تەختەی خوار',
    'Dumbbells & Bench': 'دەمبێڵ و تەختە',
    'Cable Machine': 'ئامێری کێبڵ',
    'Chest Press Machine': 'ئامێری پەستانی سنگ',
    Bodyweight: 'کێشی جەستە',
    'Lat Pulldown Machine': 'ئامێری لات پوڵداون',
    Barbell: 'باڕبێڵ',
    'Pull-Up Bar': 'شیشی پوڵئەپ',
    Dumbbell: 'دەمبێڵ',
    Dumbbells: 'دەمبێڵەکان',
    'EZ-Bar & Bench': 'شیشی زیگزاگ و تەختە',
    'Dip Station': 'ستەیشنی دیپس',
    'Barbell & Squat Rack': 'باڕبێڵ و ڕاکی سکوات',
    'Leg Press Machine': 'ئامێری پەستانی قاچ',
    'Leg Curl Machine': 'ئامێری کۆکردنەوەی قاچ',
    'Leg Extension Machine': 'ئامێری درێژکردنەوەی قاچ',
    'Calf Raise Machine': 'ئامێری بەرزکردنەوەی پووز',
    'Bodyweight / Dumbbells': 'کێشی جەستە یان دەمبێڵ',
    'Exercise Mat': 'کێشی جەستە / فەرش',
    Kettlebell: 'کێتڵبێڵ'
  },
  ps: {
    'Barbell & Flat Bench': 'باربل او هموار بنچ',
    'Barbell & Incline Bench': 'باربل او لوړ بنچ',
    'Barbell & Decline Bench': 'باربل او ټیټ بنچ',
    'Dumbbells & Bench': 'ډمبل او بنچ',
    'Cable Machine': 'د کیبل ماشین',
    'Chest Press Machine': 'د سینې پریس ماشین',
    Bodyweight: 'د بدن وزن',
    'Lat Pulldown Machine': 'د لاټ پلډاون ماشین',
    Barbell: 'باربل',
    'Pull-Up Bar': 'د پل-اپ بار',
    Dumbbell: 'ډمبل',
    Dumbbells: 'ډمبلونه',
    'EZ-Bar & Bench': 'زیګزاګ بار او بنچ',
    'Dip Station': 'د ډپس بارونه',
    'Barbell & Squat Rack': 'باربل او د سکواټ ریک',
    'Leg Press Machine': 'د پښو پریس ماشین',
    'Leg Curl Machine': 'د پښو کرل ماشین',
    'Leg Extension Machine': 'د پښو غځولو ماشین',
    'Calf Raise Machine': 'د پنډیو پورته کولو ماشین',
    'Bodyweight / Dumbbells': 'د بدن وزن یا ډمبل',
    'Exercise Mat': 'د بدن وزن / تمرین مټ',
    Kettlebell: 'کیټلبل'
  },
  ar: {
    'Barbell & Flat Bench': 'بار ومقعد مستوٍ',
    'Barbell & Incline Bench': 'بار ومقعد مائل للأعلى',
    'Barbell & Decline Bench': 'بار ومقعد مائل للأسفل',
    'Dumbbells & Bench': 'دمبل ومقعد',
    'Cable Machine': 'جهاز الكابل',
    'Chest Press Machine': 'جهاز دفع الصدر',
    Bodyweight: 'وزن الجسم',
    'Lat Pulldown Machine': 'جهاز السحب العلوي',
    Barbell: 'البار',
    'Pull-Up Bar': 'عقلة السحب',
    Dumbbell: 'دمبل فردي',
    Dumbbells: 'دمبل',
    'EZ-Bar & Bench': 'بار متعرج ومقعد',
    'Dip Station': 'متوازي التمرين',
    'Barbell & Squat Rack': 'بار وحامل السكوات',
    'Leg Press Machine': 'جهاز دفع الأرجل',
    'Leg Curl Machine': 'جهاز ثني الأرجل الخلفي',
    'Leg Extension Machine': 'جهاز مد الأرجل الأمامي',
    'Calf Raise Machine': 'جهاز السمانة / الدرج',
    'Bodyweight / Dumbbells': 'وزن الجسم أو دمبل',
    'Exercise Mat': 'وزن الجسم / بساط تمرين',
    Kettlebell: 'كيتلبل'
  }
};

export function translateAnatomyUi(lang: AppLanguage): AnatomyUiLabels {
  return ANATOMY_UI_TRANSLATIONS[lang] || ANATOMY_UI_TRANSLATIONS.en;
}

export function translateMuscleLabel(lang: AppLanguage, key: string): string {
  const dict = MUSCLE_LABEL_TRANSLATIONS[lang] || MUSCLE_LABEL_TRANSLATIONS.en;
  return (dict as Record<string, string>)[key] || key;
}

export function translateEquipmentLabel(lang: AppLanguage, key?: string): string {
  if (!key) return '';
  const dict = EQUIPMENT_TRANSLATIONS[lang] || EQUIPMENT_TRANSLATIONS.en;
  return (dict as Record<string, string>)[key] || key;
}

export function buildLocalizedExerciseDescription(
  lang: AppLanguage,
  englishDescription: string,
  primaryTargetLabel: string,
  equipmentLabel?: string
): string {
  if (lang === 'en') return englishDescription;
  const target = translateMuscleLabel(lang, primaryTargetLabel);
  const equip = equipmentLabel ? translateEquipmentLabel(lang, equipmentLabel) : '';
  if (lang === 'ckb') {
    return equip
      ? `ئەم مەشقە بە شێوەی کۆنترۆڵکراو بە بەکارهێنانی ${equip} ئەنجام بدە بۆ بەهێزکردنی ${target}.`
      : `ئەم مەشقە بە جووڵەی ڕێک و کۆنترۆڵکراو ئەنجام بدە بۆ ئامانجگرتنی ${target}.`;
  }
  if (lang === 'ps') {
    return equip
      ? `دا تمرین د ${equip} په مرسته په کنټرول شوي حرکت ترسره کړئ ترڅو ${target} پیاوړې شي.`
      : `دا تمرین په منظم او کنټرول شوي حرکت ترسره کړئ ترڅو ${target} پیاوړې شي.`;
  }
  return equip
    ? `أدِّ هذا التمرين بتحكم كامل باستخدام ${equip} لاستهداف وتقوية ${target}.`
    : `أدِّ هذا التمرين بحركة متزنة ومسيطر عليها لاستهداف ${target}.`;
}
