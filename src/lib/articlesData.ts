export interface Article {
  id: string;
  titleAr: string;
  titleEn: string;
  excerptAr: string;
  excerptEn: string;
  category: string;
  categoryAr: string;
  date: string;
  readTime: string;
}

export interface Fatwa {
  id: string;
  questionAr: string;
  questionEn: string;
  answerAr: string;
  answerEn: string;
  topic: string;
  topicAr: string;
  scholar: string;
  scholarAr: string;
}

export const articleCategories = [
  { id: 'all', en: 'All', ar: 'الكل' },
  { id: 'fiqh', en: 'Fiqh', ar: 'الفقه' },
  { id: 'aqeedah', en: 'Aqeedah', ar: 'العقيدة' },
  { id: 'history', en: 'History', ar: 'التاريخ' },
  { id: 'lifestyle', en: 'Lifestyle', ar: 'أسلوب الحياة' },
  { id: 'spirituality', en: 'Spirituality', ar: 'الروحانية' },
];

export const articles: Article[] = [
  { id: '1', titleEn: 'The Five Pillars of Islam', titleAr: 'أركان الإسلام الخمسة', excerptEn: 'An in-depth look at the five fundamental practices that every Muslim is expected to follow.', excerptAr: 'نظرة متعمقة في الممارسات الأساسية الخمسة التي يُتوقع من كل مسلم اتباعها.', category: 'aqeedah', categoryAr: 'العقيدة', date: '2025-01-15', readTime: '8 min' },
  { id: '2', titleEn: 'Understanding Zakat', titleAr: 'فهم الزكاة', excerptEn: 'A comprehensive guide to the obligatory charity in Islam, its calculations, and who is eligible.', excerptAr: 'دليل شامل للصدقة الواجبة في الإسلام وحساباتها ومن يستحقها.', category: 'fiqh', categoryAr: 'الفقه', date: '2025-02-01', readTime: '12 min' },
  { id: '3', titleEn: 'The Battle of Badr', titleAr: 'غزوة بدر', excerptEn: 'The first major battle in Islamic history and its significance for the Muslim Ummah.', excerptAr: 'أول معركة كبرى في التاريخ الإسلامي وأهميتها للأمة الإسلامية.', category: 'history', categoryAr: 'التاريخ', date: '2025-02-10', readTime: '15 min' },
  { id: '4', titleEn: 'Daily Adhkar and Supplications', titleAr: 'الأذكار والأدعية اليومية', excerptEn: 'Essential daily remembrances and supplications from the Quran and Sunnah.', excerptAr: 'الأذكار والأدعية اليومية الأساسية من القرآن والسنة.', category: 'spirituality', categoryAr: 'الروحانية', date: '2025-01-20', readTime: '6 min' },
  { id: '5', titleEn: 'Islamic Etiquette of Eating', titleAr: 'آداب الطعام في الإسلام', excerptEn: 'Learn about the Sunnah practices related to eating and drinking in Islam.', excerptAr: 'تعرف على سنن الأكل والشرب في الإسلام.', category: 'lifestyle', categoryAr: 'أسلوب الحياة', date: '2025-01-25', readTime: '5 min' },
  { id: '6', titleEn: 'The Night Prayer (Qiyam al-Layl)', titleAr: 'قيام الليل', excerptEn: 'The virtues, timings, and methods of performing the night prayer.', excerptAr: 'فضائل وأوقات وطريقة أداء صلاة قيام الليل.', category: 'spirituality', categoryAr: 'الروحانية', date: '2025-02-05', readTime: '10 min' },
  { id: '7', titleEn: 'Women in Islamic History', titleAr: 'المرأة في التاريخ الإسلامي', excerptEn: 'Highlighting the important roles women played in shaping Islamic civilization.', excerptAr: 'إبراز الأدوار المهمة التي لعبتها النساء في تشكيل الحضارة الإسلامية.', category: 'history', categoryAr: 'التاريخ', date: '2025-02-12', readTime: '14 min' },
  { id: '8', titleEn: 'The Fiqh of Fasting', titleAr: 'فقه الصيام', excerptEn: 'Detailed rulings about fasting in Ramadan and voluntary fasts throughout the year.', excerptAr: 'أحكام تفصيلية عن صيام رمضان والصيام التطوعي على مدار العام.', category: 'fiqh', categoryAr: 'الفقه', date: '2025-01-30', readTime: '11 min' },
];

export const fatwaTopics = [
  { id: 'all', en: 'All Topics', ar: 'جميع المواضيع' },
  { id: 'prayer', en: 'Prayer', ar: 'الصلاة' },
  { id: 'fasting', en: 'Fasting', ar: 'الصيام' },
  { id: 'zakat', en: 'Zakat', ar: 'الزكاة' },
  { id: 'family', en: 'Family', ar: 'الأسرة' },
  { id: 'transactions', en: 'Transactions', ar: 'المعاملات' },
];

export const fatwas: Fatwa[] = [
  { id: '1', questionEn: 'Can I combine prayers while traveling?', questionAr: 'هل يجوز الجمع بين الصلوات أثناء السفر؟', answerEn: 'Yes, it is permissible to combine Dhuhr with Asr, and Maghrib with Isha while traveling, according to the majority of scholars. The distance of travel that permits this is approximately 80 kilometers or more.', answerAr: 'نعم، يجوز الجمع بين صلاتي الظهر والعصر، والمغرب والعشاء أثناء السفر، وفقاً لأغلب العلماء. مسافة السفر التي تبيح ذلك هي حوالي ٨٠ كيلومتراً أو أكثر.', topic: 'prayer', topicAr: 'الصلاة', scholar: 'Compiled from major scholars', scholarAr: 'مجمّع من كبار العلماء' },
  { id: '2', questionEn: 'Is it permissible to fast on Fridays only?', questionAr: 'هل يجوز صيام يوم الجمعة فقط؟', answerEn: 'It is disliked (makruh) to single out Friday for fasting unless it coincides with a regular fast one keeps, such as fasting every other day. The Prophet (PBUH) said: "Do not single out Friday for fasting unless you fast a day before it or after it."', answerAr: 'يكره إفراد يوم الجمعة بالصيام إلا إذا وافق صياماً معتاداً كصيام يوم ويوم. قال النبي ﷺ: "لا تصوموا يوم الجمعة إلا أن تصوموا يوماً قبله أو بعده."', topic: 'fasting', topicAr: 'الصيام', scholar: 'Based on Sahih Al-Bukhari', scholarAr: 'استناداً إلى صحيح البخاري' },
  { id: '3', questionEn: 'How is Zakat calculated on gold jewelry?', questionAr: 'كيف تُحسب زكاة المجوهرات الذهبية؟', answerEn: 'Zakat on gold is due when it reaches the nisab of 85 grams of pure gold and one lunar year has passed. The rate is 2.5% of the total value.', answerAr: 'تجب الزكاة على الذهب إذا بلغ النصاب وهو ٨٥ جراماً من الذهب الخالص وحال عليه الحول. والنسبة هي ٢.٥٪ من إجمالي القيمة.', topic: 'zakat', topicAr: 'الزكاة', scholar: 'Compiled from major scholars', scholarAr: 'مجمّع من كبار العلماء' },
  { id: '4', questionEn: 'What are the rights of parents in Islam?', questionAr: 'ما هي حقوق الوالدين في الإسلام؟', answerEn: 'Islam places great emphasis on honoring parents. Allah commands kindness to parents alongside worshipping Him alone. Children must obey, respect, and care for their parents, especially in old age.', answerAr: 'يولي الإسلام أهمية كبيرة لبر الوالدين. أمر الله بالإحسان إلى الوالدين إلى جانب عبادته وحده. يجب على الأبناء طاعة واحترام ورعاية والديهم، خاصة في الكبر.', topic: 'family', topicAr: 'الأسرة', scholar: 'Based on Quran & Sunnah', scholarAr: 'استناداً إلى القرآن والسنة' },
  { id: '5', questionEn: 'Is online business permissible in Islam?', questionAr: 'هل التجارة الإلكترونية مباحة في الإسلام؟', answerEn: 'Online business is permissible as long as the product or service is halal, the terms are clear, there is no deception, and both parties agree to the conditions. The general rules of Islamic transactions apply.', answerAr: 'التجارة الإلكترونية مباحة بشرط أن يكون المنتج أو الخدمة حلالاً، والشروط واضحة، ولا يوجد غش، وموافقة الطرفين على الشروط. تنطبق القواعد العامة للمعاملات الإسلامية.', topic: 'transactions', topicAr: 'المعاملات', scholar: 'Contemporary scholars', scholarAr: 'العلماء المعاصرون' },
  { id: '6', questionEn: 'Can I pray Sunnah prayers while sitting?', questionAr: 'هل يجوز صلاة السنة جالساً؟', answerEn: 'Yes, it is permissible to pray voluntary (nafl/sunnah) prayers while sitting, even without an excuse. However, the reward is half of standing prayer. For obligatory prayers, standing is required if one is able.', answerAr: 'نعم، يجوز صلاة النوافل والسنن جالساً حتى بدون عذر، لكن الأجر نصف أجر صلاة القائم. أما الصلوات المفروضة فالقيام واجب لمن يستطيع.', topic: 'prayer', topicAr: 'الصلاة', scholar: 'Based on Sahih Muslim', scholarAr: 'استناداً إلى صحيح مسلم' },
];
