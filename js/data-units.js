/* ==========================================================================
   INNOVATION 2: Unified Unit Worlds (Units 1, 2, 3, 5, 6)
   Merges SB12 + AB12 + Missing Audio Transcripts + Reference Section Wordlists
   + 2027 Wzari Exam-Relevance Syllabus Filter
   ========================================================================== */

window.SUNRISE_UNITS_META = {
  syllabusFilter: [
    { item: "Unit 1 – To New York (SB pp. 4–11, AB pp. 2–9)", status: "hot", label: "🔥 داواکراوی سەرەکی", note: "ڕێزمان، خوێندنەوەی نیویۆرک، دیالۆگی فڕۆکەخانە و سکایپ، وشەسازی و جووتەوشەکان." },
    { item: "Unit 2 – Getting Organized (SB pp. 12–19, AB pp. 10–17)", status: "hot", label: "🔥 داواکراوی سەرەکی", note: "ئامرازی کات، پرسیاری نەرێ، داهاتووی بەردەوام، too/enough، ئامۆژگارییەکانی د. سالی دەیڵ، لەیلا و ستیڤ." },
    { item: "Unit 3 – Saving the Past for the Future (SB pp. 20–27, AB pp. 18–25)", status: "hot", label: "🔥 داواکراوی سەرەکی", note: "بکەرنادیار، دڵنیابوون/لەوانەبوون، ستۆنهێنج، هەرەمی خۆفۆ، قەڵای هەولێر، تارا و ئێما، پێوانە و شێوەکان." },
    { item: "Unit 4 – Revision (SB pp. 28–31, AB pp. 26–29)", status: "trap", label: "⚡ زۆر گرنگ بۆ Listening/Emails!", note: "ڕۆزا گۆمێز (١٥یەم کۆنفراسی لاوانی جیهان) + ئیمەیڵەکانی ئازاد و کەیت و ستیلا + ڕاستییەکانی ESB — ساڵانە دێنەوە!" },
    { item: "Unit 5 – Feeding Nine Billion (SB pp. 32–39, AB pp. 30–37)", status: "hot", label: "🔥 داواکراوی سەرەکی", note: "کەرت و سەدی، مەرجەکان و unless/as long as، قەیرانی خۆراک (GM & Hydroponics)، نیڵم/جۆزیف/ماریا، 4Rs، پێشگری re-." },
    { item: "Unit 6 – Into the Information Age (SB pp. 40–47, AB pp. 38–45)", status: "hot", label: "🔥 داواکراوی سەرەکی", note: "نیمچەڕستەی پەیوەندی و مەبەست، فایبەر ئۆپتیک و ئینتەرنێت و SchoolNet، کارمەندانی IT، هۆنراوەی New Frontiers، هاوماناکان." },
    { item: "Treasure Island Episodes 1–7 (SB pp. 66–93)", status: "hot", label: "🔥 ١٤–١٦ نمرەی وزاری", note: "تەواوی ٧ ئەڵقەی یەکەم بە وردەکارییەوە داواکراون." },
    { item: "Reference Section (SB pp. 103–118)", status: "trap", label: "⚡ گەنجینەی شاراوە!", note: "فەرهەنگی کوردی، پێشگر/پاشگر، خشتەی دەنگەکان — پرسیاری ڕاستەوخۆی وزاری لێوە دێتەوە (وەک state = v/n، square = n/adj)." },
    { item: "Unit 7 & Unit 8 & Episode 8 (SB pp. 48–59, 94–102)", status: "skip", label: "🧊 لابراوە لە مەلزەمەی ٢٠٢٧", note: "لە پرۆگرامی کەمکراوەی ٢٠٢٧دا نین — ئاگاداربە لە هەندێک مەلزەمەدا پرسیاری کۆنیان لە ئەزموونە نموونەییەکاندا ماوەتەوە!" },
    { item: "Role Plays (SB pp. 60–65) & Essay Writing (AB)", status: "skip", label: "🧊 ٠ نمرە لە وزاری", note: "چونکە وزاری ١٠٠٪ هەڵبژاردنە، قسەکردن و داڕشتن نووسین بە هیچ شێوەیەک نایەنەوە." }
  ],

  posDetector: [
    { slot: "دوای مۆدێڵ و do و have to", trigger: "will / would / can / could / may / might / must / should / had better / ought to / have to / need to / do / does / did + [ ___ ]", pick: "چاوگ (Base Verb)", example: "He will help his father." },
    { slot: "پێش بۆشاییەکە Quantifier / Article / خاوەنداریەتی / Preposition", trigger: "(a, an, the) / (some, any, much, many, a lot of) / (my, your, his, Ahmad's) / (in, on, of, with) + [ ___ ] (بێ ناو لەدوایدا)", pick: "ناو (Noun)", example: "Your safety is important. / do some revision." },
    { slot: "لە دوای بۆشاییەکە ناو (Noun) هاتووە!", trigger: "a / the / my / [ ___ ] + NOUN (person, conference, card, story)", pick: "هاوەڵناو (Adjective)", example: "Shad is a different person. (نەک difference!)" },
    { slot: "دوای کۆمەڵەی be (بێ فرمان لە بژاردەکاندا)", trigger: "is / am / are / was / were + [ ___ ]  یان دوای Linking Verbs (seem, look, feel, become, sound, remain)", pick: "هاوەڵناو (Adjective) یان ناوی کەسی", example: "The students seem happy. / All children are safe." },
    { slot: "دوای کاری سەرەکیی بەهێز (Action Verb)", trigger: "talks / drives / works / writes / speaks (+ very/quite) + [ ___ ]", pick: "هاوەڵکار (Adverb: -ly)", example: "Aram talks very differently now." },
    { slot: "دوای کۆمەڵەی have (کاتێک فرمان لە بژاردەکاندا هەیە)", trigger: "have / has / had + [ ___ ]", pick: "شێوەی سێیەم (V3 / p.p.)", example: "Has Dara decided which job to take?" }
  ],

  units: [
    {
      num: 1,
      titleEn: "Unit 1: To New York",
      titleKu: "یونتی یەکەم: بەرەو نیویۆرک",
      examWeight: "١٦–٢٠ نمرە لە وزاری",
      grammarIds: ["g1", "g2", "g3", "g4", "g5", "g6"],
      visuals: [
        { img: "assets/book/char_azad.jpg", cap: "ئازاد قادر (زانکۆی ئەمریکی سلێمانی)" },
        { img: "assets/book/place_airport_items.jpg", cap: "کەلوپەلەکانی فڕۆکەخانە (Passport, Visa, Boarding Pass, Suitcase)" },
        { img: "assets/book/place_airport_checkin.jpg", cap: "پشکنینی پاسپۆرت و جانتا لە فڕۆکەخانە" },
        { img: "assets/book/char_kate_skype.jpg", cap: "خاتوو ڕێیلی و ستیلا لەسەر سکایپ" }
      ],
      missingAudio: [
        {
          track: "Track 2 (Airport Steps & Luggage) — لە SB دەقەکەی چاپ نەکراوە!",
          titleKu: "ڕێکارەکانی فڕۆکەخانە (٦ هەنگاوی سەرەکی)",
          lines: [
            { sp: "Step 1", en: "Check in your luggage and get your boarding pass (shows seat number, e.g. 23C).", ku: "جانتاکانت بدە بەشی پشکنین و کارتی سواربوون (boarding pass) وەربگرە." },
            { sp: "Step 2", en: "Show your passport and boarding pass at Passport Control.", ku: "پاسپۆرت و کارتی سواربوون نیشان بدە لە کۆنترۆڵی پاسپۆرت." },
            { sp: "Step 3", en: "Go through Security to the Departure Lounge.", ku: "بە بەشی ئاسایشدا تێپەڕە بۆ هۆڵی بەڕێکەوتن." },
            { sp: "Step 4", en: "Fill in a landing card before your plane lands.", ku: "کارتی نیشتنەوە پڕ بکەوە پێش ئەوەی فڕۆکەکەت بنیشێتەوە." },
            { sp: "Step 5", en: "Show your passport and hand in the landing card at Immigration in New York.", ku: "پاسپۆرت نیشان بدە و کارتی نیشتنەوە بدە بە بەشی کۆچ (Immigration) لە نیویۆرک." },
            { sp: "Step 6", en: "Pick up your luggage and go through Customs.", ku: "جانتاکانت هەڵبگرەوە و بە بەشی گومرگدا (Customs) بڕۆ." }
          ]
        },
        {
          track: "Track 3 & Unit 1 Phone Call — تەڵەی کاتی چاوپێکەوتن لەگەڵ ستیلا!",
          titleKu: "پەیوەندیی سکایپی ئازاد و خاتوو ڕێیلی + ڕێککەوتن لەگەڵ ستیلا فارانت",
          lines: [
            { sp: "Skype Call", en: "Azad called Ms. Kate Reilly on his computer via Skype (NOT mobile phone!). He arrived Saturday night.", ku: "ئازاد بە سکایپ (کۆمپیوتەر نەک مۆبایل!) پەیوەندی بە مامۆستا کەیت ڕێیلییەوە کرد. شەوی شەممە گەیشتبوو." },
            { sp: "Azad's 1st Suggestion", en: "Meet on Wednesday at 3:00 p.m. → Stella's problem: she had an extra university lecture at 4:00 p.m.", ku: "یەکەم پێشنیاری ئازاد: چوارشەممە کاتژمێر ٣ی پاشنیوەڕۆ ← کێشەی ستیلا: موحازەرەی زیادەی زانکۆی هەبوو کاتژمێر ٤!" },
            { sp: "Stella's Suggestion", en: "Meet on Wednesday morning → Azad's problem: he had his second presentation at 11:30 a.m.", ku: "پێشنیاری ستیلا: بەیانی چوارشەممە ← کێشەی ئازاد: دووەم سیمیناری هەبوو کاتژمێر ١١:٣٠." },
            { sp: "Final Agreement", en: "They finally met on Thursday afternoon (Staten Island Ferry) and Thursday evening (Empire State Building).", ku: "کۆتایی: پاشنیوەڕۆ و ئێوارەی پێنجشەممە یەکیان بینی (کەشتیی ستاتن ئایلەند + ئیمپایەر ستەیت بیڵدینگ)." }
          ]
        }
      ],
      wordFamilies: [
        { verb: "act", thing: "action / activity", person: "actor", adj: "active", ku: "کارکردن / چالاکی / ئەکتەر" },
        { verb: "live", thing: "life", person: "—", adj: "alive", ku: "ژیان کردن / ژیان" },
        { verb: "enter", thing: "entrance", person: "—", adj: "—", ku: "چوونەژوورەوە / دەروازە (تەڵە: entrance نەک enterance!)" },
        { verb: "build", thing: "building", person: "builder", adj: "—", ku: "دروستکردن / باڵەخانە / بیناساز" },
        { verb: "attract", thing: "attraction", person: "—", adj: "attractive", ku: "سەرنجڕاکێشان / شوێنی گەشتیاری" },
        { verb: "immigrate", thing: "immigration", person: "immigrant", adj: "—", ku: "کۆچکردن / کۆچبەر (بە -ant!)" },
        { verb: "visit", thing: "visit", person: "visitor", adj: "—", ku: "سەردان / سەردانکەر (بە -or!)" },
        { verb: "tour", thing: "tour / tourism", person: "tourist", adj: "—", ku: "گەشت / گەشتیار (بە -ist!)" },
        { verb: "—", thing: "art", person: "artist", adj: "artistic", ku: "هونەر / هونەرمەند (شازە: بە -ist!)" }
      ],
      confusingPairs: [
        { pair: "ask  vs  find out", rule: "ask = پرسیارکردن لە کەسێک | find out = زانیاری بەدەستهێنان و بۆدەرکەوتن (لە کەسێکەوە: found out a lot FROM him)." },
        { pair: "trip  vs  journey", rule: "trip = گەشتی کورت (short trip for a few days) | journey = گەشتی دوورودرێژ و سەخت (Marco Polo's long journey)." },
        { pair: "meeting  vs  conference", rule: "meeting = کۆبوونەوەی بچووک (ten-minute meeting) | conference = کۆنفرانسی گەورەی نێودەوڵەتی (thousands of people)." },
        { pair: "conversation  vs  discussion", rule: "conversation = گفتوگۆی کورت و ئاسایی (quick conversation about holiday) | discussion = گفتوگۆی فەرمی و قووڵ (proper discussion)." },
        { pair: "yesterday evening  vs  last night", rule: "yesterday evening = ئێوارەی دوێنێ (کاتژمێر 7:00 dinner) | last night = شەوی ڕابردوو (10:30 went to bed)." },
        { pair: "fact  vs  information", rule: "fact = ڕاستییەکی ژمارەیی دیاریکراو (ژمێردراوە: an amazing fact) | information = زانیاری گشتی (نەژمێردراوە: lots of useful information)." },
        { pair: "Reference Trap!", rule: "prefixes لە سەرەتا و suffixes لە کۆتایی وشە دادەنرێن | micro- = very small (microfinance) | opposite of possible = impossible، complete = incomplete | state = verb & noun (both) | in addition + TO | -ing بۆ شتی بێگیان (interesting documentary) و -ed بۆ هەستی مرۆڤ و پێش in/by (interested in / amazed by)." }
      ],
      collocations: ["air ticket", "boarding pass", "departure lounge", "passport control", "youth conference", "landing card", "police / security / customs officer"]
    },

    {
      num: 2,
      titleEn: "Unit 2: Getting Organized",
      titleKu: "یونتی دووەم: خۆڕێکخستن",
      examWeight: "١٤–١٨ نمرە لە وزاری",
      grammarIds: ["g7", "g8", "g9", "g10"],
      visuals: [
        { img: "assets/book/char_layla_steve.jpg", cap: "لەیلا جاف (قەلەق) و ستیڤ هۆڵ (بێباک) لە وێستگەی پاس" },
        { img: "assets/book/char_sally.jpg", cap: "د. سالی دەیڵ — پسپۆڕی پەروەردە و خۆڕێکخستن" },
        { img: "assets/book/place_study_desk.jpg", cap: "دواخستنی پێداچوونەوە بۆ شەوی پێش تاقیکردنەوە (هەڵەیە!)" }
      ],
      missingAudio: [
        {
          track: "Track 6 & Unit 2 Dialogue (Dale High School)",
          titleKu: "گفتوگۆی ئاکۆ و لین (٤ بەڵگەنامەی کات) + گفتوگۆی لەیلا جاف و ستیڤ هۆڵ",
          lines: [
            { sp: "4 Time Docs", en: "1) Calendar (بەروار و مانگ لەسەر دیوار)  2) Diary (یاداشتنامەی ڕۆژانە)  3) Timetable (خشتەی وانەکانی قوتابخانە)  4) Work schedule (خشتەی کار و پڕۆژە).", ku: "ئاگاداری تەڵەی diary (یاداشتنامە) لەگەڵ dairy (بەرهەمی شیرەمەنی) بە!" },
            { sp: "Layla Jaff", en: "Going to Dale High School bus stop carrying a heavy bag (all her science books) to revise all evening. She is TOO ANXIOUS and NOT RELAXED ENOUGH.", ku: "لەیلا جاف زۆر قەلەقە و جانتاکەی قورسە چونکە هەموو کتێبە زانستییەکانی دەباتەوە بۆ پێداچوونەوە." },
            { sp: "Steve Hall", en: "Going to football practice on the school sports field. He FAILED his last tests and is A BIT TOO RELAXED. He warns Layla: 'You're getting stressed out and you'll burn out before our big exams next summer!'", ku: "ستیڤ هۆڵ دەچێت بۆ تۆپی پێ، لە تاقیکردنەوەکانی پێشوودا کەوتبوو و زیاد لە پێویست بێباکە؛ بە لەیلا دەڵێت دەفەوتێیت (burn out) پێش تاقیکردنەوە گەورەکان!" }
          ]
        }
      ],
      wordFamilies: [
        { verb: "organize", thing: "organization", person: "organizer", adj: "organized", ku: "ڕێکخستن / ڕێکخراو / ڕێکخەر" },
        { verb: "develop", thing: "development", person: "developer", adj: "developed", ku: "پەرەپێدان / گەشەپێدان" },
        { verb: "decide", thing: "decision", person: "—", adj: "decisive", ku: "بڕیاردان / بڕیار" },
        { verb: "waste", thing: "waste", person: "waster (time waster)", adj: "wasteful", ku: "بەفیڕۆدان (هەم ناو و هەم فرمانە!)" },
        { verb: "revise", thing: "revision", person: "—", adj: "—", ku: "پێداچوونەوە" },
        { verb: "present", thing: "presentation", person: "presenter", adj: "—", ku: "پێشکەشکردن / پێشکەشکار (بە -er نەک -or!)" }
      ],
      confusingPairs: [
        { pair: "diary  vs  dairy", rule: "diary = دەفتەری یاداشت و بەروار | dairy = شیرەمەنی (تەڵەی زۆر دووبارەبوو لە وزاری!)." },
        { pair: "waste (n.)  vs  waste (v.)", rule: "It is a WASTE (noun) of time ... don't WASTE (verb) my time! (وزاری ٢٠٢١–٢٠٢٢)." },
        { pair: "Definitions (زۆر گرنگ!)", rule: "complete = to finish | priority = important thing done first | period = length of a school lesson | leaflet = free printed paper giving info | schedule = plan of activities/events | seminar = small group discussing a subject | semester = one of two 18-week school periods | achieve = succeed in doing something difficult | trouble = problems/worries | physics = study of heat, light & energy." }
      ],
      collocations: ["wall planner", "work schedule", "'to do' list", "time waster", "set priorities", "burn out", "stressed out", "hand in"]
    },

    {
      num: 3,
      titleEn: "Unit 3: Saving the Past for the Future (+ Unit 4 Emails)",
      titleKu: "یونتی سێیەم: پاراستنی ڕابردوو بۆ داهاتوو (+ ئیمەیڵەکانی یونت ٤)",
      examWeight: "١٨–٢٢ نمرە لە وزاری",
      grammarIds: ["g11", "g12", "g13"],
      visuals: [
        { img: "assets/book/char_tara_emma.jpg", cap: "تارا عەتا و ئێما وود گەنجینەی ئەشکەوتەکە دەدۆزنەوە" },
        { img: "assets/book/place_citadel_hd.jpg", cap: "قەڵای هەولێر (٨,٠٠٠ ساڵ ژیانی بەردەوام)" },
        { img: "assets/book/char_rosa.jpg", cap: "ڕۆزا گۆمێز — پەیامنێری ١٥یەم کۆنفرانسی لاوانی جیهان" },
        { img: "assets/book/char_azad_stella.jpg", cap: "ئازاد و ستیلا لە گەشتەکەی نیویۆرک" }
      ],
      missingAudio: [
        {
          track: "Unit 3 Dialogue (Tara Atta & Emma Wood) + Unit 4 Rosa Gomez & Emails",
          titleKu: "سەیرانی تارا عەتا و ئێما وود لە ئەشکەوتەکە + هەواڵەکەی ڕۆزا گۆمێز",
          lines: [
            { sp: "Tara & Emma", en: "Tara Atta (Kurdish student) took Emma Wood (exchange student) for a picnic in a quiet valley along the Silk Road. Inside a cave they found an old rectangular metal box full of coins and a circular gold ring.", ku: "تارا و ئێما (قوتابی ئاڵوگۆڕپێکراو) لە ئەشکەوتێکی سەر ڕێگای ئاوریشم سندوقێکی ئاسنینی لاکێشەیی پڕ لە دراو و ئەڵقەیەکی زێڕی خڕیان دۆزییەوە." },
            { sp: "Their Deduction", en: "Tara: 'A rich merchant must have buried it! There could have been an attack.' Emma: 'And he couldn't have lived through it because he didn't come back for his treasure!'", ku: "دەبێت بازرگانێکی دەوڵەمەند شاردبێتییەوە و لە هێرشێکدا ڕزگاری نەبووبێت چونکە نەگەڕایەوە بۆ گەنجینەکەی." },
            { sp: "Rosa Gomez (Unit 4)", en: "TV reporter at the 15th World Youth Conference in Manhattan: 'It's said that we live in a global community.' Over 2,000 young representatives from 176 countries! Title: Action for a Better World; opened by Mayor of NY at 9:30 a.m. Monday.", ku: "ڕۆزا گۆمێز (پەیامنێر): ١٥یەم کۆنفرانسی لاوانی جیهان، زیاتر لە ٢,٠٠٠ نوێنەری گەنج لە ١٧٦ وڵات، بە ناونیشانی Action for a Better World." },
            { sp: "Stella's Email", en: "Didn't visit Statue of Liberty (too many tourists) → took Staten Island Ferry (quicker & FREE!) → went up Empire State Building at dark to see city lights.", ku: "بەهۆی زۆریی گەشتیاران نەچوونە پەیکەری ئازادی؛ لەجیاتی ئەوە بە کەشتیی ستاتن ئایلەند (خێراتر و بێبەرامبەر!) چوون و شەو سەرکەوتنە سەر ESB." }
          ]
        }
      ],
      wordFamilies: [
        { verb: "weigh", thing: "weight", person: "—", adj: "—", ku: "کێشان / کێش (تەڵە: weigh فرمانە، weight ناوە!)" },
        { verb: "measure", thing: "measurement", person: "—", adj: "—", ku: "پێوان / پێوانە" },
        { verb: "—", thing: "depth / length / width / height", person: "—", adj: "deep / long / wide / high", ku: "قووڵی / درێژی / پانی / بەرزی (بەراوردی ناو و هاوەڵناو!)" },
        { verb: "—", thing: "circle / triangle / rectangle / square", person: "—", adj: "circular / triangular / rectangular / square", ku: "تەڵەی ٢٠٢٠: square هەم ناوە و هەم هاوەڵناوە!" },
        { verb: "construct / invent / locate / pollute", thing: "construction / invention / location / pollution", person: "inventor", adj: "—", ku: "بنیاتنان / داهێنان / شوێن / پیسبوون" },
        { verb: "conserve / explore", thing: "conservation / exploration", person: "explorer", adj: "—", ku: "پاراستن / گەڕان و دۆزینەوە" }
      ],
      confusingPairs: [
        { pair: "stop  vs  end", rule: "stop = وەستان لە کارێکدا لە ناوەڕاستدا (stopped speaking and turned around) | end = کۆتاییپێهێنان بە فەرمی (ended her talk by saying Thanks)." },
        { pair: "speech  vs  lecture", rule: "speech = وتاری سیاسی/گشتی (leader gave a great speech — ٢٠٢٥!) | lecture = وانەی زانکۆ (two-hour lecture at college / lecture notes)." },
        { pair: "nervous  vs  frightened", rule: "nervous = شڵەژاو و قەلەق (about exam / presentation) | frightened = ترساو لە مەترسییەک (when the lion ran towards me)." },
        { pair: "sight  vs  view", rule: "sight = دیمەنی دەستکرد و گەشتیاری (tourist sights of London / White House) | view = دیمەنی سروشتی و پانۆراما (view of the Earth from space)." },
        { pair: "tall  vs  high", rule: "tall = بەرزیی مرۆڤ و درەخت (Karwan is over two metres tall) | high = بەرزیی پلە و ژمارە و چیا (highest number of points)." },
        { pair: "in the end  vs  at the end (of)", rule: "in the end = لە کۆتاییدا / لە ئەنجامدا (بێ of) | at the end OF = لە کۆتایی کات/شتێکدا (At the end of the day)." },
        { pair: "Units of Measurement", rule: "Distance = m, km, feet, miles | Area = square metres (m²), sq ft | Volume = cubic metres (m³), cu ft." }
      ],
      collocations: ["World Heritage Sites", "HCECR (High Commission for Erbil Citadel Revitalization)", "UNESCO", "Silk Road merchants", "rock carvings", "take over (دەستبەسەرداگرتن / بەڕێوەبردن)"]
    },

    {
      num: 5,
      titleEn: "Unit 5: Feeding Nine Billion",
      titleKu: "یونتی پێنجەم: دابینکردنی خۆراک بۆ نۆ ملیار کەس",
      examWeight: "١٦–٢٠ نمرە لە وزاری",
      grammarIds: ["g14", "g15", "g16", "g17"],
      visuals: [
        { img: "assets/book/char_neelam.jpg", cap: "نیڵم ڕیدی — جووتیار لە هیندستان (ئاوی ٢٠٠م سوێر)" },
        { img: "assets/book/char_joseph.jpg", cap: "جۆزیف نجوما — زانای خاک لە نامیبیا (بیابانبوون)" },
        { img: "assets/book/char_maria.jpg", cap: "ماریا ڕۆداس — دایک لە گواتیمالا (گەنمەشامی و >٥٠٪ داهات)" },
        { img: "assets/book/place_hydroponics.jpg", cap: "چارەسەری Hydroponics — کشتوکاڵی بێ خاک" }
      ],
      missingAudio: [
        {
          track: "Unit 5 Listening (Our World Today + The 4 Rs)",
          titleKu: "٣ شاهیدحاڵی قەیرانی خۆراک لە جیهاندا + ٤ ئاڕەکە (Reduce, Reuse, Repair, Recycle)",
          lines: [
            { sp: "1. Neelam Reddy", en: "Farmer, rural northern India: 30 years ago groundwater was 20m down; NOW 200m down (10 times deeper!). Water is getting salty → 'After the water turns salty, farming here will disappear. Nature can't go on like this, and nor can we!'", ku: "نیڵم ڕیدی (جووتیار، باکووری هیندستان): قوڵیی ئاوی ژێرزەوی لە ٢٠م بووەتە ٢٠٠م (١٠ هێندە قووڵتر!) و خەریکە سوێر دەبێت." },
            { sp: "2. Joseph Nujoma", en: "Soil scientist, Namibia, SW Africa: Area used to be grassland, now too many animals ate all plant cover → earth & air get hotter/drier → rain stops → land becomes DESERT.", ku: "جۆزیف نجوما (زانای خاک، نامیبیا): بەهۆی زۆریی ئاژەڵەوە بەرگی گیا نەماوە و زەوییەکە دەبێتە بیابان." },
            { sp: "3. Maria Rodas", en: "Housewife & mother, Guatemala, Central America: Used to spend 40% of income on food, NOW more than half (>50%). Buying less meat & eating more vegetables. 'Corn is one basic thing we can't live without.'", ku: "ماریا ڕۆداس (ژنی ماڵەوە، گواتیمالا): خەرجیی خۆراک لە ٤٠٪ بووەتە زیاتر لە نیوەی داهات؛ گۆشت کەمتر و سەوزە زیاتر دەکڕن، گەنمەشامی سەرەکییە." },
            { sp: "The 4 Rs", en: "REDUCE (turn lights off, rainwater, extra sweater, electric vehicles) | REPAIR (missing buttons, superglue cups, mend furniture/equipment, plant trees) | REUSE (old ladder/bags for storage, pots/cans for plants, waste water for farming, empty buildings as community centres) | RECYCLE (glass jars→new ones, old clothes→bed cover, waste fruit→plant food, old books→new paper, old cars metal→new cars).", ku: "تەڵەی ٢٠٢٥: قۆپچەی جل = Repairing | پارچەکردنی جلی کۆن بۆ بەتانی (bed cover) = Recycling | گلۆپ کوژاندنەوە و ئاوی باران = Reducing | قوتو بۆ چاندنی گوڵ = Reusing!" }
          ]
        }
      ],
      wordFamilies: [
        { verb: "reproduce", thing: "reproduction", person: "—", adj: "—", ku: "پێشگری re- = دووبارە (produce new life / make a copy)" },
        { verb: "replace", thing: "replacement", person: "—", adj: "—", ku: "شوێنگۆڕین (take away & put someone/something new instead)" },
        { verb: "reuse / recycle / revise / rename / return / remember", thing: "—", person: "—", adj: "—", ku: "هەموو وشەکانی re- بە پێناسەکانیانەوە لە AB لاپەڕە ٢٩٦ زۆر دێنەوە!" }
      ],
      confusingPairs: [
        { pair: "Opposites (٨ جووتی پیرۆز!)", rule: "urban × rural | high × low | sea × land | salt water × fresh water | active × passive | northern × southern | appear × disappear | wetter × drier." },
        { pair: "population  vs  people", rule: "population = ژمارەی دانیشتوان (New York has a population...) | people = خەڵک (Many of the people who work...)." },
        { pair: "old  vs  ancient", rule: "old = بەتەمەن (Uncle Dara is over 65) | ancient = زۆر کۆن و مێژوویی (ancient Egypt, 3,000 years ago)." },
        { pair: "contain  vs  consist of", rule: "contain = لەناو دەفر/پاکەتێکدایە (packets contain tea) | consist of = پێکهاتووە لە پێکهێنەرەکان (Lunch will consist of burgers, eggs...)." },
        { pair: "eat  vs  feed", rule: "eat = خواردن (nothing to eat) | feed = خواردنپێدانی کەسێکی تر (feed his family / feed them)." },
        { pair: "land  vs  ground", rule: "land = زەوی و موڵک (belongs to one farmer) | ground = سەرزەوی و عەرز (fell off the wall and hit the ground)." },
        { pair: "middle  vs  medium", rule: "middle = ناوەڕاست لە شوێندا (middle house / middle seat) | medium = قەبارەی مامناوەند (small, medium, large)." },
        { pair: "picking  vs  taking", rule: "picking = لێکردنەوەی میوە لە دار (farmer is picking apples) | taking = بردن لە سندووق (goats are taking apples from the box)." }
      ],
      collocations: ["Oklahoma Dust Bowl (1930s)", "GM (Genetically Modified crops)", "hydroponics (no soil, liquids + nutrients + oxygen)", "water table", "for example = for instance"]
    },

    {
      num: 6,
      titleEn: "Unit 6: Into the Information Age",
      titleKu: "یونتی شەشەم: بەرەو سەردەمی زانیاری",
      examWeight: "١٦–٢٠ نمرە لە وزاری",
      grammarIds: ["g18", "g19", "g20", "g21"],
      visuals: [
        { img: "assets/book/place_office_it.jpg", cap: "ئامێرەکانی نووسینگە (Headset, Webcam, Printer, Fax, Mouse)" },
        { img: "assets/book/char_carla.jpg", cap: "کارلا گرین (Help-desk)" },
        { img: "assets/book/char_dave.jpg", cap: "دەیڤ فۆرد (Telecoms)" },
        { img: "assets/book/char_emma_lee.jpg", cap: "ئێما لی (Computer Service)" },
        { img: "assets/book/char_steve_wright.jpg", cap: "ستیڤ ڕایت (Website Designer)" },
        { img: "assets/book/place_fibre_optics.jpg", cap: "فایبەر ئۆپتیک (Speed of Light)" }
      ],
      missingAudio: [
        {
          track: "Unit 6 Listening (4 IT Jobs + Coral Rumble Poem + SchoolNet Kurdistan)",
          titleKu: "٤ کارمەندی تەکنەلۆژیا + هۆنراوەی New Frontiers + تۆڕی SchoolNet لە کوردستان",
          lines: [
            { sp: "4 IT Specialists", en: "1) Carla Green = Help-desk adviser (used to volunteer on a telephone helpline for young people with emotional problems). 2) Steve Wright = Website designer (decided after a lot of thinking, like his brother). 3) Dave Ford = Telecommunications technician. 4) Emma Lee = Computer service technician ('If the help-desk can't help, then bring your computer to me!').", ku: "تەڵەی ٢٠٢٦: خاوەنی وتەی 'If the help-desk can't help, then bring your computer to me' بریتییە لە Emma Lee نەک Carla Green!" },
            { sp: "New Frontiers Poem", en: "Written by Coral Rumble. Structure: 4 verses × 4 lines. Rhyme scheme: verses 1, 2, 4 every second line rhymes (need/speed); verse 3 all four lines rhyme (a, b, a, b)! Rhythm: weak stress followed by strong stress. Deeper meaning of title: exploring the farthest edges of what we know & what is scientifically possible.", ku: "هۆنراوەی New Frontiers (کۆڕاڵ ڕەمبڵ): ٤ کۆپلە × ٤ دێڕ، کۆپلەی ٣ قافیەکەی a-b-a-b ـە، وەزنەکەی weak + strong stress ـە." },
            { sp: "SchoolNet Kurdistan", en: "Some argue for completely free internet access (source of info + chat on Facebook), HOWEVER websites also have rubbish/bad content → better to have access ONLY to websites accepted by Kurdistan's Ministry of Education.", ku: "تۆڕی قوتابخانە لە کوردستان: باشترە تەنها ڕێگە بەو سایتانە بدرێت کە وەزارەتی پەروەردەی هەرێم پەسەندی کردوون." }
          ]
        }
      ],
      wordFamilies: [
        { verb: "invent", thing: "invention", person: "inventor", adj: "inventive", ku: "داهێنان / داهێنەر (-ion / -or)" },
        { verb: "— (هیچ فرمانێکی نییە!)", thing: "science", person: "scientist", adj: "scientific", ku: "تەڵەی بەناوبانگ: science فرمانی نییە (NONE)!" },
        { verb: "research", thing: "research", person: "researcher", adj: "—", ku: "لێکۆڵینەوە / لێکۆڵەر (بە -er!)" },
        { verb: "educate", thing: "education", person: "educator", adj: "educational", ku: "پەروەردەکردن / پەروەردەکار (-or)" },
        { verb: "teach", thing: "teaching", person: "teacher", adj: "—", ku: "وانەوتنەوە / مامۆستا (-er)" },
        { verb: "create", thing: "creation", person: "creator", adj: "creative", ku: "دروستکردن / داهێنەر (-or)" },
        { verb: "study", thing: "study / studies", person: "student", adj: "—", ku: "خوێندن / قوتابی (-ent!)" }
      ],
      confusingPairs: [
        { pair: "8 Golden Synonyms (هاومانا)", rule: "transmit = send | regard...as = see...as | certain = sure | though = although | for free = for nothing | for example = for instance | almost = nearly | huge = enormous." },
        { pair: "تەڵەی for free vs for nothing!", rule: "لە مانای «بەخۆڕایی» هاومانان؛ بەڵام لە مانای «بێ سوود / بەفیڕۆ» تەنها for nothing بەکاردێت! (The doctors tried hard, but it was all FOR NOTHING and he died!)." },
        { pair: "تەڵەی send vs transmit!", rule: "تەنها بۆ شەپۆلی تەلەفزیۆن/ڕادیۆ/فایبەر transmit بەکاردێت (Channel 10 will TRANSMIT the Cup Final)؛ بۆ نامەی پۆست و ئیمەیڵی ئاسایی send بەکاردێت (send a letter by post / send a message)!" },
        { pair: "تەڵەی sure vs certain!", rule: "لە وەڵامی کورتی ڕازیبووندا تەنها Sure! بەکاردێت (Could you resend it? // Yes, sure — وزاری ٢٠٢٥!)." },
        { pair: "Unit 6 Definitions", rule: "various = several different | whenever = at any time or situation | suitable = right for a certain purpose/person/situation | conclusion = final statement after looking at related points | source = person/place/thing providing info | preview = chance to see e.g. a film before others." }
      ],
      collocations: ["telecommunications → telecoms", "fibre optics", "World Wide Web (WWW)", "photophone", "free encyclopedia (Wikipedia)", "shopping (Amazon)", "social (Facebook)", "education (SchoolNet)"]
    }
  ]
};
