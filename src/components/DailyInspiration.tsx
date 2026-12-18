import React, { useMemo, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { RefreshCw } from 'lucide-react';
import { db } from '../db/db';
import { useAppLanguage } from '../utils/useAppLanguage';
import type { AppLanguage } from '../types/fitness';

interface InspirationItem {
  text: string;
  reference?: string;
  type: 'inspiration' | 'quran' | 'hadith';
}

const INSPIRATIONS_BY_LANG: Record<AppLanguage, InspirationItem[]> = {
  en: [
    { type: 'inspiration', text: 'Be grateful for the strength you have today.' },
    { type: 'quran', text: 'And be grateful to Me and do not deny Me.', reference: 'Quran 2:152' },
    { type: 'inspiration', text: 'Small consistent steps create lasting change.' },
    { type: 'quran', text: 'Indeed, with hardship comes ease.', reference: 'Quran 94:6' },
    { type: 'inspiration', text: 'Discipline today builds a stronger tomorrow.' },
    {
      type: 'hadith',
      text: 'The strong believer is better and more beloved to Allah than the weak believer, while there is good in both.',
      reference: 'Sahih Muslim 2664'
    },
    { type: 'inspiration', text: 'Progress takes patience. Keep going.' },
    { type: 'quran', text: 'If you are grateful, I will surely increase you.', reference: 'Quran 14:7' },
    { type: 'inspiration', text: 'Take care of your body. It is a blessing.' },
    {
      type: 'hadith',
      text: 'Take advantage of five before five: your youth before your old age, and your health before your illness.',
      reference: 'Al-Hakim'
    }
  ],
  ckb: [
    { type: 'inspiration', text: 'سوپاسگوزار بە بۆ ئەو هێزەی ئەمڕۆ پێت بەخشراوە.' },
    { type: 'quran', text: 'فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ', reference: 'سوورەتی ئەلبەقەڕە: ١٥٢' },
    { type: 'inspiration', text: 'هەنگاوی بچووک و بەردەوام گۆڕانکاری گەورە دروست دەکات.' },
    { type: 'quran', text: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا', reference: 'سوورەتی ئەلشەرح: ٥' },
    { type: 'inspiration', text: 'ڕاهێنان و پابەندبوونی ئەمڕۆ، جەستەیەکی بەهێز بۆ بەیانیت دروست دەکات.' },
    {
      type: 'hadith',
      text: 'الْمُؤْمِنُ الْقَوِيُّ خَيْرٌ وَأَحَبُّ إِلَى اللَّهِ مِنَ الْمُؤْمِنِ الضَّعِيفِ، وَفِي كُلٍّ خَيْرٌ',
      reference: 'صحیح مسلم: ٢٦٦٤'
    },
    { type: 'inspiration', text: 'پێشکەوتن پێویستی بە ئارامگرییە. بەردەوام بە!' },
    { type: 'quran', text: 'لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ', reference: 'سوورەتی ئیبراهیم: ٧' },
    { type: 'inspiration', text: 'پارێزگاری لە تەندروستی جەستەت بکە، چونکە نیعمەتێکی گەورەیە.' },
    {
      type: 'hadith',
      text: 'اغْتَنِمْ خَمْسًا قَبْلَ خَمْسٍ: شَبَابَكَ قَبْلَ هَرَمِكَ، وَصِحَّتَكَ قَبْلَ سَقَمِكَ',
      reference: 'المستدرك على الصحيحين'
    }
  ],
  ps: [
    { type: 'inspiration', text: 'د هغه ځواک لپاره شکر وباسئ چې نن یې لرئ.' },
    { type: 'quran', text: 'فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ', reference: 'البقرة: ۱۵۲' },
    { type: 'inspiration', text: 'کوچني او دوامداره ګامونه لوی بدلونونه راولي.' },
    { type: 'quran', text: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا', reference: 'الشرح: ۵' },
    { type: 'inspiration', text: 'د نن ورځې زحمت ستاسو د سبا ځواک جوړوي.' },
    {
      type: 'hadith',
      text: 'الْمُؤْمِنُ الْقَوِيُّ خَيْرٌ وَأَحَبُّ إِلَى اللَّهِ مِنَ الْمُؤْمِنِ الضَّعِيفِ، وَفِي كُلٍّ خَيْرٌ',
      reference: 'صحیح مسلم: ۲۶۶۴'
    },
    { type: 'inspiration', text: 'پرمختګ صبر غواړي. مخ پر وړاندې لاړ شئ!' },
    { type: 'quran', text: 'لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ', reference: 'ابراهیم: ۷' },
    { type: 'inspiration', text: 'د خپل بدن ساتنه وکړئ، دا یو ستر الهي نعمت دی.' },
    {
      type: 'hadith',
      text: 'اغْتَنِمْ خَمْسًا قَبْلَ خَمْسٍ: شَبَابَكَ قَبْلَ هَرَمِكَ، وَصِحَّتَكَ قَبْلَ سَقَمِكَ',
      reference: 'المستدرك على الصحيحين'
    }
  ],
  ar: [
    { type: 'inspiration', text: 'كن ممتناً للقوة والعافية التي تملكها اليوم.' },
    { type: 'quran', text: 'فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ', reference: 'سورة البقرة: 152' },
    { type: 'inspiration', text: 'الخطوات الصغيرة المنتظمة تصنع أعظم التغييرات.' },
    { type: 'quran', text: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا * إِنَّ مَعَ الْعُسْرِ يُسْرًا', reference: 'سورة الشرح: 5-6' },
    { type: 'inspiration', text: 'انضباط اليوم يبني جسداً أقوى لغدك.' },
    {
      type: 'hadith',
      text: 'الْمُؤْمِنُ الْقَوِيُّ خَيْرٌ وَأَحَبُّ إِلَى اللَّهِ مِنَ الْمُؤْمِنِ الضَّعِيفِ، وَفِي كُلٍّ خَيْرٌ',
      reference: 'صحيح مسلم: 2664'
    },
    { type: 'inspiration', text: 'التطور يحتاج إلى الصبر والاستمرار. ثابر!' },
    { type: 'quran', text: 'لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ', reference: 'سورة إبراهيم: 7' },
    { type: 'inspiration', text: 'اعتنِ بجسدك وصحتك؛ فهي أمانة ونعمة عظيمة.' },
    {
      type: 'hadith',
      text: 'اغْتَنِمْ خَمْسًا قَبْلَ خَمْسٍ: شَبَابَكَ قَبْلَ هَرَمِكَ، وَصِحَّتَكَ قَبْلَ سَقَمِكَ',
      reference: 'المستدرك للحاكم'
    }
  ]
};

export const DailyInspiration: React.FC = () => {
  const { lang, t, dir } = useAppLanguage();
  const settings = useLiveQuery(() => db.settings.toArray());
  const religiousEnabled = settings?.[0]?.religiousRemindersEnabled ?? true;

  const currentList = INSPIRATIONS_BY_LANG[lang] || INSPIRATIONS_BY_LANG.en;
  const filteredList = useMemo(() => {
    return religiousEnabled
      ? currentList
      : currentList.filter((item) => item.type === 'inspiration');
  }, [religiousEnabled, currentList]);

  const dayOfYear = useMemo(() => {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    return Math.floor((now.getTime() - start.getTime()) / 86400000);
  }, []);

  const [offset, setOffset] = useState(0);
  const current = filteredList[(dayOfYear + offset) % filteredList.length] || filteredList[0];

  return (
    <section
      dir={dir}
      aria-label={t.dashboard.dailyInspiration}
      className="bg-gradient-to-br from-slate-50 via-white to-emerald-50/35 rounded-2xl p-4 border border-slate-200/90 flex flex-col gap-2.5"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            className="w-4 h-4 text-emerald-700 shrink-0"
            fill="none"
          >
            <rect x="4" y="4" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.4" />
            <rect
              x="4"
              y="4"
              width="12"
              height="12"
              rx="2"
              transform="rotate(45 10 10)"
              stroke="currentColor"
              strokeWidth="1.4"
            />
          </svg>
          <h2 className="font-label text-xs font-semibold text-slate-700 tracking-wide">
            {t.dashboard.dailyInspiration}
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setOffset((prev) => prev + 1)}
          aria-label={t.dashboard.dailyInspiration}
          className="w-8 h-8 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </button>
      </div>

      <p className="font-body text-[15px] leading-relaxed text-slate-800 font-medium">
        “{current.text}”
      </p>

      {current.reference && (
        <div className="flex items-center gap-1.5 text-xs text-slate-500">
          <span>{current.reference}</span>
        </div>
      )}
    </section>
  );
};
