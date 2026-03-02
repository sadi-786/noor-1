// Initialize Lucide Icons
lucide.createIcons();

// --- STATE MANAGEMENT ---
const state = {
    prayers: JSON.parse(localStorage.getItem('prayers')) || {
        Fajr: { status: false, time: '05:30 AM' },
        Dhuhr: { status: true, time: '12:35 PM' },
        Asr: { status: false, time: '04:15 PM' },
        Maghrib: { status: false, time: '06:15 PM' },
        Isha: { status: false, time: '07:45 PM' }
    },
    currentLanguage: localStorage.getItem('lang') || 'en',
    audio: new Audio(),
    playingAyah: null,
    playingDua: null,
    currentTranslation: 'ur.jalandhry',
    currentReciter: 'ar.alafasy',
    translations: [
        { id: 'ur.jalandhry', name: 'Urdu', lang: 'ur' },
        { id: 'en.sahih', name: 'English', lang: 'en' },
        { id: 'ar.jalalayn', name: 'Arabic', lang: 'ar' }
    ],
    reciters: [
        { id: 'ar.alafasy', name: 'Mishary Rashid Alafasy' },
        { id: 'ar.abdurrahmaansudais', name: 'Abdurrahman As-Sudais' },
        { id: 'ar.abdulsamad', name: 'AbdulBaset AbdulSamad' },
        { id: 'ar.mahermuaiqly', name: 'Maher Al Muaiqly' },
        { id: 'ar.shaatree', name: 'Abu Bakr Al-Shatri' }
    ],
    hijriEvents: [
        { date: '1 Ramadan', event: 'First Fasting Day', type: 'Obligatory' },
        { date: '17 Ramadan', event: 'Battle of Badr', type: 'Historical' },
        { date: '21 Ramadan', event: 'Ali (R.A) Shahadat', type: 'Commemoration' },
        { date: '27 Ramadan', event: 'Laylat al-Qadr', type: 'Exalted' }
    ],
    duas: [
        {
            category: { en: 'Success & Welfare', ur: 'دنیا اور آخرت کی بھلائی', ar: 'دعاء النجاح' },
            arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
            translation: {
                en: 'Our Lord, give us in this world that which is good and in the Hereafter that which is good and protect us from the punishment of the Fire.',
                ur: 'اے ہمارے رب! ہمیں دنیا میں بھی بھلائی عطا فرما اور آخرت میں بھی بھلائی، اور ہمیں آگ کے عذاب سے بچا۔'
            },
            audioId: 208 // 2:201
        },
        {
            category: { en: 'For Knowledge', ur: 'علم میں اضافے کی دعا', ar: 'دعاء العلم' },
            arabic: 'رَّبِّ زِدْنِي عِلْمًا',
            translation: {
                en: 'My Lord, increase me in knowledge.',
                ur: 'اے میرے رب! میرے علم میں اضافہ فرما۔'
            },
            audioId: 2463 // 20:114
        },
        {
            category: { en: 'For Parents', ur: 'والدین کے لیے دعا', ar: 'دعاء للوالدين' },
            arabic: 'رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
            translation: {
                en: 'My Lord, have mercy upon them as they brought me up [when I was] small.',
                ur: 'اے میرے رب! ان دونوں پر رحم فرما جیسا کہ انہوں نے بچپن میں میری پرورش کی۔'
            },
            audioId: 2053 // 17:24
        },
        {
            category: { en: 'For Patience', ur: 'صبر اور ثابت قدمی', ar: 'دعاء الصبر' },
            arabic: 'رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا وَثَبِّتْ أَقْدَامَنَا وَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ',
            translation: {
                en: 'Our Lord, pour upon us patience and plant firmly our feet and give us victory over the disbelieving people.',
                ur: 'اے ہمارے رب! ہم پر صبر انڈیل دے، ہمارے قدموں کو ثابت رکھ اور کافر قوم کے مقابلے میں ہماری مدد فرما۔'
            },
            audioId: 257 // 2:250
        },
        {
            category: { en: 'Seeking Guidance', ur: 'ہدایت کی دعا', ar: 'دعاء الهداية' },
            arabic: 'رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً',
            translation: {
                en: 'Our Lord, let not our hearts deviate after You have guided us and grant us from Yourself mercy.',
                ur: 'اے ہمارے رب! ہمارے دلوں کو ہدایت دینے کے بعد ٹیڑھا نہ ہونے دے اور ہمیں اپنے پاس سے رحمت عطا فرما۔'
            },
            audioId: 301 // 3:8
        },
        {
            category: { en: 'Ease in Tasks', ur: 'کام میں آسانی کی دعا', ar: 'دعاء التيسير' },
            arabic: 'رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي',
            translation: {
                en: 'My Lord, expand for me my breast [with assurance] and ease for me my task.',
                ur: 'اے میرے رب! میرا سینہ کھول دے اور میرے لیے میرا کام آسان کر دے۔'
            },
            audioId: 2353 // 20:25-26
        },
        {
            category: { en: 'For Forgiveness', ur: 'مغفرت کی دعا', ar: 'دعاء المغفرة' },
            arabic: 'رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ',
            translation: {
                en: 'Our Lord, we have wronged ourselves, and if You do not forgive us and have mercy upon us, we will surely be among the losers.',
                ur: 'اے ہمارے رب! ہم نے اپنی جانوں پر ظلم کیا، اگر تو نے ہمیں معاف نہ کیا اور ہم پر رحم نہ فرمایا تو ہم ضرور نقصان اٹھانے والوں میں ہو جائیں گے۔'
            },
            audioId: 978 // 7:23
        }
    ],
    namazSteps: [
        {
            id: 'niyyah',
            title: { en: '1. Niyyah (Intention)', ur: '١. نیت', ar: '١. النية' },
            desc: {
                en: 'Stand facing the Qiblah. Form the intention in your heart for the specific prayer you are about to perform.',
                ur: 'قبلہ رخ کھڑے ہوں۔ دل میں اس نماز کی نیت کریں جو آپ ادا کرنے والے ہیں۔',
                ar: 'قف مواجهاً للقبلة. اعقد النية في قلبك للصلاة التي تؤديها.'
            },
            arabic: 'نَوَيْتُ أَنْ أُصَلِّيَ...',
            icon: 'heart'
        },
        {
            id: 'takbeer',
            title: { en: '2. Takbeeratul Ihram', ur: '٢. تکبیر تحریمہ', ar: '٢. تكبيرة الإحرام' },
            desc: {
                en: 'Raise your hands to your earlobes (for men) or shoulders (for women) and say "Allahu Akbar". Fold hands over the chest or navel.',
                ur: 'اپنے ہاتھ کانوں کی لو (مردوں کے لیے) یا کندھوں (خواتین کے لیے) تک اٹھائیں اور "اللہ اکبر" کہیں۔ پھر سینے یا ناف پر ہاتھ باندھ لیں۔',
                ar: 'ارفع يديك إلى شحمتي الأذن وقل "اللَّهُ أَكْبَر".'
            },
            arabic: 'اللَّهُ أَكْبَر',
            icon: 'arrow-up-circle'
        },
        {
            id: 'qiyam',
            title: { en: '3. Qiyam (Standing)', ur: '٣. قیام', ar: '٣. القيام' },
            desc: {
                en: 'Recite Thana, Surah Al-Fatihah, and another portion of the Quran. Keep your eyes looking at the place of prostration.',
                ur: 'ثناء، سورہ فاتحہ اور قرآن کا کوئی اور حصہ پڑھیں۔ اپنی نظریں سجدہ گاہ پر رکھیں۔',
                ar: 'اقرأ دعاء الاستفتاح، سورة الفاتحة، وما تيسر من القرآن. ابق عينيك موجهتين لموضع السجود.'
            },
            arabic: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ...',
            icon: 'user'
        },
        {
            id: 'ruku',
            title: { en: '4. Ruku (Bowing)', ur: '٤. رکوع', ar: '٤. الركوع' },
            desc: {
                en: 'Bow down, keeping your back straight. Rest your hands on your knees and recite "Subhana Rabbiyal Azeem" 3 times.',
                ur: 'جھک جائیں، اپنی کمر سیدھی رکھیں۔ اپنے ہاتھ گھٹنوں پر رکھیں اور 3 بار "سبحان ربی العظیم" پڑھیں۔',
                ar: 'اركع واجعل ظهرك مستقيماً. ضع يديك على ركبتيك وقل "سُبْحَانَ رَبِّيَ الْعَظِيم" ٣ مرات.'
            },
            arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ',
            icon: 'arrow-down-right'
        },
        {
            id: 'sujud',
            title: { en: '5. Sujud (Prostration)', ur: '٥. سجدہ', ar: '٥. السجود' },
            desc: {
                en: 'Prostrate with your forehead, nose, both palms, knees, and toes touching the ground. Recite "Subhana Rabbiyal A\'la" 3 times.',
                ur: 'سجدہ کریں جس میں آپ کی پیشانی، ناک، دونوں ہتھیلیاں، گھٹنے اور پاؤں کی انگلیاں زمین سے چھو رہی ہوں۔ 3 بار "سبحان ربی الاعلٰی" پڑھیں۔',
                ar: 'اسجد جاعلاً جبهتك وأنفك وكفيك وركبتيك وأصابع قدميك تلامس الأرض. قل "سُبْحَانَ رَبِّيَ الْأَعْلَى" ٣ مرات.'
            },
            arabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَى',
            icon: 'download'
        },
        {
            id: 'tashahhud',
            title: { en: '6. Tashahhud & Salam', ur: '٦. تشہد اور سلام', ar: '٦. التشهد والسلام' },
            desc: {
                en: 'Sit and recite the Tashahhud, Durood-e-Ibrahim, and a Dua. End the prayer by turning your face to the right and left, saying "As-salamu alaykum wa Rahmatullah".',
                ur: 'بیٹھ کر التحیات، درود ابراہیم اور دعا پڑھیں۔ نماز کے اختتام کے لیے دائیں اور بائیں طرف چہرہ پھیرتے ہوئے "السلام علیکم ورحمۃ اللہ" کہیں۔',
                ar: 'اجلس واقرأ التشهد، والصلاة الإبراهيمية، ثم اختم الصلاة بالالتفات يميناً ويساراً قائلاً "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ".'
            },
            arabic: 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ',
            icon: 'refresh-ccw'
        }
    ],
    stories: [
        {
            title: { en: 'The Cave Sleepers', ur: 'اصحابِ کہف کا قصہ', ar: 'أصحاب الكهف' },
            ref: 'Quran 18:13',
            content: {
                en: 'A group of righteous youth who stood for truth and were protected by Allah in a cave for 309 years.',
                ur: 'وہ باایمان نوجوان جو حق کی خاطر کھڑے ہوئے اور اللہ نے انہیں 309 سال تک غار میں اپنی حفاظت میں رکھا۔',
                ar: 'إنهم فتية آمنوا بربهم وزدناهم هدى، فآواهم الله في الكهف وحفظهم من كيد قومهم.'
            },
            icon: 'mountain'
        },
        {
            title: { en: 'The Victory of Badr', ur: 'غزوہِ بدر کی فتح', ar: 'غزوة بدر' },
            ref: 'Quran 3:123',
            content: {
                en: 'The first great battle of Islam where 313 Sahaba triumphed over 1000 with divine assistance.',
                ur: 'اسلام کا پہلا بڑا معرکہ جہاں 313 صحابہ کرام نے اللہ کی غیبی مدد سے 1000 کے لشکر پر فتح پائی۔',
                ar: 'ولقد نصركم الله ببدر وأنتم أذلة، نصر عظيم للمسلمين بتأييد من الله والملائكة.'
            },
            icon: 'shield'
        },
        {
            title: { en: 'Ghare Saur Refuge', ur: 'غارِ ثور کی پناہ', ar: 'غار ثور' },
            ref: 'Quran 9:40',
            content: {
                en: 'The Hijrah journey where Hazrat Abu Bakr (RA) comforted the Prophet (PBUH) saying: "Allah is with us."',
                ur: 'ہجرت کا وہ سفر جب حضرت ابوبکر صدیقؓ نے غار میں رسول اللہ ﷺ کو تسلی دی: "اللہ ہمارے ساتھ ہے۔"',
                ar: 'إذ يقول لصاحبه لا تحزن إن الله معنا، قصة الصديق مع خير البرية في رحلة الهجرة.'
            },
        }
    ],
    detailedNarrative: {
        title: { en: 'The Conquest of Makkah', ur: 'فتح مکہ - حق کی عظیم الشان فتح', ar: 'فتح مكة المكرمة' },
        date: { en: '8th Year of Hijrah', ur: '8 ہجری', ar: 'العام الثامن للهجرة' },
        content: {
            en: 'The Conquest of Makkah is one of the most defining moments in Islamic history. Prophet Muhammad (PBUH) and an army of 10,000 companions marched into Makkah not as conquerors seeking revenge, but as humble servants of Allah.\n\nDespite facing years of brutal persecution, exile, and wars waged by the Quraysh, the Prophet (PBUH) offered an unprecedented declaration of general amnesty: "No blame will there be upon you today. Go, for you are free."\n\nThe Kaaba was cleansed of its 360 idols, restoring the pure monotheism of Prophet Ibrahim (AS). This bloodless victory remains a timeless testament to Islamic morality, mercy, and the ultimate triumph of truth.',
            ur: 'فتح مکہ اسلامی تاریخ کے سب سے فیصلہ کن لمحات میں سے ایک ہے۔ نبی کریم ﷺ اور 10,000 صحابہ کا لشکر مکہ میں انتقام لینے والے فاتحین کی حیثیت سے نہیں، بلکہ اللہ کے عاجز بندوں کے طور پر داخل ہوا۔\n\nقریش کی جانب سے برسوں کے ظالمانہ ظلم و ستم، جلاوطنی اور جنگوں کا سامنا کرنے کے باوجود، رسول اللہ ﷺ نے عام معافی کا وہ بے مثال اعلان کیا: "آج تم پر کوئی ملامت نہیں، جاؤ تم سب آزاد ہو۔"\n\nخانہ کعبہ کو 360 بتوں سے پاک کیا گیا، اور حضرت ابراہیم (ع) کی خالص توحید کو بحال کیا گیا۔ یہ بغیر خون بہائے والی فتح اسلامی اخلاقیات، رحمت، اور حق کی حتمی فتح کی ایک لازوال گواہی ہے۔',
            ar: 'يُعد فتح مكة من أهم اللحظات الفاصلة في التاريخ الإسلامي. دخل النبي محمد (صلى الله عليه وسلم) وجيش قوامه ١٠ آلاف صحابي إلى مكة، ليس كغزاة منتقمين، بل كعباد لله متواضعين.\n\nعلى الرغم من سنوات الاضطهاد القاسي والنفي والحروب التي شنتها قريش، أصدر النبي (صلى الله عليه وسلم) عفواً عاماً لم يسبق له مثيل قائلاً: "لا تثريب عليكم اليوم، اذهبوا فأنتم الطلقاء".\n\nتم تطهير الكعبة من ٣٦٠ صنماً، واستعادة توحيد النبي إبراهيم (عليه السلام) النقي. يظل هذا الانتصار السلمي شهادة خالدة على الأخلاق الإسلامية، والرحمة، والانتصار النهائي للحق.'
        },
        readTime: { en: '3 Min Read', ur: '3 منٹ پڑھنے کا وقت', ar: 'قراءة ٣ دقائق' }
    },
    translationsUI: {
        en: {
            'nav-trackers': 'Trackers',
            'nav-quran': 'Audio Quran',
            'nav-dua': 'Dua Library',
            'nav-community': 'JOIN COMMUNITY',
            'hero-bismillah': 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ',
            'hero-title': 'Elevate Your <br> Spiritual State',
            'hero-desc': 'A masterfully crafted sanctuary for the modern believer. Merging timeless tradition with avant-garde design.',
            'hero-start': 'BEGIN JOURNEY',
            'hero-explore': 'EXPLORE QURAN',
            'prayer-title': 'Prayer Tracker',
            'prayer-next': 'NEXT',
            'prayer-azan': 'Azan at',
            'prayer-perf': 'Performed',
            'prayer-pend': 'Pending',
            'stats-streak': 'Prayer Streak',
            'stats-reads': 'Quran Reads',
            'stats-goal': 'Ramadan Goal',
            'exclusive-access': 'Exclusive Access',
            'calendar-title': 'Sacred Dates',
            'calendar-month': 'CURRENT MONTH',
            'quran-select': 'Select Holy Chapter',
            'trans-select': 'Select Translation',
            'reciter-select': 'Select Reciter (Qari)',
            'grammar-title': 'Grammar Analysis',
            'grammar-subtitle': 'Deep Linguistic Insights',
            'grammar-desc': 'Unlock the secrets of Classical Arabic. Analyze any word by root, tense, and grammatical state (I\'rab).',
            'grammar-btn-analyze': 'ANALYZE',
            'grammar-root': 'WORD ROOT',
            'grammar-irab': 'I\'RAB / STATE',
            'grammar-meaning': 'MEANING & ANALYSIS',
            'grammar-placeholder': 'Enter a word above to begin linguistic analysis.',
            'grammar-not-found': 'Word details not in offline database. Analyzing structure...',
            'reward-streak': 'ACTIVE STREAK',
            'reward-title': 'Emerald Trophy',
            'reward-desc': 'You have maintained consistency for 12 days. Your spiritual discipline is inspiring.',
            'reward-btn': 'VIEW REWARDS',
            'footer-res': 'Resources',
            'footer-elv': 'Elevate',
            'footer-copy': '© 2026 NOOR - High-End Spiritual Architecture. All Rights Reserved.',
            'footer-res-audio': 'Audio Archive',
            'footer-res-gram': 'Grammar School',
            'footer-res-dua': 'Dua Repository',
            'footer-elv-max': 'Noor Max',
            'footer-elv-don': 'Donations',
            'footer-elv-part': 'Partner Portal',
            'sidebar-sacred': 'Sacred Dates',
            'sidebar-streak': 'ACTIVE STREAK',
            'sidebar-trophy': 'Emerald Trophy',
            'sidebar-wisdom': 'Daily Remembrance',
            'prayer-names': { Fajr: 'Fajr', Dhuhr: 'Dhuhr', Asr: 'Asr', Maghrib: 'Maghrib', Isha: 'Isha' },
            'pack-btn': 'UPGRADE TO PRO',
            'pack-popular': 'MOST POPULAR',
            'pack-spirit-name': 'Noor Essence',
            'pack-spirit-desc': 'Deep spiritual tools for the dedicated seeker.',
            'pack-ramadan-name': 'Ramadan Elite',
            'pack-ramadan-desc': 'Command your fasting journey with precision.',
            'perk-adfree': 'Ad-free Sanctuary',
            'perk-tafsir': 'Interactive Tafsir',
            'perk-grammar': 'Advanced Linguistics',
            'perk-recipes': 'Nutritional Guidance',
            'perk-tracker': 'Elite Fasting Tracker',
            'perk-rewards': 'Limited Edition Awards',
            'stories-title': 'Sacred Insights',
            'stories-subtitle': 'Historical Narratives from the Quran & Sahaba',
            'nav-namaz': 'Namaz Guide',
            'namaz-title': 'Namaz Guide',
            'namaz-subtitle': 'Step by step process of performing Salah'
        },
        ur: {
            'nav-trackers': 'ٹریکرز',
            'nav-quran': 'آڈیو قرآن',
            'nav-dua': 'دعا لائبریری',
            'nav-community': 'کمیونٹی میں شامل ہوں',
            'hero-bismillah': 'بِسْمِ اللہِ الرَّحْمٰنِ الرَّحِیْمِ',
            'hero-title': 'اپنی روحانی <br> حالت کو بلند کریں',
            'hero-desc': 'جدید مومن کے لیے ایک مہارت سے تیار کردہ پناہ گاہ۔ لازوال روایت کو جدید ڈیزائن کے ساتھ ملانا۔',
            'hero-start': 'سفر شروع کریں',
            'hero-explore': 'قرآن تلاش کریں',
            'prayer-title': 'نماز ٹریکر',
            'prayer-next': 'اگلی',
            'prayer-azan': 'اذان',
            'prayer-perf': 'اداء کی',
            'prayer-pend': 'باقی ہے',
            'stats-streak': 'نماز کا تسلسل',
            'stats-reads': 'قرآن خوانی',
            'stats-goal': 'رمضان کا ہدف',
            'exclusive-access': 'خصوصی رسائی',
            'calendar-title': 'مقدس تواریخ',
            'calendar-month': 'موجودہ مہینہ',
            'quran-select': 'سورہ منتخب کریں',
            'trans-select': 'ترجمہ منتخب کریں',
            'reciter-select': 'قاری منتخب کریں',
            'grammar-title': 'قواعد کا تجزیہ',
            'grammar-subtitle': 'لسانی بصیرت',
            'grammar-desc': 'قدیم عربی کے رازوں کو کھولیں۔ کسی بھی لفظ کا مادہ، زمانہ اور نحوی حالت (اعراب) کے مطابق تجزیہ کریں۔',
            'grammar-btn-analyze': 'تجزیہ کریں',
            'grammar-root': 'لفظ کا مادہ',
            'grammar-irab': 'اعراب / حالت',
            'grammar-meaning': 'معنی اور تجزیہ',
            'grammar-placeholder': 'لسانی تجزیہ شروع کرنے کے لیے اوپر ایک لفظ درج کریں۔',
            'grammar-not-found': 'لفظ ڈیٹا بیس میں نہیں ملا۔ ساخت کا تجزیہ کیا جا رہا ہے...',
            'reward-streak': 'فعال تسلسل',
            'reward-title': 'ایمرالڈ ٹرافی',
            'reward-desc': 'آپ نے 12 دنوں سے مستقل مزاجی برقرار رکھی ہے۔ آپ کا روحانی ڈسپلن متاثر کن ہے۔',
            'reward-btn': 'انعامات دیکھیں',
            'footer-res': 'وسائل',
            'footer-elv': 'بلندی',
            'footer-copy': '© 2026 نور - اعلیٰ روحانی فن تعمیر۔ تمام حقوق محفوظ ہیں۔',
            'footer-res-audio': 'آڈیو آرکائیو',
            'footer-res-gram': 'گرامر سکول',
            'footer-res-dua': 'دعا کی لسٹ',
            'footer-elv-max': 'نور میکس',
            'footer-elv-don': 'عطیات',
            'footer-elv-part': 'پارٹنر پورٹل',
            'sidebar-sacred': 'مقدس تواریخ',
            'sidebar-streak': 'فعال تسلسل',
            'sidebar-trophy': 'ایمرالڈ ٹرافی',
            'sidebar-wisdom': 'روزانہ کی یاد',
            'prayer-names': { Fajr: 'فجر', Dhuhr: 'ظہر', Asr: 'عصر', Maghrib: 'مغرب', Isha: 'عشاء' },
            'pack-btn': 'پرو اکاؤنٹ حاصل کریں',
            'pack-popular': 'سب سے مقبول',
            'pack-spirit-name': 'نورِ خاص',
            'pack-spirit-desc': 'سچے متلاشی کے لیے گہرے روحانی اوزار۔',
            'pack-ramadan-name': 'رمضان ایلیٹ',
            'pack-ramadan-desc': 'اپنے روزوں کے سفر کو کمال کے ساتھ منظم کریں۔',
            'perk-adfree': 'اشتہارات سے پاک',
            'perk-tafsir': 'انٹرایکٹو تفسیر',
            'perk-grammar': 'جدید لسانی تجزیہ',
            'perk-recipes': 'غذائی رہنمائی',
            'perk-tracker': 'خصوصی فاسٹنگ ٹریکر',
            'perk-rewards': 'اعلیٰ درجے کے انعامات',
            'stories-title': 'مقدس بصیرتیں',
            'stories-subtitle': 'قرآن اور صحابہ کرام کے تاریخی واقعات',
            'nav-namaz': 'طریقہ نماز',
            'namaz-title': 'طریقہ نماز',
            'namaz-subtitle': 'نماز ادا کرنے کا مرحلہ وار طریقہ'
        },
        ar: {
            'nav-trackers': 'المسارات',
            'nav-quran': 'القرآن الصوتي',
            'nav-dua': 'مكتبة الأدعية',
            'nav-community': 'انضم للمجتمع',
            'hero-bismillah': 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ',
            'hero-title': 'ارفع حالتك <br> الروحية',
            'hero-desc': 'ملاذ تم تصميمه ببراعة للمؤمن الحديث. دمج التقاليد الخالدة مع التصميم المتطور.',
            'hero-start': 'ابدأ الرحلة',
            'hero-explore': 'استكشف القرآن',
            'prayer-title': 'تعقب الصلاة',
            'prayer-next': 'التالي',
            'prayer-azan': 'الأذان في',
            'prayer-perf': 'تمت الصلاة',
            'prayer-pend': 'قيد الانتظار',
            'stats-streak': 'سلسلة الصلاة',
            'stats-reads': 'قراءات القرآن',
            'stats-goal': 'هدف رمضان',
            'exclusive-access': 'وصول حصري',
            'calendar-title': 'التواريخ المقدسة',
            'calendar-month': 'الشهر الحالي',
            'quran-select': 'اختر السورة',
            'trans-select': 'اختر الترجمة',
            'reciter-select': 'اختر القارئ',
            'grammar-title': 'التحليل النحوي',
            'grammar-subtitle': 'رؤى لغوية عميقة',
            'grammar-desc': 'افتح أسرار اللغة العربية الفصحى. تحليل أي كلمة حسب الجذر والزمن والحالة النحوية (الإعراب).',
            'grammar-btn-analyze': 'تحليل',
            'grammar-root': 'جذر الكلمة',
            'grammar-irab': 'الإعراب / الحالة',
            'grammar-meaning': 'المعنى والتحليل',
            'grammar-placeholder': 'أدخل كلمة أعلاه لبدء التحليل اللغوي.',
            'grammar-not-found': 'تفاصيل الكلمة ليست في قاعدة البيانات. تحليل الهيكل...',
            'reward-streak': 'سلسلة نشطة',
            'reward-title': 'كأس الزمرد',
            'reward-desc': 'لقد حافظت على الاتساق لمدة 12 يومًا. انضباطك الروحي ملهم.',
            'reward-btn': 'مشاهدة المكافآت',
            'footer-res': 'الموارد',
            'footer-elv': 'ارفع',
            'footer-copy': '© 2026 نور - العمارة الروحية الراقية. جميع الحقوق محفوظة.',
            'footer-res-audio': 'أرشيف الصوت',
            'footer-res-gram': 'مدرسة القواعد',
            'footer-res-dua': 'مستودع الأدعية',
            'footer-elv-max': 'نور ماكس',
            'footer-elv-don': 'تبرعات',
            'footer-elv-part': 'بوابة الشركاء',
            'sidebar-sacred': 'التواريخ المقدسة',
            'sidebar-streak': 'سلسلة نشطة',
            'sidebar-trophy': 'كأس الزمرد',
            'sidebar-wisdom': 'الذكر اليومي',
            'prayer-names': { Fajr: 'الفجر', Dhuhr: 'الظهر', Asr: 'العصر', Maghrib: 'المغرب', Isha: 'العشاء' },
            'pack-btn': 'ترقية إلى برو',
            'pack-popular': 'الأكثر شعبية',
            'pack-spirit-name': 'جوهر النور',
            'pack-spirit-desc': 'أدوات روحية عميقة للباحث المخلص.',
            'pack-ramadan-name': 'نخبة رمضان',
            'pack-ramadan-desc': 'تحكم في رحلة صيامك بدقة.',
            'perk-adfree': 'بيئة خالية من الإعلانات',
            'perk-tafsir': 'تفسير تفاعلي',
            'perk-grammar': 'أبحاث لغوية متقدمة',
            'perk-recipes': 'إرشاد غذائي',
            'perk-tracker': 'تتبع صيام النخبة',
            'perk-rewards': 'جوائز محدودة الإصدار',
            'stories-title': 'رؤى مقدسة',
            'stories-subtitle': 'قصص تاريخية من القرآن والصحابة',
            'nav-namaz': 'دليل الصلاة',
            'namaz-title': 'كيفية الصلاة',
            'namaz-subtitle': 'خطوات أداء الصلاة بالتفصيل'
        }
    }
};

// --- PRELOADER & REVEAL ---
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.style.opacity = '0';
        setTimeout(() => preloader.style.display = 'none', 1000);
        initReveal();
    }, 2000);
});

function initReveal() {
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    reveals.forEach(reveal => {
        reveal.style.opacity = '0';
        reveal.style.transform = 'translateY(40px)';
        reveal.style.transition = 'all 1s cubic-bezier(0.4, 0, 0.2, 1)';
        observer.observe(reveal);
    });
}

// Navbar Scroll
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 100) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// --- RENDERERS ---

function renderPrayers() {
    const container = document.getElementById('prayer-tracker');
    if (!container) return;
    container.innerHTML = '';

    const lang = state.currentLanguage;
    const dict = state.translationsUI[lang];

    container.style.display = 'flex';
    container.style.flexDirection = 'column';
    container.style.gap = '1rem';

    Object.entries(state.prayers).forEach(([name, data]) => {
        const completed = data.status;
        const div = document.createElement('div');
        div.className = `prayer-row ${completed ? 'completed' : ''}`;
        div.style.display = 'flex';
        div.style.justifyContent = 'space-between';
        div.style.alignItems = 'center';
        div.style.padding = '1.5rem 2rem';
        div.style.borderRadius = '1.5rem';
        div.style.background = completed ? 'var(--primary-light)' : '#f8fafc';
        div.style.border = completed ? '1px solid var(--primary)' : '1px solid #f1f5f9';
        div.style.cursor = 'pointer';
        div.style.transition = 'all 0.3s ease';

        const localizedName = dict['prayer-names'][name] || name;

        div.innerHTML = `
            <div style="display: flex; align-items: center; gap: 2rem;">
                <div class="check-circle" style="width: 40px; height: 40px; border-radius: 1rem; background: ${completed ? '#064e3b' : 'white'}; display: flex; align-items: center; justify-content: center; box-shadow: 0 5px 15px rgba(0,0,0,0.03);">
                    ${completed ? '<i data-lucide="check" style="color: white; width: 20px;"></i>' : ''}
                </div>
                <div>
                   <div style="font-weight: 800; text-transform: uppercase; font-size: 1rem; letter-spacing: 0.1em; color: var(--primary)">${localizedName}</div>
                   <div style="font-size: 0.85rem; color: #94a3b8; font-weight: 600;">${dict['prayer-azan']} ${data.time}</div>
                </div>
            </div>
            <div style="color: ${completed ? '#064e3b' : '#cbd5e1'}; font-weight: 800; font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.2em;">
                ${completed ? dict['prayer-perf'] : dict['prayer-pend']}
            </div>
        `;
        div.onclick = () => {
            state.prayers[name].status = !state.prayers[name].status;
            localStorage.setItem('prayers', JSON.stringify(state.prayers));
            renderPrayers();
        };
        container.appendChild(div);
    });
    lucide.createIcons();
    updateNextPrayer();
}

function updateNextPrayer() {
    const nextDisplay = document.getElementById('next-prayer-display');
    const dateDisplay = document.getElementById('prayer-date-display');
    if (!nextDisplay || !dateDisplay) return;

    const lang = state.currentLanguage;
    const dict = state.translationsUI[lang];
    const now = new Date();

    // Format Date
    const options = { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' };
    dateDisplay.innerHTML = now.toLocaleDateString(lang === 'en' ? 'en-US' : (lang === 'ur' ? 'ur-PK' : 'ar-SA'), options);

    // Calculate Next Prayer (Simple logic based on current state times)
    const prayerTimes = Object.entries(state.prayers).map(([name, data]) => {
        const [time, period] = data.time.split(' ');
        let [hours, minutes] = time.split(':').map(Number);
        if (period === 'PM' && hours !== 12) hours += 12;
        if (period === 'AM' && hours === 12) hours = 0;

        const prayerDate = new Date();
        prayerDate.setHours(hours, minutes, 0);
        return { name, date: prayerDate, timeStr: data.time };
    });

    // Find first prayer that is later than 'now'
    const next = prayerTimes.find(p => p.date > now) || prayerTimes[0];
    const localizedName = dict['prayer-names'][next.name] || next.name;
    nextDisplay.innerHTML = `${dict['prayer-next']}: ${localizedName} (${next.timeStr})`;
}

function renderCalendar() {
    const container = document.getElementById('hijri-calendar');
    if (!container) return;
    const dict = state.translationsUI[state.currentLanguage];
    container.innerHTML = `
        <div class="premium-card" style="padding: 3rem;">
            <div style="display: flex; align-items: center; gap: 1.5rem; margin-bottom: 3rem;">
                <i data-lucide="calendar" style="width: 32px; height: 32px; color: #064e3b;"></i>
                <h3 style="font-size: 2rem; margin: 0;">${dict['calendar-title']}</h3>
            </div>
            <div style="background: #064e3b; padding: 2.5rem; border-radius: 2rem; color: white; margin-bottom: 2.5rem; text-align: center; box-shadow: 0 20px 40px rgba(6,78,59,0.2);">
                <div style="font-weight: 300; opacity: 0.7; letter-spacing: 0.3em; margin-bottom: 0.5rem; font-size: 0.8rem;">${dict['calendar-month']}</div>
                <div style="font-size: 2rem; font-family: serif; color: #fbbf24;">Ramadan 1447</div>
            </div>
            <div style="display: flex; flex-direction: column; gap: 1.5rem;">
                ${state.hijriEvents.map(ev => `
                    <div style="display: flex; justify-content: space-between; align-items: center; padding-bottom: 1.5rem; border-bottom: 1px solid #f1f5f9;">
                        <div>
                            <div style="font-weight: 800; font-size: 1.1rem; color: #1e293b;">${ev.event}</div>
                            <div style="font-size: 0.7rem; color: #94a3b8; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; margin-top: 0.3rem;">${ev.type}</div>
                        </div>
                        <span style="color: #d97706; font-weight: 900; font-size: 1.1rem;">${ev.date}</span>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    lucide.createIcons();
}

function renderDuas() {
    const container = document.getElementById('dua-list');
    if (!container) return;
    const lang = state.currentLanguage;

    container.innerHTML = state.duas.map((dua, index) => `
        <div class="premium-card dua-card reveal" style="padding: 3.5rem; border-radius: 2.5rem; transition: all 0.5s ease; border-left: 5px solid transparent;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 2.5rem;">
                <div style="font-weight: 800; color: #d97706; font-size: 0.85rem; letter-spacing: 0.2em; text-transform: uppercase;">
                    ${dua.category[lang] || dua.category.en}
                </div>
                <button onclick="toggleDuaAudio(${dua.audioId}, ${index})" id="dua-btn-${index}" 
                        style="background: var(--primary); color: white; border: none; width: 50px; height: 50px; border-radius: 1.2rem; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.3s ease; box-shadow: 0 10px 20px rgba(6,78,59,0.15);">
                    <i data-lucide="play" id="dua-icon-${index}" style="width: 20px;"></i>
                </button>
            </div>
            <p class="arabic-text" style="font-size: 2.4rem; line-height: 1.8; margin-bottom: 2.5rem; text-align: center; color: var(--primary-dark);">${dua.arabic}</p>
            <p style="font-size: 1.25rem; color: #475569; line-height: 1.8; text-align: ${lang === 'en' ? 'left' : 'right'}; direction: ${lang === 'en' ? 'ltr' : 'rtl'}; font-weight: 400; opacity: 0.9;">
                ${dua.translation[lang] || dua.translation.en}
            </p>
        </div>
    `).join('');
    lucide.createIcons();

    // Update Sidebar Wisdom quote
    const wisdomQuote = document.getElementById('daily-ayah');
    if (wisdomQuote) {
        if (lang === 'ur') {
            wisdomQuote.innerHTML = '“بے شک مشکل کے ساتھ آسانی ہے۔”';
            wisdomQuote.parentElement.style.direction = 'rtl';
        } else if (lang === 'ar') {
            wisdomQuote.innerHTML = '“فَإِنَّ مَعَ الْعُسْرِ يُسْرًا”';
            wisdomQuote.parentElement.style.direction = 'rtl';
        } else {
            wisdomQuote.innerHTML = '“Verily, with hardship comes ease.”';
            wisdomQuote.parentElement.style.direction = 'ltr';
        }
    }
}

function renderStories() {
    const container = document.getElementById('stories-grid');
    if (!container) return;
    const lang = state.currentLanguage;

    container.innerHTML = state.stories.map((story, index) => `
        <div class="premium-card story-card reveal" style="padding: 3rem; background: white; border-radius: 2rem; transition: all 0.5s ease; border-bottom: 4px solid var(--primary);">
            <div style="display: flex; align-items: center; gap: 1.5rem; margin-bottom: 2rem;">
                <div style="width: 60px; height: 60px; background: var(--primary-light); border-radius: 1.5rem; display: flex; align-items: center; justify-content: center; color: var(--primary);">
                    <i data-lucide="${story.icon}" style="width: 28px;"></i>
                </div>
                <div>
                    <h4 style="font-size: 1.4rem; color: var(--primary-dark); font-family: 'Playfair Display', serif;">${story.title[lang] || story.title.en}</h4>
                    <span style="font-size: 0.8rem; font-weight: 800; color: var(--secondary); letter-spacing: 0.1em;">${story.ref}</span>
                </div>
            </div>
            <p style="font-size: 1.05rem; line-height: 1.8; color: #475569; font-weight: 400; font-family: ${lang === 'en' ? 'inherit' : 'unset'}">
                ${story.content[lang] || story.content.en}
            </p>
        </div>
    `).join('');
    lucide.createIcons();
}

function renderDetailedNarrative() {
    const container = document.getElementById('detailed-narrative');
    if (!container) return;
    const lang = state.currentLanguage;
    const narrative = state.detailedNarrative;

    // Formatting content to use paragraphs
    const paragraphs = (narrative.content[lang] || narrative.content.en).split('\n\n').map(p =>
        `<p style="font-size: 1.15rem; line-height: 2; margin-bottom: 1.5rem; color: #475569; text-align: ${lang === 'en' ? 'left' : 'right'}; direction: ${lang === 'en' ? 'ltr' : 'rtl'};">${p}</p>`
    ).join('');

    container.innerHTML = `
        <div class="premium-card reveal" style="padding: 4rem; background: linear-gradient(135deg, #ffffff 0%, #f1f5f9 100%); border-radius: 2rem; border-top: 5px solid #064e3b; box-shadow: 0 30px 60px rgba(0,0,0,0.05); position: relative; overflow: hidden;">
            <div style="position: absolute; top: 0; right: 0; opacity: 0.03; transform: scale(3) translate(10%, -10%); color: #064e3b; pointer-events: none;">
                <i data-lucide="book-open" style="width: 200px; height: 200px;"></i>
            </div>
            
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; flex-wrap: wrap; gap: 1rem; position: relative; z-index: 1;">
                <div style="display: flex; align-items: center; gap: 1rem; color: #d97706; font-weight: 800; font-size: 0.85rem; letter-spacing: 0.15em; text-transform: uppercase;">
                    <i data-lucide="book-open" style="width: 20px;"></i>
                    ${narrative.date[lang] || narrative.date.en}
                </div>
                <div style="background: rgba(6,78,59,0.05); padding: 0.5rem 1.5rem; border-radius: 2rem; color: #064e3b; font-size: 0.8rem; font-weight: 800;">
                    <i data-lucide="clock" style="width: 14px; display: inline; vertical-align: middle; margin-right: 0.5rem;"></i>
                    ${narrative.readTime[lang] || narrative.readTime.en}
                </div>
            </div>
            
            <h4 style="font-size: 2.8rem; color: #064e3b; font-family: 'Playfair Display', serif; font-weight: 900; margin-bottom: 2.5rem; line-height: 1.2; text-align: ${lang === 'en' ? 'left' : 'right'}; direction: ${lang === 'en' ? 'ltr' : 'rtl'}; position: relative; z-index: 1;">
                ${narrative.title[lang] || narrative.title.en}
            </h4>
            
            <div style="margin-top: 2rem; position: relative; z-index: 1;">
                ${paragraphs}
            </div>
        </div>
    `;
    lucide.createIcons();
}

function renderNamaz() {
    const container = document.getElementById('namaz-steps');
    if (!container) return;
    const lang = state.currentLanguage;

    container.innerHTML = state.namazSteps.map((step, index) => `
        <div class="premium-card reveal" style="padding: 2.5rem; border-radius: 2rem; border-left: 5px solid var(--primary); display: flex; gap: 2rem; align-items: flex-start; background: var(--white); transition: all 0.3s ease;">
            <div style="min-width: 60px; height: 60px; background: var(--primary-light); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: var(--primary); border: 2px solid rgba(6,78,59,0.1);">
                <i data-lucide="${step.icon}" style="width: 28px;"></i>
            </div>
            <div style="flex: 1;">
                <h4 style="font-size: 1.5rem; margin-bottom: 0.8rem; color: var(--primary-dark); font-family: 'Playfair Display', serif; font-weight: 700;">
                    ${step.title[lang] || step.title.en}
                </h4>
                <p style="font-size: 1.1rem; color: #475569; margin-bottom: 1.5rem; line-height: 1.8; text-align: ${lang === 'en' ? 'left' : 'right'}; direction: ${lang === 'en' ? 'ltr' : 'rtl'}; font-weight: 400;">
                    ${step.desc[lang] || step.desc.en}
                </p>
                <div class="arabic-text" style="background: rgba(6,78,59,0.03); padding: 1.5rem 2rem; border-radius: 1.5rem; margin: 0; font-size: 2.2rem; color: var(--primary); box-shadow: inset 0 2px 4px rgba(0,0,0,0.02); text-align: center;">
                    ${step.arabic}
                </div>
            </div>
        </div>
    `).join('');
    lucide.createIcons();
}

function renderPacks() {
    const container = document.getElementById('packs-grid');
    if (!container) return;
    const lang = state.currentLanguage;
    const dict = state.translationsUI[lang];

    const packs = [
        {
            id: 'essence',
            name: dict['pack-spirit-name'],
            desc: dict['pack-spirit-desc'],
            price: lang === 'en' ? '$29' : (lang === 'ur' ? 'روپے 4500' : '١١٠ ريال'),
            perks: [dict['perk-adfree'], dict['perk-tafsir'], dict['perk-grammar']],
            color: '#064e3b',
            accent: '#fbbf24',
            popular: false
        },
        {
            id: 'elite',
            name: dict['pack-ramadan-name'],
            desc: dict['pack-ramadan-desc'],
            price: lang === 'en' ? '$49' : (lang === 'ur' ? 'روپے 7500' : '١٨٥ ريال'),
            perks: [dict['perk-recipes'], dict['perk-tracker'], dict['perk-rewards']],
            color: '#1e293b',
            accent: '#fbbf24',
            popular: true
        }
    ];

    container.innerHTML = packs.map(p => `
        <div class="premium-card exclusive-pack-card" style="padding: 2.5rem; border: 1px solid rgba(0,0,0,0.05); position: relative; overflow: visible;">
            ${p.popular ? `<div class="popular-badge">${dict['pack-popular']}</div>` : ''}
            
            <div style="margin-bottom: 1.5rem;">
                <h4 style="font-size: 1.8rem; margin-bottom: 0.3rem; color: ${p.color}; font-family: 'Playfair Display', serif;">${p.name}</h4>
                <p style="opacity: 0.6; font-size: 0.85rem;">${p.desc}</p>
            </div>

            <div style="display: flex; align-items: baseline; gap: 0.5rem; margin-bottom: 2rem;">
                <span style="font-size: 3rem; font-weight: 900; color: ${p.color};">${p.price}</span>
                <span style="opacity: 0.4; font-weight: 700;">/ Lifetime</span>
            </div>

            <ul style="list-style: none; margin-bottom: 2.5rem; display: flex; flex-direction: column; gap: 1rem;">
                ${p.perks.map(perk => `
                    <li style="display: flex; align-items: center; gap: 1rem; font-weight: 500; font-size: 0.95rem; color: #475569;">
                        <div style="width: 20px; height: 20px; background: ${p.color}15; border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                            <i data-lucide="check" style="width: 12px; color: ${p.color};"></i>
                        </div>
                        ${perk}
                    </li>
                `).join('')}
            </ul>

            <button class="btn-primary glow-btn" style="width: 100%; border-radius: 4rem; padding: 1rem 1.5rem; background: ${p.color}; font-size: 0.9rem; letter-spacing: 0.1em; box-shadow: 0 10px 20px ${p.color}20;">
                ${dict['pack-btn']}
            </button>
        </div>
    `).join('');
    lucide.createIcons();
}

// --- QURAN LOGIC ---
async function initQuran() {
    const select = document.getElementById('surah-select');
    if (!select) return;
    const dict = state.translationsUI[state.currentLanguage];
    try {
        const response = await fetch('https://api.alquran.cloud/v1/surah');
        const data = await response.json();
        select.innerHTML = `<option value="">${dict['quran-select']}</option>` +
            data.data.map(s => `<option value="${s.number}">${s.number}. ${s.englishName} (${s.name})</option>`).join('');
        select.onchange = (e) => {
            state.selectedSurah = e.target.value;
            loadSurah(e.target.value);
        };
    } catch (err) {
        select.innerHTML = '<option>Unable to reach server</option>';
    }
}

async function loadSurah(num) {
    if (!num) return;
    const container = document.getElementById('quran-list');
    container.innerHTML = '<div style="text-align: center; padding: 6rem;"><div class="loader-circle" style="width: 60px; height: 60px; margin: 0 auto; border-top-color: #064e3b;"></div></div>';

    try {
        const [resAr, resTr] = await Promise.all([
            fetch(`https://api.alquran.cloud/v1/surah/${num}`),
            fetch(`https://api.alquran.cloud/v1/surah/${num}/${state.currentTranslation}`)
        ]);
        const dataAr = await resAr.json();
        const dataTr = await resTr.json();

        container.innerHTML = dataAr.data.ayahs.map((ayah, i) => `
            <div class="ayah-card" id="ayah-${ayah.number}">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2.5rem;">
                    <div style="font-weight: 900; font-size: 1.2rem; color: #064e3b; opacity: 0.3;">0${ayah.numberInSurah}</div>
                    <button onclick="toggleAudio(${ayah.number})" id="btn-${ayah.number}" style="background: #064e3b; border: none; width: 50px; height: 50px; border-radius: 1.5rem; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.3s ease;">
                        <i data-lucide="play" id="icon-${ayah.number}" style="color: white; width: 24px;"></i>
                    </button>
                </div>
                <p class="arabic-text">${ayah.text}</p>
                <p style="text-align: right; direction: rtl; font-size: 1.2rem; color: #64748b; line-height: 2;">${dataTr.data.ayahs[i].text}</p>
            </div>
        `).join('');
        lucide.createIcons();
    } catch (err) {
        container.innerHTML = '<div style="color: red; padding: 2rem; text-align: center;">Holy Script delivery failed. Please check network.</div>';
    }
}

function initTranslationSelector() {
    const selector = document.getElementById('translation-select');
    if (!selector) return;
    const dict = state.translationsUI[state.currentLanguage];
    selector.innerHTML = `<option value="">${dict['trans-select']}</option>` +
        state.translations.map(t => `<option value="${t.id}" ${t.id === state.currentTranslation ? 'selected' : ''}>${t.name}</option>`).join('');
    selector.onchange = (e) => {
        state.currentTranslation = e.target.value;
        if (state.selectedSurah) loadSurah(state.selectedSurah);
    };
}

function initReciterSelector() {
    const selector = document.getElementById('reciter-select');
    if (!selector) return;
    const dict = state.translationsUI[state.currentLanguage];
    selector.innerHTML = `<option value="">${dict['reciter-select']}</option>` +
        state.reciters.map(r => `<option value="${r.id}" ${r.id === state.currentReciter ? 'selected' : ''}>${r.name}</option>`).join('');
    selector.onchange = (e) => {
        state.currentReciter = e.target.value;
        // If an ayah is currently playing, restart it with the new reciter
        if (state.playingAyah) {
            const currentAyah = state.playingAyah;
            state.audio.pause();
            state.playingAyah = null;
            toggleAudio(currentAyah);
        }
    };
}

let isAudioLoading = false;

window.toggleAudio = function (number) {
    if (isAudioLoading) return;

    const icon = document.getElementById(`icon-${number}`);
    const card = document.getElementById(`ayah-${number}`);
    const btn = document.getElementById(`btn-${number}`);
    if (!icon || !card) return;

    if (state.playingAyah === number) {
        state.audio.pause();
        resetAudioState();
        return;
    }

    resetAudioState();
    isAudioLoading = true;

    // UI Loading state
    btn.style.opacity = '0.6';
    icon.style.animation = 'spin-slow 1s linear infinite';

    const reciter = state.currentReciter || 'ar.alafasy';
    state.audio.src = `https://cdn.islamic.network/quran/audio/128/${reciter}/${number}.mp3`;

    state.audio.play()
        .then(() => {
            isAudioLoading = false;
            state.playingAyah = number;
            btn.style.opacity = '1';
            icon.style.animation = 'none';
            icon.setAttribute('data-lucide', 'pause');
            card.classList.add('active');
            lucide.createIcons();
        })
        .catch(err => {
            isAudioLoading = false;
            btn.style.opacity = '1';
            icon.style.animation = 'none';
            console.error("Playback Error:", err);
            alert("This ayah audio is currently unavailable. Trying Alafasy...");
            state.currentReciter = 'ar.alafasy';
            resetAudioState();
        });
};

// Unified Audio Reset Logic
function resetAudioState() {
    isAudioLoading = false;
    if (state.playingAyah) {
        const icon = document.getElementById(`icon-${state.playingAyah}`);
        const card = document.getElementById(`ayah-${state.playingAyah}`);
        const btn = document.getElementById(`btn-${state.playingAyah}`);
        if (icon) {
            icon.setAttribute('data-lucide', 'play');
            icon.style.animation = 'none';
        }
        if (btn) btn.style.opacity = '1';
        if (card) card.classList.remove('active');
        state.playingAyah = null;
    }
    if (state.playingDua !== null) {
        const pIcon = document.getElementById(`dua-icon-${state.playingDua}`);
        const pBtn = document.getElementById(`dua-btn-${state.playingDua}`);
        if (pIcon) {
            pIcon.setAttribute('data-lucide', 'play');
            pIcon.style.animation = 'none';
        }
        if (pBtn) {
            pBtn.style.background = 'var(--primary)';
            pBtn.style.opacity = '1';
        }
        state.playingDua = null;
    }
    lucide.createIcons();
}

state.audio.addEventListener('pause', () => {
    // Only reset if it wasn't triggered by a new play request
    setTimeout(() => {
        if (state.audio.paused && !state.audio.src.includes('blob')) {
            // Optional: Handle specific pause logic
        }
    }, 100);
});

state.audio.addEventListener('ended', resetAudioState);

state.audio.addEventListener('error', () => {
    alert("Audio stream unavailable. Reverting to default...");
    state.currentReciter = 'ar.alafasy';
    resetAudioState();
});

// --- LANGUAGE LOGIC ---
window.setLanguage = function (lang) {
    state.currentLanguage = lang;
    localStorage.setItem('lang', lang);
    const dict = state.translationsUI[lang];
    if (!dict) return;

    // Sync Quran translation choice to match UI language if available
    const matchedTrans = state.translations.find(t => t.lang === lang);
    if (matchedTrans) {
        state.currentTranslation = matchedTrans.id;
    }

    // Update keys
    document.querySelectorAll('[data-key]').forEach(el => {
        const key = el.getAttribute('data-key');
        if (dict[key]) el.innerHTML = dict[key];
    });

    // Update active button
    document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(`lang-${lang}`).classList.add('active');

    // Update brand based on language with a smooth fade
    const brand = document.getElementById('brand-logo');
    const footerBrand = document.getElementById('footer-brand-logo');

    brand.style.opacity = '0';
    if (footerBrand) footerBrand.style.opacity = '0';

    setTimeout(() => {
        if (lang === 'en') {
            brand.innerHTML = 'NOOR';
            if (footerBrand) footerBrand.innerHTML = 'NOOR';
        } else {
            brand.innerHTML = 'نور';
            if (footerBrand) footerBrand.innerHTML = 'نور';
        }
        brand.style.opacity = '1';
        if (footerBrand) footerBrand.style.opacity = '1';
    }, 300);

    // Rerender lists to catch any text updates
    renderPrayers();
    renderCalendar();
    renderDuas();
    renderDetailedNarrative();
    renderStories();
    renderNamaz();
    renderPacks();
    initQuran();
    initTranslationSelector();
    initReciterSelector();

    // Set Global RTL/LTR
    document.body.dir = (lang === 'ur' || lang === 'ar') ? 'rtl' : 'ltr';
    document.body.className = (lang === 'ur' || lang === 'ar') ? 'rtl-mode' : '';

    // Refresh Surah if one is selected to update its translation
    if (state.selectedSurah) loadSurah(state.selectedSurah);
};

// Removed old listeners to use addEventListener instead


// --- DUA AUDIO LOGIC ---
window.toggleDuaAudio = function (audioId, index) {
    if (isAudioLoading) return;
    const icon = document.getElementById(`dua-icon-${index}`);
    const btn = document.getElementById(`dua-btn-${index}`);

    if (state.playingDua === index) {
        state.audio.pause();
        resetAudioState();
        return;
    }

    resetAudioState();
    isAudioLoading = true;
    btn.style.opacity = '0.6';
    icon.style.animation = 'spin-slow 1s linear infinite';

    const reciter = state.currentReciter || 'ar.alafasy';
    state.audio.src = `https://cdn.islamic.network/quran/audio/128/${reciter}/${audioId}.mp3`;

    state.audio.play()
        .then(() => {
            isAudioLoading = false;
            state.playingDua = index;
            btn.style.opacity = '1';
            icon.style.animation = 'none';
            icon.setAttribute('data-lucide', 'pause');
            btn.style.background = '#d97706';
            lucide.createIcons();
        })
        .catch(err => {
            isAudioLoading = false;
            btn.style.opacity = '1';
            icon.style.animation = 'none';
            console.error("Dua play failed:", err);
        });
};

// --- GRAMMAR ANALYSIS LOGIC ---
window.analyzeWord = function () {
    const input = document.getElementById('grammar-input').value.trim();
    const resultArea = document.getElementById('grammar-result');
    const placeholder = document.getElementById('grammar-placeholder');
    const lang = state.currentLanguage;

    if (!input) {
        placeholder.style.display = 'block';
        resultArea.style.display = 'none';
        return;
    }

    placeholder.style.display = 'none';
    resultArea.style.display = 'grid';

    // Normalize Arabic to ignore Harakat (Diacritics) for broader matching
    const normalizeArabic = str => str.replace(/[\u0617-\u061A\u064B-\u0652]/g, '');
    const normalizedInput = normalizeArabic(input);

    const mockDb = {
        'نور': { root: 'ن - و - ر', irab: { en: "Nominative (Raf')", ur: "حالتِ رفع", ar: "مرفوع بالضمة" }, en: "Noun. Meaning: Light, Radiance.", ur: "اسم۔ معنی: روشنی، چمک۔", ar: "اسم. المعنى: النور والضياء." },
        'كتب': { root: 'ك - ت - ب', irab: { en: "Past Tense (Madi)", ur: "فعلِ ماضی", ar: "فعل ماضٍ مبني على الفتح" }, en: "Verb, 3rd Person Male. Meaning: He wrote.", ur: "فعل، واحد مذکر غائب۔ معنی: اس نے لکھا۔", ar: "فعل. المعنى: سطر الكتاب." },
        'الحمد': { root: 'ح - م - د', irab: { en: "Subject / Nominative (Raf')", ur: "مبتدا / حالتِ رفع", ar: "مبتدأ مرفوع بالضمة" }, en: "Noun, Proper. Meaning: All Praise.", ur: "اسم، معرفہ۔ معنی: تمام تعریفیں۔", ar: "اسم. المعنى: الثناء والمدح." }
    };

    let details = mockDb[input] || mockDb[normalizedInput];

    if (!details) {
        details = {
            root: '?',
            irab: {
                en: "Analyzing State...",
                ur: "تجزیہ جاری...",
                ar: "تحت التحليل..."
            },
            en: "Word structure analyzed objectively. Root structure not found in offline dictionary.",
            ur: "لفظ کی ساخت کا معروضی تجزیہ کیا گیا۔ آف لائن ڈکشنری میں نہیں ملا۔",
            ar: "تم تحليل هيكل الكلمة بشكل موضوعي. الجذر غير موجود في القاموس غير المتصل بالإنترنت."
        };
    }

    document.getElementById('result-root').innerText = details.root;
    document.getElementById('result-irab').innerText = details.irab[lang] || details.irab.en;
    document.getElementById('result-meaning').innerText = details[lang] || details.en;
};

// Add Enter Key Support
window.addEventListener('DOMContentLoaded', () => {
    const inputField = document.getElementById('grammar-input');
    if (inputField) {
        inputField.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                window.analyzeWord();
            }
        });
    }
});

// Initial calls
function init() {
    renderPrayers();
    renderCalendar();
    renderDuas();
    renderDetailedNarrative();
    renderStories();
    renderNamaz();
    renderPacks();
    initQuran();
    initTranslationSelector();
    initReciterSelector();
    setLanguage(state.currentLanguage);
}

init();
