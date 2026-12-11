/* ==========================================================================
   INNOVATION 4: Treasure Island Visual Storyboard (Episodes 1–7)
   + Character Alliance Map + Interactive "Spot the Lie!" Mistake Hunter
   ========================================================================== */

window.SUNRISE_TREASURE = {
  author: {
    name: "Robert Louis Stevenson (1850–1894)",
    img: "assets/book/ti_author.jpg",
    facts: [
      "لە ئەدینبەرە (Edinburgh)، پایتەختی سکۆتلاند لە خێزانێکی ئەندازیاری منارە دەریاییەکان (lighthouses) لەدایک بوو.",
      "بەهۆی تەندروستیی لاوازییەوە گەشتی دەکرد بۆ کەشوهەوای گەرم و وشک؛ ساڵی ١٨٨٠ لە فەرەنسا هاوسەرگیری لەگەڵ Fanny Osbourne (ئەمریکی) کرد و لە ٧ ساڵی داهاتوودا کتێبە مەزنەکانی نووسی (Kidnapped, Dr Jekyll & Mr Hyde, Treasure Island).",
      "ساڵی ١٨٨٨ چووە دوورگەکانی زەریای هێمن و لە ساموا (Samoa) مایەوە؛ خەڵکەکە ناویان لێ نا «Tusitala» (چیرۆکگێڕەرەوە) و دوای مردنی لە ١٨٩٤ هۆنراوەی سەر گۆڕەکەی (Requiem) یان کردە گۆرانییەکی خەمناک."
    ]
  },

  alliances: [
    // Good Guys
    { side: "good", icon: "🧭", img: "assets/book/ti_ep7_boat_night.jpg", name: "Jim Hawkins", role: "پاڵەوانە گەنجەکە و گێڕەرەوەی چیرۆک (Cabin boy)", traits: "دایک و باوکی خاوەنی Admiral Benbow Inn بوون؛ نەخشەکە دەدۆزێتەوە؛ گوێی لە پلانی سلڤەر دەبێت لە بەرمیلی سێو؛ پەتی لەنگەری Hispaniola دەبڕێت و هاندز دەکوژێت." },
    { side: "good", icon: "🩺", img: "assets/book/ti_ep2_hall.jpg", name: "Dr. Livesey", role: "دکتۆر و دادوەری ناوچە (Magistrate)", traits: "بە بیلی وت «a very dirty old scoundrel» (وزاری ٢٠٢٦!)؛ ڕاپۆرتی چوونە سەنگەرەکە دەنووسێت؛ سەنگەرەکە لەگەڵ هەنتەر دەدۆزێتەوە؛ نەخشە و دوو دەمانچە و تفەنگ و شمشێر هەڵدەگرێت و دەچێتە باکوور بۆ لای بێن گەن." },
    { side: "good", icon: "🎩", img: "assets/book/ti_ep3_ship.jpg", name: "Squire John Trelawney", role: "کوێخا و خاوەن پارەی گەشتەکە", traits: "کەشتیی Hispaniola بە یارمەتیی هاوڕێکەی Blandly دەکڕێت؛ هەڵەی گەورە دەکات و نهێنیی گەنجینەکە بە خەڵک و سلڤەر دەڵێت!" },
    { side: "good", icon: "⚓", img: "assets/book/ti_ep4_deck.jpg", name: "Captain Smollett", role: "کاپتنی ڕاستگۆی Hispaniola (لەلایەن Blandly دۆزرایەوە)", traits: "لەژێر «sealed orders» (نەیزانی بۆ کوێ دەچن) کارەکەی وەرگرت؛ داوای کرد چەک و باروت و پیاوە متمانەپێکراوەکان بچنە دواوەی کەشتی (stern)؛ پێشنیاری دادگایی دادپەروەرانەی بۆ سلڤەر کرد لە ئینگلتەرا؛ لە شەڕی سەنگەرەکە لە شان و قاچدا بریندار بوو." },
    { side: "good", icon: "🛡️", img: "assets/book/ti_ep6_battle.jpg", name: "Honest Crew (Redruth, Hunter, Joyce, Abraham Gray, Tom, Alan)", role: "پیاوە دڵسۆزەکان", traits: "• Tom Redruth: لە سێیەم گەشتی بەلەمدا شەهید بوو (گوێڕایەڵ بوو). • Joyce: لە هێرشی سەنگەرەکە بە گوللە کوژرا. • Hunter: بە قۆنداخەی تفەنگ لێی درا لە سەری. • Abraham Gray: وازی لە چەتەکان هێنا و هاتە لای کاپتن و جیمی ڕزگار کرد. • Alan: یەکەم دەریاوانی ڕاستگۆ بوو لە دوورگەکە کوژرا. • Tom: سلڤەر بە دارشەق و چەقۆ کوشتی چونکە ڕەتیکردەوە ببێتە چەتە." },

    // Neutral / Wildcard
    { side: "neutral", icon: "🧀", img: "assets/book/ti_ep2_map.jpg", name: "Ben Gunn (پیاوی دوورگەکە)", role: "چەتەی پێشووی فلینت — ٣ ساڵ پێشتر بەجێهێڵرابوو (Marooned)", traits: "جلەکانی بە دار و قۆپچە و پەت بەسترابوو؛ ٣ ساڵ بە گۆشتی بزن و توو و ماسی ژیا و خەونی بە پەنیرەوە دەبینی (dreaming of cheese)! بەلەمێکی بچووکی لای بەردە سپییەکە (white rock) دروست کردبوو و گەنجینەکەی دۆزیبووەوە! داوای کرد سکوێر یان دکتۆر بیبینن لە بەرامبەر پارە و گەڕانەوەی سەلامەت." },

    // Pirates
    { side: "pirate", icon: "🏴‍☠️", img: "assets/book/ti_ep1_inn.jpg", name: "Captain Billy Bones (Bill)", role: "یاریدەدەری یەکەمی فلینت (First mate)", traits: "برینێکی شمشێری لەسەر ڕوومەت بوو؛ هەموو مانگێک ٤ پێنسی زیو (silver fourpenny coin)ی دەدا بە جیم بۆ ئاگابوون لە پیاوە یەک قاچەکە؛ بە Black Spot و جەڵتە (stroke) مرد — یەکەم چەتە بوو مرد." },
    { side: "pirate", icon: "🦜", img: "assets/book/ti_ep3_silver.jpg", name: "Long John Silver (چێشتلێنەر)", role: "خاوەنی Spy-glass Inn لە بریستڵ • بەرپرسی کەلوپەلی فلینت (supplies)", traits: "یەک قاچ و دارشەق و بەبەغاکەی (Captain Flint — دەڵێت «Pieces of eight!»). داهاتەکەی پاشەکەوت دەکرد بەپێچەوانەی چەتەکانی تر؛ Dick ی گەنجی تێکدا؛ Tom ی کوشت؛ دەیویست یاخیبوون دوابخات تا گەنجینەکە دێتە سەر کەشتی." },
    { side: "pirate", icon: "🗡️", img: "assets/book/ti_ep1_pew.jpg", name: "Black Dog, Blind Pew & Israel Hands", role: "چەتە سەرەکییەکانی تری فلینت", traits: "• Black Dog: دوو پەنجەی دەستی چەپی قرتابوو و ڕەنگی پێستی ناخۆش بوو؛ شەڕەشمشێری لەگەڵ بیڵ کرد و لە Spy-glass Inn یش بینرا (بەڵام سواری Hispaniola نەبوو!).\n• Blind Pew: نابینا بوو، پەڕۆ بەسەر چاو و لووت، Black Spot ی دا بە بیڵ، لەژێر پێی ئەسپەکانی پۆلیسدا مرد (galloping horses).\n• Israel Hands: تۆپهاوێژی فلینت (gunner) و کاپتنی یاریدەدەر (coxswain)؛ یارمەتیی جیمی دا کەشتییەکە لە North Inlet بگەیەنێتە کەنار پاشان چەقۆی گرتە شانی جیم و جیم بە دەمانچە کوشتی." }
  ],

  episodes: [
    {
      num: 1,
      titleEn: "Episode 1: The Old Sailor",
      titleKu: "ئەڵقەی ١: دەریاوانە پیرەکە",
      gallery: [
        { img: "assets/book/ti_ep1_inn.jpg", cap: "هاتنی بیلی بۆنز بە سندووقەکەیەوە بۆ ئەدمیراڵ بێنبۆ" },
        { img: "assets/book/ti_ep1_pew.jpg", cap: "پیاوە کوێرەکە (Blind Pew) نیشانەی ڕەش (Black Spot) دەخاتە دەستی بیڵ" }
      ],
      scenes: [
        { icon: "🚪", title: "١. هاتنی بیلی بۆنز بۆ ئەدمیراڵ بێنبۆ", en: "Billy Bones arrived with his sea-chest on a hand-cart, an old blue coat, rough hands, and a sword scar across one cheek.", ku: "بیڵ بە سندووقە دەریاییەکەی لەسەر عەرەبانەی دەستی هات و ٣ یان ٤ دراوی زێڕی فڕێدا. کەنداوێکی هێمنی دەویست تا لە سەر تاوێرەکانەوە بە تەلەسکۆپ چاودێریی کەشتییەکان بکات.", link: "هۆکار ← ئەنجام: دەترسا لە چەتەکانی فلینت ← مانگانە دراوێکی ٤ پێنسی زیوی دەدا بە جیم بۆ چاودێریی پیاوە یەک قاچەکە!" },
        { icon: "⚖️", title: "٢. ڕووبەڕووبوونەوەی دکتۆر لیڤسی و بیڵ", en: "Dr. Livesey: ‘If you go on drinking so much rum, the world will soon be free of a very dirty old scoundrel!’", ku: "بیڵ دەستی دەکێشا بە مێزەکەدا بۆ بێدەنگی پێش چیرۆکە ترسناکەکانی؛ چەقۆی لە دکتۆر ڕاکێشا، بەڵام کاتێک زانی دکتۆر دادوەریشە (magistrate) و لەسێدارە دەدرێت، چەقۆکەی خستەوە گیرفانی.", link: "تەڵەی ٢٠٢٦: دکتۆر وتی «a dirty old scoundrel» (واتا بە ڕەم خواردنەوە دەمرێت)." },
        { icon: "⚔️", title: "٣. شەڕی بلاک دۆگ و یەکەم جەڵتە", en: "Early January morning: Black Dog (two missing fingers on left hand, unpleasant skin colour) arrived and had a sword fight with Bill.", ku: "بلاک دۆگ بە برینداری ڕای کرد و بیڵ یەکەم جەڵتە (stroke) لێی دا. دکتۆر (کە هاتبوو سەردانی باوکی نەخۆشی جیم بکات — وزاری ٢٠٢٥!) چارەسەری کرد و وتی دەبێت هەفتەیەک لە جێگادا بێت.", link: "بیڵ لەسەر جێگا هەندێک نهێنی بە جیم وت و وتی: ئەگەر بلاک دۆگ یان یەک قاچ یان Black Spot ت بینی، بڕۆ دکتۆر و دادوەر بهێنە." },
        { icon: "⚫", title: "٤. پیاوە کوێرەکە (Pew) و نیشانەی ڕەش", en: "Days after Jim’s father died, blind Pew (cloth over eyes and nose) put the Black Spot into Bill’s left hand: ‘Ten o’clock! I’ve got six hours!’", ku: "پیاوە کوێرەکە لە جیمی پرسی ئەمە ئەدمیراڵ بێنبۆیە و نیشانەی ڕەشی خستە دەستی چەپی بیڵ. بیڵ هاواری کرد «کاتژمێر ١٠! شەش کاتژمێرم ماوە» و یەکسەر بە جەڵتە مرد!", link: "تەڵە: کاتژمێر چەند بوو کە پیو هات؟ دەوروبەری ٤ی عەسر بوو (تا ١٠ = ٦ کاتژمێر)!" }
      ]
    },
    {
      num: 2,
      titleEn: "Episode 2: Everything Changes at the Inn",
      titleKu: "ئەڵقەی ٢: هەموو شتێک لە میوانخانەکە دەگۆڕێت",
      gallery: [
        { img: "assets/book/ti_ep2_chest.jpg", cap: "جیم و دایکی سندووقەکەی بیڵ لەسەر مۆم دەکەنەوە" },
        { img: "assets/book/ti_ep2_hall.jpg", cap: "کردنەوەی پاکەتەکە لە The Hall لەگەڵ دکتۆر لیڤسی و سکوێر تریلۆنی" },
        { img: "assets/book/ti_ep2_map.jpg", cap: "نەخشە ڕەسەنەکەی دوورگەی گەنجینە بە ٣ زەڕبە سوورەکەوە!" }
      ],
      scenes: [
        { icon: "🏘️", title: "١. گوندییە ترساوەکان", en: "No one from the village returned with Jim and his mother because some had heard of terrible Captain Flint, seen strange men on the road, or seen a ship in a nearby bay.", ku: "جیم و دایکی چوونە گوند بۆ یارمەتی، کەس نەهات لەگەڵیان جگە لە کوڕێک کە چوو ئاگاداری دکتۆر بکاتەوە (پرسیاری ٢٠٢٥: All of them!).", link: "ئەنجام: جیم و دایکی بە تەنها گەڕانەوە میوانخانەکە بۆ کردنەوەی سندووقەکە." },
        { icon: "🔑", title: "٢. کردنەوەی سندووقە دەریاییەکە (کاتژمێر ٦)", en: "Around 6 o’clock, Jim found the key on a piece of string around Bill’s neck (NOT in his pocket! — 2026 trap!).", ku: "لەسەرەوەی سندووق: قاتێکی جوان قەدکراو. لە ناوەڕاست: شتی ورد (تەلەسکۆپ، کاتژمێری ئیسپانی...). لە بنی بنەوە: دوو شت ← پاکەتێکی داپۆشراو بە قوماش (دەفتەری حیساباتی بیڵ + نەخشەی دوورگە) و کیسێکی قورس پڕ لە دراوی زێڕ!", link: "کاتێک فیکە (whistle) و دەنگی داری پیو هات، دایکی تەنها حەقی خۆی برد و جیم پاکەتەکەی هەڵگرت و ڕایان کرد و خۆیان لەژێر پردەکە شاردەوە." },
        { icon: "🐎", title: "٣. هێرشی چەتەکان و مردنی پیو", en: "Pew and 6–7 men arrived; most went inside while Pew & one man stayed outside. They found the money but NOT Flint’s writings!", ku: "چەتەکان زانیان کەسێک دەستکاری سندووقەکەی کردووە؛ پیو داوای نووسراوەکانی فلینتی دەکرد و بە دارەکەی لە پیاوەکانی دەدا چونکە ویستیان جێی بهێڵن؛ پۆلیس (Mr. Dance) بە ئەسپ گەیشتن و پیو لەژێر پێی ئەسپەکاندا مرد!", link: "هۆکار ← ئەنجام: پیو بە ئەسپەکانی پۆلیس مرد ← پۆلیسەکان جیمیان برد بۆ The Hall لای دکتۆر و سکوێر." },
        { icon: "🗺️", title: "٤. کردنەوەی نەخشەکە لە The Hall", en: "Inside the packet: Billy’s account book (ships sunk & money taken) + Treasure Island map with 3 red crosses (stolen money/silver/weapons) and detailed notes on the back.", ku: "دکتۆر لیڤسی وتی: «We are not the only men who know about this document.» سکوێر بڕیاری دا سبەینێ بچێتە بریستڵ و کەشتی بکڕێت و گەنجینەکە بهێنن.", link: "تەڵە: لە پشتی نەخشەکەوە ڕێنمایی ورد هەبوو — دکتۆر تەنها ترسی لەوە بوو سکوێر نەتوانێت نهێنی بپارێزێت!" }
      ]
    },
    {
      num: 3,
      titleEn: "Episode 3: The Sea-Cook",
      titleKu: "ئەڵقەی ٣: چێشتلێنەرە دەریاییەکە",
      gallery: [
        { img: "assets/book/ti_ep3_silver.jpg", cap: "جیم لە میوانخانەی Spy-glass چاوی بە لۆنگ جۆن سلڤەری یەک قاچ و بلاک دۆگ دەکەوێت" },
        { img: "assets/book/ti_ep3_ship.jpg", cap: "کەشتیی Hispaniola لە بەندەری بریستڵ ئامادەیە بۆ گەشت" }
      ],
      scenes: [
        { icon: "✉️", title: "١. نامەکەی سکوێر لە بریستڵ", en: "While Dr. Livesey was in London and Jim stayed at the Hall with Tom Redruth, Squire wrote: Blandly helped buy the Hispaniola and found Captain Smollett, while one-legged Long John Silver (innkeeper) found most of the crew!", ku: "بلاندلی (هاوڕێی سکوێر) کەشتیی Hispaniola و کاپتن سمۆڵێتی دۆزییەوە (و ئەگەر تا کۆتایی ئاب نەگەڕێنەوە کەشتیی فریاگوزاری دەنێرێت). سلڤەر ٢ لاوازترین کەسی لابرد کە سکوێر دایمەزراندبوون (وزاری ٢٠٢٥!).", link: "بۆچی سلڤەر هەموو دەریاوانەکانی بریستڵی دەناسی؟ چونکە خاوەنی میوانخانەیەک (Spy-glass Inn) بوو (وزاری ٢٠٢٥!)." },
        { icon: "🏃", title: "٢. میوانخانەی Spy-glass و هەڵاتنی بلاک دۆگ", en: "Jim took Trelawney’s note to Silver at Spy-glass Inn. Jim saw Black Dog there! Black Dog ran away; Silver sent Harry & Ben/Morgan after him and shouted at Harry when he returned empty-handed.", ku: "جیم لە سەرەتا ترسابوو لە پیاوە یەک قاچەکە، بەڵام سلڤەر هێندە دۆستانە و زیرەک دەرکەوت و هاواری بەسەر هاریدا کرد کە جیم دڵنیا بوو سلڤەر پیاوێکی ڕاستگۆیە!", link: "تەڵە: Spy-glass ناوی هەردووکیانە ← میوانخانەکەی سلڤەر لە بریستڵ + گردێک لە دوورگەی گەنجینە!" },
        { icon: "⚠️", title: "٣. ناڕەزایی و پلانە زیرەکەکەی کاپتن سمۆڵێت", en: "Captain Smollett took the job under ‘sealed orders’ (didn't know the aim), yet the crew knew about the treasure map and exact latitude & longitude!", ku: "سمۆڵێت سێ شتی بەدڵ نەبوو: گەشتەکە، تاقمەکە (خۆی هەڵینەبژاردبوون)، و بەڕێز ئارۆ (زۆر دۆستانەیە لەگەڵ تاقمەکە). بەڵام نەیوت کەشتییەکەم بەدڵ نییە چونکە هێشتا تاقی نەکردبووەوە!", link: "داواکاریی سمۆڵێت: ١) نەخشەکە تەنانەت لە خۆیشی و ئارۆ بشارنەوە ٢) چەک و باروت و پیاوە دڵسۆزەکان ببەنە دواوەی کەشتی (stern). دکتۆر لە کۆتایی وتی: دوو پیاوی ڕاستگۆت هێناوە (سمۆڵێت و سلڤەر — دکتۆر هێشتا نەیزانیبوو سلڤەر چەتەیە!)." }
      ]
    },
    {
      num: 4,
      titleEn: "Episode 4: The Voyage",
      titleKu: "ئەڵقەی ٤: گەشتە دەریاییەکە",
      gallery: [
        { img: "assets/book/ti_ep4_deck.jpg", cap: "لەسەر کەشتیی Hispaniola — سلڤەر و تاقمەکە لە کاتی گەشتدا" },
        { img: "assets/book/ti_ep4_barrel.jpg", cap: "دیمەنی بەرمیلی سێوەکە: جیم بە نهێنی گوێ لە پیلانی سلڤەر و دیک و هاندز دەگرێت!" }
      ],
      scenes: [
        { icon: "🥃", title: "١. بەڕێز ئارۆ و کەشتییە باشەکە", en: "The Hispaniola proved a good ship and the crew were experienced sailors, but Mr. Arrow (first officer) had no control over the crew, got drunk mysteriously, and disappeared overboard one stormy night.", ku: "هیچ کەس نەیزانی ئارۆ مەشرووبەکەی لە کوێ دەهێنا (دواتر جیم زانی لە سلڤەر و پیاوەکانی وەری دەگرت). بەبەغاکەی سلڤەر ناوی «Captain Flint» بوو (بە ناوی چەتە بەناوبانگەکەوە — ٢٠٢٥!) و هاواری «Pieces of eight!» ی دەکرد.", link: "کە سلڤەر گۆرانییە کۆنەکەی دەوت، جیم میوانخانەی ئەدمیراڵ بێنبۆ و بیلی بیردەکەوتەوە." },
        { icon: "🍎", title: "٢. نهێنیی ناو بەرمیلی سێوەکە (Apple Barrel)", en: "Jim climbed into the apple barrel to get an apple and fell asleep from the ship’s gentle movement. He woke up hearing Silver talking to Dick (youngest sailor) and Israel Hands.", ku: "جیم ٣ شتی ترسناکی بیست:\n١) سلڤەر لەسەر کەشتیی فلینت بەرپرسی کەلوپەل (supplies) بوو و قاچی لەدەستدا هەمان ڕۆژ کە پیو چاوی لەدەستدا، بەڵام پارەکەی سەرف نەدەکرد.\n٢) سلڤەر دیکی گەنجی تێکدا (corrupted) تا بچێتە پاڵ «Gentlemen of fortune» (چەتەکان).\n٣) سلڤەر بە هاندزی وت با یاخیبوون دوابخەن تا سمۆڵێت کەشتییەکە دەگەیەنێتە جێ و گەنجینەکە دێتە سەر کەشتی، پاشان یان دەیانکوژن یان لە دوورگەکە بەجێیان دەهێڵن!", link: "تەڵە: کاتێک هاندز وتی «not another man of them will join us» جیم دڵخۆش بوو کە هێشتا پیاوی ڕاستگۆ لەسەر کەشتییەکە ماون!" },
        { icon: "🗺️", title: "٣. کۆبوونەوەی کابینە و نەخشە ساختەکە", en: "Smollett showed Silver a NEW copy of the map (everything EXCEPT the red crosses and written notes!). Then Jim told the Captain, Doctor & Squire what he heard.", ku: "بۆچی ناتوانن بگەڕێنەوە؟ سمۆڵێت وتی ئەگەر بڵێم بگەڕێینەوە یەکسەر هێرشمان دەکەنە سەر؛ دەبێت چاوەڕێ بین بزانین کێ لەگەڵمانە و لە کاتێکدا هێرش بکەین کە چەتەکان کەمترین چاوەڕوانییان هەیە (وزاری ٢٠٢٥!). دکتۆر وتی جیم لە هەموومان زیاتر یارمەتیمان دەدات چونکە پیاوەکان خۆشیان دەوێت و چاوکراوەیە.", link: "بڕیاری سکوێر بە سمۆڵێت: «I put myself under your orders.»" }
      ]
    },
    {
      num: 5,
      titleEn: "Episode 5: We Arrive at the Island",
      titleKu: "ئەڵقەی ٥: دەگەینە دوورگەکە",
      gallery: [
        { img: "assets/book/ti_ep5_boats.jpg", cap: "چوونە کەنار بە دوو بەلەم و خۆشاردنەوەی جیم لە بنی بەلەمەکەدا" },
        { img: "assets/book/ti_ep5_tom.jpg", cap: "سلڤەر دارشەقەکەی دەگرێتە پشتی تۆم چونکە ڕەتیکردەوە ببێتە چەتە!" }
      ],
      scenes: [
        { icon: "🏝️", title: "١. گەیشتن و ناڕەزایی تاقمەکە", en: "Jim didn't like the look of Treasure Island (grey-coloured woods). The crew stopped following orders properly and started grumbling (2025 trap!).", ku: "کاپتن سمۆڵێت بۆ دوورخستنەوەی چەتەکان، مۆڵەتی دا بە ١٣ چەتە لە دوو بەلەمدا بچنە کەنار (و ٦ چەتەش لەسەر کەشتی مانەوە). جیم بێ پرسیارکردن خۆی خستە بنی بەلەمێکەوە — تەنها سلڤەر بینی و دواتر پەشیمان بووەوە!", link: "چونکە کەس لە پیاوە ڕاستگۆکان لەگەڵی نەبوو، کە گەیشتنە کەنار جیم بەخێرایی هەڵاتە ناو دارستانەکە." },
        { icon: "🔪", title: "٢. یەکەم تەقە و کوشتنی ئالان و تۆم", en: "Alan was the FIRST honest sailor killed on the island (a loud cry of pain). Then Silver tried to persuade Tom; when Tom refused to join the pirates, Silver threw his crutch at Tom’s back and killed him with a knife!", ku: "سلڤەر دوای سڕینەوەی خوێنی چەقۆکەی لە گیاکە، فیکەی لێدا (جیم زانی بانگی پیاوەکانی دەکات) و جیم هەڵات.", link: "تەڵەی وزاری: یەکەم دەریاوانی ڕاستگۆ لە دوورگە کوژرا = Alan (ئینجا Tom)! یەکەم چەتە لە چیرۆکەکە مرد = Billy Bones!" },
        { icon: "🧔", title: "٣. چاوپێکەوتن لەگەڵ بێن گەن (پیاوی دوورگەکە)", en: "Jim met Ben Gunn, who was terrified at first thinking Flint’s ship had returned. Ben was on Flint’s ship when Flint buried the treasure with 6 strong sailors (and killed all 6!). Three years ago, Ben came on a different ship; when they couldn’t find the treasure in 12 days, his shipmates marooned him!", ku: "بێن گەن ٣ ساڵ لەسەر گۆشتی بزن و توو و ماسی ژیاوە و خەونی بە پەنیرەوە دەبینی. وتی لەم ٣ ساڵەدا سەرقاڵ بووم و دەوڵەمەندم (واتا گەنجینەکەی دۆزیوەتەوە!) و بەلەمێکی بچووکی لای بەردە سپییەکە دروست کردووە. داوای کرد سکوێر یان دکتۆر لای دارستان/بەردەکە بیبینن لە بەرامبەر پارە و گەڕانەوە بۆ نیشتمان.", link: "پاشان دەنگی تۆپەکان (cannon firing) بیسترا و بێن گەن و جیم بەرەو سەنگەرەکە ڕۆیشتن." }
      ]
    },
    {
      num: 6,
      titleEn: "Episode 6: The Stockade",
      titleKu: "ئەڵقەی ٦: سەنگەرەکە",
      gallery: [
        { img: "assets/book/ti_ep6_stockade.jpg", cap: "دکتۆر لیڤسی و هەنتەر سەنگەرەکە (Stockade) دەدۆزنەوە" },
        { img: "assets/book/ti_ep6_battle.jpg", cap: "شەڕە سەختەکەی بەرگریکردن لە سەنگەرەکە دژی چەتەکان!" }
      ],
      scenes: [
        { icon: "🏰", title: "١. گێڕانەوەی دکتۆر: دۆزینەوەی سەنگەر و ٤ گەشتی بەلەم", en: "Dr. Livesey & Hunter took a rowing-boat ashore and within 100 yards found the stockade (from the map — big enough for ~20 people, with holes in the walls for muskets & a fresh-water spring).", ku: "چونکە زۆربەی چەتەکان تفەنگیان نەبوو، دکتۆر بڕیاری دا چەک و خواردن ببەنە سەنگەرەکە. لەسەر کەشتی Abraham Gray هاتە بەرەی چاکە. Old Tom Redruth بەجێهێڵرابوو چاودێری ٦ چەتەکە بکات، بەڵام لە گەشتی کۆتاییدا کە بەلەمەکە بەهۆی تۆپەوە نوقم بوو (نیوەی خواردنەکان لەناو ئاو مانەوە)، تۆم ڕێدرووس بە گوللەی چەتەکان شەهید بوو.", link: "بۆچی چەتەکان تۆپیان گرتە سەنگەرەکە؟ چونکە ئاڵاکەی کاپتن سمۆڵێتیان بەسەرییەوە بینی (وە لەسەر Hispaniola ئاڵای ڕەشی Jolly Roger هەڵدرابوو)!" },
        { icon: "🏳️", title: "٢. گەڕانەوەی جیم و کەمبوونەوەی خواردن", en: "As soon as Ben Gunn saw the flag on the stockade, he stopped and told Jim to send the squire or doctor. Gray & Hunter went at low tide for sunken supplies, but 4–5 mutineers were already loading them (2026 trap!). They had food for only 10 days.", ku: "بەیانیی دواتر سلڤەر (خۆی ناونا Captain Silver) بە ئاڵای سپی هاتە سەنگەر بۆ ئاشتی: داوای نەخشەکەی کرد لە بەرامبەر ژیانیان و نیوەی خواردن. کاپتن سمۆڵێت ڕەتیکردەوە و لەجیاتی ئەوە پێشنیاری دادگایی دادپەروەرانە لە ئینگلتەرای پێدا!", link: "تەڵەی ٢٠٢٦: کێ خواردنە ژێرئاوکەوتووەکانی برد؟ 4 or 5 of the mutineers (نەک Gray & Hunter)!" },
        { icon: "💥", title: "٣. هێرشی خوێناویی چەتەکان بۆ سەر سەنگەر", en: "Silver angrily swore the lucky ones would be the ones who died. An hour later the pirates attacked! They won, with 6 pirates dead/dying, BUT Joyce was shot dead, Hunter was hit on the head with his own musket, and Captain Smollett was badly hurt (shot in shoulder and leg).", ku: "دکتۆر و ئەبراهام گرەی و سکوێر بە شمشێر ڕایان کردە دەرەوە و سەرکەوتن، بەڵام سەنگەرەکە پڕ بوو لە خوێن و گەرم بوو.", link: "دەرەنجام: ئەم دیمەنە وای لە جیم کرد بڕیاری دووەم کاری سەرشێتانەی خۆی بدات لە ئەڵقەی ٧!" }
      ]
    },
    {
      num: 7,
      titleEn: "Episode 7: My Sea Adventure",
      titleKu: "ئەڵقەی ٧: سەرکێشییە دەریاییەکەم",
      gallery: [
        { img: "assets/book/ti_ep7_boat_night.jpg", cap: "جیم بە شەو بە بەلەمە بچووکەکەی بێن گەن دەچێت بۆ بڕینی پەتی لەنگەری Hispaniola" },
        { img: "assets/book/ti_ep7_hands.jpg", cap: "ڕووبەڕووبوونەوەی کۆتایی جیم و ئیسرائیل هاندز لەسەر کەشتییەکە!" }
      ],
      scenes: [
        { icon: "🚣", title: "١. ڕۆیشتنی دکتۆر و دووەم سەرشێتیی جیم", en: "After lunch, Dr. Livesey took 2 pistols, a musket, a sword & the treasure map and walked north (probably to meet Ben Gunn). Soon after, Jim took 2 pistols, biscuits & raisins and left WITHOUT telling anyone to find Ben Gunn’s boat near the white rock!", ku: "هەردوو دکتۆر و جیم چەکیان لەگەڵ خۆیان برد. پلانی جیم: بڕوات پەتی لەنگەری Hispaniola ببڕێت تا چەتەکان نەتوانن کەشتییەکە بەکاربهێنن (وزاری ٢٠٢٦!).", link: "تاریکی داهات، تەنها یەک گڵۆپ لە ناو ئاوەکەدا شوێنی Hispaniola ی پیشانی جیم دەدا." },
        { icon: "🔪", title: "٢. بڕینی پەتی لەنگەر و شەوی ناو بەلەمەکە", en: "Jim heard two drunk men arguing & fighting on board. He cut the anchor rope → both ship and boat moved in roughly the same direction along the shore (2025 trap!). Jim fell asleep dreaming of home and the Admiral Benbow.", ku: "بەیانیی دواتر کە جیم خەبەری بووەوە، Hispaniola ی بینی چارۆکەکانی بە ئازادی دەجوڵان (واتا کەس لێی نەدەخوڕی!) ← بڕیاری دا سواری بێت و بیگەڕێنێتەوە بۆ کاپتنەکەی.", link: "کە چووە سەر کەشتییەکە خوێنی بینی؛ یەکێکیان مردبوو و ئەوی تر Israel Hands بوو کە بریندار بوو." },
        { icon: "⛵", title: "٣. ڕێککەوتن و شەڕ لەگەڵ ئیسرائیل هاندز", en: "Jim pulled down the Jolly Roger. Jim trusted Hands on ONE point: both wanted to beach the ship safely (North Inlet). Hands guided Jim, asked for brandy, then attacked Jim with a knife!", ku: "جیم سەرکەوتە سەر داری چارۆکەکە و هاندز چەقۆکەی هاویشت و شانی جیمی پێکا؛ دەمانچەکانی جیم تەقین و هاندز کەوتە ناو ئاوەکە و مرد! جیم تەرمەکەی تریشی خستە ناو ئاو و کەشتییەکەی جێهێشت.", link: "جیم بە جۆش و خرۆشەوە گەڕایەوە سەنگەر تا مژدەی گەڕاندنەوەی کەشتییەکە بدات..." },
        { icon: "🦜", title: "٤. سوپرایزی کۆتایی: «Pieces of eight!»", en: "Late at night Jim entered the stockade hearing snoring, thinking it was his friends — suddenly Captain Flint (Silver’s parrot) cried: ‘Pieces of eight!’ Silver woke up: ‘Who goes there?’ and caught Jim!", ku: "تەڵە: چەتەکان لە ناو سەنگەرەکەدا بوون و جیمیان دەستگیر کرد و سلڤەر داوای مەشخەڵێکی (torch) کرد! (لێرە مەنهەجی ٢٠٢٧ کۆتایی دێت چونکە ئەڵقەی ٨ لابراوە!).", link: "ئاگاداری: ئەگەر لە مەلزەمەیەکدا پرسیاری ئەڵقەی ٨ت بینی (دۆزینەوەی چاڵە بەتاڵەکە یان تەواوکردنی پارەکەی بێن گەن لە ١٩ ڕۆژدا)، ئەوانە هی ئەڵقەی ٨ن!" }
      ]
    }
  ],

  /* Interactive "Spot the Lie!" Game directly built from AB & Malzama Episode 1–6 Mistake-Counting Traps */
  spotTheLie: [
    {
      id: "lie1",
      episode: "Episode 1–2 (تاقیکردنەوەی وزاری!)",
      noteKu: "پرسیاری بەناوبانگی وزاری (ژماردنی هەڵەکان): کلیک بکە لەسەر هەموو وشە هەڵەکان (٥ هەڵە هەیە!):",
      tokens: [
        { t: "Jim and", lie: false },
        { t: "the doctor", lie: true, fix: "his mother (نەک دکتۆر!)" },
        { t: "found the captain and", lie: false },
        { t: "carried him to the village,", lie: true, fix: "left him dead at the inn / went to the village alone" },
        { t: "and there he", lie: false },
        { t: "recovered well", lie: true, fix: "died immediately (چاک نەبووەوە، مرد!)" },
        { t: "after", lie: false },
        { t: "a long while.", lie: true, fix: "suddenly / in moments (نەک دوای ماوەیەکی درێژ)" },
        { t: "He had only", lie: false },
        { t: "ten hours.", lie: true, fix: "six hours (کاتژمێر ١٠ ← ٦ کاتژمێر)" }
      ]
    },
    {
      id: "lie2",
      episode: "Episode 6 (AB p.70 — وزاری!)",
      noteKu: "دۆزینەوەی ٣ هەڵەکەی ناو ئەم ڕستەیەی کتێبی چالاکی (Episode 6):",
      tokens: [
        { t: "Gray and Hunter", lie: true, fix: "Four or five of the mutineers (چەتەکان بردیان، گرەی و هەنتەر درەنگ گەیشتن!)" },
        { t: "got the rest of the supplies at low tide, so then everyone inside the stockade had enough food for only", lie: false },
        { t: "eight days", lie: true, fix: "ten days (تەنها ١٠ ڕۆژ نەک ٨ ڕۆژ!)" },
        { t: "– and they could not hope for Blandly’s rescue ship to arrive for", lie: false },
        { t: "several weeks.", lie: true, fix: "months / until end of August (چەند مانگێک نەک چەند هەفتەیەک!)" }
      ]
    },
    {
      id: "lie3",
      episode: "Episode 6 (AB p.70 — وزاری!)",
      noteKu: "دۆزینەوەی ٣ هەڵەکە لەسەر ئاڵاکان و داواکاریی بێن گەن:",
      tokens: [
        { t: "As Jim returned to his friends with Ben Gunn’s request for a meeting with", lie: false },
        { t: "Captain Smollett,", lie: true, fix: "the squire or the doctor (بێن گەن داوای سکوێر یان دکتۆری کرد!)" },
        { t: "the young cabin-boy saw the", lie: false },
        { t: "Jolly Roger flying above the stockade", lie: true, fix: "Captain Smollett’s flag (ئاڵای سمۆڵێت لەسەر سەنگەر بوو!)" },
        { t: "and", lie: false },
        { t: "Captain Smollett’s flag flying from the ship’s mast.", lie: true, fix: "the Jolly Roger (ئاڵا ڕەشەکەی چەتەکان لەسەر کەشتییەکە بوو!)" }
      ]
    },
    {
      id: "lie4",
      episode: "Episode 6 (AB p.71 — وزاری!)",
      noteKu: "دۆزینەوەی ٣ هەڵەکە لە کاتی خەبەربوونەوەی جیم لە سەنگەر:",
      tokens: [
        { t: "After Jim’s return to the stockade, he slept long and deep, and he was finally woken up next", lie: false },
        { t: "afternoon", lie: true, fix: "morning (بەیانیی دواتر نەک پاشنیوەڕۆ!)" },
        { t: "by the sound of", lie: false },
        { t: "birds", lie: true, fix: "voices / shouting (دەنگی قسەکردن و هاوار، نەک باڵندە!)" },
        { t: "and the pirates’ request for a peace meeting with Silver, who now called himself", lie: false },
        { t: "‘Admiral’.", lie: true, fix: "‘Captain Silver’ (کاپتن سلڤەر نەک ئەدمیراڵ!)" }
      ]
    },
    {
      id: "lie5",
      episode: "Episode 6 (AB p.71 — وزاری!)",
      noteKu: "دۆزینەوەی ٥ هەڵەکە لە کاتی گفتوگۆی ئاشتیی سلڤەر و سمۆڵێت:",
      tokens: [
        { t: "Silver threw his", lie: false },
        { t: "hat", lie: true, fix: "crutch (دارشەقەکەی فڕێدا نەک کڵاوەکەی!)" },
        { t: "over the stockade fence,", lie: false },
        { t: "came through the gate", lie: true, fix: "climbed over the fence (بەسەر پەرژینەکەدا سەرکەوت نەک لە دەرگاوە!)" },
        { t: "in the fence, and then he offered to exchange the lives of everyone", lie: false },
        { t: "outside", lie: true, fix: "inside (ئەوانەی ناو سەنگەر!)" },
        { t: "for", lie: false },
        { t: "some food,", lie: true, fix: "the treasure map (داوای نەخشەی گەنجینەکەی کرد!)" },
        { t: "but", lie: false },
        { t: "the squire", lie: true, fix: "Captain Smollett (کاپتن سمۆڵێت پێشنیاری دادگایی کرد!)" },
        { t: "offered instead a fair trial for all the pirates back in England.", lie: false }
      ]
    }
  ]
};
