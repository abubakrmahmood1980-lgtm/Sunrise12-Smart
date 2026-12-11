/* ==========================================================================
   INNOVATION 1: All 21 Sunrise 12 Grammar Decision Trees (Units 1, 2, 3, 5, 6)
   With Golden Locks, 2025-2026 Traps & X-Ray Option-by-Option Autopsies
   ========================================================================== */

window.SUNRISE_GRAMMAR = [
  {
    id: "g1",
    unit: 1,
    lesson: "Unit 1 • Lesson 1",
    titleKu: "پێدانی ڕێنمایی و ئامۆژگاری",
    titleEn: "Giving Instructions & Giving Advice",
    heat: "hot",
    wzariCount: 26,
    summaryKu: "ڕێنمایی هەنگاوەکان (First, Then, After that) و ئامۆژگاریکردن بە مۆدێڵەکان.",
    steps: [
      {
        badge: "هەنگاوی ١",
        style: "default",
        title: "بڕیار بدە: ڕێنماییە یان ئامۆژگاری؟",
        desc: "بۆ ڕێنمایی (Instructions) وشەی ڕیزبەندی وەک First, Then, Next, After that, Finally دێت و تەنها لە ڕانەبردوودا بەکاردێت. بۆ ئامۆژگاری (Advice) کێشەیەک هەیە و چارەسەر دەدەیت.",
        formula: "Instructions: First, you (have to / need to / should / must) + Base   OR   Base (Imperative)"
      },
      {
        badge: "هەنگاوی ٢",
        style: "gold",
        title: "قوفڵی چاوگ (Base Verb Lock)",
        desc: "دوای هەموو ئەم ئامرازانە دەبێت فرمانەکە ١٠٠٪ سادە (Base) بێت؛ هەر بژاردەیەک s / ed / ing / to ی زیادەی پێوە بوو ڕاستەوخۆ بیسڕەوە!",
        formula: "Advice: should(n't) / ought(n't) to / had('d) better (not) / must(n't) / (don't) have to + Base"
      },
      {
        badge: "هەنگاوی ٣",
        style: "red",
        title: "تەڵەی بکەری تاک و نەرێکردنی had better",
        desc: "لەگەڵ he/she/it دەبێت have to ببێتە has to و need to ببێتە needs to. بەڵام should / must / ought to / had better هەرگیز ناگۆڕێن! نەرێی had better تەنها had better notـە (هەرگیز hadn't better نییە!).",
        formula: "✓ had better not + Base   |   ✗ hadn't better   |   ✗ ought to not   |   ✗ must not to"
      }
    ],
    locks: [
      "must بەهێزترین ڕێنماییە؛ بەکارهێنانی زۆری گوێگر تووڕە دەکات (makes the listener angry).",
      "لە ڕێنماییدا ٣ شێوە ڕاستن: you need to write = you write = write (ئەمری ڕاستەوخۆ)."
    ],
    traps: [
      "تەڵەی ٢٠٢٥: hadn't better waste / ought to not / must not to waste هەموویان هەڵەن!",
      "تەڵەی and: کاتێک دوو فرمان بە and دەبەسترێنەوە، هەردووکیان هەمان فۆرم وەردەگرن: need to check in ... and get ..."
    ],
    questions: [
      {
        id: "g1-q1",
        year: "2024–2025 خولی دووەم",
        stem: "Steve ............... his precious time.",
        options: [
          { k: "A", text: "shouldn’t waste", ok: true, why: "ڕاستە: shouldn't + چاوگ (waste) و ماناکەی بۆ ئامۆژگاری تەواوە." },
          { k: "B", text: "hadn’t better waste", ok: false, why: "تەڵە! نەرێی had better بریتییە لە had better not، نەک hadn't better." },
          { k: "C", text: "need to stop wasting", ok: false, why: "تەڵە! Steve تاکە، دەبوو needs to بوایە نەک need to." },
          { k: "D", text: "must not to waste", ok: false, why: "تەڵە! دوای must not هەرگیز to نایەت." }
        ],
        xray: "بە قوفڵی هەنگاوی ٣ هەر سێ بژاردەی B و C و D لە ٣ چرکەدا دەکەون!"
      },
      {
        id: "g1-q2",
        year: "2025 خولی یەکەم",
        stem: "First, you have to fill in your name. Then ......... your flight details.",
        options: [
          { k: "A", text: "you need to write", ok: false, why: "تەنها بەشێک لە ڕاستییە — بژاردەکانی B و Cیش بخوێنەوە!" },
          { k: "B", text: "you write", ok: false, why: "ئەمەش ڕاستە — کەواتە مەوەستە لەسەر تاکە بژاردەیەک!" },
          { k: "C", text: "write", ok: false, why: "فەرمانی ڕاستەوخۆش لە ڕێنماییدا ڕاستە!" },
          { k: "D", text: "All of them", ok: true, why: "ڕاستە: هەر سێ شێوەی (you need to + Base / you + Base / Base) بۆ Giving Instructions ڕاستن." }
        ],
        xray: "تەڵەی باو: هەرگیز لەسەر A مەوەستە کاتێک All of them لە D هەیە!"
      }
    ]
  },

  {
    id: "g2",
    unit: 1,
    lesson: "Unit 1 • Lesson 2",
    titleKu: "پێشنیارکردن و ڕازیبوون / ڕەتکردنەوە",
    titleEn: "Making Suggestions (Agree & Disagree)",
    heat: "hot",
    wzariCount: 23,
    summaryKu: "چوار فۆرمولەی پێشنیارکردن + نیشانەی پرسیار و خاڵ + دەربڕینەکانی پەسەندکردن و ڕەتکردنەوە.",
    steps: [
      {
        badge: "هەنگاوی ١",
        style: "gold",
        title: "پشکنینی کۆتایی ڕستە (? یان .)",
        desc: "یەکسەر تەماشای کۆتایی ڕستەکە بکە! ئەگەر نیشانەی پرسیار (?) هەبوو، تەنها What about یان Why not دەگونجێت؛ ئەگەر خاڵ (.) هەبوو، تەنها Let's یان I suggest دەگونجێت.",
        formula: "Question (?): What about + V-ing / Noun ?   |   Why not + Base ?\nStatement (.): Let's + Base .               |   I suggest (we/you) + Base ."
      },
      {
        badge: "هەنگاوی ٢",
        style: "default",
        title: "جیاوازیی What about لەگەڵ ٣ دانەکەی تر",
        desc: "تەنها What about ناو (Noun) یان V-ing وەردەگرێت! هەر سێ دانەکەی تر (Why not / Let's / I suggest) تەنها چاوگ (Base) وەردەگرن.",
        formula: "What about going for a walk? / What about a walk? (هەردووکیان ڕاستن!)"
      },
      {
        badge: "هەنگاوی ٣",
        style: "green",
        title: "وشەکانی ڕازیبوون و ڕەتکردنەوە + جۆری فەرمی",
        desc: "ڕازیبوون (Agree/Accept/Approve): Good / Great / Fantastic idea! — ڕەتکردنەوە (Disagree/Refuse): Maybe not / I'm not sure / No, I don't think so. — Let's سادەترینە و قسەکەریش دەگرێتەوە؛ I suggest فەرمییە (quite formal).",
        formula: "Let's = simplest (includes speaker)   |   I suggest = quite formal"
      }
    ],
    locks: [
      "What about + V-ing یان Noun (وەک: What about a walk? / What about going for a walk?).",
      "Why not + Base (هەرگیز ناو یان to ی بەدوادا نایەت: ✗ Why not a visit)."
    ],
    traps: [
      "تەڵەی ٢٠٢٥: تێکەڵکردنی (What about + Noun) و (What about + V-ing) لە هەمان پرسیاردا تا وەڵام ببێتە Both (A and B)!",
      "تەڵەی ٢٠٢٥: Fantastic idea! بۆ Agreeـە نەک Disagree."
    ],
    questions: [
      {
        id: "g2-q1",
        year: "2025 خولی دووەم",
        stem: "What about ............... in the countryside?",
        options: [
          { k: "A", text: "a walk", ok: false, why: "ڕاستە (Noun)، بەڵام بژاردەی Bیش بپشکنە!" },
          { k: "B", text: "going for a walk", ok: false, why: "ئەمەش ڕاستە (V-ing)!" },
          { k: "C", text: "to going for a walk", ok: false, why: "هەڵە! دوای What about هەرگیز to نایەت." },
          { k: "D", text: "Both (A and B)", ok: true, why: "ڕاستە: What about هەم ناو (a walk) و هەم V-ing (going) وەردەگرێت." }
        ],
        xray: "قوفڵی What about = Noun یان V-ing ← هەردوو A و B ڕاستن ← D."
      },
      {
        id: "g2-q2",
        year: "2025 خولی یەکەم (تێکەڵی ٢ بابەت)",
        stem: "............... on the coach? It’s ............... than the train.",
        options: [
          { k: "A", text: "Let’s go / least expensive", ok: false, why: "دوو هەڵە: نیشانەی پرسیار (?) لەگەڵ Let's نایەت، و least بۆ superlativeـە نەک than!" },
          { k: "B", text: "I suggest we go / less cheaper", ok: false, why: "دوو هەڵە: I suggest پرسیار نییە، و less cheaper بەراوردی دووبارەیە!" },
          { k: "C", text: "What about going / less expensive", ok: true, why: "ڕاستە: What about + V-ing لەگەڵ (?) + less expensive لەگەڵ than." },
          { k: "D", text: "Why not go / much cheap", ok: false, why: "هەڵە: دوای much پێویستە cheaper بێت نەک cheap!" }
        ],
        xray: "تەماشای نیشانەی (?) بکە ← A و B ڕاستەوخۆ دەمرن. پاشان than ← D دەمرێت ← تەنها C دەمێنێتەوە!"
      }
    ]
  },

  {
    id: "g3",
    unit: 1,
    lesson: "Unit 1 • Lesson 3",
    titleKu: "پلەی بەراورد و پلەی باڵا",
    titleEn: "Comparative & Superlative Forms",
    heat: "hot",
    wzariCount: 24,
    summaryKu: "بەراوردی نێوان دوو شت (than) و یەک شت لەگەڵ کۆمەڵێک (the ... in/of) + وشە شازەکان + as ... as.",
    steps: [
      {
        badge: "هەنگاوی ١",
        style: "gold",
        title: "نیشانە بدۆزەرەوە: than/from یان the ... in/of/ever؟",
        desc: "ئەگەر than یان different from هەبوو ← بەراورد (Comparative). ئەگەر the + (in the world / of all / I've ever known) هەبوو ← باڵا (Superlative).",
        formula: "1 syllable: -er / the -est   |   2+ syllables: more/less ... / the most/least ..."
      },
      {
        badge: "هەنگاوی ٢",
        style: "default",
        title: "بەهێزکەرەکان (a lot / much) و وشە شازەکان",
        desc: "پێش Comparative دەکرێت much / a lot بێت (much better, a lot quieter, much less busy). شازەکان: good/well → better → best | bad/badly → worse → worst | little → less → least | much/many → more → most | far → farther/further → farthest/furthest.",
        formula: "✓ much less busy than   |   ✓ a lot friendlier than   |   (not) as + adj/adv(سادە) + as"
      },
      {
        badge: "هەنگاوی ٣",
        style: "red",
        title: "قەدەغەکردنی بەراوردی دووبارە (Double Comparative Trap!)",
        desc: "هەرگیز more/less لەگەڵ er پێکەوە نایەن! هەروەها دوای much/a lot دەبێت فۆرمی er/more/less هەبێت نەک وشەی سادە.",
        formula: "✗ more busier   ✗ less busier   ✗ more worse   ✗ the most interesting than"
      }
    ],
    locks: [
      "وشەکانی (differ, prefer, suffer, neither, either) بە -er کۆتاییان دێت بەڵام Comparative نین!",
      "لەگەڵ کاری بەهێز (talks, works, plays) هاوەڵکار (adv) بەکاردێت: talks much better than / works the hardest."
    ],
    traps: [
      "تەڵەی ٢٠٢٥: less busier و a lot more busier هەردووکیان هەڵەن! تەنها much less busy ڕاستە.",
      "تەڵەی more much: ڕیزبەندی ڕاست بریتییە لە much more نەک more much."
    ],
    questions: [
      {
        id: "g3-q1",
        year: "2025 خولی دووەم",
        stem: "Life in little towns like Grass Valley is ............... than it is in New York.",
        options: [
          { k: "A", text: "much less busy", ok: true, why: "ڕاستە: much + less + هاوەڵناوی سادە (busy) لەگەڵ than." },
          { k: "B", text: "a lot more busier", ok: false, why: "تەڵەی دووبارە! more و -er پێکەوە هەڵەن." },
          { k: "C", text: "less busier", ok: false, why: "تەڵەی دووبارە! دوای less دەبێت busy بێت نەک busier." },
          { k: "D", text: "the least busy", ok: false, why: "هەڵە! ئەمە پلەی باڵایە، کەچی لە ڕستەکەدا than هەیە." }
        ],
        xray: "بە قوفڵی هەنگاوی ٣: B و C دووبارەن، D پلەی باڵایە ← تەنها A دەمێنێتەوە!"
      },
      {
        id: "g3-q2",
        year: "2026 خولی یەکەم",
        stem: "......... the Big Apple Hostel? It’s ......... than the one across the street.",
        options: [
          { k: "A", text: "Why not stay at / much less expensive", ok: false, why: "ڕاستە! بەڵام B و Cیش بپشکنە!" },
          { k: "B", text: "What about / a lot more popular", ok: false, why: "ئەمەش ڕاستە (What about + Noun + Comparative)!" },
          { k: "C", text: "What about staying at / much better", ok: false, why: "ئەمەش ١٠٠٪ ڕاستە!" },
          { k: "D", text: "All of them are correct", ok: true, why: "ڕاستە: هەر سێکیان هەم لە یاسای پێشنیار و هەم لە یاسای بەراورددا بێ کەمووکوڕین." }
        ],
        xray: "پرسیاری ٢٠٢٦: هەر سێ جۆرەکەی پێشنیار + هەر سێ جۆرەکەی بەراورد پێکەوە تاقی دەکاتەوە!"
      }
    ]
  },

  {
    id: "g4",
    unit: 1,
    lesson: "Unit 1 • Lesson 1&2",
    titleKu: "کلکە پرسیار",
    titleEn: "Tag Questions",
    heat: "hot",
    wzariCount: 21,
    summaryKu: "دڵنیابوونەوە لە زانیاری: ڕستەی ئەرێ ← کلکی نەرێ، ڕستەی نەرێ ← کلکی ئەرێ.",
    steps: [
      {
        badge: "هەنگاوی ١",
        style: "default",
        title: "بڕیاری ئەرێ و نەرێ (پێچەوانەکردنەوە)",
        desc: "ئەگەر ڕستەکە ئەرێ بوو ← کلکەکە نەرێ دەبێت. ئەگەر ڕستەکە نەرێ بوو (not, never, no one, nothing, hardly) ← کلکەکە ئەرێ دەبێت.",
        formula: "Positive statement, negative tag?   |   Negative statement, positive tag?"
      },
      {
        badge: "هەنگاوی ٢",
        style: "gold",
        title: "ناسینەوەی گەورەترین تەڵە: کۆمەڵەی have و 's و 'd",
        desc: "لە وزاری هەمیشە لەسەر ئەمانە دێتەوە:\n• have/has/had + V3 ← یاریدەدەرن (haven't / hasn't / hadn't).\n• have/has/had + Noun یان to ← کاری سەرەکین! دەچنە سەر do (don't / doesn't / didn't)!\n• 's + V-ing/adj/noun = is | 's + V3 = has.\n• 'd + Base = would | 'd + V3 = had.",
        formula: "She has to go, doesn't she?  |  She has gone, hasn't she?  |  He'd put (cut/read/let) → would OR had!"
      },
      {
        badge: "هەنگاوی ٣",
        style: "red",
        title: "جێناوی کۆتایی و شازەکان",
        desc: "لە کلکە پرسیاردا هەرگیز ناو (Aya, The bus) دووبارە ناکرێتەوە، دەگۆڕدرێت بۆ جێناو! شازەکان: I am → aren't I? | Let's → shall we? | Everyone/Somebody/Nobody → they | Nothing/Everything → it | There → there.",
        formula: "I am right, aren't I?   |   Nobody called, did they?   |   ✗ doesn't Aya?"
      }
    ],
    locks: [
      "have to / has to / had to و have/has/had + Noun هەمیشە بە don't / doesn't / didn't کلکیان بۆ دەکرێت!",
      "لەگەڵ فرمانە ٣-شێوە یەکسانەکان (cut, put, hit, let, shut, set, cost, read) لە دوای 'd هەم wouldn't و هەم hadn't دەگونجێت ئەگەر کاتەکە ڕوون نەبێت، بەڵام ئەگەر هاوبەش بێت لەگەڵ ڕابردوویەک (and disappeared) ئەوا had + V3ـە!"
    ],
    traps: [
      "تەڵەی ٢٠٢٥: (doesn't she?) بۆ She has to be ready ڕاستە نەک She has become!",
      "تەڵەی ٢٠٢٦: He'd put the money in his pocket and disappeared, hadn't he? چونکە disappeared ڕابردووە، کەواتە 'd = had بووە نەک would!"
    ],
    questions: [
      {
        id: "g4-q1",
        year: "2025 خولی یەکەم (پرسیاری پێچەوانە)",
        stem: "‘doesn’t she?’ is the correct tag question for ............... .",
        options: [
          { k: "A", text: "She’s been very busy lately.", ok: false, why: "هەڵە! لێرە 's = has (پاشان V3 هەیە) ← کلکەکەی hasn't she?ـە." },
          { k: "B", text: "She has become a part of the family.", ok: false, why: "هەڵە! has + become(V3) ← کلکەکەی hasn't she?ـە." },
          { k: "C", text: "She has to be ready for anything.", ok: true, why: "ڕاستە! has to کاری سەرەکییە لە ڕانەبردووی سادەدا ← کلکەکەی doesn't she?ـە." },
          { k: "D", text: "She’s working in Australia.", ok: false, why: "هەڵە! لێرە 's = is ← کلکەکەی isn't she?ـە." }
        ],
        xray: "قوفڵی has to → doesn't! بە ٢ چرکە C دەدۆزیتەوە."
      },
      {
        id: "g4-q2",
        year: "2025 خولی دووەم",
        stem: "Tom ......... his books away after he’d finished his homework, .........?",
        options: [
          { k: "A", text: "put / didn’t he", ok: true, why: "ڕاستە! دوای after ڕابردووی تەواو (he'd finished) هاتووە ← پێشی دەبێت ڕابردووی سادە بێت (put = V2) ← didn't he?" },
          { k: "B", text: "puts / doesn’t he", ok: false, why: "هەڵە! ڕانەبردوو لەگەڵ had finished ناگونجێت." },
          { k: "C", text: "won’t put / wouldn’t he", ok: false, why: "هەڵە! نەرێ لەگەڵ نەرێ و کاتی هەڵە." },
          { k: "D", text: "had to put / hadn’t he", ok: false, why: "تەڵەی گەورە! کلکی had to دەبێت didn't he بێت نەک hadn't he!" }
        ],
        xray: "تێکەڵی دوو بابەت: After + Past Perfect (U1-L4) + Tag Question (U1-L1)!"
      }
    ]
  },

  {
    id: "g5",
    unit: 1,
    lesson: "Unit 1 • Lesson 4",
    titleKu: "ڕابردووی سادە و کاتە تەواوەکان",
    titleEn: "Past Simple, Present Perfect & Present Perfect Continuous",
    heat: "hot",
    wzariCount: 37,
    summaryKu: "جیاکردنەوەی کاتی تەواوبوو لە ڕابردوودا لەو کارانەی پەیوەندییان بە ئێستاوە ماوە.",
    steps: [
      {
        badge: "هەنگاوی ١",
        style: "default",
        title: "کلیلی کاتەکە (Time Marker) بگرە!",
        desc: "• ago, yesterday, last..., in 1990/2020 → تەنها ڕابردووی سادە (V2 / did).\n• already, just, yet, ever, never, now, so far, lately → ڕانەبردووی تەواو (have/has + V3).\n• since + خاڵی دەستپێک (2020, morning) / for + ماوە (3 hours, many years) → Present Perfect یان Present Perfect Continuous.",
        formula: "Past Simple: V2 / did + Base\nPresent Perfect: have/has + V3\nPresent Perfect Cont.: have/has + been + V-ing"
      },
      {
        badge: "هەنگاوی ٢",
        style: "gold",
        title: "کەی Present Perfect Continuous بەکاردێت؟",
        desc: "بۆ جەختکردنەوە لەسەر بەردەوامبوونی کارێک تا ئێستا، یان کاتێک کاتەکە زۆر درێژ بووە (I've been waiting for hours!). بەڵام لەگەڵ کاری نا-جووڵە (have, know, be, be able to) تەنها Present Perfect سادە دێت (have never had / have been able).",
        formula: "✓ have been asking / have never had   |   ✗ haven't never had (دوو نەرێ قەدەغەیە!)"
      },
      {
        badge: "هەنگاوی ٣",
        style: "red",
        title: "قەدەغەکردنی شێوەی هەڵەی فرمان",
        desc: "دوای have/has دەبێت V3 بێت (been, seen, written, had) نەک V2 (saw, went) و نەک V-ing بە بێ been! و دوای did/didn't هەمیشە Base دێت.",
        formula: "✗ have just saw   ✗ have being waited   ✗ Have been you able   ✓ Have you been able"
      }
    ],
    locks: [
      "in + ساڵ (in 2020) = Past Simple (lived)؛ بەڵام since + ساڵ (since 2020) = Present Perfect / Continuous (have been living)!",
      "never خۆی نەرێیە؛ هەرگیز لەگەڵ haven't/hasn't کۆ نابێتەوە."
    ],
    traps: [
      "تەڵەی ٢٠٢٦: We ___ in London ___ 2020. هەم A (lived / in) و هەم C (have been living / since) ڕاستن ← وەڵام D: Both (A and C)!",
      "تەڵەی پرسیارکردن: لە پرسیاردا تەنها یەکەم یاریدەدەر دێتە پێش بکەر: Have you been able...? (نەک Have been you able)."
    ],
    questions: [
      {
        id: "g5-q1",
        year: "2026 خولی یەکەم",
        stem: "We ............... in London ............... 2020.",
        options: [
          { k: "A", text: "lived / in", ok: false, why: "ڕاستە (ڕابردووی سادە + in 2020) — بەڵام Cیش بخوێنەوە!" },
          { k: "B", text: "had live / for", ok: false, why: "هەڵە: دوای had دەبێت V3 بێت و for لەگەڵ 2020 نایەت." },
          { k: "C", text: "have been living / since", ok: false, why: "ئەمەش ١٠٠٪ ڕاستە (ڕانەبردووی تەواوی بەردەوام + since 2020)!" },
          { k: "D", text: "Both (A and C) are correct", ok: true, why: "ڕاستە: هەردووکیان لە ڕووی ڕێزمان و ئامرازی کاتەوە تەواون." }
        ],
        xray: "تەڵەی مەزن لە ٢٠٢٦: قەت لەسەر A مەوەستە کاتێک Both لە D دایە!"
      },
      {
        id: "g5-q2",
        year: "2025 خولی دووەم",
        stem: "......... to get a job yet? // Yes, I ......... for a publisher since I arrived.",
        options: [
          { k: "A", text: "Have you able / worked", ok: false, why: "هەڵە: been ونە و لەگەڵ since کاری worked بە تەنها نایەت." },
          { k: "B", text: "Have been you able / have worked", ok: false, why: "تەڵەی ڕیزبەندی: دەبێت Have you been بێت نەک Have been you!" },
          { k: "C", text: "Have you been able / have been working", ok: true, why: "ڕاستە: ڕیزبەندیی پرسیاری تەواو + ڕانەبردووی تەواوی بەردەوام لەگەڵ since." },
          { k: "D", text: "Did you able / have been worked", ok: false, why: "هەڵە: able کار نییە تا Did بێتە پێشی." }
        ],
        xray: "تەنها سەیری ڕیزبەندی بکە: Have + Subj + been → تەنها C ڕاستە!"
      }
    ]
  },

  {
    id: "g6",
    unit: 1,
    lesson: "Unit 1 • Conjunctions",
    titleKu: "ئامرازەکانی بەستنەوەی کاتە ڕابردووەکان",
    titleEn: "Past Conjunctions (After, Before, Until, By, While, When)",
    heat: "hot",
    wzariCount: 35,
    summaryKu: "چۆن دوو ڕووداوی ڕابردوو بەدوای یەکدا یان لە هەمان کاتدا ببەستیتەوە.",
    steps: [
      {
        badge: "هەنگاوی ١",
        style: "gold",
        title: "یاسای ٢ خێزانەکە (کامە یەکەم جار ڕوویدا؟)",
        desc: "کارێک پێش کارێکی تری ڕابردوو تەواو بووە = Past Perfect (had + V3). کارە دووەمەکە = Past Simple (V2).",
        formula: "خێزانی ١: After / Because  +  Past Perfect (had+V3)  ,  Past Simple (V2)\nخێزانی ٢: Before / Until / By the time  +  Past Simple (V2)  ,  Past Perfect (had+V3)\nخێزانی ٣: By / Before + ساڵی ڕابردوو (By 1900)  →  Past Perfect (had+V3)"
      },
      {
        badge: "هەنگاوی ٢",
        style: "default",
        title: "کارێکی درێژ و بڕین (While / As / When)",
        desc: "While و As هەمیشە دەلکێن بە کارە درێژەکەوە (was/were + V-ing)، لایەکەی تر کورتە (Past Simple). When بەزۆری لەگەڵ Past Simple دێت و لایەکەی تر یان was/were + V-ingـە یان Past Simple.",
        formula: "While / As  +  was/were + V-ing  ,  Past Simple (V2)\nPast Cont.  +  when  +  Past Simple (V2)"
      },
      {
        badge: "هەنگاوی ٣",
        style: "red",
        title: "تەڵەی تێکەڵکردنی تاک و کۆ و Passive لەناو ڕستەکەدا",
        desc: "ئاگاداربە! هەندێکجار لایەکەی تر بکەرنادیارە (My bike was stolen while I was swimming)، یان فرمانە ٣-شێوە یەکسانەکەیە (let → let → let)!",
        formula: "He let (V2) the dog out while his mother was talking (was + V-ing)."
      }
    ],
    locks: [
      "Until + Past Simple ← پێشەکەی Past Perfectـە (I hadn't heard of it until you mentioned it).",
      "While/As هەرگیز ڕابردووی تەواو (had+V3) یان ڕانەبردووی سادە لە ڕستەی ڕابردوودا وەرناگرن."
    ],
    traps: [
      "تەڵەی ٢٠٢٦: He ___ the dog out while his mother ___ on the phone. (let = ڕابردووی letـە، و his mother تاکە ← was talking نەک were talking!).",
      "تەڵەی ڕستەی کتێب: America's population HAD remained small until Europeans started arriving (نەک has remained!)."
    ],
    questions: [
      {
        id: "g6-q1",
        year: "2025 خولی یەکەم",
        stem: "I ............... of it until you ............... it.",
        options: [
          { k: "A", text: "didn’t hear / had mention", ok: false, why: "هەڵە: دوای had دەبێت V3 بێت و شوێنی کاتەکان پێچەوانەیە." },
          { k: "B", text: "hadn’t heard / mentioned", ok: true, why: "ڕاستە: پێش until ڕابردووی تەواو (hadn't heard) و دوای until ڕابردووی سادە (mentioned)." },
          { k: "C", text: "wasn’t heard / mention", ok: false, why: "هەڵە: ڕستەکە بکەر دیارە و mention ڕابردوو نییە." },
          { k: "D", text: "didn’t have heard / mentioned", ok: false, why: "هەڵە: نەرێی had بریتییە لە hadn't نەک didn't have." }
        ],
        xray: "قوفڵی Until = پێشی (had+V3) + دوای (V2) ← ڕاستەوخۆ B."
      },
      {
        id: "g6-q2",
        year: "2026 خولی یەکەم",
        stem: "He ............... the dog out while his mother ............... on the phone.",
        options: [
          { k: "A", text: "has let / were talking", ok: false, why: "هەڵە: his mother تاکە نابێت were بێت!" },
          { k: "B", text: "will let / talk", ok: false, why: "هەڵە: his mother تاکە و دوای while بەردەوام دێت." },
          { k: "C", text: "lets / talked", ok: false, why: "هەڵە: ڕانەبردوو لەگەڵ ڕابردوو تێکەڵ ناکرێت." },
          { k: "D", text: "let / was talking", ok: true, why: "ڕاستە: let شێوەی ڕابردووی (V2)ـە + دوای while ڕابردووی بەردەوام (was talking) هاتووە." }
        ],
        xray: "دوای while بگەڕێ بۆ was/were + V-ing لەگەڵ تاک (his mother → was) ← تەنها D!"
      }
    ]
  },

  {
    id: "g7",
    unit: 2,
    lesson: "Unit 2 • Lesson 1",
    titleKu: "ئامرازەکانی پەیوەندی بۆ کات",
    titleEn: "Prepositions of Time (at, on, in, during, by, from...to/till/until)",
    heat: "hot",
    wzariCount: 26,
    summaryKu: "سێگۆشەی زێڕینی کات: بچووکترین (at) ← ڕۆژ و بەروار (on) ← گەورەکان (in) + ماوەکان.",
    steps: [
      {
        badge: "هەنگاوی ١",
        style: "gold",
        title: "سێگۆشەی زێڕینی AT / ON / IN",
        desc: "• AT (خاڵی ورد): کاتژمێر (at 8 p.m.), midnight, noon, night, sunrise, sunset, breakfast/lunch/dinner, at the age of..., at the end of..., at Christmas/New Year.\n• ON (ڕۆژ و بەروار): ڕۆژەکانی هەفتە (on Friday), بەروار (on February the 13th), بۆنەی تێیدا وشەی Day هەبێت (on New Year's Day).\n• IN (کاتی فراوان): مانگ (in April), وەرز (in spring), ساڵ (in 2020), دەیە و سەدە (in 1970s), کاتی ڕۆژ (in the morning/afternoon/evening), in the end.",
        formula: "AT (clock/midnight/night)  <  ON (day/date)  <  IN (month/season/year/morning)"
      },
      {
        badge: "هەنگاوی ٢",
        style: "default",
        title: "ئامرازە جووتەکان (Pairs) و دوا مۆڵەت",
        desc: "• from ... to / till / until (لە ... بۆ ...)\n• between ... and ... (لە نێوان ... و ...)\n• during + ماوەیەک (during Week 2, during the summer)\n• by + دوا کات (by Friday, by lunch = پێش یان لەو کاتەدا تەواو دەبێت).",
        formula: "from 9.40 to 11.00   |   between 12 p.m. and 1 p.m.   |   by Friday (deadline)"
      },
      {
        badge: "هەنگاوی ٣",
        style: "red",
        title: "تەڵە بەناوبانگەکان (in the end vs at the end / on midnight)",
        desc: "• at the end OF something (لە کۆتایی شتێکدا — of ی بەدواوەیە) ≠ in the end (لە کۆتاییدا / لە ئەنجامدا — بێ of!).\n• midnight هەمیشە at midnightـە هەرگیز on midnight نییە!",
        formula: "✓ at midnight   ✓ at the end of the day   ✓ in the end, we decided..."
      }
    ],
    locks: [
      "February (مانگ بە تەنها) = in February — بەڵام February the 13th (مانگ + ڕۆژ) = on February the 13th!",
      "between تەنها لەگەڵ and دێت (نەک to)؛ from لەگەڵ to/till/until دێت (نەک and)!"
    ],
    traps: [
      "تەڵەی ٢٠٢٥ خولی دووەم: The fireworks start ON midnight (هەڵەیە! دەبێت AT midnight بێت).",
      "تەڵەی ٢٠٢٦ خولی دووەم: The gym is closed ___ 12 p.m. ___ 1 p.m. ___ Wednesday → between / and / on!"
    ],
    questions: [
      {
        id: "g7-q1",
        year: "2025 خولی یەکەم",
        stem: "Avin is arriving ......... February the 13th ......... eight o’clock ......... the morning.",
        options: [
          { k: "A", text: "from / to / in", ok: false, why: "هەڵە: بەروار و کاتژمێر مەودا نین." },
          { k: "B", text: "in / at / on", ok: false, why: "تەڵە! February the 13th ڕۆژی تێدایە کەواتە onـە نەک in، و the morning دەبێت in بێت." },
          { k: "C", text: "until / by / at", ok: false, why: "هەڵە: ناگونجێت لەگەڵ کاتژمێر و بەیانی." },
          { k: "D", text: "on / at / in", ok: true, why: "ڕاستە: on (بەرواری ڕۆژ) / at (کاتژمێر) / in (the morning)." }
        ],
        xray: "بەروار = on | کاتژمێر = at | بەیانی = in ← ڕاستەوخۆ D."
      },
      {
        id: "g7-q2",
        year: "2026 خولی دووەم",
        stem: "The gym is closed ......... 12 p.m. ......... 1 p.m. ......... Wednesday for cleaning.",
        options: [
          { k: "A", text: "from / to / at", ok: false, why: "تەڵە! Wednesday ڕۆژە، دەبێت on بێت نەک at!" },
          { k: "B", text: "between / and / on", ok: true, why: "ڕاستە: جووتی between ... and + ڕۆژی هەفتە on Wednesday." },
          { k: "C", text: "at / till / in", ok: false, why: "هەڵە: ڕۆژی هەفتە in نایەت." },
          { k: "D", text: "from / at / until", ok: false, why: "هەڵە: جووتی تێکچووە." }
        ],
        xray: "یەکسەر تەماشای بۆشایی کۆتایی بکە (___ Wednesday = on) ← تەنها B تێیدایە!"
      }
    ]
  },

  {
    id: "g8",
    unit: 2,
    lesson: "Unit 2 • Lesson 2",
    titleKu: "پرسیاری نەرێ",
    titleEn: "Negative Questions",
    heat: "hot",
    wzariCount: 22,
    summaryKu: "دەربڕینی سەرسوڕمان یان هەستی بەهێز بە هێنانەپێشەوەی کاری یاریدەدەری نەرێ کورتکراو.",
    steps: [
      {
        badge: "هەنگاوی ١",
        style: "gold",
        title: "فۆرمولەی نەگۆڕ: کاری یاریدەدەری نەرێ (کورتکراو) + بکەر + فرمان؟",
        desc: "هەمیشە لە سەرەتاوە بە (Don't / Doesn't / Didn't / Isn't / Aren't / Wasn't / Weren't / Haven't / Hasn't / Won't / Can't / Shouldn't) دەست پێ دەکات و بە نیشانەی پرسیار (?) کۆتایی دێت.",
        formula: "Aux + n't  +  Subject  +  Main Verb / Adj / Noun ?"
      },
      {
        badge: "هەنگاوی ٢",
        style: "default",
        title: "هاوئاهەنگیی یاریدەدەر و دوای بکەر!",
        desc: "• Don't / Doesn't / Didn't + Subj + Base (و هەروەها have to + Base / have + Noun).\n• Isn't / Aren't / Wasn't / Weren't + Subj + (V-ing / Adj / able to / amazed / Noun).\n• Haven't / Hasn't / Hadn't + Subj + V3 (p.p.).",
        formula: "✓ Wasn't he able to...?   |   ✓ Doesn't she have to take...?   |   ✓ Haven't you considered...?"
      },
      {
        badge: "هەنگاوی ٣",
        style: "red",
        title: "تەڵەی جیاکردنەوەی پرسیاری نەرێ لە کلکە پرسیار و Wh-not",
        desc: "• هەرگیز Why do you not... یان We can..., can't we? هەڵمەبژێرە!\n• لە پرسیاری پێچەوانەدا: (Didn't the students wear uniforms?) پرسیاری نەرێی (The students wore uniforms)ـە!",
        formula: "✗ Don't you considering   ✗ Shouldn't have she taken   ✗ Doesn't he able"
      }
    ],
    locks: [
      "able / amazed / tired / ready هاوەڵناون ← هەمیشە کۆمەڵەی be یان دەوێت (Wasn't he able / Weren't you amazed) نەک Didn't / Couldn't!",
      "have to لە پرسیاری نەرێدا دەبێتە Don't/Doesn't/Didn't + Subj + have to + Base!"
    ],
    traps: [
      "تەڵەی ٢٠٢٦ خولی دووەم: ___ able to escape? → چونکە able هاوەڵناوە، تەنها Wasn't he ڕاستە (نەک Couldn't he چونکە couldn't + Base دەوێت!).",
      "تەڵەی ٢٠٢٥ خولی دووەم: Shouldn't have she taken هەڵەیە! تەنها یەکەم یاریدەدەر دێتە پێش بکەر."
    ],
    questions: [
      {
        id: "g8-q1",
        year: "2025 خولی دووەم",
        stem: "............... her medicine every day?",
        options: [
          { k: "A", text: "Hasn’t she had taken", ok: false, why: "هەڵە: دوو V3 پێکەوە بێ مانا (had taken) و گونجاو نییە بۆ every day." },
          { k: "B", text: "Didn’t she have taken", ok: false, why: "هەڵە: دوای Didn't + have ناتوانرێت V3 (taken) بێت." },
          { k: "C", text: "Doesn’t she have to take", ok: true, why: "ڕاستە: every day ڕانەبردووی سادەیە و نەرێی has to دەبێتە Doesn't she have to + Base." },
          { k: "D", text: "Shouldn’t have she taken", ok: false, why: "تەڵەی ڕیزبەندی: have نابێت بکەوێتە پێش بکەر (she)." }
        ],
        xray: "وشەی every day ← ڕانەبردووی سادە ← Doesn't she have to take!"
      },
      {
        id: "g8-q2",
        year: "2026 خولی دووەم",
        stem: "............... able to escape through the back door?",
        options: [
          { k: "A", text: "Wasn’t he", ok: true, why: "ڕاستە: able هاوەڵناوە، کەواتە پێویستی بە کۆمەڵەی be (Wasn't) هەیە." },
          { k: "B", text: "Hasn’t he", ok: false, why: "هەڵە: بۆ Hasn't دەبوو been هەبوایە (Hasn't he been able)." },
          { k: "C", text: "Doesn’t he", ok: false, why: "هەڵە: able کار نییە تا Doesn't بێت." },
          { k: "D", text: "Couldn’t he", ok: false, why: "تەڵە! دوای Couldn't دەبێت چاوگ بێت (be able)، نەک able بە تەنها." }
        ],
        xray: "قوفڵی able = هاوەڵناو → تەنها کۆمەڵەی be (Wasn't he) ڕاستە!"
      }
    ]
  },

  {
    id: "g9",
    unit: 2,
    lesson: "Unit 2 • Lesson 3",
    titleKu: "داهاتووی بەردەوام",
    titleEn: "Future Continuous (will be + V-ing)",
    heat: "hot",
    wzariCount: 21,
    summaryKu: "کارێک لە کاتێکی دیاریکراوی داهاتوودا لە بەردەوامبووندا دەبێت.",
    steps: [
      {
        badge: "هەنگاوی ١",
        style: "default",
        title: "نیشانەکانی داهاتووی بەردەوام",
        desc: "هەر کاتێک ئەمانەت بینی: at this time tomorrow, this time next week/year, at the same time next..., from 2 to 4 tomorrow ← یەکسەر بڕۆ بۆ will be + V-ing!",
        formula: "Positive: Subj + will be + V-ing   |   Negative: Subj + won't be + V-ing"
      },
      {
        badge: "هەنگاوی ٢",
        style: "gold",
        title: "قوفڵی ڕیزبەندیی پرسیار (بەهێزترین تەڵەی وزاری!)",
        desc: "لە پرسیاردا تەنها (will) دەچێتە پێش بکەر، بەڵام (be + V-ing) هەمیشە لە دوای بکەر دەمێننەوە! هەرگیز (will be) پێکەوە مەهێنە پێش بکەر مەگەر پرسیار لەسەر بکەرەکە بێت (How many players will be training?).",
        formula: "Wh-word (+ adj/noun)  +  will  +  Subject  +  be  +  V-ing ?\n✓ How high will you be going?   |   ✓ When will she be leaving?"
      },
      {
        badge: "هەنگاوی ٣",
        style: "red",
        title: "پرسیارکردن لەسەر بەشێکی ژێرهێڵدراو (تەڵەی ٢٠٢٦)",
        desc: "سەیری بەشە ژێرهێڵدراوەکە بکە: کات (early in the morning) ← When | شوێن (at a hotel) ← Where | هۆکار ← Why | ماوە (a week) ← How long | ژمارە ← How many.",
        formula: "✗ When will be she leaving?   ✗ Where will be you staying?   ✗ No, I'll (کورتناکرێتەوە لە وەڵامی کورتدا!)"
      }
    ],
    locks: [
      "ڕیزبەندیی پیرۆز: Wh + will + Subject + be + V-ing? (بکەرەکە دەچێتە نێوان will و be!).",
      "لە وەڵامی کورتی ئەرێدا هەرگیز I will کورت ناکرێتەوە بۆ I'll! (✓ Yes, I will. / ✗ Yes, I'll. / ✗ No, I'll)."
    ],
    traps: [
      "تەڵەی ٢٠٢٥ خولی دووەم: How ___ you ___? → دوای How هاوەڵناوەکە دێت (How high)، پاشان will، پاشان you، پاشان be going!",
      "تەڵەی ٢٠٢٦ خولی یەکەم: When will be she leaving هەڵەیە! دەبێت When will she be leaving بێت."
    ],
    questions: [
      {
        id: "g9-q1",
        year: "2025 خولی دووەم",
        stem: "About tomorrow’s ‘sky dive’, how ............... you ...............?",
        options: [
          { k: "A", text: "will high / be going", ok: false, why: "هەڵە: high دەبێت ڕاستەوخۆ بە دوای how دا بێت (How high)." },
          { k: "B", text: "high will / be going", ok: true, why: "ڕاستە: How high + will + you + be going?" },
          { k: "C", text: "high will be / going", ok: false, why: "تەڵە! be نابێت بکەوێتە پێش بکەر (you)." },
          { k: "D", text: "high / will be gone", ok: false, why: "هەڵە: will دەبێت پێش you بێت و V-ing دەوێت نەک gone." }
        ],
        xray: "قوفڵ: How + adj + will + Subj + be + V-ing → تەنها B!"
      },
      {
        id: "g9-q2",
        year: "2026 خولی یەکەم",
        stem: "‘She will be leaving for work early in the morning.’ If we ask about the underlined part (early in the morning), we say ............... .",
        options: [
          { k: "A", text: "Why will she be leaving for work?", ok: false, why: "هەڵە: Why بۆ هۆکارە، نەک کات." },
          { k: "B", text: "Where will she be leaving for work?", ok: false, why: "هەڵە: Where بۆ شوێنە، نەک کات." },
          { k: "C", text: "When will be she leaving for work?", ok: false, why: "تەڵەی ڕیزبەندی! will be پێکەوە پێش she هەڵەیە." },
          { k: "D", text: "When will she be leaving for work?", ok: true, why: "ڕاستە: When بۆ کات + ڕیزبەندیی تەواوی will + she + be + leaving." }
        ],
        xray: "کات = When (A و B دەمرن) + she لە نێوان will و be دایە (C دەمرێت) ← D!"
      }
    ]
  },

  {
    id: "g10",
    unit: 2,
    lesson: "Unit 2 • Lesson 4",
    titleKu: "یاساکانی too ... to و (not) ... enough to",
    titleEn: "too / enough (+ Adj / Adv / Noun + to + Base)",
    heat: "hot",
    wzariCount: 41,
    summaryKu: "دووەم بەرزترین بابەتی وزاری! شوێنی enough لەگەڵ هاوەڵناو بەراورد بە ناو، و گۆڕینی too بۆ not...enough.",
    steps: [
      {
        badge: "هەنگاوی ١",
        style: "gold",
        title: "یاسای ئاڵتوونیی شوێنی enough و too!",
        desc: "• لەگەڵ هاوەڵناو/هاوەڵکار (Adj/Adv):\n  too + Adj  |  Adj + enough (هەمیشە enough لەدوای هاوەڵناو دێت!)\n• لەگەڵ ناو (Noun):\n  enough + Noun (لێرە enough لەپێش ناو دێت!)\n  too many + ناوی کۆی ژمێردراو | too much + ناوی نەژمێردراو | too little/few.",
        formula: "✓ too + adj + to + Base       ✓ (not) + adj + enough + to + Base\n✓ enough + NOUN + to + Base   ✗ enough big   ✗ time enough"
      },
      {
        badge: "هەنگاوی ٢",
        style: "default",
        title: "گۆڕینی too بۆ enough (هەمان مانا = پێچەوانە + نەرێ!)",
        desc: "بۆ ئەوەی ڕستەیەکی too بکەیتە enough بە هەمان مانا:\n١) کارەکە بکە بە نەرێ (is → isn't / was → wasn't).\n٢) هاوەڵناوەکە پێچەوانە بکەوە (young ↔ old / weak ↔ strong / heavy ↔ light / small ↔ big).\n٣) enough بخەرە دوای هاوەڵناوە نوێیەکە!",
        formula: "is too young to...  =  isn't old enough to...\nis too weak to...   =  isn't strong enough to..."
      },
      {
        badge: "هەنگاوی ٣",
        style: "red",
        title: "تەڵەی زیادکردنی نەرێ لەگەڵ too و کۆمەڵەی have/there",
        desc: "• too خۆی مانای نەرێی هەیە (زۆر زیاد لە پێویست)، بەگشتی not لەگەڵ too نایەت.\n• لەگەڵ have (ناو): didn't have enough time (هەرگیز hadn't enough time نییە!).\n• There is + too much/little + نەژمێردراو | There are + too many/few + کۆی ژمێردراو.",
        formula: "✗ hadn't enough time   ✗ There is too many question   ✓ There won't be enough time"
      }
    ],
    locks: [
      "هاوەڵناو پێش enough دێت (bright enough, old enough) — بەڵام ناو دوای enough دێت (enough energy, enough time)!",
      "too many + ناوی کۆ (دەبێت s ی کۆی پێوە بێت: too many questions / ✗ too many question)."
    ],
    traps: [
      "تەڵەی ٢٠٢٥ خولی دووەم: isn't enough old و doesn't be old enough هەڵەن! تەنها isn't old enough ڕاستە.",
      "تەڵەی ٢٠٢٦ خولی دووەم: Three grammatical mistakes are found in: Haven't we get food enough to fed everyone? (٣ هەڵە: get→got، food enough→enough food، to fed→to feed)!"
    ],
    questions: [
      {
        id: "g10-q1",
        year: "2025 خولی دووەم",
        stem: "‘Your brother is too young to know right from wrong.’ Using ‘enough’ with the same meaning: Your brother ......... to know right from wrong.",
        options: [
          { k: "A", text: "is old enough", ok: false, why: "هەڵە! ماناکە پێچەوانە بووەوە (ئەمە دەڵێت گەورەیە و دەزانێت!)." },
          { k: "B", text: "isn’t enough old", ok: false, why: "تەڵەی شوێن! enough دەبێت لە دوای هاوەڵناو (old) بێت نەک پێشی." },
          { k: "C", text: "doesn’t be old enough", ok: false, why: "هەڵە! نەرێی is دەبێتە isn't نەک doesn't be." },
          { k: "D", text: "isn’t old enough", ok: true, why: "ڕاستە: نەرێ (isn't) + پێچەوانەی young (old) + enough." }
        ],
        xray: "نەرێ + پێچەوانە + adj + enough ← تەنها D!"
      },
      {
        id: "g10-q2",
        year: "2026 خولی یەکەم (تێکەڵی ٢ بابەت)",
        stem: "This room isn’t ............... to fit everyone. In fact, it’s ............... than we expected.",
        options: [
          { k: "A", text: "too big / less bigger", ok: false, why: "هەڵە: isn't too big هەڵەیە و less bigger دووبارەیە." },
          { k: "B", text: "big enough / much smaller", ok: true, why: "ڕاستە: big + enough (دوای هاوەڵناو) + much smaller لەگەڵ than." },
          { k: "C", text: "enough big / smaller", ok: false, why: "تەڵە! enough پێش هاوەڵناو (big) هەڵەیە." },
          { k: "D", text: "too small / more smaller", ok: false, why: "هەڵە: more smaller بەراوردی دووبارەیە." }
        ],
        xray: "لە بۆشایی یەکەمدا تەنها big enough دروستە ← یەکسەر B!"
      }
    ]
  },

  {
    id: "g11",
    unit: 3,
    lesson: "Unit 3 • Lesson 1",
    titleKu: "بکەر دیار و بکەر نادیار",
    titleEn: "Active & Passive Voice (All Tenses + going to + by agent)",
    heat: "hot",
    wzariCount: 42,
    summaryKu: "بەرزترین بابەتی تەنیا لە هەموو وزاری (٤٢ جار)! قوفڵی (be + V3) لە هەموو کاتەکاندا.",
    steps: [
      {
        badge: "هەنگاوی ١",
        style: "default",
        title: "بزانە ڕستەکە Activeـە یان Passive؟",
        desc: "بپرسە: ئایا بکەری سەرەتای ڕستەکە خۆی کارەکە دەکات یان کارەکە لەسەر ئەو دەکرێت؟ (The flower arrangements ناتوانن خۆیان تەواو بکەن ← Passive). بوونی (by + ئەنجامدەر) نیشانەیەکی تری بەهێزی Passiveـە.",
        formula: "Active: Subject + Verb + Object   →   Passive: Object + [be-family] + V3 (+ by agent)"
      },
      {
        badge: "هەنگاوی ٢",
        style: "gold",
        title: "قوفڵی زێڕینی ٧ کاتەکە (هەموویان = be + V3!)",
        desc: "بۆ هەموو کاتەکان هەر یەک قوفڵە: کۆمەڵەی be بەپێی کاتەکە + شێوەی سێیەم (V3):",
        formula: "1) Present Simple:      is / are + V3\n2) Present Cont. (now): is / are + being + V3\n3) Past Simple (ago):   was / were + V3\n4) Past Cont.:          was / were + being + V3\n5) Present Perfect:     has / have + been + V3\n6) Modals (will/must):  modal + be + V3   |   modal + have been + V3\n7) Going to:            is / are + going to be + V3"
      },
      {
        badge: "هەنگاوی ٣",
        style: "red",
        title: "بکوژی ٣ چرکەیی بۆ تەڵەکانی ٢٠٢٥–٢٠٢٦!",
        desc: "ئەمانە هەمیشە لەسەرەتادا بیسڕەوە:\n١) نەبوونی V3 (will be finish / were being arrest).\n٢) تێکدانی تاک و کۆ (The report ARE going to... / Work ARE being done / equipment HAVE... ← equipment هەمیشە تاکە = HAS!).\n٣) بوونی was been / is been / has to been (هەرگیز نایەن!).\n٤) ڕستەی بێ بەرکار (broken down / empty) نابنە Passive!",
        formula: "equipment / work / information / news = تاک (is / has)!"
      }
    ],
    locks: [
      "قوفڵی Passive: هیچ کاتێک بە بێ (کۆمەڵەی be + V3) نابێتە بکەر نادیار!",
      "equipment (ئامێر و کەلوپەل) ناوی نەژمێردراوە و هەمیشە تاکە (hasn't been set up)!"
    ],
    traps: [
      "تەڵەی ٢٠٢٥ خولی دووەم: The workshop and café equipment ___ (equipment تاکە ← hasn't been set up yet / will be finished!).",
      "تەڵەی ٢٠٢٦ خولی دووەم: A city (تاک) has to be chosen ← The organizers (کۆ) have to choose a city!"
    ],
    questions: [
      {
        id: "g11-q1",
        year: "2025 خولی یەکەم",
        stem: "‘...............’ is the correct passive sentence.",
        options: [
          { k: "A", text: "The full NY conference report are going to be published by tomorrow.", ok: false, why: "تەڵەی تاک و کۆ! report تاکە دەبوو is بێت نەک are." },
          { k: "B", text: "My car has broken down by the end of the road.", ok: false, why: "تەڵە! break down کاری تێنەپەڕە و لێرە Activeـە، by the end واتا لای کۆتایی شەقام!" },
          { k: "C", text: "Alexandria founded by Alexander the Great over 2,300 years ago.", ok: false, why: "تەڵە! was ونە (دەبوو was founded بێت)." },
          { k: "D", text: "The project successes and failures have already been noted.", ok: true, why: "ڕاستە: بکەری کۆ + have already been + V3 (noted)." }
        ],
        xray: "A: تاک لەگەڵ are (مرد) | B: Activeـە (مرد) | C: بێ was (مرد) ← D!"
      },
      {
        id: "g11-q2",
        year: "2026 خولی یەکەم",
        stem: "The flower arrangements for the Hall ............... now.",
        options: [
          { k: "A", text: "are finishing", ok: false, why: "هەڵە: ئەمە Activeـە، گوڵەکان خۆیان خۆیان تەواو ناکەن!" },
          { k: "B", text: "were finished", ok: false, why: "هەڵە: ڕستەکە now ی تێدایە نەک ڕابردوو." },
          { k: "C", text: "is finished", ok: false, why: "هەڵە: arrangements کۆیە و now پێویستی بە being هەیە." },
          { k: "D", text: "are being finished", ok: true, why: "ڕاستە: بکەری کۆ + now + Passive → are being + V3." }
        ],
        xray: "arrangements (کۆ) + now (بەردەوام) + Passive → are being finished!"
      }
    ]
  },

  {
    id: "g12",
    unit: 3,
    lesson: "Unit 3 • Lessons 2 & 3",
    titleKu: "دڵنیابوون و لەوانەبوون (لە ئێستا و ڕابردوودا)",
    titleEn: "Certainty & Possibility (Present & Past Modals)",
    heat: "hot",
    wzariCount: 39,
    summaryKu: "جیاکردنەوەی دڵنیایی (must / can't / couldn't) لە گومان و لەوانەبوون (may / might / could).",
    steps: [
      {
        badge: "هەنگاوی ١",
        style: "gold",
        title: "دڵنیاییە (١٠٠٪) یان لەوانەبوون (٥٠٪)؟",
        desc: "• دڵنیایی ئەرێ = must (بەدڵنیاییەوە وایە)\n• دڵنیایی نەرێ = can't / couldn't (مەحاڵە وابێت! هەرگیز mustn't بۆ دڵنیابوون نایەت!)\n• لەوانەبوون = may (not) / might (not) / could (بەڵام could not بۆ دڵنیابوونە نەک لەوانەبوون!).",
        formula: "Certainty: must (+) / can't, couldn't (-)   |   Possibility: may, might, could"
      },
      {
        badge: "هەنگاوی ٢",
        style: "default",
        title: "ئێستایە یان ڕابردوو؟ (فۆرمولەکان)",
        desc: "تەماشای کاتی ڕستەی بەڵگەکە بکە! (won / arrived / was / last year = ڕابردوو ← پێویستی بە have + V3 هەیە!)",
        formula: "Present Active:  modal + Base  /  modal + be + V-ing\nPast Active:     modal + have + V3\nPast Passive:    modal + have + been + V3"
      },
      {
        badge: "هەنگاوی ٣",
        style: "red",
        title: "سڕینەوەی خێرای هەڵە ڕێزمانیەکان + تەڵەی maybe",
        desc: "• دوای مۆدێڵ هەرگیز has / had / being / V2 نایەت! تەنها have + V3!\n• maybe (بە یەک وشە) هاوەڵکارە و کار نییە؛ بۆ کار دەبێت may be (دوو وشە) بێت!\n• هەندێکجار must have passed و can't have failed هەردووکیان هەمان مانان ← Both (A and B)!",
        formula: "✗ can't had practiced   ✗ must have being   ✗ may have not (دەبێت may not have بێت!)"
      }
    ],
    locks: [
      "دەستەواژەی No one knows for sure / I'm not sure = لەوانەبوون (may / might / could).",
      "لە نەرێی ڕابردوودا not دەچێتە دوای مۆدێڵەکە نەک دوای have: may not have practiced (✗ may have not!)."
    ],
    traps: [
      "تەڵەی ٢٠٢٦ خولی دووەم: Raz was very happy. She ___ the driving test. (A: must have passed / B: can't have failed ← هەردووکیان هەمان مانان ← D: Both A and B!).",
      "تەڵەی ٢٠٢٦ خولی یەکەم: The bus arrived late. It can't have left on time."
    ],
    questions: [
      {
        id: "g12-q1",
        year: "2026 خولی دووەم",
        stem: "Raz was very happy. She ............... the driving test.",
        options: [
          { k: "A", text: "must have passed", ok: false, why: "ڕاستە (دڵنیاین دەرچووە) — بەڵام Bیش بخوێنەوە!" },
          { k: "B", text: "can’t have failed", ok: false, why: "ئەمەش هەمان مانای هەیە (مەحاڵە کەوتبێت)!" },
          { k: "C", text: "might have failed", ok: false, why: "هەڵە: پێچەوانەی دڵخۆشییەکەیەتی." },
          { k: "D", text: "Both (A and B) are correct", ok: true, why: "ڕاستە! must have passed = can't have failed لە مانادا یەکسانن." }
        ],
        xray: "ئاگاداربە! دڵنیایی ئەرێ (must have passed) = دڵنیایی نەرێ لەگەڵ پێچەوانە (can't have failed)!"
      },
      {
        id: "g12-q2",
        year: "2025 خولی دووەم",
        stem: "No one knows for sure, but the ancient boat that was carrying the jewellery ......... up to ten metres long.",
        options: [
          { k: "A", text: "must have being", ok: false, why: "هەڵە: دوای have هەرگیز being نایەت، هەروەها No one knows بۆ دڵنیایی نییە." },
          { k: "B", text: "could had been", ok: false, why: "هەڵە: دوای مۆدێڵ (could) هەرگیز had نایەت، دەبێت have بێت." },
          { k: "C", text: "might have been", ok: true, why: "ڕاستە: لەوانەبوون لە ڕابردوودا (might + have + been)." },
          { k: "D", text: "may have be", ok: false, why: "هەڵە: دوای have دەبێت V3 (been) بێت نەک be." }
        ],
        xray: "بە قوفڵی (modal + have + V3) تەنها C لە ڕێزماندا دروستە!"
      }
    ]
  },

  {
    id: "g13",
    unit: 3,
    lesson: "Unit 3 • Lesson 4",
    titleKu: "بکەرنادیاری فەرمی و نافەرمی",
    titleEn: "Formal & Informal Impersonal Passive (It is said/thought/believed that...)",
    heat: "cool",
    wzariCount: 16,
    summaryKu: "جیاوازیی گواستنەوەی بۆچوون بە شێوازی نافەرمی (People say) و فەرمی (It is said).",
    steps: [
      {
        badge: "هەنگاوی ١",
        style: "gold",
        title: "فەرمی (Formal/Passive) یان نافەرمی (Informal/Active)؟",
        desc: "• فەرمی (Formal / Passive): هەمیشە بە It + is + (said / thought / believed / hoped) + that دەست پێ دەکات!\n• نافەرمی (Informal / Active): بە People / They / Many people / A lot of people + say / think / believe / hope + that دەست پێ دەکات.",
        formula: "Formal (Passive):   It is said / thought / believed / hoped + that ...\nInformal (Active):  People / They + say / think / believe / hope + that ..."
      },
      {
        badge: "هەنگاوی ٢",
        style: "red",
        title: "چاودێریی دوو هەڵەی کوشندە!",
        desc: "١) لە فەرمیدا دەبێت (is) و (V3) هەردووکیان هەبن (✗ It thought / ✗ It is believe / ✗ It has thought).\n٢) لە بۆشایی دووەمدا ئاگاداربە زۆرجار بەشەکەی دوای that خۆی بکەرنادیارە (was destroyed / were buried)!",
        formula: "It is believed that the ancient city was destroyed by an earthquake."
      }
    ],
    locks: [
      "Formal = It is + V3 (said/thought/believed/hoped) + that.",
      "Informal = People/They + Base (say/think/believe/hope) + that — ئاگاداربە Many people کۆیە (✗ Many people has thought)!"
    ],
    traps: [
      "تەڵەی ٢٠٢٥ خولی یەکەم: It ___ that great secrets ___ deep in the ground → is thought / were buried (بکەرنادیار لە هەردوو لا!).",
      "تەڵەی ٢٠٢٥ خولی دووەم: داوای formal دەکات، کەچی B, C, D هەموویان نافەرمین (They say / People say) ← تەنها A (It is said) فەرمییە!"
    ],
    questions: [
      {
        id: "g13-q1",
        year: "2025 خولی یەکەم",
        stem: "It ............... that great secrets ............... deep in the ground.",
        options: [
          { k: "A", text: "thought / buries", ok: false, why: "هەڵە: is ونە و secrets کۆیە و بکەرنادیارە." },
          { k: "B", text: "is thought / were buried", ok: true, why: "ڕاستە: It is thought (فەرمی) + secrets were buried (بکەرنادیاری ڕابردوو)." },
          { k: "C", text: "was thought / are bury", ok: false, why: "هەڵە: دوای are دەبێت buried بێت نەک bury." },
          { k: "D", text: "has thought / are been buried", ok: false, why: "هەڵە: has thought بکەردیارە و are been بوونی نییە!" }
        ],
        xray: "It + is + V3 ← تەنها B قوفڵی هەردوو بۆشاییەکە دەپێکێت!"
      },
      {
        id: "g13-q2",
        year: "2026 خولی یەکەم",
        stem: "............... the ancient city ............... by an earthquake.",
        options: [
          { k: "A", text: "People believe / has destroyed", ok: false, why: "هەڵە: شارەکە خۆی وێران نەکردووە، بکەرنادیارە (by an earthquake)." },
          { k: "B", text: "It is believed that / was destroyed", ok: true, why: "ڕاستە: It is believed that + بکەرنادیاری ڕابردوو (was destroyed)." },
          { k: "C", text: "A lot of people believe that / was been destroyed", ok: false, why: "هەڵە: was been بوونی نییە!" },
          { k: "D", text: "It is believe / has been destroyed", ok: false, why: "هەڵە: دەبێت believed بێت نەک believe و that یش ونە." }
        ],
        xray: "by an earthquake = Passive ← A و C دەمرن؛ It is believe هەڵەیە ← B!"
      }
    ]
  },

  {
    id: "g14",
    unit: 5,
    lesson: "Unit 5 • Lesson 1",
    titleKu: "بەراوردکردنی چەندێتی (ڕێژەی سەدی و کەرتەکان)",
    titleEn: "Comparing Quantities (Percentages, Fractions & Multiples)",
    heat: "hot",
    wzariCount: 28,
    summaryKu: "گۆڕینی ڕێژەی سەدی (%) بۆ کەرت (a/b) و بەپێچەوانەوە + ڕێنووسی ڕاستی کەرتەکان.",
    steps: [
      {
        badge: "هەنگاوی ١",
        style: "gold",
        title: "خشتەی زێڕینی ١١ ژمارەکەی سەنڕایز (هەمیشە هەر لەمانەن!)",
        desc: "تەواوی پرسیارەکانی وزاری تەنها لەم ١١ جووتە دێنەوە:",
        formula: "5% = 1/20 (a twentieth)       |  10% = 1/10 (a tenth)         |  12.5% = 1/8 (an eighth)\n20% = 1/5 (a fifth)           |  25% = 1/4 (a quarter)        |  33.3% = 1/3 (a third)\n40% = 2/5 (two fifths)        |  50% = 1/2 (a half)           |  60% = 3/5 (three fifths)\n66.6/66.7% = 2/3 (two thirds) |  75% = 3/4 (three quarters)   |  80% = 4/5 (four fifths)"
      },
      {
        badge: "هەنگاوی ٢",
        style: "default",
        title: "قوفڵی ڕێنووس و کۆکردنەوەی کەرت!",
        desc: "• ئەگەر سەرەوە (١) بوو ← a/an + ژمارەی ڕیزبەندی بێ s (a fifth, an eighth, a twentieth).\n• ئەگەر سەرەوە لە (١) زیاتر بوو ← ژمارەی ئاسایی (two, three, four) + ژمارەی ڕیزبەندی بە s (two fifths, three quarters, two thirds)!",
        formula: "✓ an eighth (چونکە بە بزوێن دەست پێ دەکات)   ✗ a eighth   ✗ second thirds   ✗ two fifth"
      },
      {
        badge: "هەنگاوی ٣",
        style: "green",
        title: "هاوکێشەی خێرای حسابکردن",
        desc: "بۆ گۆڕینی کەرت بۆ سەدی: کەرتەکە × ١٠٠ (بۆ نموونە 2/5 × 100 = 40%). بۆ سەدی بۆ کەرت: ژمارەکە دابەش ١٠٠ و سادەکردنەوە (80/100 = 4/5).",
        formula: "Multiples: twice as ... as | three/four/ten times + comparative/as...as (10 times deeper)"
      }
    ],
    locks: [
      "a twentieth (5% = 1/20) بێ sـە و a ی لەپێشە (نەک an، نەک one twenty، نەک a twentieths!).",
      "سەرەوە هەمیشە ژمارەی ئاساییە (two, three, four) هەرگیز (second, third) نییە!"
    ],
    traps: [
      "تەڵەی ٢٠٢٥ خولی دووەم: 5% = a twentieth (بژاردە تەڵەکان: one twenty, an twentieth, a twentieths).",
      "تەڵەی ٢٠٢٦ خولی یەکەم: 40% ≠ a fifth (40% = two fifths!)؛ تەنها a quarter = 25% ڕاستە!"
    ],
    questions: [
      {
        id: "g14-q1",
        year: "2025 خولی یەکەم",
        stem: "‘A fifth’ is the same as ..............., but ‘12.5%’ is equal to ............... .",
        options: [
          { k: "A", text: "40%, a tenth", ok: false, why: "هەڵە: a fifth = 1/5 = 20% نەک 40%." },
          { k: "B", text: "20%, a twentieth", ok: false, why: "تەڵە! نیوەی یەکەم ڕاستە بەڵام 12.5% = 1/8 (an eighth) نەک 1/20 (5%)." },
          { k: "C", text: "ten percent, half", ok: false, why: "هەڵە: هەردووکیان هەڵەن." },
          { k: "D", text: "twenty percent, an eighth", ok: true, why: "ڕاستە: 1/5 = 20% (twenty percent) و 12.5% = 1/8 (an eighth)." }
        ],
        xray: "1/5 = 20% و 12.5% = 1/8 (an eighth) ← ڕاستەوخۆ D!"
      },
      {
        id: "g14-q2",
        year: "2026 خولی یەکەم",
        stem: "If we change ......... to ........., it will be ......... .",
        options: [
          { k: "A", text: "40% / fraction / a fifth", ok: false, why: "هەڵە: 40% دەبێتە two fifths نەک a fifth." },
          { k: "B", text: "a quarter / percentage / 25%", ok: true, why: "ڕاستە: a quarter = 1/4 = 25%." },
          { k: "C", text: "twenty percent / fraction / two fifths", ok: false, why: "هەڵە: 20% = a fifth نەک two fifths." },
          { k: "D", text: "a twentieth / percentage / 10%", ok: false, why: "هەڵە: a twentieth = 5% نەک 10%." }
        ],
        xray: "خشتەی زێڕین: a quarter = 25% ← B!"
      }
    ]
  },

  {
    id: "g15",
    unit: 5,
    lesson: "Unit 5 • Lesson 2",
    titleKu: "ئامرازەکانی لێکدەر لەگەڵ ڕانەبردوو و داهاتوو",
    titleEn: "Conjunction + Present Simple + Future Simple",
    heat: "cool",
    wzariCount: 12,
    summaryKu: "یاسای قەدەغەکردنی will لەدوای (When, After, Before, As soon as, As)!",
    steps: [
      {
        badge: "هەنگاوی ١",
        style: "gold",
        title: "قوفڵی پیرۆز: هەرگیز will/going to لە دوای ئامرازی کات نایەت!",
        desc: "دوای (When, After, Soon after, As soon as, Before, As) هەمیشە ڕانەبردووی سادە (V1 / V-s) دێت، و لە ڕستەکەی تردا داهاتووی سادە (will / going to + Base یان Passive: will be + V3) دێت!",
        formula: "Conjunction + Present Simple (V1 / V-s)  ,  Future Simple (will + Base / will be + V3)"
      },
      {
        badge: "هەنگاوی ٢",
        style: "red",
        title: "تەڵەی تاک و کۆ و Passive + گۆڕینی After بۆ Before",
        desc: "• ئاگاداربە! ئەگەر بکەری ڕانەبردووەکە تاک بوو (the school / the plant cover / he) دەبێت s ی کەسی سێیەم وەربگرێت (gets / disappears / rises)!\n• لە ڕستەی پرسیاریدا will دێتە پێش بکەر: As the world's population rises, will we soon face a food crisis?",
        formula: "After A, B  =  Before B, A   |   When the school gets..., all classrooms will be repainted."
      }
    ],
    locks: [
      "قەدەغە: When + will / After + will / Before + will هەمیشە هەڵەن!",
      "لەگەڵ تاک (population / plant cover / school) پیتی s ی فرمانەکە بیر مەکە (rises, disappears, gets)!"
    ],
    traps: [
      "تەڵەی ٢٠٢٦ خولی دووەم: ___ the school gets more money, all the classrooms ___ → When / will be repainted (Passive داهاتوو!).",
      "تەڵەی ٢٠٢٦ خولی یەکەم: Soon after I get home, I'll start my homework (تەنها ڕستەی ڕاست لەناو ٤ یونتدا!)."
    ],
    questions: [
      {
        id: "g15-q1",
        year: "2026 خولی دووەم",
        stem: "............... the school gets more money, all the classrooms ............... .",
        options: [
          { k: "A", text: "When / will be repainted", ok: true, why: "ڕاستە: When + ڕانەبردووی سادە (gets) + داهاتووی بکەرنادیار (will be repainted)." },
          { k: "B", text: "After / had repainted", ok: false, why: "هەڵە: gets ڕانەبردووە، لەگەڵ had نایەت و پۆلەکان خۆیان بۆیاخ ناکەن." },
          { k: "C", text: "As / will repaint", ok: false, why: "تەڵەی Active/Passive! پۆلەکان بۆیاخ دەکرێن (will be repainted) نەک بۆیاخ دەکەن." },
          { k: "D", text: "While / were repainting", ok: false, why: "هەڵە: کاتی ڕابردوو و Activeـە." }
        ],
        xray: "gets (ڕانەبردوو) ← لایەکەی تر will دەوێت + classrooms (Passive) ← A!"
      }
    ]
  },

  {
    id: "g16",
    unit: 5,
    lesson: "Unit 5 • Lesson 3",
    titleKu: "شێوازەکانی مەرج (یەکەم، دووەم، سێیەم و If only)",
    titleEn: "Conditional Forms (1st, 2nd, 3rd & If only / I wish)",
    heat: "hot",
    wzariCount: 40,
    summaryKu: "سێیەم بەرزترین بابەتی وزاری (٤٠ جار)! تێپەڕین لە مەرجی ڕاستەقینەوە بۆ خەیاڵ و پەشیمانیی ڕابردوو.",
    steps: [
      {
        badge: "هەنگاوی ١",
        style: "gold",
        title: "نەخشەی ٣ پلیکانەی مەرج (یەک تەماشاکردن = ١٠٠٪)",
        desc: "هەمیشە تەماشای ئەو لایە بکە کە پڕکراوەتەوە (یان پەیوەندیی هەردوو لا لە بژاردەکاندا بپشکنە):",
        formula: "1st (ئەگەری ڕاستەقینە):  If + Present Simple (V1/V-s)  ,  will / can / may + Base\n2nd (خەیاڵی ئێستا):     If + Past Simple (V2 / were)  ,  would / could / might + Base\n3rd (پەشیمانیی ڕابردوو): If / If only + had + V3       ,  would / could / might + have + V3"
      },
      {
        badge: "هەنگاوی ٢",
        style: "default",
        title: "قوفڵی If only و Passive لەناو مەرجی سێیەمدا",
        desc: "• If only + had + V3 = I wish + had + V3 (واتا پەشیمانی لە شتێک کە لە ڕابردوودا ڕووینەدا = unreal past!).\n• ئاگاداری Passive بە لە مەرجی سێیەمدا: had(n't) been + V3 , would/might/could have been + V3!",
        formula: "If the grassland hadn't been replaced, the disaster might have been avoided."
      },
      {
        badge: "هەنگاوی ٣",
        style: "red",
        title: "تەڵە کوشندەکانی ٢٠٢٥–٢٠٢٦!",
        desc: "• تەڵەی کورتکراوە: 'd لە ڕستەی if دا = had + V3، لە ڕستەی ئەنجامدا = would!\n• تەڵەی (and kept): لە ٢٠٢٦دا هاتووە: If you ___ a real change, you ___ discomfort and kept moving forward — چونکە kept ڕابردووی سادەیە نەک V3، ئاگاداربە A/B/C هەموویان هەڵەن یان دەبێت لەگەڵ kept بگونجێت (would have accepted + kept = هەڵەیە چونکە دوای and دەبێت هاوتابێت! → D: All of them are incorrect!).\n• قەدەغە: هەرگیز will/would لە ناو ڕستەی If دا نایەت!",
        formula: "✗ If you would...   ✗ would have + V2   ✗ might had reduced   ✓ might have reduced"
      }
    ],
    locks: [
      "If only we had brought... = I wish we had brought... (پەشیمانین کە نەمانهێنا!).",
      "مەرجی ٣ لە وەڵامدا هەمیشە ٣ وشەیە لە Active (would/might/could + have + V3) و ٤ وشەیە لە Passive (might + have + been + V3)!"
    ],
    traps: [
      "تەڵەی ٢٠٢٦ خولی یەکەم: If only the farmers had used..., they might have reduced (نەک might had reduced!).",
      "تەڵەی ٢٠٢٦ خولی دووەم: دوای and kept (کاتی ڕابردوو) هیچیان لەگەڵ would accept یان would have accepted ناگونجێن ← All of them are incorrect!"
    ],
    questions: [
      {
        id: "g16-q1",
        year: "2025 خولی یەکەم",
        stem: "I wouldn’t ............... here if I ............... the choice.",
        options: [
          { k: "A", text: "live / had", ok: true, why: "ڕاستە: مەرجی دووەم (wouldn't + Base [live] / if + Past Simple [had])." },
          { k: "B", text: "live / has", ok: false, why: "هەڵە: has ڕانەبردووە و لەگەڵ I نایەت." },
          { k: "C", text: "have lived / have", ok: false, why: "هەڵە: مەرجی ٣ لەگەڵ ڕانەبردوو تێکەڵ ناکرێت." },
          { k: "D", text: "lived / had", ok: false, why: "هەڵە: دوای wouldn't دەبێت چاوگ (live) بێت نەک lived." }
        ],
        xray: "wouldn't + Base (live) + Past Simple (had) ← ڕاستەوخۆ A!"
      },
      {
        id: "g16-q2",
        year: "2026 خولی یەکەم",
        stem: "If only the farmers ......... less intensive techniques, they might ......... the disaster.",
        options: [
          { k: "A", text: "used / reduced", ok: false, why: "هەڵە: دوای might هەرگیز reduced بە تەنها نایەت." },
          { k: "B", text: "had used / have reduced", ok: true, why: "ڕاستە: مەرجی سێیەم (If only + had + V3 , might + have + V3)." },
          { k: "C", text: "had used / had reduced", ok: false, why: "تەڵە! دوای might دەبێت have بێت نەک had!" },
          { k: "D", text: "uses / reduce", ok: false, why: "هەڵە: farmers کۆیە و If only بۆ ڕابردووی پەشیمانییە." }
        ],
        xray: "دوای might تەنها (have + V3) دروستە ← B!"
      }
    ]
  },

  {
    id: "g17",
    unit: 5,
    lesson: "Unit 5 • Lesson 3B",
    titleKu: "گۆڕینەکانی Unless / As long as / Or / To...need to",
    titleEn: "Conditional Transformations (Unless, As long as, Or, To...need to)",
    heat: "hot",
    wzariCount: 32,
    summaryKu: "یەکسانکردنی ڕستەکان بە هەمان مانا — یەکێک لە خۆشەویستترین پرسیارەکانی لیژنەی وزاری!",
    steps: [
      {
        badge: "هەنگاوی ١",
        style: "gold",
        title: "هاوکێشەی یەکسانبوون (مەنتقی ماتماتیکی!)",
        desc: "بە تەنها ئەم ٣ هاوکێشەیە هەموو پرسیارێک دەشکێنیت:",
        formula: "1) as long as  =  if (ئەرێ: هەتاوەکو / ئەگەر)\n2) unless      =  if ... not (مەگەر: خۆی نەرێیە! بۆیە ڕستەی دوای unless هەمیشە ئەرێیە!)\n3) ... , OR ...  =  Unless ..., ...  (یان If ... not, ...)"
      },
      {
        badge: "هەنگاوی ٢",
        style: "default",
        title: "گۆڕینی Or بۆ Unless و As long as",
        desc: "• هەنگاوی ١: need to / have to / must و وشەی or لادەبەین.\n• بۆ Unless: ڕستەی دووەم دەستکاری ناکەین (هەر وەک خۆی دەمێنێتەوە!).\n• بۆ As long as: ڕستەی دووەم پێچەوانە دەکەینەوە (won't → will / will get worse → won't get worse)!",
        formula: "She needs to make enough money, or she won't buy a house.\n= Unless she makes enough money, she won't buy a house.\n= As long as she makes enough money, she will buy a house."
      },
      {
        badge: "هەنگاوی ٣",
        style: "green",
        title: "یاسای (To + Base ..., Subj + need to / should + Base)",
        desc: "١) To و need to/should لادەبەین.\n٢) شوێنی هەردوو ڕستەکە دەگۆڕینەوە (ڕستەی مەرج دێتە سەرەتا لەگەڵ If/As long as).\n٣) بۆ ڕستەی دووەم (بکەر + will) زیاد دەکەین!",
        formula: "To have fresh food, people should use hydroponics.\n= As long as people use hydroponics, they will have fresh food."
      }
    ],
    locks: [
      "قەدەغە: unless + not (وەک unless she doesn't...) هەمیشە هەڵەیە! چونکە unless خۆی not ی تێدایە!",
      "قەدەغە: unless ... , or ... (نابێت or و unless پێکەوە بن!)."
    ],
    traps: [
      "تەڵەی ٢٠٢٥ خولی دووەم: You won't lose weight UNLESS you eat less and exercise regularly. (بێ ئەوەی بخۆیت کەم، کێش دانابەزێنیت!).",
      "تەڵەی as long as: ئەگەر مانا نەرێ بێت (You won't lose weight as long as you eat less) هەڵەیە لە مانادا!"
    ],
    questions: [
      {
        id: "g17-q1",
        year: "2025 خولی دووەم",
        stem: "You ............... weight ............... you eat less and exercise regularly.",
        options: [
          { k: "A", text: "wouldn’t lose / if", ok: false, why: "هەڵە: مەرجی ٢ (wouldn't) لەگەڵ ڕانەبردوو (eat) نایەت." },
          { k: "B", text: "will not lose / unless", ok: true, why: "ڕاستە: کێش دانابەزێنیت مەگەر کەمتر بخۆیت و وەرزش بکەیت (مەرجی ١ + مانای تەواو)." },
          { k: "C", text: "will lose / if no", ok: false, why: "هەڵە: if no بوونی نییە لە ڕێزماندا." },
          { k: "D", text: "won’t lose / as long as", ok: false, why: "تەڵەی مانا! دەڵێت کێش دانابەزێنیت ئەگەر وەرزش بکەیت (پێچەوانەیە!)." }
        ],
        xray: "A کاتەکەی هەڵەیە، C بێ مانایە، D ماناکەی پێچەوانەیە ← B!"
      },
      {
        id: "g17-q2",
        year: "تاقیکردنەوەی وزاری نموونەیی",
        stem: "She needs to make enough money, or she won’t be able to buy a house. This is equal to:",
        options: [
          { k: "A", text: "As long as she makes enough money, she will be able to buy a house.", ok: true, why: "ڕاستە: or لابرا و بۆ as long as ڕستەی دووەم پێچەوانە کرایەوە (won't → will)." },
          { k: "B", text: "Unless she makes enough money, she will be able to buy a house.", ok: false, why: "هەڵە: لەگەڵ unless نابێت ڕستەی دووەم پێچەوانە بکرێتەوە!" },
          { k: "C", text: "She won’t be able to buy a house if only she makes enough money.", ok: false, why: "هەڵە: if only بۆ مەرجی ٣ و پەشیمانییە." },
          { k: "D", text: "She won’t be able to buy a house unless she doesn’t make enough money.", ok: false, why: "تەڵەی قەدەغە! unless و doesn't پێکەوە نایەن!" }
        ],
        xray: "قوفڵی Or → As long as (پێچەوانەکردنی ڕستەی دووەم) ← ڕاستەوخۆ A!"
      }
    ]
  },

  {
    id: "g18",
    unit: 6,
    lesson: "Unit 6 • Lesson 1",
    titleKu: "نیمچەڕستەی تەواو و کورتکراوە",
    titleEn: "Full & Reduced Relative Clauses",
    heat: "cool",
    wzariCount: 15,
    summaryKu: "کەی دەتوانین (who / which / that) لاببەین و ڕستەکە بکەینە کورتکراوە (Reduced)؟",
    steps: [
      {
        badge: "هەنگاوی ١",
        style: "gold",
        title: "یاسای ٢ چرکەیی! تەماشای وشەی دوای (who / which / that) بکە:",
        desc: "• ئەگەر لە دوای who/which/that بکەر (ناو یان جێناو: I, you, he, Azad, people) هەبوو ← ئەوا جێناوی پەیوەندییەکە Objectـە و **دەکرێت لاببرێت** (Reduced)!\n• ئەگەر لە دوای who/which/that ڕاستەوخۆ فرمان (Verb) هەبوو ← ئەوا Subjectـە و **بە هیچ شێوەیەک لانابرێت** (تەنها Full دەبێت)!",
        formula: "who/which/that + Subject + Verb  →  Object → دەکرێت لاببرێت (Reduced ✓)\nwho/which/that + Verb            →  Subject → لانابرێت (Reduced ✗)"
      },
      {
        badge: "هەنگاوی ٢",
        style: "red",
        title: "تەڵەی دووبارەکردنەوەی جێناوی بەرکار + تەڵەی هاوەڵکاری چەندێتی",
        desc: "• قەدەغەی گەورە: هەرگیز it/him/her/them لە کۆتایی ڕستەی پەیوەندیدا دووبارە مەکەرەوە! (✗ I have two sisters which I love THEM).\n• ئەگەر always/often/usually لە نێوان who و فرماندا هات، هەر وەک فرمان حیسابە (لانابرێت!).",
        formula: "✓ The book (which) you gave me.   |   ✗ The book which you gave me it."
      }
    ],
    locks: [
      "Reduced Relative Clause = بوونی دوو (ناو/جێناو) بەدوای یەکدا بێ who/which/that (وەک: The phone I bought / The friend you met).",
      "لە پرسیاری (The underlined relative pronoun is...) ئەگەر دوایەکەی بکەر بوو ← not necessary / can be cancelled / object = All of these!"
    ],
    traps: [
      "تەڵەی وزاری: I read the book which you gave me ← which دوای you (بکەر) هاتووە ← not necessary + can be cancelled + object = D: All of these!",
      "تەڵەی کۆتایی: The man who I met HIM هەڵەیە چونکە him دووبارەیە!"
    ],
    questions: [
      {
        id: "g18-q1",
        year: "تاقیکردنەوەی وزاری",
        stem: "‘I read the book which you gave me.’ The underlined relative pronoun (which) is ............... .",
        options: [
          { k: "A", text: "not necessary", ok: false, why: "ڕاستە — بەڵام B و Cیش بخوێنەوە!" },
          { k: "B", text: "can be cancelled", ok: false, why: "ئەمەش ڕاستە (دەتوانرێت لاببرێت)!" },
          { k: "C", text: "object", ok: false, why: "ئەمەش ڕاستە (چونکە دوایەکەی you بکەرە)!" },
          { k: "D", text: "all of these", ok: true, why: "ڕاستە: چونکە دوای which بکەر (you) هاتووە، هەر سێ سیفەتەکەی هەیە." }
        ],
        xray: "which + Subject (you) = Object = not necessary = can be cancelled ← D!"
      }
    ]
  },

  {
    id: "g19",
    unit: 6,
    lesson: "Unit 6 • Lesson 2",
    titleKu: "نیمچەڕستەکانی when / where / why / who / which",
    titleEn: "Clauses Introduced by when, where, why, who, which, how, what",
    heat: "hot",
    wzariCount: 29,
    summaryKu: "ناسینەوەی وشەی پێش بۆشاییەکە (کات، شوێن، هۆکار، مرۆڤ، بێگیان) + تەڵەی قووڵی where بەراورد بە which!",
    steps: [
      {
        badge: "هەنگاوی ١",
        style: "gold",
        title: "نەخشەی ٦ وشە سەرەکییەکە (تەماشای پێش بۆشاییەکە بکە)",
        desc: "• کات (year, day, century, decade, Grade 12, time, moment) → when\n• شوێن (city, hostel, island, office, place, inn, hall, bay) → where\n• هۆکار (reason, That's ..., surprised/amazed/shocked) → why\n• مرۆڤ → who (یان that)  |  بێگیان/شت → which (یان that)",
        formula: "time → when  |  place → where  |  reason → why  |  person → who  |  thing → which"
      },
      {
        badge: "هەنگاوی ٢",
        style: "red",
        title: "گەورەترین تەڵەی وزاری: جیاوازیی where و which بۆ شوێن!",
        desc: "ئەگەر پێش بۆشاییەکە شوێن بوو (وەک city / hostel / museum)، تەماشای دوای بۆشاییەکە بکە:\n• ئەگەر لە دوای بۆشاییەکە ڕاستەوخۆ فرمان هات (___ showed photos / ___ is huge) ← تەنها which (یان that) بەکاردێت، هەرگیز where نایەت!\n• ئەگەر لە دوای بۆشاییەکە بکەر هات و ئامرازی شوێن (in/at) نەبوو (___ we stayed) ← where بەکاردێت!",
        formula: "✓ The hostel WHERE we stayed.   |   ✓ The museum WHICH showed photos. (✗ where showed)"
      }
    ],
    locks: [
      "Grade 12 / 1991 / childhood = کاتن ← when! (Grade 12 was when I decided my future career — ٢٠٢٥!).",
      "reason هەمیشە لەگەڵ why دێت (✗ reason which / ✗ reason when)."
    ],
    traps: [
      "تەڵەی ٢٠٢٥ خولی یەکەم: Grade 12 was ___ I decided my future career → when (چونکە پۆلی ١٢ ماوەی کاتە، نەک شوێن!).",
      "تەڵەی Find the wrong one: Silemani was the city WHY... / the reason WHEN... ← هەردووکیان هەڵەن!"
    ],
    questions: [
      {
        id: "g19-q1",
        year: "2025 خولی یەکەم",
        stem: "Grade 12 was ............... I decided my future career.",
        options: [
          { k: "A", text: "when", ok: true, why: "ڕاستە: پۆلی ١٢ ئاماژەیە بۆ کات/قۆناغی تەمەن ← when." },
          { k: "B", text: "where", ok: false, why: "تەڵە! پۆلی ١٢ شوێنێکی جوگرافی نییە." },
          { k: "C", text: "who", ok: false, why: "هەڵە: مرۆڤ نییە." },
          { k: "D", text: "which", ok: false, why: "هەڵە: کاتە و پێشەکەی wasـە (clause introduced by when)." }
        ],
        xray: "Grade 12 = کاتی خوێندن ← when!"
      }
    ]
  },

  {
    id: "g20",
    unit: 6,
    lesson: "Unit 6 • Lesson 3",
    titleKu: "نیمچەڕستەی پەیوەندی بە زانیاریی زیادەوە",
    titleEn: "Relative Clauses with Extra Information (Non-defining)",
    heat: "cool",
    wzariCount: 13,
    summaryKu: "٤ یاسای ئاسنین بۆ نیمچەڕستەی نێوان دوو کۆما (، ... ،) — یەکێک لە ئاسانترین نمرەکانی وزاری!",
    steps: [
      {
        badge: "هەنگاوی ١",
        style: "gold",
        title: "٤ قوفڵە ئاسنینەکە (بۆ دۆزینەوەی ڕستەی ڕاست لە ٣ چرکەدا!)",
        desc: "١) دەبێت کۆما هەبێت (٢ کۆما لە ناوەڕاست، یان ١ کۆما لە کۆتایی ڕستە).\n٢) تەنها who (بۆ مرۆڤ) یان which (بۆ بێگیان) — **هەرگیز that لەگەڵ کۆما نایەت!**\n٣) هەرگیز ناتوانیت who/which لاببەیت (ناتوانرێت Reduced بکرێت).\n٤) هەرگیز جێناوەکەی دوای who/which دووبارە ناکرێتەوە (✗ who THEY were / ✗ which IT is).",
        formula: "✓ Armstrong and Aldrin, who were the first humans on the moon, made their flight in 1969.\n✗ ..., that were ...   |   ✗ ..., who they were ...   |   ✗ ..., who was ... (تاک و کۆ!)"
      }
    ],
    locks: [
      "کۆما + that = هەمیشە ١٠٠٪ هەڵەیە! لە ١ چرکەدا بیسڕەوە!",
      "بە وردی سەیری تاک و کۆ بکە: Armstrong and Aldrin (دوو کەسن = کۆ ← who WERE نەک who WAS!)."
    ],
    traps: [
      "تەڵەی ٢٠٢٥ خولی یەکەم: Armstrong and Aldrin, ___, made their flight in 1969 → who were (نەک who was و نەک that were و نەک who they were!)."
    ],
    questions: [
      {
        id: "g20-q1",
        year: "2025 خولی یەکەم",
        stem: "Armstrong and Aldrin, ............... , made their flight in 1969.",
        options: [
          { k: "A", text: "who was the first humans on the moon", ok: false, why: "تەڵەی تاک و کۆ! دوو کەسن، دەبێت were بێت نەک was." },
          { k: "B", text: "that were the first humans on the moon", ok: false, why: "تەڵەی قەدەغە! دوای کۆما هەرگیز that نایەت!" },
          { k: "C", text: "who they were the first humans on the moon", ok: false, why: "تەڵەی دووبارە! they زیادەیە لە دوای who." },
          { k: "D", text: "who were the first humans on the moon", ok: true, why: "ڕاستە: مرۆڤ (who) + کۆ (were) + بێ جێناوی دووبارە." }
        ],
        xray: "A: was (مرد) | B: کۆما+that (مرد) | C: who they (مرد) ← D!"
      }
    ]
  },

  {
    id: "g21",
    unit: 6,
    lesson: "Unit 6 • Lesson 4",
    titleKu: "دەربڕینی مەبەست",
    titleEn: "Expressing Purpose (to, so as to, in order to, for the purpose of, so that)",
    heat: "hot",
    wzariCount: 23,
    summaryKu: "سێ ڕێگای جیاواز بەپێی ئەوەی لە دوای بۆشاییەکە چی هاتووە (Base / V-ing / Subject)!",
    steps: [
      {
        badge: "هەنگاوی ١",
        style: "gold",
        title: "تەماشای ڕاستەوخۆ دوای بۆشاییەکە بکە (بڕیاری ٢ چرکە!)",
        desc: "• دوای بۆشاییەکە Base بوو ← to / so as to / in order to (نەرێ: so as not to / in order not to؛ هەرگیز not to بە تەنها نا!).\n• دوای بۆشاییەکە V-ing بوو ← for the purpose of + V-ing.\n• دوای بۆشاییەکە Subject (بکەر) بوو ← so that + Subject + (can/will/may بۆ ڕانەبردوو | could/would/might بۆ ڕابردوو) + Base (یان be + V3 بۆ Passive!).",
        formula: "1) to / so as to / in order to  +  Base\n2) for the purpose of           +  V-ing\n3) so that  +  Subject  +  can/will (ئێستا)  OR  could/would (ڕابردوو)  +  Base"
      },
      {
        badge: "هەنگاوی ٢",
        style: "default",
        title: "پلەی فەرمیبوون (زۆرجار لە وزاری دەپرسرێت!)",
        desc: "to = نافەرمیترین (most informal) | for the purpose of = تاڕادەیەک فەرمی (quite formal) | in order to = فەرمیترین (most formal).",
        formula: "Informal: to   <   Quite formal: for the purpose of   <   Most formal: in order to"
      },
      {
        badge: "هەنگاوی ٣",
        style: "red",
        title: "تەڵەی تێکەڵکردنی کات و Passive لەگەڵ so that!",
        desc: "سەیری کاتی ڕستەی سەرەکی بکە!\n• ڕستەی سەرەکی ڕابردوو بوو (went / was done / studied) ← لە دوای so that دەبێت could/would بێت (نەک can/will!).\n• ئەگەر بکەری دوای so that بێگیان بوو (all the walls) ← Passive دەبێت: could be painted!",
        formula: "Extra work was done so that all the walls could be painted."
      }
    ],
    locks: [
      "دوای بۆشایی Base = to / so as to / in order to | دوای بۆشایی V-ing = for the purpose of | دوای بۆشایی Subject = so that.",
      "so as to + Subject هەمیشە هەڵەیە! (تەنها so that بکەر وەردەگرێت)."
    ],
    traps: [
      "تەڵەی ٢٠٢٥: Extra work was done ___ all the walls ___ → so that / could be painted (تێکەڵی Purpose + Past Tense + Passive!).",
      "تەڵەی مانا: We set off early ___ avoid the traffic → so as to (نەک in order not to چونکە دوو نەرێ دەکات و ماناکە تێکدەدات!)."
    ],
    questions: [
      {
        id: "g21-q1",
        year: "2025 خولی یەکەم",
        stem: "Extra work was done ............... all the walls ............... before the end of the week.",
        options: [
          { k: "A", text: "so that / could paint", ok: false, why: "تەڵەی Active/Passive! دیوارەکان خۆیان بۆیاخ ناکەن." },
          { k: "B", text: "so that / could be painted", ok: true, why: "ڕاستە: بکەر (all the walls) ← so that + کاتی ڕابردوو (was done → could) + Passive (be painted)." },
          { k: "C", text: "in order to / can be painted", ok: false, why: "هەڵە: in order to بکەر وەرناگرێت و can ڕانەبردووە." },
          { k: "D", text: "for the purpose of / painted", ok: false, why: "هەڵە: for the purpose of تەنها V-ing وەردەگرێت." }
        ],
        xray: "بکەر هەیە ← so that (C و D مردن) | دیوارەکان Passiveـن (A مرد) ← B!"
      }
    ]
  }
];
