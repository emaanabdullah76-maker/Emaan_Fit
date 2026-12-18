import type { AppLanguage, CanonicalFitnessGoal } from '../types/fitness';

const LANGUAGE_STORAGE_KEY = 'emaan_fit_language';

export const CANONICAL_FITNESS_GOALS: CanonicalFitnessGoal[] = [
  'Build Muscle',
  'Lose Weight',
  'Gain Weight',
  'Improve Strength',
  'General Fitness',
  'Maintain Weight'
];

export const LANGUAGE_OPTIONS: {
  code: AppLanguage;
  nativeLabel: string;
  englishLabel: string;
  dir: 'ltr' | 'rtl';
}[] = [
  { code: 'en', nativeLabel: 'English', englishLabel: 'English', dir: 'ltr' },
  { code: 'ckb', nativeLabel: 'کوردیی سۆرانی', englishLabel: 'Kurdish Sorani', dir: 'rtl' },
  { code: 'ps', nativeLabel: 'پښتو', englishLabel: 'Pashto', dir: 'rtl' },
  { code: 'ar', nativeLabel: 'العربية', englishLabel: 'Arabic', dir: 'rtl' }
];

export function isRtlLanguage(lang: AppLanguage): boolean {
  return lang === 'ckb' || lang === 'ps' || lang === 'ar';
}

export function getStoredPreferredLanguage(): AppLanguage {
  if (typeof window === 'undefined') return 'en';
  try {
    const val = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (val === 'en' || val === 'ckb' || val === 'ps' || val === 'ar') {
      return val;
    }
  } catch {
    // Ignore storage read errors
  }
  return 'en';
}

export function setStoredPreferredLanguage(lang: AppLanguage): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
  } catch {
    // Ignore storage write errors
  }
}

export function normalizeFitnessGoal(goal?: string | null): CanonicalFitnessGoal {
  switch (goal) {
    case 'Muscle building':
    case 'Build Muscle':
      return 'Build Muscle';
    case 'Weight loss':
    case 'Lose Weight':
      return 'Lose Weight';
    case 'Weight gain':
    case 'Gain Weight':
      return 'Gain Weight';
    case 'Strength improvement':
    case 'Improve Strength':
      return 'Improve Strength';
    case 'Maintaining current weight':
    case 'Maintain Weight':
      return 'Maintain Weight';
    case 'General fitness':
    case 'General Fitness':
    default:
      return 'General Fitness';
  }
}

export interface OnboardingTranslationBundle {
  brandName: string;
  tagline: string;
  languageStepTitle: string;
  languageStepSubtitle: string;
  languageNote: string;
  continueBtn: string;
  changeLanguageBtn: string;

  headerTitle: string;
  headerSubtitle: string;
  profilePageTitle: string;

  sectionATitle: string;
  nameLabel: string;
  namePlaceholder: string;
  ageLabel: string;
  agePlaceholder: string;
  heightLabel: string;
  heightPlaceholder: string;
  genderLabel: string;
  genderUnset: string;
  genderMale: string;
  genderFemale: string;
  genderPreferNot: string;

  sectionBTitle: string;
  currentWeightLabel: string;
  currentWeightPlaceholder: string;
  targetWeightLabel: string;
  targetWeightPlaceholder: string;
  startingWeightLabel: string;
  startingWeightPlaceholder: string;

  sectionCTitle: string;
  sectionCSubtitle: string;
  goals: Record<CanonicalFitnessGoal, string>;

  sectionDTitle: string;
  weeklyTargetLabel: string;
  weeklyTargetUnit: string;
  monthlyTargetLabel: string;
  monthlyTargetUnit: string;
  dailyCalorieLabel: string;
  dailyCaloriePlaceholder: string;

  languageFieldLabel: string;
  createProfileBtn: string;
  savingProfileBtn: string;
  saveProfileChangesBtn: string;

  pendingSaveMsg: string;
  successSaveMsg: string;
  errorSaveMsg: string;
  undoPendingMsg: string;
  undoSuccessMsg: string;

  validation: {
    ageRequired: string;
    ageRange: string;
    heightRequired: string;
    heightRange: string;
    currentWeightRequired: string;
    currentWeightRange: string;
    targetWeightRequired: string;
    targetWeightRange: string;
    startingWeightRange: string;
    weeklyRange: string;
    monthlyRange: string;
    caloriesRange: string;
  };
}

export const ONBOARDING_TRANSLATIONS: Record<AppLanguage, OnboardingTranslationBundle> = {
  en: {
    brandName: 'EMAAN FIT',
    tagline: 'Stronger Every Day. Grateful Every Step.',
    languageStepTitle: 'Choose Your Language',
    languageStepSubtitle: 'Select the language for your personal fitness profile setup.',
    languageNote: 'Your fitness profile is saved privately on this device. No account needed.',
    continueBtn: 'Continue',
    changeLanguageBtn: 'Language',

    headerTitle: 'Create Your Personal Profile',
    headerSubtitle: 'Start your journey. Set your goals. Build a stronger you.',
    profilePageTitle: 'Personal Profile',

    sectionATitle: 'Section A · About You',
    nameLabel: 'Name or nickname (optional)',
    namePlaceholder: 'Optional',
    ageLabel: 'Age',
    agePlaceholder: 'e.g. 25',
    heightLabel: 'Height (cm)',
    heightPlaceholder: 'e.g. 175',
    genderLabel: 'Gender (optional)',
    genderUnset: 'Optional — Not specified',
    genderMale: 'Male',
    genderFemale: 'Female',
    genderPreferNot: 'Prefer not to say',

    sectionBTitle: 'Section B · Your Body',
    currentWeightLabel: 'Current body weight (kg)',
    currentWeightPlaceholder: 'e.g. 72.0',
    targetWeightLabel: 'Target body weight (kg)',
    targetWeightPlaceholder: 'e.g. 70.0',
    startingWeightLabel: 'Starting body weight (optional)',
    startingWeightPlaceholder: 'Optional (kg)',

    sectionCTitle: 'Section C · Your Fitness Goal',
    sectionCSubtitle: 'Select 1 primary goal',
    goals: {
      'Build Muscle': 'Build Muscle',
      'Lose Weight': 'Lose Weight',
      'Gain Weight': 'Gain Weight',
      'Improve Strength': 'Improve Strength',
      'General Fitness': 'General Fitness',
      'Maintain Weight': 'Maintain Weight'
    },

    sectionDTitle: 'Section D · Your Training Goals',
    weeklyTargetLabel: 'Weekly workout target',
    weeklyTargetUnit: 'days / week',
    monthlyTargetLabel: 'Monthly attendance target',
    monthlyTargetUnit: 'days / month',
    dailyCalorieLabel: 'Daily calorie target (optional)',
    dailyCaloriePlaceholder: 'Optional (kcal)',

    languageFieldLabel: 'Profile Language',
    createProfileBtn: 'Create My Profile',
    savingProfileBtn: 'Creating Profile...',
    saveProfileChangesBtn: 'Save Profile & Goals',

    pendingSaveMsg: 'Saving your personal profile...',
    successSaveMsg: 'Personal profile created successfully',
    errorSaveMsg: 'Failed to save your profile. Please try again.',
    undoPendingMsg: 'Undoing profile setup...',
    undoSuccessMsg: 'Profile setup undone',

    validation: {
      ageRequired: 'Please enter your age.',
      ageRange: 'Age must be between 10 and 110 years.',
      heightRequired: 'Please enter your height in cm.',
      heightRange: 'Height must be between 80 and 250 cm.',
      currentWeightRequired: 'Please enter your current body weight in kg.',
      currentWeightRange: 'Current body weight must be between 20 and 350 kg.',
      targetWeightRequired: 'Please enter your target body weight in kg.',
      targetWeightRange: 'Target body weight must be between 20 and 350 kg.',
      startingWeightRange: 'Starting body weight must be between 20 and 350 kg.',
      weeklyRange: 'Weekly workout target must be between 1 and 7 days.',
      monthlyRange: 'Monthly attendance target must be between 1 and 31 days.',
      caloriesRange: 'Daily calorie target must be 0 or greater.'
    }
  },

  ckb: {
    brandName: 'EMAAN FIT',
    tagline: 'هەموو ڕۆژێک بەهێزتر. لە هەموو هەنگاوێکدا سوپاسگوزار.',
    languageStepTitle: 'زمانەکەت هەڵبژێرە',
    languageStepSubtitle: 'زمانی پەسەندکراوت بۆ دروستکردنی پرۆفایلی وەرزشییەکەت هەڵبژێرە.',
    languageNote: 'پرۆفایلەکەت بە شێوەیەکی تایبەت لەسەر ئامێرەکەت پاشەکەوت دەکرێت. پێویست بە هەژمار ناکات.',
    continueBtn: 'بەردەوام بە',
    changeLanguageBtn: 'زمان',

    headerTitle: 'پرۆفایلی کەسیی خۆت دروست بکە',
    headerSubtitle: 'گەشتەکەت دەست پێ بکە. ئامانجەکانت دابنێ. خۆت بەهێزتر بنیات بنێ.',
    profilePageTitle: 'پرۆفایلی کەسی',

    sectionATitle: 'بەشی یەکەم · دەربارەی تۆ',
    nameLabel: 'ناو یان نازناو (ئارەزوومەندانە)',
    namePlaceholder: 'ئارەزوومەندانە',
    ageLabel: 'تەمەن',
    agePlaceholder: 'بۆ نموونە ٢٥',
    heightLabel: 'باڵا (سم)',
    heightPlaceholder: 'بۆ نموونە ١٧٥',
    genderLabel: 'ڕەگەز (ئارەزوومەندانە)',
    genderUnset: 'ئارەزوومەندانە — دیاری نەکراوە',
    genderMale: 'نێر',
    genderFemale: 'مێ',
    genderPreferNot: 'پێم باشترە نەیڵێم',

    sectionBTitle: 'بەشی دووەم · جەستەت',
    currentWeightLabel: 'کێشی ئێستا (کگم)',
    currentWeightPlaceholder: 'بۆ نموونە ٧٢.٠',
    targetWeightLabel: 'کێشی ئامانج (کگم)',
    targetWeightPlaceholder: 'بۆ نموونە ٧٠.٠',
    startingWeightLabel: 'کێشی سەرەتا (ئارەزوومەندانە)',
    startingWeightPlaceholder: 'ئارەزوومەندانە (کگم)',

    sectionCTitle: 'بەشی سێیەم · ئامانجی وەرزشیت',
    sectionCSubtitle: 'یەک ئامانجی سەرەکی هەڵبژێرە',
    goals: {
      'Build Muscle': 'بنیاتنانی ماسولکە',
      'Lose Weight': 'دابەزاندنی کێش',
      'Gain Weight': 'زیادکردنی کێش',
      'Improve Strength': 'بەهێزکردنی هێز',
      'General Fitness': 'تەندروستی و لەشجوانیی گشتی',
      'Maintain Weight': 'پاراستنی کێش'
    },

    sectionDTitle: 'بەشی چوارەم · ئامانجەکانی مەشقکردنت',
    weeklyTargetLabel: 'ئامانجی مەشقی هەفتانە',
    weeklyTargetUnit: 'ڕۆژ / هەفتە',
    monthlyTargetLabel: 'ئامانجی ئامادەبوونی مانگانە',
    monthlyTargetUnit: 'ڕۆژ / مانگ',
    dailyCalorieLabel: 'ئامانجی کالۆریی ڕۆژانە (ئارەزوومەندانە)',
    dailyCaloriePlaceholder: 'ئارەزوومەندانە (کیلۆکالۆری)',

    languageFieldLabel: 'زمانی پرۆفایل',
    createProfileBtn: 'پرۆفایلەکەم دروست بکە',
    savingProfileBtn: 'دروستکردنی پرۆفایل...',
    saveProfileChangesBtn: 'پاشەکەوتکردنی پرۆفایل و ئامانجەکان',

    pendingSaveMsg: 'پرۆفایلە کەسییەکەت پاشەکەوت دەکرێت...',
    successSaveMsg: 'پرۆفایلە کەسییەکەت بە سەرکەوتوویی دروست کرا',
    errorSaveMsg: 'پاشەکەوتکردنی پرۆفایل سەرکەوتوو نەبوو. تکایە دووبارە هەوڵ بدەوە.',
    undoPendingMsg: 'پاشگەزبوونەوە لە ڕێکخستنی پرۆفایل...',
    undoSuccessMsg: 'دروستکردنی پرۆفایل هەڵوەشایەوە',

    validation: {
      ageRequired: 'تکایە تەمەنت بنووسە.',
      ageRange: 'تەمەن دەبێت لە نێوان ١٠ بۆ ١١٠ ساڵدا بێت.',
      heightRequired: 'تکایە باڵات بە سانتیمەتر بنووسە.',
      heightRange: 'باڵا دەبێت لە نێوان ٨٠ بۆ ٢٥٠ سم بێت.',
      currentWeightRequired: 'تکایە کێشی ئێستات بە کیلۆگرام بنووسە.',
      currentWeightRange: 'کێشی ئێستا دەبێت لە نێوان ٢٠ بۆ ٣٥٠ کگم بێت.',
      targetWeightRequired: 'تکایە کێشی ئامانجت بە کیلۆگرام بنووسە.',
      targetWeightRange: 'کێشی ئامانج دەبێت لە نێوان ٢٠ بۆ ٣٥٠ کگم بێت.',
      startingWeightRange: 'کێشی سەرەتا دەبێت لە نێوان ٢٠ بۆ ٣٥٠ کگم بێت.',
      weeklyRange: 'ئامانجی مەشقی هەفتانە دەبێت لە نێوان ١ بۆ ٧ ڕۆژ بێت.',
      monthlyRange: 'ئامانجی ئامادەبوونی مانگانە دەبێت لە نێوان ١ بۆ ٣١ ڕۆژ بێت.',
      caloriesRange: 'ئامانجی کالۆریی ڕۆژانە دەبێت ٠ یان زیاتر بێت.'
    }
  },

  ps: {
    brandName: 'EMAAN FIT',
    tagline: 'هره ورځ پیاوړی. په هر ګام کې شکرګزار.',
    languageStepTitle: 'خپله ژبه وټاکئ',
    languageStepSubtitle: 'د خپل شخصي فټنس پروفایل جوړولو لپاره خپله ژبه غوره کړئ.',
    languageNote: 'ستاسو پروفایل په شخصي توګه ستاسو په وسیله کې خوندي کېږي. حساب ته اړتیا نشته.',
    continueBtn: 'دوام ورکړئ',
    changeLanguageBtn: 'ژبه',

    headerTitle: 'خپل شخصي پروفایل جوړ کړئ',
    headerSubtitle: 'خپل سفر پیل کړئ. خپلې موخې وټاکئ. یو پیاوړی ځان جوړ کړئ.',
    profilePageTitle: 'شخصي پروفایل',

    sectionATitle: 'برخه الف · ستاسو په اړه',
    nameLabel: 'نوم یا لقب (اختیاري)',
    namePlaceholder: 'اختیاري',
    ageLabel: 'عمر',
    agePlaceholder: 'د بېلګې په توګه ۲۵',
    heightLabel: 'قد (سانتي متره)',
    heightPlaceholder: 'د بېلګې په توګه ۱۷۵',
    genderLabel: 'جنس (اختیاري)',
    genderUnset: 'اختیاري — نه دی ټاکل شوی',
    genderMale: 'نارینه',
    genderFemale: 'ښځینه',
    genderPreferNot: 'نه غواړم ووایم',

    sectionBTitle: 'برخه ب · ستاسو بدن',
    currentWeightLabel: 'اوسنی وزن (کیلوګرام)',
    currentWeightPlaceholder: 'د بېلګې په توګه ۷۲.۰',
    targetWeightLabel: 'مطلوب وزن (کیلوګرام)',
    targetWeightPlaceholder: 'د بېلګې په توګه ۷۰.۰',
    startingWeightLabel: 'د پیل وزن (اختیاري)',
    startingWeightPlaceholder: 'اختیاري (کیلوګرام)',

    sectionCTitle: 'برخه ج · ستاسو د فټنس موخه',
    sectionCSubtitle: 'یوه اصلي موخه وټاکئ',
    goals: {
      'Build Muscle': 'د عضلاتو جوړول',
      'Lose Weight': 'د وزن کمول',
      'Gain Weight': 'د وزن زیاتول',
      'Improve Strength': 'د ځواک زیاتول',
      'General Fitness': 'عمومي فټنس',
      'Maintain Weight': 'د وزن ساتل'
    },

    sectionDTitle: 'برخه د · ستاسو د تمرین موخې',
    weeklyTargetLabel: 'د اونۍ د تمرین موخه',
    weeklyTargetUnit: 'ورځې / اونۍ',
    monthlyTargetLabel: 'د میاشتني حاضري موخه',
    monthlyTargetUnit: 'ورځې / میاشت',
    dailyCalorieLabel: 'د ورځنۍ کالوري موخه (اختیاري)',
    dailyCaloriePlaceholder: 'اختیاري (کیلوکالوري)',

    languageFieldLabel: 'د پروفایل ژبه',
    createProfileBtn: 'زما پروفایل جوړ کړئ',
    savingProfileBtn: 'پروفایل جوړېږي...',
    saveProfileChangesBtn: 'پروفایل او موخې خوندي کړئ',

    pendingSaveMsg: 'ستاسو شخصي پروفایل خوندي کېږي...',
    successSaveMsg: 'شخصي پروفایل په بریالیتوب سره جوړ شو',
    errorSaveMsg: 'د پروفایل خوندي کول ناکام شول. مهرباني وکړئ بیا هڅه وکړئ.',
    undoPendingMsg: 'د پروفایل تنظیم بیرته اخیستل کېږي...',
    undoSuccessMsg: 'د پروفایل جوړول لغوه شول',

    validation: {
      ageRequired: 'مهرباني وکړئ خپل عمر ولیکئ.',
      ageRange: 'عمر باید د ۱۰ او ۱۱۰ کلونو ترمنځ وي.',
      heightRequired: 'مهرباني وکړئ خپل قد په سانتي متره ولیکئ.',
      heightRange: 'قد باید د ۸۰ او ۲۵۰ سانتي مترو ترمنځ وي.',
      currentWeightRequired: 'مهرباني وکړئ خپل اوسنی وزن په کیلوګرام ولیکئ.',
      currentWeightRange: 'اوسنی وزن باید د ۲۰ او ۳۵۰ کیلوګرامو ترمنځ وي.',
      targetWeightRequired: 'مهرباني وکړئ خپل مطلوب وزن په کیلوګرام ولیکئ.',
      targetWeightRange: 'مطلوب وزن باید د ۲۰ او ۳۵۰ کیلوګرامو ترمنځ وي.',
      startingWeightRange: 'د پیل وزن باید د ۲۰ او ۳۵۰ کیلوګرامو ترمنځ وي.',
      weeklyRange: 'د اونۍ د تمرین موخه باید د ۱ او ۷ ورځو ترمنځ وي.',
      monthlyRange: 'د میاشتني حاضري موخه باید د ۱ او ۳۱ ورځو ترمنځ وي.',
      caloriesRange: 'د ورځنۍ کالوري موخه باید ۰ یا زیاته وي.'
    }
  },

  ar: {
    brandName: 'EMAAN FIT',
    tagline: 'أقوى كل يوم. شاكر في كل خطوة.',
    languageStepTitle: 'اختر لغتك',
    languageStepSubtitle: 'اختر اللغة المناسبة لإعداد ملفك الشخصي للياقة البدنية.',
    languageNote: 'يُحفظ ملفك الشخصي بخصوصية على هذا الجهاز دون الحاجة إلى إنشاء حساب.',
    continueBtn: 'متابعة',
    changeLanguageBtn: 'اللغة',

    headerTitle: 'أنشئ ملفك الشخصي',
    headerSubtitle: 'ابدأ رحلتك. حدد أهدافك. ابنِ نسخة أقوى من نفسك.',
    profilePageTitle: 'الملف الشخصي',

    sectionATitle: 'القسم أ · معلوماتك الشخصية',
    nameLabel: 'الاسم أو اللقب (اختياري)',
    namePlaceholder: 'اختياري',
    ageLabel: 'العمر',
    agePlaceholder: 'مثال: 25',
    heightLabel: 'الطول (سم)',
    heightPlaceholder: 'مثال: 175',
    genderLabel: 'الجنس (اختياري)',
    genderUnset: 'اختياري — غير محدد',
    genderMale: 'ذكر',
    genderFemale: 'أنثى',
    genderPreferNot: 'أفضّل عدم التحديد',

    sectionBTitle: 'القسم ب · قياسات الجسم',
    currentWeightLabel: 'الوزن الحالي (كجم)',
    currentWeightPlaceholder: 'مثال: 72.0',
    targetWeightLabel: 'الوزن المستهدف (كجم)',
    targetWeightPlaceholder: 'مثال: 70.0',
    startingWeightLabel: 'وزن البداية (اختياري)',
    startingWeightPlaceholder: 'اختياري (كجم)',

    sectionCTitle: 'القسم ج · هدفك الرياضي',
    sectionCSubtitle: 'اختر هدفاً أساسياً واحداً',
    goals: {
      'Build Muscle': 'بناء العضلات',
      'Lose Weight': 'إنقاص الوزن',
      'Gain Weight': 'زيادة الوزن',
      'Improve Strength': 'تطوير القوة',
      'General Fitness': 'اللياقة العامة',
      'Maintain Weight': 'الحفاظ على الوزن'
    },

    sectionDTitle: 'القسم د · أهداف التدريب',
    weeklyTargetLabel: 'هدف التمارين الأسبوعي',
    weeklyTargetUnit: 'أيام / أسبوع',
    monthlyTargetLabel: 'هدف الحضور الشهري',
    monthlyTargetUnit: 'أيام / شهر',
    dailyCalorieLabel: 'هدف السعرات اليومي (اختياري)',
    dailyCaloriePlaceholder: 'اختياري (سعرة حرارية)',

    languageFieldLabel: 'لغة الملف الشخصي',
    createProfileBtn: 'إنشاء ملفي الشخصي',
    savingProfileBtn: 'جاري إنشاء الملف...',
    saveProfileChangesBtn: 'حفظ الملف والأهداف',

    pendingSaveMsg: 'جاري حفظ ملفك الشخصي...',
    successSaveMsg: 'تم إنشاء ملفك الشخصي بنجاح',
    errorSaveMsg: 'تعذر حفظ ملفك الشخصي. يرجى المحاولة مرة أخرى.',
    undoPendingMsg: 'جاري التراجع عن إنشاء الملف...',
    undoSuccessMsg: 'تم التراجع عن إعداد الملف الشخصي',

    validation: {
      ageRequired: 'يرجى إدخال العمر.',
      ageRange: 'يجب أن يكون العمر بين 10 و110 سنوات.',
      heightRequired: 'يرجى إدخال الطول بالسنتيمتر.',
      heightRange: 'يجب أن يكون الطول بين 80 و250 سم.',
      currentWeightRequired: 'يرجى إدخال الوزن الحالي بالكيلوجرام.',
      currentWeightRange: 'يجب أن يكون الوزن الحالي بين 20 و350 كجم.',
      targetWeightRequired: 'يرجى إدخال الوزن المستهدف بالكيلوجرام.',
      targetWeightRange: 'يجب أن يكون الوزن المستهدف بين 20 و350 كجم.',
      startingWeightRange: 'يجب أن يكون وزن البداية بين 20 و350 كجم.',
      weeklyRange: 'يجب أن يكون هدف التمارين الأسبوعي بين 1 و7 أيام.',
      monthlyRange: 'يجب أن يكون هدف الحضور الشهري بين 1 و31 يوماً.',
      caloriesRange: 'يجب أن يكون هدف السعرات اليومي 0 أو أكثر.'
    }
  }
};

export function getOnboardingTranslations(lang: AppLanguage): OnboardingTranslationBundle {
  return ONBOARDING_TRANSLATIONS[lang] || ONBOARDING_TRANSLATIONS.en;
}
