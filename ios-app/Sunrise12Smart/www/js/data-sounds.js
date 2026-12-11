/* ==========================================================================
   INNOVATION 5: Closed-Universe Sunrise 12 Phonics Lab (10 Wzari Marks)
   - Master Silent Letters Poster (All 12 Silent Letters + Exceptions)
   - Kurdish ↔ IPA Consonant & Suffix Bridges
   - Core Vowel & Diphthong Contrast Lab (Tap-to-Hear British RP)
   - Real 2019–2026 Ministerial Sound Radar Duels
   ========================================================================== */

window.SUNRISE_SOUNDS = {
  silentMatrix: [
    {
      letter: "Silent B",
      ruleKu: "پێش (t) لە کۆتایی یان دوای (m) لە کۆتایی وشەدا ناخوێنرێتەوە (پاشگر حیساب ناکرێت).",
      words: ["dou[b]t", "de[b]t", "clim[b]", "clim[b]ing", "bom[b]", "com[b]", "thum[b]"],
      exceptions: "شازەکان (b دەخوێنرێتەوە): obtain — هەروەها لە ناوەڕاستدا: symbol, number, remember, member, November, grumbling!"
    },
    {
      letter: "Silent D",
      ruleKu: "لە (dge) و چەند وشەیەکی دیاریکراودا ناخوێنرێتەوە؛ لە grandmother/sandwich اختیارییە.",
      words: ["e[d]ge", "ga[d]get", "bu[d]get", "bri[d]ge", "We[d]nesday", "han[d]some", "a[d]jective", "gran[d]mother"],
      exceptions: "تەڵە: لە educational, schedule, hand-cart دا دەنگی /d/ هەیە!"
    },
    {
      letter: "Silent G / GH",
      ruleKu: "• (gn) لە کۆتایی وشەدا g بێدەنگە.\n• (ght) هەمیشە gh بێدەنگە + ٧ وشەی بێ t.",
      words: ["forei[g]n", "si[g]n", "desi[g]n", "bri[gh]t", "hei[gh]t", "wei[gh]t", "drou[gh]t", "nei[gh]bour", "althou[gh]", "borou[gh]", "throu[gh]"],
      exceptions: "شازە گرنگەکان! لە signal دا g دەخوێنرێتەوە (وزاری ٢٠٢٥!) • لە enough, tough, rough, cough, laugh, draught دا gh = /f/!"
    },
    {
      letter: "Silent H",
      ruleKu: "لە (wh + a,e,i,y) و چەند وشەیەکی (ho) و ڕەگی یۆنانی/ئینگلیزیدا h ناخوێنرێتەوە.",
      words: ["w[h]at", "w[h]ere", "w[h]ite", "w[h]istle", "[h]our", "[h]onest", "[h]onor", "g[h]ost", "sc[h]ool", "arc[h]itect", "ve[h]icle", "ex[h]ibit", "ex[h]austed", "r[h]ythm", "pharao[h]", "Budd[h]ism"],
      exceptions: "بەڵام لە (wh + o): who, whom, whose, whole پیتی w بێدەنگە و h دەخوێنرێتەوە!"
    },
    {
      letter: "Silent K & C",
      ruleKu: "• (kn) لە سەرەتای وشەدا k بێدەنگە.\n• لە (sc + e/i) و (ck) پیتی c بێدەنگە.",
      words: ["[k]nock", "[k]nife", "[k]new", "[k]now", "[k]nee", "[k]nowledge", "s[c]ience", "s[c]ene", "bla[c]k", "ne[c]k"],
      exceptions: "تەڵە: لە knock دا دوو پیتی بێدەنگ هەیە ([k] و [c])!"
    },
    {
      letter: "Silent L",
      ruleKu: "لەم کۆمەڵە وشە دیاریکراوانەی سەنڕایزدا L ناخوێنرێتەوە.",
      words: ["shou[l]d", "cou[l]d", "wou[l]d", "ta[l]k", "wa[l]k", "cha[l]k", "ha[l]f", "pa[l]m", "ca[l]m"],
      exceptions: "تەڵەی وزاری: لە silk و land دا پیتی L بێدەنگ نییە!"
    },
    {
      letter: "Silent N & P & S",
      ruleKu: "• (mn) لە کۆتایی وشەدا n بێدەنگە.\n• (ps) پیتی p بێدەنگە.\n• لە وشەی island پیتی s بێدەنگە!",
      words: ["autum[n]", "colum[n]", "dam[n]", "[p]sychology", "i[s]land"],
      exceptions: "زۆر گرنگ لە وزاری: island پیتی s تێیدا بێدەنگە /ˈaɪlənd/!"
    },
    {
      letter: "Silent T",
      ruleKu: "لە (sten, tle, tch) و وشەکانی Christmas, mustn't, often پیتی t بێدەنگە.",
      words: ["lis[t]en", "of[t]en", "cas[t]le", "whis[t]le", "Chris[t]mas", "mus[t]n't", "wa[t]ch", "ma[t]ch", "cru[t]ch", "swi[t]ch"],
      exceptions: "تەڵەی ٢٠٢٥: لە whistle دا هەردوو h و t بێدەنگن، نەک w!"
    },
    {
      letter: "Silent W",
      ruleKu: "• پێش (r) لە سەرەتای وشەدا.\n• لە (wh + o).\n• سێ وشە گرنگەکە: answer, sword, two!",
      words: ["[w]rite", "[w]rong", "[w]ho", "[w]hom", "[w]hose", "[w]hole", "ans[w]er", "s[w]ord", "t[w]o"],
      exceptions: "تەڵەی ٢٠٢٥: لە weight دا w دەخوێنرێتەوە (gh بێدەنگە)، بەڵام لە sword و whole دا w بێدەنگە! هەروەها لە کۆتایی وشە وەک crew دەنگی /w/ نییە!"
    }
  ],

  consonantBridges: [
    {
      group: "پیتی S — چوار دەنگی جیاواز!",
      items: [
        { ipa: "/ʒ/", kuSound: "ژ", rule: "بزوێن + sion / su (لە ناوەڕاست — هەرگیز ss، سەرەتا، یان کۆتایی نابێت!)", words: ["vi*s*ion", "deci*s*ion", "revi*s*ion", "conclu*s*ion", "explo*s*ion", "trea*s*ure", "mea*s*ure", "plea*s*ure", "unu*s*ual", "A*s*ia"] },
        { ipa: "/ʃ/", kuSound: "ش", rule: "نەبزوێن + sion، یان ss+u، یان sure/sugar/ensure، یان ti/cia/cio/cie/sh/ch(machine)", words: ["dimen*s*ion", "discus*s*ion", "pres*s*ure", "*s*ure", "en*s*ure", "ma*ch*ine", "spe*c*ial", "effi*c*ient", "pre*c*ious", "an*x*ious"] },
        { ipa: "/z/", kuSound: "ز", rule: "s + e (زۆربەیان) + وشە گرنگەکانی وزاری", words: ["di*s*ease", "di*s*aster", "Mar*s*", "re*s*ult", "re*s*ources", "vi*s*a", "bu*s*y", "bu*s*iness", "de*s*ign", "cou*s*in", "rai*s*ins", "mu*s*eum", "clau*s*e", "noi*s*e"] },
        { ipa: "/s/", kuSound: "س", rule: "شازەکانی s+e کە /s/ دەدەن (زۆر زۆر گرنگ!) + c+e/i/y + ss", words: ["hou*s*e", "increa*s*e", "decrea*s*e", "promi*s*e", "practi*s*e", "purpo*s*e", "cour*s*e", "ba*s*e", "u*s*ed to", "con*s*ervation", "cri*s*is", "di*s*aster(2nd)", "pea*c*e", "so*c*iety"] }
      ]
    },
    {
      group: "پیتی G و D و CH و TH و NG/X",
      items: [
        { ipa: "/dʒ/", kuSound: "ج", rule: "g + (e, i, y) + dge + j + (du لە graduate/gradual/soldier)", words: ["ur*g*ent", "re*g*ion", "ori*g*in", "lugga*g*e", "herita*g*e", "*g*ene", "loun*g*e", "ca*g*e", "biolo*g*y", "e*dg*e", "gra*d*uate", "sol*d*ier"] },
        { ipa: "/g/", kuSound: "گ", rule: "g + (a, o, u, نەبزوێن) + شازە گرنگەکان: get, forget, girl, give, gear, together, longitude, foggy!", words: ["*g*alley", "immi*g*rant", "irri*g*ate", "ar*g*ue", "lu*gg*age(1st)", "to*g*ether", "*g*ear", "lon*g*itude", "fo*gg*y"] },
        { ipa: "/k/ vs /tʃ/", kuSound: "ک vs چ", rule: "ch لە وشە زانستی/پزیشکییەکان = /k/ | لە وشەی ئاسایی + tu لە ناوەڕاست (structure/future/furniture) = /tʃ/", words: ["ar*ch*itect(/k/)", "te*ch*nique(/k/)", "stoma*ch*(/k/)", "a*ch*e(/k/)", "me*ch*anic(/k/)", "an*ch*or(/k/)", "*ch*arge(/tʃ/)", "ex*ch*ange(/tʃ/)", "struc*tu*re(/tʃ/)", "furni*tu*re(/tʃ/)"] },
        { ipa: "/θ/ vs /ð/", kuSound: "ث vs ذ", rule: "• th + e (بەزۆری) + though/although/this/than/rhythm = /ð/ (ذ).\n• th لە کۆتایی وشە (بێ e) + theft/theory/theatre/theme = /θ/ (ث)!", words: ["sou*th*ern(/ð/)", "brea*th*e(/ð/)", "al*th*ough(/ð/)", "wea*th*er(/ð/)", "brea*th*(/θ/)", "you*th*(/θ/)", "heal*th*(/θ/)", "eigh*th*(/θ/)", "*th*eatre(/θ/)", "*th*ief(/θ/)"] },
        { ipa: "/ŋ/ & X & /j/", kuSound: "نگ / ئێکس / ی", rule: "• ng کۆتایی = /ŋ/ | nk = /ŋk/ | anxious = /ŋkʃ/!\n• x+a/i = /gz/ (example, exact, exist) ≠ exhibition /ks/!\n• y+o/e (youth, yellow) و u/ew (unit, view) = /j/ (جگە لە mayor و crew/grew/flew!).", words: ["ba*ng*ed", "ha*ng*", "lo*ng*", "la*ng*uage", "a*nx*ious", "e*x*ample", "e*x*hibition", "*y*outh", "ma*y*or(NO /j/)", "cr*ew*(NO /j/)"] }
      ]
    },
    {
      group: "پاشگرەکانی (-ed) و (-s / -es)",
      items: [
        { ipa: "-ed → /ɪd/", kuSound: "ئید", rule: "تەنها لە دوای دەنگی /t/ و /d/ (بە دەنگ نەک پیت!)", words: ["want*ed*", "last*ed*", "limit*ed*", "decid*ed*", "add*ed*", "land*ed*", "exhaus*ted*"] },
        { ipa: "-ed → /t/", kuSound: "ت", rule: "دوای دەنگە بێدەنگەکان: /p, k, f, s, ʃ, tʃ/ (پاک فەس ش چ)", words: ["help*ed*", "pass*ed*", "book*ed*", "mix*ed*", "relax*ed*", "laugh*ed*", "watch*ed*", "push*ed*", "block*ed*"] },
        { ipa: "-ed → /d/", kuSound: "د", rule: "دوای هەموو دەنگەکانی تر (دەنگدارەکان و بزوێنەکان)", words: ["play*ed*", "climb*ed*", "claim*ed*", "clos*ed*", "rais*ed*", "pleas*ed*", "mention*ed*", "destroy*ed*"] },
        { ipa: "-s/-es → /ɪz/ /s/ /z/", kuSound: "ئیز / س / ز", rule: "/ɪz/ دوای s,z,ʃ,ʒ,tʃ,dʒ (pages, washes) | /s/ دوای p,t,k,f,θ (maps, months) | /z/ دوای ئەوانی تر (says, boys, woods).", words: ["pag*es*(/ɪz/)", "wash*es*(/ɪz/)", "map*s*(/s/)", "month*s*(/s/)", "say*s*(/z/)", "wood*s*(/z/)"] }
      ]
    }
  ],

  vowelContrasts: [
    {
      pair: "/ɪ/ (ئـی کورت)  vs  /iː/ (ئـی درێژ)",
      ruleKu: "• /ɪ/ هەمیشە لە یەک پیتدایە (i، y لە کۆتایی، e لە وشەی زیاتر لە یەک بڕگە وەک example, enough, begin, ticket) + guinea, women!\n• /iː/ لە دوو پیتدایە (ee, ea, ie, ei) + شازە یەک-پیتەکان: ski, visa, machine, police, technique, secret, senior, people!",
      left: { ipa: "/ɪ/", words: ["h*i*t", "r*i*ch", "c*i*tadel", "vill*a*ge", "*e*nough", "b*e*gin", "tick*e*t", "p*y*ramid", "s*y*mbol", "wom*e*n"] },
      right: { ipa: "/iː/", words: ["p*ie*ce", "rec*ei*ve", "br*ea*the", "sp*ea*k", "s*ea*led", "ch*ee*se", "v*i*sa", "mach*i*ne", "techn*i*que", "s*e*cret"] }
    },
    {
      pair: "/e/ (ئێ کورت)  vs  /ɜː/ (ئێ درێژ — دەبێت r هەبێت!)",
      ruleKu: "• /e/ هەرگیز لەگەڵ r ی کۆتایی/بێدەنگ نایەت (e + ea لە weather, head, heavy, health, weapon, breath, dead + says, said, bury, many)!\n• /ɜː/ بە بێ پیتی (r) دروست نابێت! (ir, ur, ear لە سەرەتا/ناوەڕاست، w+or، er لە ناوەڕاست) — شازەکان: heart (/ɑː/), sword (/ɔː/), hurry/worry (/ʌ/)!",
      left: { ipa: "/e/", words: ["ch*e*st", "l*e*cture", "t*e*lescope", "w*ea*ther", "h*ea*lth", "w*ea*pon", "br*ea*th", "s*ai*d", "b*u*ry"] },
      right: { ipa: "/ɜː/", words: ["c*ir*cle", "f*ur*niture", "*ur*ban", "*ur*gent", "j*our*ney", "s*ear*ch", "r*esear*ch", "*wor*ld", "m*er*chant", "c*er*tain"] }
    },
    {
      pair: "/æ/ (ئای کورت)  vs  /ɑː/ (ئای درێژ)  vs  /ʌ/ (ئە)",
      ruleKu: "• /æ/ تەنها لە پیتی (a) دروست دەبێت (glad, packet, cabin, map, graduate, carry)!\n• /ɑː/ لە (ar, al بێ l: calm/half, as/af: past/craft, answer, father, heart, draught).\n• /ʌ/ لە (u: cut/luggage/crutch/rum, o: son/above/front/money, ou: country/enough/trouble/double, blood).",
      left: { ipa: "/æ/", words: ["p*a*cket", "c*a*bin", "g*a*lley", "gr*a*duate", "m*a*gistrate", "c*a*rry", "*a*nxious"] },
      right: { ipa: "/ɑː/ & /ʌ/", words: ["c*ar*ving(/ɑː/)", "h*al*f(/ɑː/)", "al*ar*m(/ɑː/)", "h*ear*t(/ɑː/)", "l*u*ggage(/ʌ/)", "cr*u*tch(/ʌ/)", "c*ou*ntry(/ʌ/)", "h*u*rry(/ʌ/)"] }
    },
    {
      pair: "/ɒ/ (ئۆی کورت)  vs  /ɔː/ (ئۆی درێژ)",
      ruleKu: "• /ɒ/ لە (o: document, common, opposite, hydroponics, foreign) + (w+a: want, watch, was, swamp, quantity)!\n• /ɔː/ لە (or: corn, port, sword, storm, short-term | al: walk, talk, salt | w+ar: warm, reward, quarter | au/aw/ou: audience, law, thought, source, water)!",
      left: { ipa: "/ɒ/", words: ["d*o*cument", "h*o*spital", "f*o*reign", "hydrop*o*nics", "sw*a*mp", "qu*a*ntity", "l*o*ng-term"] },
      right: { ipa: "/ɔː/", words: ["sw*or*d", "sh*or*t-term", "t*al*k", "qu*ar*ter", "rew*ar*d", "*au*dience", "th*ou*ght", "s*our*ce"] }
    },
    {
      pair: "جووتە بزوێنە گرنگەکان (Diphthongs: /eɪ/, /əʊ/, /aʊ/, /ɔɪ/, /eə/)",
      ruleKu: "تەڵەکانی ٢٠٢٥: (ea) لە wear/bear/pear = /eə/ | (ei/ai/a_e) لە day/cable/decade/pharaoh = /eɪ/ | (o/oa/ow) لە road/know/won't = /əʊ/ | (ou/ow) لە mound/doubt/scoundrel = /aʊ/ | (oi/oy) لە voice/soil/destroy = /ɔɪ/!",
      left: { ipa: "/eɪ/ & /əʊ/", words: ["d*ay*(/eɪ/)", "dec*a*de(/eɪ/)", "ph*a*raoh(/eə/+/əʊ/)", "r*oa*d(/əʊ/)", "kn*ow*(/əʊ/)", "w*o*n't(/əʊ/)"] },
      right: { ipa: "/aʊ/, /ɔɪ/, /eə/", words: ["m*ou*nd(/aʊ/)", "d*ou*bt(/aʊ/)", "v*oi*ce(/ɔɪ/)", "s*oi*l(/ɔɪ/)", "w*ea*r(/eə/)", "squ*are*(/eə/)"] }
    }
  ],

  duels: [
    {
      id: "s-d1",
      year: "2025 خولی یەکەم",
      stem: "The letter (d) is sounded /dʒ/ in the word ............... .",
      options: [
        { k: "A", text: "edge", ok: false, why: "هەڵە: لە edge دا (d) بێدەنگە (dge)، دەنگی /dʒ/ هی پیتی gـە!" },
        { k: "B", text: "graduate", ok: true, why: "ڕاستە: لە (du) ی graduate دا پیتی d دەبێتە /dʒ/!" },
        { k: "C", text: "gadget", ok: false, why: "هەڵە: لە gadget دا (d) بێدەنگە." },
        { k: "D", text: "digital", ok: false, why: "هەڵە: لە digital دا d = /d/ـە و g = /dʒ/ـە." }
      ],
      xray: "ئاگاداربە! پرسیارەکە دەڵێت پیتی (d) ببێتە /dʒ/ ← تەنها graduate (du)!"
    },
    {
      id: "s-d2",
      year: "2025 خولی یەکەم",
      stem: "The letter (g) is NOT silent in the word ............... .",
      options: [
        { k: "A", text: "signal", ok: true, why: "ڕاستە: signal شازە و g تێیدا دەخوێنرێتەوە /ˈsɪɡnəl/!" },
        { k: "B", text: "design", ok: false, why: "هەڵە: gn لە کۆتایی وشە ← g بێدەنگە." },
        { k: "C", text: "sign", ok: false, why: "هەڵە: gn لە کۆتایی وشە ← g بێدەنگە." },
        { k: "D", text: "foreign", ok: false, why: "هەڵە: gn لە کۆتایی وشە ← g بێدەنگە." }
      ],
      xray: "قوفڵی Silent G: هەموو (gn) لە کۆتایی بێدەنگن، تەنها signal دەخوێنرێتەوە!"
    },
    {
      id: "s-d3",
      year: "2025 خولی یەکەم",
      stem: "The sound ............... is NOT found in the word ............... .",
      options: [
        { k: "A", text: "/f/, graphic", ok: false, why: "لە graphic دا ph = /f/ هەیە!" },
        { k: "B", text: "/z/, conservation", ok: true, why: "ڕاستە! conservation لە شازەکانە، s تێیدا /s/ دەدات نەک /z/!" },
        { k: "C", text: "/t/, relaxed", ok: false, why: "لە relaxed دا دوای /s/ پاشگری ed = /t/ هەیە!" },
        { k: "D", text: "/ŋ/, anxious", ok: false, why: "لە anxious دا دەنگی /ŋ/ هەیە /ˈæŋkʃəs/!" }
      ],
      xray: "شازە پیرۆزەکە: conservation بە /s/ دەخوێنرێتەوە نەک /z/ ← B!"
    },
    {
      id: "s-d4",
      year: "2025 خولی دووەم",
      stem: "There is NO silent letter in the word ...............; but in the word ............... the letter (w) is silent.",
      options: [
        { k: "A", text: "gene / weight", ok: false, why: "هەڵە: لە gene دا e بێدەنگە و لە weight دا w دەخوێنرێتەوە (gh بێدەنگە)." },
        { k: "B", text: "draft / sword", ok: true, why: "ڕاستە: لە draft هیچ پیتێکی بێدەنگ نییە، و لە sword پیتی w بێدەنگە /sɔːd/!" },
        { k: "C", text: "decade / whole", ok: false, why: "هەڵە: لە decade دا e ی کۆتایی بێدەنگە." },
        { k: "D", text: "limit / whistle", ok: false, why: "تەڵە! لە whistle دا h و t بێدەنگن، بەڵام w دەخوێنرێتەوە!" }
      ],
      xray: "draft بێ پیتی بێدەنگە + sword پیتی w تێیدا بێدەنگە ← B!"
    },
    {
      id: "s-d5",
      year: "2025 خولی یەکەم",
      stem: "The letter (a) in the word ............... is sounded ............... .",
      options: [
        { k: "A", text: "swamp, /æ/", ok: false, why: "تەڵە! w+a لە swamp دا /ɒ/ دەدات نەک /æ/." },
        { k: "B", text: "half, /ɑː/", ok: true, why: "ڕاستە! لە half دا al دەنگی ئای درێژ /ɑː/ دەدات (L بێدەنگە)." },
        { k: "C", text: "talk, /æ/", ok: false, why: "هەڵە: لە talk دا al دەنگی /ɔː/ دەدات." },
        { k: "D", text: "packet, /ɑː/", ok: false, why: "هەڵە: لە packet دا a کورتە /æ/." }
      ],
      xray: "half /hɑːf/ = /ɑː/ (و swamp = /ɒ/، talk = /ɔː/، packet = /æ/) ← B!"
    },
    {
      id: "s-d6",
      year: "2020–2021 خولی یەکەم",
      stem: "The letters (gg, g) in the word (luggage) are pronounced as ......... and ......... .",
      options: [
        { k: "A", text: "/g/ - /g/", ok: false, why: "هەڵە: g ی کۆتایی پێش e هاتووە دەبێتە /dʒ/." },
        { k: "B", text: "/dʒ/ - /dʒ/", ok: false, why: "هەڵە: gg ی یەکەم پێش a هاتووە دەبێتە /g/." },
        { k: "C", text: "/dʒ/ - /g/", ok: false, why: "هەڵە: ڕیزبەندییەکە پێچەوانەیە!" },
        { k: "D", text: "/g/ - /dʒ/", ok: true, why: "ڕاستە: lu[gg]age = /g/ (پێش a)، lugga[g]e = /dʒ/ (پێش e) ← /ˈlʌɡɪdʒ/!" }
      ],
      xray: "یاسای G: پێش a = /g/ | پێش e = /dʒ/ ← /g/ پاشان /dʒ/ (D)!"
    },
    {
      id: "s-d7",
      year: "2025 خولی دووەم",
      stem: "In the word ..............., the letters (th) are NOT sounded /θ/.",
      options: [
        { k: "A", text: "although", ok: true, why: "ڕاستە: although لە وشە گرنگەکانی /ð/ (ذ)ـە نەک /θ/!" },
        { k: "B", text: "theatre", ok: false, why: "هەڵە: theatre شازە و بە /θ/ دەخوێنرێتەوە." },
        { k: "C", text: "health", ok: false, why: "هەڵە: th لە کۆتایی وشە (بێ e) = /θ/." },
        { k: "D", text: "theft", ok: false, why: "هەڵە: theft شازە و بە /θ/ دەخوێنرێتەوە." }
      ],
      xray: "although = /ð/ (ذ) ← A!"
    },
    {
      id: "s-d8",
      year: "وزاری",
      stem: "The letter (s) in (disaster) is pronounced as ......... and ......... .",
      options: [
        { k: "A", text: "/ʒ/ , /z/", ok: false, why: "هەڵە: هیچ /ʒ/ تێدا نییە." },
        { k: "B", text: "/z/ , /s/", ok: true, why: "ڕاستە: di[s]a[s]ter = /dɪˈzɑːstə(r)/ ← یەکەم s = /z/ و دووەم s = /s/!" },
        { k: "C", text: "/s/ , /z/", ok: false, why: "هەڵە: ڕیزبەندییەکە پێچەوانەیە." },
        { k: "D", text: "/z/ , /z/", ok: false, why: "هەڵە: دووەم s پێش tـە و بە /s/ دەخوێنرێتەوە." }
      ],
      xray: "di-ZAA-ster → یەکەم /z/ و دووەم /s/ ← B!"
    }
  ]
};
