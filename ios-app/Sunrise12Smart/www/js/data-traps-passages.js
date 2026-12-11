/* ==========================================================================
   INNOVATION 6: 2025–2026 Anti-Trap Academy + Cross-Unit Boss Mode
   + Unseen Passage Detective Lab (with Live Paraphrase Highlighter!)
   ========================================================================== */

window.SUNRISE_TRAPS = {
  sixTraps: [
    {
      num: "١",
      title: "تەڵەی تێکەڵکردنی دوو بابەت (Double-Blank Fusion)",
      freq: "٦٢ جار لە ٢٠٢٥–٢٠٢٦!",
      desc: "لیژنەی وزاری دوو یونت لە یەک ڕستەدا تێکەڵ دەکات (بۆ نموونە Suggestions + Comparatives یان Too/Enough + Comparatives). باشترین چەک: سەرەتا ئاسانترین بۆشایی بپشکنە بۆ سڕینەوەی ٢–٣ هەڵبژاردن!",
      example: "This room isn’t [big enough] to fit everyone. In fact, it’s [much smaller] than we expected. (2026 خولی یەکەم)"
    },
    {
      num: "٢",
      title: "تەڵەی پشکنینی ٤ یونت لە یەک پرسیاردا (4-Unit Audit)",
      freq: "٩٤ جار لە مەلزەمەدا!",
      desc: "پرسیاری «Which of the following is grammatically correct / incorrect?» کە A هی یونت ١، B هی یونت ٣، C هی یونت ٥، D هی یونت ٦ـە! نابێت پشت بە هەست ببەستیت — هەر ڕستەیەک بە «قوفڵی زێڕین» بپشکنە.",
      example: "A. You have better (✗ had better) | B. water level risen (✗ rose) | C. Soon after I get home, I’ll start (✓) | D. A city... have to (✗ has to) — (2026 خولی یەکەم)"
    },
    {
      num: "٣",
      title: "دیسپلینی «Both / All / None» (یاسای قەدەغەی وەستان لەسەر A!)",
      freq: "٣٤٧ جار لە مەلزەمەدا!",
      desc: "گەورەترین هۆکاری لەدەستدانی نمرەی ٩٨ و ١٠٠: قوتابی A دەخوێنێتەوە و دەبینێت ڕاستە، یەکسەر هەڵیدەبژێرێت بێ ئەوەی B و C و D بخوێنێتەوە — کەچی D بریتییە لە Both (A and B) یان All of them (یان All are incorrect)!",
      example: "We ___ in London ___ 2020 → A: lived/in (✓) | C: have been living/since (✓) → D: Both (A and C)! (2026)"
    },
    {
      num: "٤",
      title: "پرسیاری پێچەوانە (Reverse Engineering)",
      freq: "زۆر بووە لە ٢٠٢٥–٢٠٢٦!",
      desc: "وەڵامەکەت دەدەنێ و داوای ڕستە بنەڕەتییەکەت لێ دەکەن (وەک: «doesn't she?» کلکە پرسیاری کام ڕستەیە؟ یان «Didn't the students wear?» پرسیاری نەرێی کام ڕستەیە؟).",
      example: "‘(doesn’t she?) is the correct tag question for ___’ → She has to be ready! (2025 خولی یەکەم)"
    },
    {
      num: "٥",
      title: "پرسیاری ژماردنی هەڵەکان (Mistake-Counting Audit)",
      freq: "٢٠٢٦ خولی دووەم + چیرۆک!",
      desc: "پێت دەڵێت «Three grammatical mistakes are found in...» یان لە چیرۆکەکە «There are ___ mistakes in this sentence». بە قەڵەم خەت بە ژێر هەر هەڵەیەکدا بهێنە و بیانژمێرە!",
      example: "Haven't we [get→got] [food enough→enough food] to [fed→feed] everyone? = ٣ هەڵە! (2026 خولی دووەم)"
    },
    {
      num: "٦",
      title: "تەڵەی هاوواتای شاراوە و کات (Paraphrase & Timeline Inference)",
      freq: "لە پاسج و Listening و Reading!",
      desc: "وەڵامەکە هەمان وشەی ناو دەقەکە نییە، بەڵکو هاوواتایە یان پێویستی بە تێگەیشتنی هێڵی کاتە! (وەک lived by himself = lived alone؛ yesterday's presentation لە ئیمەیڵی چوارشەممەدا = سیمیناری سێشەممە!).",
      example: "Ms. Reilly (Wednesday email): ‘yesterday’s presentation’ = Tuesday’s ‘Building the New Kurdistan’! (2025)"
    }
  ],

  bossDrills: [
    {
      id: "boss-1",
      year: "2026 خولی یەکەم • Boss Mode (4 Units!)",
      stem: "Which of the following is grammatically correct?",
      options: [
        { k: "A", text: "You have better take a few days off and relax.", ok: false, why: "تەڵەی Unit 1: دەبێت had better بێت نەک have better!" },
        { k: "B", text: "The water level risen after the heavy rain.", ok: false, why: "تەڵەی Unit 1: risen شێوەی سێیەمە (V3)، بێ has/had نایەت (دەبوو rose بێت)." },
        { k: "C", text: "Soon after I get home, I’ll start my homework.", ok: true, why: "ڕاستە! یاسای Unit 5: Soon after + Present Simple (get) , Future (will start)." },
        { k: "D", text: "A city for the next conferences have to be chosen.", ok: false, why: "تەڵەی Unit 3: بکەرەکە (A city) تاکە! دەبێت has to be chosen بێت نەک have to." }
      ],
      xray: "٤ یونت لە یەک پرسیاردا: A (have better ✗) | B (risen بێ has ✗) | D (A city + have ✗) ← تەنها C تەواوە!"
    },
    {
      id: "boss-2",
      year: "2026 خولی دووەم • Boss Mode (Count 3 Mistakes!)",
      stem: "Three grammatical mistakes are found in ............... .",
      options: [
        { k: "A", text: "There is too many question to answer.", ok: false, why: "تەنها ٢ هەڵەیە: is→are و question→questions." },
        { k: "B", text: "The road wasn’t enough wide for two cars to pass.", ok: false, why: "تەنها ١ هەڵەیە: enough wide → wide enough." },
        { k: "C", text: "Haven’t we get food enough to fed everyone?", ok: true, why: "ڕاستە! ٣ هەڵە: (١) get→got دوای Haven't، (٢) food enough→enough food، (٣) to fed→to feed!" },
        { k: "D", text: "The box is too heavy for one person to carry.", ok: false, why: "٠ هەڵە — ڕستەکە تەواو ڕاستە!" }
      ],
      xray: "بیژمێرە: A=2 هەڵە | B=1 هەڵە | C=3 هەڵە (get / food enough / to fed) | D=0 هەڵە ← C!"
    },
    {
      id: "boss-3",
      year: "2026 خولی دووەم • Boss Mode (All Incorrect Trap!)",
      stem: "If you ......... a real change, you ......... discomfort and kept moving forward.",
      options: [
        { k: "A", text: "want / will accept", ok: false, why: "هەڵە: دوای and کاری ڕابردوو (kept) هاتووە، لەگەڵ will accept (Base) ناگونجێت!" },
        { k: "B", text: "wanted / would accept", ok: false, why: "هەڵە: دوای would دەبێت چاوگ (accept و keep) بێت، نەک kept!" },
        { k: "C", text: "had wanted / would have accepted", ok: false, why: "هەڵە: هەرچەندە kept دەبێتە V3، بەڵام مەرجی ٣ لەگەڵ واقیعی kept و هاوکاتبوون/داڕشتنی ئەم پرسیارەدا لە وزاری ٢٠٢٦ هەڵە دانراوە و کلیلەکەی Dـیە." },
        { k: "D", text: "All of them are incorrect", ok: true, why: "تەڵەی بەناوبانگی خولی دووەمی ٢٠٢٦! هەمیشە بژاردەی D بە وردی بپشکنە پێش بڕیاردان." }
      ],
      xray: "وشەی شاراوە (and kept) لە کۆتایی ڕستە هەموو هاوکێشەکە دەگۆڕێت!"
    },
    {
      id: "boss-4",
      year: "2025 خولی دووەم • Boss Mode (Cross-Unit Knowledge)",
      stem: "Which statement is INCORRECT?",
      options: [
        { k: "A", text: "We only use (must) when we need to give an instruction very strongly.", ok: false, why: "ئەم وتەیە ڕاستە (لە SB Unit 1 هاتووە)." },
        { k: "B", text: "‘Fantastic idea!’ is used to express disagreement to someone’s suggestion.", ok: true, why: "ئەمە هەڵەکەیە (INCORRECT)! چونکە Fantastic idea! بۆ ڕازیبوون (Agreement) بەکاردێت نەک ناڕەزایی!" },
        { k: "C", text: "We use the present perfect continuous to emphasise continuing actions up to the present.", ok: false, why: "ئەم وتەیە ڕاستە (لە SB Unit 1 Language Focus p.11 هاتووە)." },
        { k: "D", text: "The object of an active sentence becomes the subject of the passive.", ok: false, why: "ئەم وتەیە ڕاستە (لە SB Unit 3 هاتووە)." }
      ],
      xray: "پرسیاری ٢٠٢٥ تەنانەت ڕستە تیۆرییەکانی ناو Language Focus یش دەپرسێت! Fantastic idea = Agree نەک Disagree ← B!"
    },
    {
      id: "boss-5",
      year: "2025 خولی یەکەم • Boss Mode (Vocabulary Audit)",
      stem: "Which option is TRUE?",
      options: [
        { k: "A", text: "The suffixes to turn the verb (act) into a thing noun and person noun are (-ion) and (-er).", ok: false, why: "هەڵە! ناوی کەسیی act بریتییە لە actOR (-or) نەک acter!" },
        { k: "B", text: "The words (urban) and (rural) are not synonyms.", ok: true, why: "ڕاستە! urban (شارنشین) و rural (گوندنشین) دژواتان (opposites)، کەواتە هاومانا نین (not synonyms)!" },
        { k: "C", text: "The word (boarding) often collocates with the word (passport).", ok: false, why: "هەڵە! boarding passـە، نەک boarding passport!" },
        { k: "D", text: "The preposition (for) often follows the connector (in addition).", ok: false, why: "هەڵە! هەمیشە in addition TOـە نەک for!" }
      ],
      xray: "ئاگاداری نەرێی ناو بژاردەی B بە (are NOT synonyms = ڕاستە چونکە دژواتان)!"
    }
  ],

  /* 4-Step Unseen Passage Protocol + Real Ministerial Passages with Paraphrase Highlighter */
  passageProtocol: [
    { step: "١", title: "پرسیارەکان پێش دەقەکە بخوێنەوە!", desc: "پێش ئەوەی یەک دێڕ لە پاسجەکە بخوێنیتەوە، ٤–٥ پرسیارەکە بخوێنەوە و (بکەر + فرمان)ی هەر پرسیارێک بخەرە مێشکتەوە." },
    { step: "٢", title: "ڕیزبەندی مەرج نییە!", desc: "مەرج نییە وەڵامی پرسیاری ١ لە دێڕی یەکەمدا بێت — لەوانەیە لە دێڕی کۆتاییدا بێت!" },
    { step: "٣", title: "بەدوای هاوواتا (Paraphrase) دا بگەڕێ!", desc: "وزاری زۆرجار هەمان وشە نانوسێتەوە: lived by himself = lived alone | more than enough money = wealthy | one woman in his street = one lady living there." },
    { step: "٤", title: "پرسیاری ڕێزمانی ناو پاسج لەبیر مەکە!", desc: "هەندێک ساڵ پرسیارێک لەسەر کاتی ڕستەیەکی ژێرهێڵدراوی ناو پاسجەکە دێتەوە (وەک had had = Past Perfect) — ئەوە ٢ نمرەی خۆڕاییە!" }
  ],

  passages: [
    {
      id: "p1",
      title: "پاسجی وزاری ٢٠١٥ (خولی یەکەم): چیرۆکەکەی تۆم و چاویلکە",
      text: "Tom had retired and [p1]lived by himself[/p1] a long way from town. He hardly ever left his home, but one day he went into town to buy some things, and after he had bought them, he went to a restaurant and [p5]sat down at a table by himself[/p5]. When he looked around, he [p2]saw several old people put eyeglasses on before reading their newspapers[/p2], so after lunch he decided to go to a store to buy some glasses too. He walked along the road, and soon found [p3]a store. The man in the store made him try a lot of glasses[/p3], but Tom always said, ‘No, I can’t read with these.’ The man became more and more puzzled, until finally he said, ‘Excuse me, but can you read at all?’ [p4]‘No, of course I can’t,’ Tom said angrily. ‘If I was already able to read, do you think I would have come here to buy glasses?’[/p4]",
      questions: [
        {
          id: "p1-q1",
          proofTag: "p1",
          paraphrase: "lived by himself ↔ lived alone (هاوواتا!)",
          stem: "1. How did Tom live?",
          options: [
            { k: "A", text: "He lived alone.", ok: true, why: "ڕاستە: lived by himself هاوواتای lived aloneـە." },
            { k: "B", text: "He lived with his family.", ok: false, why: "هەڵە: بە تەنها دەژیا." },
            { k: "C", text: "He lived in town.", ok: false, why: "هەڵە: دوور لە شار دەژیا (a long way from town)." },
            { k: "D", text: "He lived with old people.", ok: false, why: "هەڵە: تەنها لە چێشتخانەکە پیرەکانی بینی." }
          ]
        },
        {
          id: "p1-q2",
          proofTag: "p2",
          paraphrase: "put eyeglasses on ↔ put on their glasses",
          stem: "2. What did the people do before reading their newspapers?",
          options: [
            { k: "A", text: "drink their drinks.", ok: false, why: "هەڵە: لە دەقەکەدا نییە." },
            { k: "B", text: "take their glasses off.", ok: false, why: "تەڵەی پێچەوانە! put on = لەچاوکردن، نەک take off (داکەندن)." },
            { k: "C", text: "put on their glasses.", ok: true, why: "ڕاستە: ڕاستەوخۆ لە ڕستەی ٣ داهاتووە." },
            { k: "D", text: "became more puzzled.", ok: false, why: "هەڵە: دوکاندارەکە سەرسام بوو، نەک خەڵکەکە." }
          ]
        },
        {
          id: "p1-q3",
          proofTag: "p3",
          paraphrase: "glasses store = glasses for people who couldn't see well (مانای شاراوە!)",
          stem: "3. What did the store that Tom went into sell?",
          options: [
            { k: "A", text: "glasses for drinking from.", ok: false, why: "تەڵەی وشە! glasses لێرە چاویلکەیە نەک پەرداخ." },
            { k: "B", text: "glasses for people who couldn’t read.", ok: false, why: "تەڵە! ئەوە تێگەیشتنە هەڵەکەی تۆم بوو، نەک ڕاستیی دوکانەکە." },
            { k: "C", text: "glasses for people who couldn’t see well.", ok: true, why: "ڕاستە: دوکانەکە چاویلکەی بینینی دەفرۆشت." },
            { k: "D", text: "food and drinks.", ok: false, why: "هەڵە: ئەوە چێشتخانەکە بوو." }
          ]
        },
        {
          id: "p1-q4",
          proofTag: "p4",
          paraphrase: "If I was already able to read, why buy glasses? → تۆم وایزانی چاویلکە خوێندەواری فێردەکات!",
          stem: "4. What mistake did Tom make?",
          options: [
            { k: "A", text: "He didn’t try all the glasses in the store.", ok: false, why: "هەڵە: زۆر چاویلکەی تاقی کردەوە." },
            { k: "B", text: "He thought that he would be able to read if he wore glasses.", ok: true, why: "ڕاستە: تۆم نەیدەزانی بخوێنێتەوە و وایزانی چاویلکە خۆی خوێندەواری پێ دەبەخشێت!" },
            { k: "C", text: "He went to the wrong store.", ok: false, why: "هەڵە: کێشەکە دوکانەکە نەبوو." },
            { k: "D", text: "He went to the restaurant first.", ok: false, why: "هەڵە: ئەوە هەڵە نەبوو." }
          ]
        }
      ]
    },
    {
      id: "p2",
      title: "پاسجی وزاری ٢٠١٧ (خولی یەکەم): نەسرەدین و کەرەکەی",
      text: "Most of Nasreddin’s neighbours were pleasant people, who were always ready to help each other when they were in trouble; but [p2]there was one woman who lived in his street who was disliked by everybody[/p2] because she was always interfering in other people’s business, and she was always borrowing things from people and then forgetting to give them back. Early one morning, Nasreddin heard a knock at his front door, and when he opened it, found this woman outside. ‘Good morning Nasreddin,’ she said. ‘I have to take some things to my sister’s house in the town today, and I have not got a donkey, as you know. Will you lend me yours? I will bring it back this evening.’ ‘I am sorry,’ answered Nasreddin. ‘If my donkey was here, I would of course lend it to you very willingly, but it is not.’ ‘Oh?’ said the woman. [p1]‘It was here last night, because I saw it behind your house.[/p1] Where is it now?’ [p4]‘My wife took it into town early this morning,’ answered Nasreddin.[/p4] Just then the donkey brayed loudly. [p3]‘You are not telling the truth, Nasreddin!’ the woman said angrily.[/p3] ‘I can hear your donkey. You should be ashamed of yourself, telling lies to a neighbour!’ ‘You are the one who should be ashamed, not me!’ shouted Nasreddin. ‘Is it good manners to believe a donkey’s word rather than that of one of one’s neighbours?’",
      questions: [
        {
          id: "p2-q1",
          proofTag: "p1",
          paraphrase: "I saw it behind your house ↔ The woman saw the donkey",
          stem: "1. According to the passage, ............... .",
          options: [
            { k: "A", text: "The woman saw the donkey", ok: true, why: "ڕاستە: ژنەکە شەوی پێشوو لە پشتی ماڵی نەسرەدین کەرەکەی بینیبوو." },
            { k: "B", text: "Nasreddin lent the donkey to his neighbour", ok: false, why: "هەڵە: پێی نەدا و بیانووی هێنایەوە." },
            { k: "C", text: "Nasreddin’s wife was ashamed", ok: false, why: "هەڵە: ژنەکە باسی نەسرەدینی کرد نەک ژنەکەی نەسرەدین." },
            { k: "D", text: "The neighbours were not helpful", ok: false, why: "هەڵە: لە دێڕی یەکەمدا دەڵێت زۆربەی دراوسێکان یارمەتیدەر بوون." }
          ]
        },
        {
          id: "p2-q2",
          proofTag: "p2",
          paraphrase: "one woman who lived in his street ↔ one lady who was living there",
          stem: "2. ............... was disliked by everybody.",
          options: [
            { k: "A", text: "only the donkey", ok: false, why: "هەڵە." },
            { k: "B", text: "one lady who was living there", ok: true, why: "ڕاستە: woman = lady، in his street = living there (هاوواتای کلاسیکی وزاری!)." },
            { k: "C", text: "Nasreddin himself", ok: false, why: "هەڵە." },
            { k: "D", text: "Nasreddin’s wife", ok: false, why: "هەڵە." }
          ]
        },
        {
          id: "p2-q3",
          proofTag: "p3",
          paraphrase: "You are not telling the truth! ↔ didn't believe Nasreddin",
          stem: "3. The woman ............... .",
          options: [
            { k: "A", text: "took the donkey", ok: false, why: "هەڵە: نەیبرد." },
            { k: "B", text: "didn’t believe Nasreddin", ok: true, why: "ڕاستە: کاتێک کەرەکە زەڕی، باوەڕی بە نەسرەدین نەکرد." },
            { k: "C", text: "was in the market", ok: false, why: "هەڵە: لەبەر دەرگای نەسرەدین بوو." },
            { k: "D", text: "has to bring something from her brother", ok: false, why: "تەڵە! دەقەکە دەڵێت sister's house نەک brother!" }
          ]
        },
        {
          id: "p2-q4",
          proofTag: "p4",
          paraphrase: "My wife took it into town ↔ took the donkey to town",
          stem: "4. Nasreddin said that his wife ............... .",
          options: [
            { k: "A", text: "took the donkey to town", ok: true, why: "ڕاستە: ڕاستەوخۆ وتی «ژنەکەم بەیانی زوو بردی بۆ شار»." },
            { k: "B", text: "was disliked by the others", ok: false, why: "هەڵە." },
            { k: "C", text: "felt ashamed", ok: false, why: "هەڵە." },
            { k: "D", text: "wasn’t telling the truth", ok: false, why: "هەڵە." }
          ]
        }
      ]
    },
    {
      id: "p3",
      title: "پاسجی تاقیکردنەوەی کۆتایی: کۆلێژی هونەر و تابلۆکەی ڤان گۆخ (Polly)",
      text: "When Polly left school, she had no idea what she wanted to do. [p1]A friend of hers was already at Art College, and she persuaded Polly to join her there.[/p1] Polly’s father worked in a factory and her mother worked in a shop. They were saving their money to buy their own house, so when she told them that she wanted to go to Art College, she expected them to have objections. But in fact, they had none. ‘You’ll have to find some kind of a job to pay for your college,’ Polly’s mother warned her. [p2]‘There is no problem about getting a job; the head of the college has offered me one in their library,’ Polly answered.[/p2] One day she invited her parents to a museum. She showed her parents some famous paintings, and then they came to one that they recognized. ‘This,’ Polly said pointing to it, ‘is Van Gogh’s Sunflowers.’ [p4]‘What a cheek!’ her father answered. ‘He’s copied the picture [p3]we have in our hall for the last ten years![/p3]’[/p4]",
      questions: [
        {
          id: "p3-q1",
          proofTag: "p1",
          paraphrase: "A friend of hers was already at Art College and persuaded her",
          stem: "1. The fact that ......... made Polly go to Art College.",
          options: [
            { k: "A", text: "she had a friend there", ok: true, why: "ڕاستە: هاوڕێکەی لەوێ بوو و قەناعەتی پێ کرد." },
            { k: "B", text: "she had left school", ok: false, why: "هەڵە: ئەوکات هیچ بیرۆکەیەکی نەبوو." },
            { k: "C", text: "she likes museums", ok: false, why: "هەڵە." },
            { k: "D", text: "none of them", ok: false, why: "هەڵە." }
          ]
        },
        {
          id: "p3-q2",
          proofTag: "p2",
          paraphrase: "offered me a job in their library → by the work of herself",
          stem: "2. Polly paid for her college course by the work of ......... .",
          options: [
            { k: "A", text: "her parents", ok: false, why: "هەڵە: دایک و باوکی پارەیان بۆ کڕینی خانوو هەڵدەگرت." },
            { k: "B", text: "her father only", ok: false, why: "هەڵە." },
            { k: "C", text: "herself", ok: true, why: "ڕاستە: خۆی لە کتێبخانەی کۆلێژەکە ئیشی دەکرد." },
            { k: "D", text: "the head of the college", ok: false, why: "تەڵە! ڕاگرەکە کارەکەی پێدا، بەڵام پۆلی خۆی کاری دەکرد." }
          ]
        },
        {
          id: "p3-q3",
          proofTag: "p3",
          paraphrase: "لە ماڵەکەی خۆیاندا کۆپییەکی تابلۆکەی ڤان گۆخ هەبوو!",
          stem: "3. Polly’s parents recognized a picture in the museum because ......... .",
          options: [
            { k: "A", text: "it was a copy of one in their hall", ok: false, why: "تەڵەی لۆژیکی! تابلۆی مۆزەخانەکە ئەسڵییەکەیە، هی ماڵەکە کۆپییە!" },
            { k: "B", text: "there was a copy of it in their hall", ok: true, why: "ڕاستە: لە هۆڵی ماڵەکەی خۆیاندا کۆپییەکی ئەم تابلۆیە هەبوو." },
            { k: "C", text: "both reasons (a and b)", ok: false, why: "تەڵە! A پێچەوانەی ڕاستییە." },
            { k: "D", text: "Polly had painted it before", ok: false, why: "هەڵە." }
          ]
        },
        {
          id: "p3-q4",
          proofTag: "p4",
          paraphrase: "He's copied the picture we have in our hall!",
          stem: "4. Why was Polly’s father annoyed? Because he thought that ......... .",
          options: [
            { k: "A", text: "someone had put a copy of Van Gogh’s picture in their house", ok: false, why: "هەڵە: باوکی نەیدەزانی هی ماڵەوە کۆپییە." },
            { k: "B", text: "they lost the picture", ok: false, why: "هەڵە." },
            { k: "C", text: "Van Gogh had copied a picture in their house", ok: true, why: "ڕاستە: باوکی بە گاڵتەجاڕییەوە وایزانی ڤان گۆخ تابلۆکەی لە ماڵەکەی ئەمان کۆپی کردووە!" },
            { k: "D", text: "his wife had put it in the shop", ok: false, why: "هەڵە." }
          ]
        }
      ]
    }
  ]
};
