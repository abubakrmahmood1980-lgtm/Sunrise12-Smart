/* ==========================================================================
   INNOVATION 3: Visual Fact Engine (Reading & Listening — 16–20 Wzari Marks)
   - 4 Landmarks Side-by-Side Anti-Confusion Matrix
   - Complete Historical Timeline (1625 → 2050)
   - Interactive Azad's Week Calendar (Saturday → Thursday)
   - All 20 Characters Speech-Bubble Cards + "Who Said This?" Quick Quiz
   - Dr. Sally Dale Study Tips & 4Rs Interactive Sorter
   ========================================================================== */

window.SUNRISE_FACTS = {
  placesGallery: [
    { name: "Stonehenge (ستۆنهێنج)", unit: "Unit 3", img: "assets/book/place_stonehenge_hd.jpg", caption: "٤,٥٠٠ ساڵ • ٨٠ میل ڕۆژئاوای لەندەن • ٨٠ بەرد • تیرە ٣٠ مەتر • بەرزی ٧.٥ مەتر" },
    { name: "The Great Pyramid of Khufu", unit: "Unit 3", img: "assets/book/place_khufu_hd.jpg", caption: "٤,٦٠٠ ساڵ • قاهیرە • ٢٣٠×٢٣٠م • بەرزی ١٤٦م • ڕووبەر ٥٣,٠٠٠ م² • ٢.٥ ملیۆن بەرد" },
    { name: "Erbil Citadel (قەڵای هەولێر)", unit: "Unit 3", img: "assets/book/place_citadel_hd.jpg", caption: "٨,٠٠٠ ساڵ ژیانی بەردەوام • بەرزیی گرد ٣٠م • تیرە ٤٠٠م • ڕووبەر ١٠٢,٠٠٠ م² • ~٥٠٠ خانوو" },
    { name: "Statue of Liberty (پەیکەری ئازادی)", unit: "Unit 1 & 4", img: "assets/book/place_statue_hd.jpg", caption: "نیویۆرک • ئازاد و ستیلا نەچوونە ناوی لەبەر زۆریی گەشتیاران، بە Ferry لە تەنیشتی تێپەڕین!" },
    { name: "Empire State Building (ESB)", unit: "Unit 1 & 4", img: "assets/book/place_esb_night.jpg", caption: "کرایەوە ١٩٣١ • ١,٤٧٠ پێ • ١٠٢ قات • بینین ٨٠ میل • ئازاد و ستیلا ئێوارەی پێنجشەممە چوون" },
    { name: "Staten Island Ferry", unit: "Unit 4", img: "assets/book/place_ferry.jpg", caption: "پاشنیوەڕۆی پێنجشەممە • خێراتر و بێبەرامبەر (FREE) بوو بۆ بینینی پەیکەری ئازادی" },
    { name: "Central Park (سێنتڕاڵ پارک)", unit: "Unit 1 & 4", img: "assets/book/place_central_park.jpg", caption: "پاشنیوەڕۆی یەکشەممە • یەکەم شوێن بوو ئازاد سەردانی کرد لەسەر پێشنیاری خاتوو ڕێیلی" },
    { name: "Hydroponics (کشتوکاڵی بێ خاک)", unit: "Unit 5", img: "assets/book/place_hydroponics.jpg", caption: "گەشەی خێراتر و باشتر لە ناو شلەی دەوڵەمەند بە ئۆکسجین و نیوترات — تەنانەت لەسەر مەریخ!" },
    { name: "Rural Northern India (نیڵم ڕیدی)", unit: "Unit 5", img: "assets/book/place_india_farm.jpg", caption: "ئاوی ژێرزەوی لە ٢٠م بۆ ٢٠٠م دابەزیوە (١٠ هێندە قووڵتر) و بەرەو سوێربوون دەڕوات" },
    { name: "Namibia Grassland (جۆزیف نجوما)", unit: "Unit 5", img: "assets/book/place_namibia_land.jpg", caption: "زۆریی ئاژەڵ بەرگی گیای خواردووە ← زەوی گەرم و وشک دەبێت و دەبێتە بیابان" },
    { name: "Guatemala Market (ماریا ڕۆداس)", unit: "Unit 5", img: "assets/book/place_guatemala_market.jpg", caption: "خەرجیی خۆراک لە ٤٠٪ بووەتە >٥٠٪ • گۆشت کەمتر، سەوزە زیاتر • گەنمەشامی سەرەکییە" },
    { name: "Fibre Optics & Global Internet", unit: "Unit 6", img: "assets/book/place_fibre_optics.jpg", caption: "خێرایی تیشک • 1880 فۆتۆفۆن (Bell) • 1969 ئەپۆلۆ (NASA) • 1991 WWW (Tim Berners-Lee)" }
  ],

  landmarksMatrix: [
    {
      field: "تەمەن / کاتی بنیاتنان",
      stonehenge: "نزیکەی 4,500 ساڵ لەمەوبەر",
      khufu: "نزیکەی 4,600 ساڵ لەمەوبەر (کۆنترین و گەورەترین هەرەم)",
      citadel: "مرۆڤ بەبەردەوامی 8,000 ساڵ تێیدا ژیاوە (ڕێگای حەریر 1,500 ساڵ)",
      ny: "1625 نیو ئەمستردام (هۆڵەندی) • 1664 نیویۆرک (بەریتانی) • ESB ساڵی 1931 کرایەوە"
    },
    {
      field: "شوێن (Location)",
      stonehenge: "80 میل لە ڕۆژئاوای لەندەن (باشووری ئینگلتەرا)",
      khufu: "نزیک قاهیرە (پایتەختی میسر)",
      citadel: "ناوەڕاستی شاری هەولێر (کوردستان)",
      ny: "٥ ناوچە (Boroughs): Manhattan, Brooklyn, Queens, the Bronx, Staten Island"
    },
    {
      field: "شێوە و ڕەهەند (Shape & Dimensions)",
      stonehenge: "بازنەیی (Circular) • تیرە = 30 مەتر • 80 بەردی لاکێشەیی",
      khufu: "بنکەی چوارگۆشە (Square): 230 × 230 مەتر • لاکانی سێگۆشە (Triangular)",
      citadel: "گردەکەی نزیکەی تەواو بازنەییە • تیرە = 400 مەتر",
      ny: "مەنهاتن: 13 میل درێژ، کەمتر لە 2 میل پان • ESB: 102 قات"
    },
    {
      field: "بەرزی (Height)",
      stonehenge: "بەردەکان تا 7.5 مەتر بەرزن",
      khufu: "بەرزیی لاکانی 146 مەتر",
      citadel: "گردەکەی 30 مەتر لەسەروو شاری نوێوە بەرزە (بۆ چەندین میل دەبینرێت)",
      ny: "ESB بەرزییەکەی 1,470 پێیە (بەرزترین بوو بۆ زیاتر لە 40 ساڵ) • بینین: 80 میل!"
    },
    {
      field: "ڕووبەر / قەبارە / کێش",
      stonehenge: "کێشی هەر بەردێک: 20 تا 50 تەن (بە دوو کۆمەڵەی ناوەوە و دەرەوە)",
      khufu: "ڕووبەر: 53,000 م² • 2.5 ملیۆن بەرد × 2.5 تەن • قەبارە: 2.352 ملیۆن م³",
      citadel: "ڕووبەری گردەکە: 102,000 م² • قەبارە: ~3 ملیۆن م³ • ~500 خانوو و بینا",
      ny: "دانیشتوانی NY: زیاتر لە 8 ملیۆن • ESB ڕووبەر: 2.75 ملیۆن پێ² (1,000 کۆمپانیا، 21,000 کارمەند)"
    },
    {
      field: "بنیاتنەر و تایبەتمەندیی وزاری 🔥",
      stonehenge: "لەلایەن خەڵکێکی لەبیرکراوەوە (long-forgotten people) • فێستیڤاڵی کورتترین و درێژترین ڕۆژی ساڵ + mid-summer's day",
      khufu: "فیرعەون خۆفۆ (Khufu) • یەکێک لە حەوت سەرسوڕهێنەرەکەی جیهانی کۆن (Seven Wonders)",
      citadel: "دەستەی HCECR (کوردی، نەک بەشێک لە یونسکۆ!) + 13 ملیۆن دۆلاری یونسکۆ لە سەرەتای 2010 • زیانی ئاو لە ژێرەوە",
      ny: "هۆڵەندییەکان مەنهاتنیان کڕی بە $500 کەلوپەل • 1776 سەربەخۆیی ئەمریکا • 1830 سەنتەری بازرگانی • 1970s بەرزیی تاوان"
    }
  ],

  numberTraps: [
    { num: "30 m", meaning: "تیرەی ستۆنهێنج (Stonehenge diameter)  +  بەرزیی گردی قەڵای هەولێر (Citadel mound height)!" },
    { num: "80", meaning: "80 بەرد لە ستۆنهێنج  +  80 میل ڕۆژئاوای لەندەن  +  80 میل دووریی بینین لە سەرەوەی ESB!" },
    { num: "4,500 vs 4,600 vs 8,000", meaning: "4,500 ساڵ = Stonehenge  |  4,600 ساڵ = Pyramid of Khufu  |  8,000 ساڵ = ژیانی بەردەوام لە Erbil Citadel!" },
    { num: "2.5 million", meaning: "2.5 ملیۆن بەرد لە هەرەمی خۆفۆ  +  2.5 ملیۆن کەس کە لە 1930s ئۆکلاهۆمایان بەجێهێشت (Dust Bowl)!" },
    { num: "53,000 vs 102,000 m²", meaning: "53,000 م² = ڕووبەری خۆفۆ  |  102,000 م² = ڕووبەری گردی قەڵای هەولێر!" },
    { num: "1875 / 1880 / 1969 / 1991 / 1999 / 2000", meaning: "1875 تەلەفۆن (Bell) | 1880 فۆتۆفۆن/فایبەر (Bell) | 1969 ئەپۆلۆ لەسەر مانگ (NASA) | 1991 یەکەم وێبسایت و WWW (Tim Berners-Lee) | 1999 کردنەوەی SchoolNet (دوای ١٠ ساڵ کار، 5,000 سایت، 2M قوتابی لە 34 وڵات) | دوای 2000 جیهانیبوونی ئینتەرنێت!" }
  ],

  azadCalendar: [
    {
      day: "شەممە",
      enDay: "Saturday Evening",
      img: "assets/book/char_azad.jpg",
      events: ["ئازاد قادر لە فڕۆکەخانەی JFK گەیشتە نیویۆرک (ئازاد قوتابیی زانکۆی ئەمریکییە لە سلێمانی و نوێنەری خوێندکارانی زانکۆکانی کوردستانە)."],
      trap: "کۆنفرانسەکە ڕۆژی شەممە دەست پێ ناکات؛ یەکەم ڕۆژ دووشەممەیە!"
    },
    {
      day: "یەکشەممە",
      enDay: "Sunday Afternoon",
      img: "assets/book/place_central_park.jpg",
      events: [
        "١) ئازاد بە سکایپ (سەر کۆمپیوتەر!) پەیوەندی بە مامۆستا کەیت ڕێیلییەوە کرد.",
        "٢) خاتوو ڕێیلی پەیوەندی بە ئامۆزاکەیەوە کرد (ستیلا فارانت).",
        "٣) ئازاد پەیوەندی بە ستیلاوە کرد (ستیلا یەکشەممە و دووشەممە و سێشەممە سەرقاڵ بوو).",
        "٤) ئازاد سەردانی Central Park ی کرد (لەسەر پێشنیاری مامۆستا ڕێیلی)."
      ],
      trap: "ئازاد بە مۆبایل پەیوەندی بە ڕێیلییەوە نەکرد (Skype بوو!) و ڕێیلی ئیمەیڵی بۆ ستیلا نەنارد (پەیوەندیی تەلەفۆنی بوو!)."
    },
    {
      day: "دووشەممە",
      enDay: "Monday (9:30 a.m. & Evening)",
      img: "assets/book/char_rosa.jpg",
      events: [
        "٩:٣٠ی بەیانی: ١٥یەم کۆنفراسی لاوانی جیهان (Action for a Better World) بە وتاری پارێزگاری نیویۆرک (Mayor of New York) کرایەوە.",
        "ئێوارەی دووشەممە: ستیلا پەیوەندی بە ئازادەوە کرد و ڕێککەوتن پێنجشەممە یەکتر ببینن."
      ],
      trap: "پەیامنێری تەلەفزیۆن ڕۆزا گۆمێز هەواڵی کردنەوەکەی لە هۆڵی سەرەکی گواستەوە (٢,٠٠٠+ گەنج لە ١٧٦ وڵات)."
    },
    {
      day: "سێشەممە",
      enDay: "Tuesday (2:00 p.m.)",
      img: "assets/book/char_azad_talk.jpg",
      events: [
        "٢:٠٠ی پاشنیوەڕۆ: یەکەم سیمیناری ئازاد بە ناونیشانی «Building the New Kurdistan» (زۆر سەرکەوتوو بوو، جەماوەرەکە زۆر حەزیان لێی بوو).",
        "ئازاد ئیمەیڵێکی بۆ خاتوو ڕێیلی نارد و هەواڵی سیمیناری سبەینێ (چوارشەممە)ی پێ دا و وتی قەلەقە چونکە کاتی کەمە."
      ],
      trap: "ئازاد بۆچی ڕازی بوو بە سیمیناری دووەم؟ چونکە ڕێکخەران بەردەوام داوایان لێ دەکرد (the organizers kept asking)!"
    },
    {
      day: "چوارشەممە",
      enDay: "Wednesday (11:30 a.m.)",
      img: "assets/book/char_kate_skype.jpg",
      events: [
        "بەیانی: خاتوو ڕێیلی وەڵامی ئیمەیڵەکەی ئازادی دایەوە: 'I hope it goes as well as yesterday’s presentation' (مەبەستی لە سیمیناری سێشەممە بوو: Building the New Kurdistan — پرسیاری وزاری ٢٠٢٥!).",
        "١١:٣٠ی بەیانی: دووەم گفتوگۆی ئازاد: «Oil and Water Resources in the Middle East».",
        "تێبینی: یەکەم پێشنیاری ئازاد بۆ ستیلا چوارشەممە کاتژمێر ٣ی پاشنیوەڕۆ بوو، بەڵام ستیلا کاتژمێر ٤ موحازەرەی زیادەی زانکۆی هەبوو!"
      ],
      trap: "تەڵەی زێڕینی ٢٠٢٥: کەیت چوارشەممە ئیمەیڵ دەنێرێت ← کەواتە yesterday's presentation = هی سێشەممە = Building the New Kurdistan!"
    },
    {
      day: "پێنجشەممە",
      enDay: "Thursday (Afternoon & Evening)",
      img: "assets/book/char_azad_stella.jpg",
      events: [
        "پاشنیوەڕۆ: ئازاد و ستیلا نەچوونە پەیکەری ئازادی (لەبەر قەرەباڵغیی گەشتیاران)، لەجیاتی ئەوە بە Staten Island Ferry تێپەڕین (خێراتر و بەخۆڕایی!).",
        "ئێوارە (کە تاریک داهات): چوونە سەر Empire State Building بۆ بینینی گڵۆپ و ڕووناکییەکانی شاری نیویۆرک.",
        "ستیلا ئیمەیڵێکی بۆ کەیت نارد و باسی پیاسەکەی کرد."
      ],
      trap: "ئازاد و ستیلا پێکەوە چوونە ESB و Staten Island Ferry — نەک Statue of Liberty!"
    }
  ],

  characters: [
    // Team 1: New York & Kurdistan
    { name: "Azad Qadir", img: "assets/book/char_azad.jpg", team: "ny", teamLabel: "تیمی نیویۆرک", role: "قوتابی لە زانکۆی ئەمریکی لە سلێمانی (نوێنەری خوێندکارانی کوردستان)", quote: "I’ve been having a fantastic time, starting with Central Park on Sunday afternoon.", fact: "دوو سیمینار: سێشەممە Building the New Kurdistan • چوارشەممە Oil and Water Resources." },
    { name: "Ms. Kate Reilly", img: "assets/book/char_kate.jpg", team: "ny", teamLabel: "تیمی نیویۆرک", role: "مامۆستای ئینگلیزیی ئازاد", quote: "You don’t want to miss the chance to see New York, do you?", fact: "پێشنیاری Central Park و پەیوەندی بە ئامۆزاکەی (ستیلا)ی بۆ ئازاد کرد." },
    { name: "Stella Farrant", img: "assets/book/char_stella.jpg", team: "ny", teamLabel: "تیمی نیویۆرک", role: "ئامۆزای کەیت، قوتابییە و لە نیویۆرک دەژی", quote: "We took the Staten Island Ferry and had a great view as we sailed past.", fact: "پێنجشەممە ئازادی بردە Staten Island Ferry و ESB؛ چوارشەممە کاتژمێر ٤ موحازەرەی هەبوو." },
    { name: "Rosa Gomez", img: "assets/book/char_rosa.jpg", team: "ny", teamLabel: "تیمی نیویۆرک", role: "پەیامنێری تەلەفزیۆن لە کۆنفرانسی مانهاتن", quote: "It’s said that we live in a global community.", fact: "باسی ١٥یەم کۆنفرانس و ٢,٠٠٠+ گەنجی ١٧٦ وڵات و Action for a Better World ی کرد (وزاری ٢٠٢٦!)." },
    { name: "Tara Atta & Emma Wood", img: "assets/book/char_tara_emma.jpg", team: "ny", teamLabel: "تیمی نیویۆرک", role: "تارا: قوتابی کورد • ئێما: قوتابی ئاڵوگۆڕپێکراو (exchange student)", quote: "It’s ancient treasure! A rich merchant must have buried it!", fact: "لە دۆڵێکی سەر ڕێگای ئاوریشم سندوقێکی ئاسنینی لاکێشەیی دراو و ئەڵقەیەکی زێڕی خڕیان دۆزییەوە." },

    // Team 2: Dale High School
    { name: "Dr. Sally Dale", img: "assets/book/char_sally.jpg", team: "school", teamLabel: "تیمی قوتابخانە", role: "پسپۆڕی پەروەردە (Education expert)", quote: "Don’t just ride the bus to school: ride and read! (Kill two birds with one stone)", fact: "باسی خۆڕێکخستن، دانانی ئامانج، wall planner، پێشینەدان (set priorities) و خەوی باشی شەوی پێش تاقیکردنەوە دەکات." },
    { name: "Layla Jaff", img: "assets/book/char_layla.jpg", team: "school", teamLabel: "تیمی قوتابخانە", role: "قوتابی پۆلی ١٢ لە ئامادەیی دەیڵ", quote: "I’m planning to revise all evening. Aren’t you doing the same?", fact: "زۆر قەلەقە (too anxious)، هەموو کتێبە زانستییەکانی لە جانتا قورسەکەیدایە." },
    { name: "Steve Hall", img: "assets/book/char_steve_hall.jpg", team: "school", teamLabel: "تیمی قوتابخانە", role: "هاوڕێ و دراوسێی لەیلا لە ئامادەیی دەیڵ", quote: "If you go on like this, you’ll burn out before our big exams next summer!", fact: "لە تاقیکردنەوەکانی پێشوو کەوتبوو، بێباکە (too relaxed)، دەچێت بۆ ڕاهێنانی تۆپی پێ." },

    // Team 3: Food Crisis (Unit 5)
    { name: "Sam Carter", img: "assets/book/place_hydroponics.jpg", team: "food", teamLabel: "تیمی خۆراک", role: "بەڕێوەبەری (Only One World) و نووسەری بابەتی قەیرانی خۆراک", quote: "The human population will probably rise by nearly a third by 2050.", fact: "دوو مەترسی (کەمبوونەوەی سەرچاوە + Oklahoma Dust Bowl) و دوو چارەسەر (GM + Hydroponics) دەخاتە ڕوو." },
    { name: "Neelam Reddy", img: "assets/book/char_neelam.jpg", team: "food", teamLabel: "تیمی خۆراک", role: "جووتیار لە گوندی باکووری هیندستان (rural northern India)", quote: "Because after the water turns salty, farming here will disappear.", fact: "ئاوی ژێرزەوی لە ٢٠م بۆ ٢٠٠م دابەزیوە (١٠ هێندە قووڵتر!) و خەریکە سوێر دەبێت." },
    { name: "Joseph Nujoma", img: "assets/book/char_joseph.jpg", team: "food", teamLabel: "تیمی خۆراک", role: "زانای خاک لە نامیبیا، باشووری ڕۆژئاوای ئەفریقا", quote: "When that happens, the rain will stop and this land will become desert.", fact: "کێشەکەی: زۆریی ئاژەڵ هەموو گیای خواردووە ← زەوییەکە دەبێتە بیابان." },
    { name: "Maria Rodas", img: "assets/book/char_maria.jpg", team: "food", teamLabel: "تیمی خۆراک", role: "ژنی ماڵەوە و دایک لە گواتیمالا، ئەمریکای ناوەڕاست", quote: "Corn is one basic thing we can’t live without.", fact: "خەرجی خۆراک لە ٤٠٪ بووەتە >٥٠٪؛ گۆشت کەمتر و سەوزە زیاتر دەکڕن (وزاری ٢٠٢٥!)." },

    // Team 4: Information Age & Inventors (Unit 6)
    { name: "Alexander Graham Bell", img: "assets/book/place_fibre_optics.jpg", team: "it", teamLabel: "تیمی زانیاری و IT", role: "داهێنەری تەلەفۆن (1875) و فۆتۆفۆن (1880)", quote: "His photophone introduced the use of basic fibre optics in 1880.", fact: "ناوبانگی بۆ تەلەفۆن (1875) و یەکەم بەکارهێنانی فایبەر ئۆپتیکی بنەڕەتی لە فۆتۆفۆن (1880)." },
    { name: "Tim Berners-Lee", img: "assets/book/place_internet_globe.jpg", team: "it", teamLabel: "تیمی زانیاری و IT", role: "زانای کۆمپیوتەری بەریتانی — داهێنەری World Wide Web لە 1991", quote: "Though billions of dollars are made through it, Berners-Lee gave it to the world for free.", fact: "بۆ ئەوەی زاناکان بە باشتر زانیاریی توێژینەوە هاوبەش بکەن، بەخۆڕایی بەخشییە جیهان." },
    { name: "Carla Green", img: "assets/book/char_carla.jpg", team: "it", teamLabel: "تیمی زانیاری و IT", role: "ڕاوێژکاری هێڵی یارمەتی (Help-desk adviser)", quote: "Used to work as a volunteer on a telephone helpline for young people with emotional problems.", fact: "یارمەتی کڕیاران دەدات لەسەر تەلەفۆن بۆ چارەسەرکردنی کێشەی کۆمپیوتەر." },
    { name: "Steve Wright", img: "assets/book/char_steve_wright.jpg", team: "it", teamLabel: "تیمی زانیاری و IT", role: "دیزاینەری وێبسایت (Website designer)", quote: "Decided website design was a career for him after a lot of thinking (like his brother).", fact: "ئەو و براکەی هەردووکیان دیزاینەری وێبسایتن." },
    { name: "Dave Ford", img: "assets/book/char_dave.jpg", team: "it", teamLabel: "تیمی زانیاری و IT", role: "تەکنیکاری پەیوەندییەکان (Telecommunications technician)", quote: "If there’s something wrong with your phone line, I’ll mend it.", fact: "کاری تەکنیکاریی پەیوەندییەکانە (تێکەڵی مەکە لەگەڵ Emma Lee!)." },
    { name: "Emma Lee", img: "assets/book/char_emma_lee.jpg", team: "it", teamLabel: "تیمی زانیاری و IT", role: "تەکنیکاری خزمەتگوزاریی کۆمپیوتەر (Computer service technician)", quote: "If the help-desk can’t help, then bring your computer to me.", fact: "تەڵەی ٢٠٢٦: خاوەنی ئەم وتەیە Emma Lee یە نەک Carla Green!" },
    { name: "Coral Rumble", img: "assets/book/char_new_frontiers.jpg", team: "it", teamLabel: "تیمی زانیاری و IT", role: "نووسەری هۆنراوەی (New Frontiers)", quote: "I am a techno traveller, I have the gear you need...", fact: "هۆنراوەکە ٤ کۆپلە و ٤ دێڕە، باسی گەشتکردن بە هەموو جیهاندا لە نووسینگەکەیەوە دەکات." },
    { name: "Pharaoh Khufu", img: "assets/book/place_khufu_hd.jpg", team: "it", teamLabel: "تیمی زانیاری و IT", role: "یەکێک لە فیرعەونە گەورەکانی میسر", quote: "Built the Great Pyramid of Khufu approximately 4,600 years ago.", fact: "تاکە هەرەمی سەرسوڕهێنەری ناو حەوت سەرسوڕهێنەرەکەی جیهانی کۆن کە تا ئێستا ماوە." }
  ],

  whoSaidQuiz: [
    { quote: "“It’s said that we live in a global community.”", answer: "Rosa Gomez", options: ["Rosa Gomez", "Stella Farrant", "Ms. Kate Reilly", "Carla Green"], year: "2026 خولی دووەم" },
    { quote: "“Corn is one basic thing we can’t live without.”", answer: "Maria Rodas", options: ["Neelam Reddy", "Maria Rodas", "Joseph Nujoma", "Sam Carter"], year: "2026 خولی دووەم" },
    { quote: "“If the help-desk can’t help, then bring your computer to me.”", answer: "Emma Lee", options: ["Carla Green", "Emma Lee", "Dave Ford", "Steve Wright"], year: "2026 خولی دووەم" },
    { quote: "“You don’t want to miss the chance to see New York, do you?”", answer: "Ms. Kate Reilly", options: ["Stella Farrant", "Ms. Kate Reilly", "Azad Qadir", "Rosa Gomez"], year: "2026 خولی دووەم" },
    { quote: "“We took the Staten Island Ferry and had a great view as we sailed past.”", answer: "Stella Farrant", options: ["Azad Qadir", "Stella Farrant", "Ms. Kate Reilly", "Emma Wood"], year: "وزاری" },
    { quote: "“Because after the water turns salty, farming here will disappear.”", answer: "Neelam Reddy", options: ["Joseph Nujoma", "Maria Rodas", "Neelam Reddy", "Sam Carter"], year: "2019–2020" },
    { quote: "“Don’t just ride the bus to school: ride and read!”", answer: "Dr. Sally Dale", options: ["Layla Jaff", "Steve Hall", "Dr. Sally Dale", "Ms. Kate Reilly"], year: "وزاری" },
    { quote: "“It’s ancient treasure! A rich merchant must have buried it!”", answer: "Tara Atta", options: ["Tara Atta", "Emma Wood", "Layla Jaff", "Rosa Gomez"], year: "Unit 3" }
  ],

  fourRsItems: [
    { text: "Turn the lights off when you leave a room", cat: "Reduce", ku: "کوژاندنەوەی گڵۆپەکان ← کەمکردنەوە (Reduce)" },
    { text: "Store rainwater to water garden flowers & vegetables", cat: "Reduce", ku: "بەکارهێنانی ئاوی باران بۆ باخچە ← کەمکردنەوە (Reduce)" },
    { text: "Put on another sweater at home in winter", cat: "Reduce", ku: "لەبەرکردنی بلووزێکی زیادە لە زستان ← کەمکردنەوە (Reduce)" },
    { text: "Replace buttons that are missing from clothes", cat: "Repair", ku: "دانانەوەی قۆپچەی جل ← چاککردنەوە (Repair)" },
    { text: "Add new pieces to mend old furniture / superglue broken cups", cat: "Repair", ku: "چاککردنەوەی کەلوپەلی کۆن و کوپی شکاو ← چاککردنەوە (Repair)" },
    { text: "Plant many new trees to mend damaged forests", cat: "Repair", ku: "چاندنی درەخت بۆ چاککردنەوەی زیانی دارستان ← چاککردنەوە (Repair)" },
    { text: "Keep old pots and cans to plant flowers and vegetables", cat: "Reuse", ku: "هەڵگرتنی قوتو و مەنجەڵی کۆن بۆ چاندنی گوڵ ← دووبارە بەکارهێنانەوە (Reuse)" },
    { text: "Use an old ladder and old bags for storing things", cat: "Reuse", ku: "پەیژە و کیسەی کۆن بۆ هەڵگرتنی شتومەک ← دووبارە بەکارهێنانەوە (Reuse)" },
    { text: "Give empty buildings new uses such as community centres", cat: "Reuse", ku: "بەکارهێنانی بینای چۆڵ وەک سەنتەری کۆمەڵگە ← دووبارە بەکارهێنانەوە (Reuse)" },
    { text: "Cut pieces from old clothes and turn them into a bed cover", cat: "Recycle", ku: "بڕینی جلی کۆن و کردنی بە بەرگی دۆشەک ← دووبارەسازی (Recycle)" },
    { text: "Save old glass jars and bottles to be turned into new ones", cat: "Recycle", ku: "گەڕاندنەوەی شوشە و بتڵ بۆ کارگە بۆ دروستکردنی نوێ ← دووبارەسازی (Recycle)" },
    { text: "Save very old school books to be turned into new paper", cat: "Recycle", ku: "کردنی کتێبی کۆن بە کاغەزی نوێ ← دووبارەسازی (Recycle)" }
  ],

  sallyDaleTips: [
    { tip: "Set clear goals & plan your route", ku: "ئامانجی ڕوون دابنێ و بە wall planner و work schedule ڕێگاکەت نەخشە بکێشە." },
    { tip: "Set priorities (do the most important things first)", ku: "کاری گرنگتر لەپێش کارەکانی ترەوە بکە و لیستێکی 'to do' دروست بکە و هەر کارێکت کرد خەتی بەسەردا بهێنە (tick off)." },
    { tip: "Be strong with time wasters", ku: "لەگەڵ کاتبەفیڕۆدەرەکان (وەک تەلەفزیۆن و سەرقاڵیی بێسوود) خۆڕاگر بە." },
    { tip: "Kill two birds with one stone: Ride and read!", ku: "دوو چۆلەکە بە بەردێک بکوژە: لە ناو پاسدا کات بەفیڕۆ مەدە و بخوێنەوە!" },
    { tip: "Take regular breaks & don't leave revision till the night before", ku: "پشووی ڕێکوپێک وەربگرە و هەموو پێداچوونەوە مەخەرە شەوی پێش تاقیکردنەوە." },
    { tip: "On the night before the exam: have a good night's sleep!", ku: "تەڵەی وزاری! شەوی پێش تاقیکردنەوە مەخوێنە تا بەیانی — تەنها خەوێکی باش بکە (good night's sleep)!" }
  ]
};
