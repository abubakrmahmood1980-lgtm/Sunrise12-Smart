/* ==========================================================================
   BESPOKE VISUAL INFOGRAPHIC ENGINE FOR ALL 21 SUNRISE 12 GRAMMAR RULES
   Renders real graphic charts: AT/ON/IN Pyramid, 0%-100% Certainty Gauge,
   Fraction/Percent Bar Wall, Tenses Timeline, 3-Step Conditional Ladder,
   Passive Cross-Swap, Syntax Lego Blocks & Split-Fork Visuals!
   ========================================================================== */

window.renderGrammarInfographicVisual = function (id) {
  const tile = (text, cls = "b-blue") => `<span class="syn-block ${cls} en">${text}</span>`;
  const plus = () => `<span class="syn-plus">+</span>`;
  const arrow = (txt = "➜") => `<span class="syn-arrow">${txt}</span>`;

  switch (id) {
    case "g1":
      return `
        <div class="info-visual">
          <div class="info-visual-title">📊 پێوەری هێزی ڕێنمایی و ئامۆژگاری + قوفڵی چاوگ</div>
          <div class="info-meter-grid">
            <div class="info-meter-item m-soft"><div class="m-lvl">ئامۆژگاری ئاسایی</div><strong class="en">should / shouldn't • ought(n't) to</strong><small>دوای هەموویان Base دێت</small></div>
            <div class="info-meter-item m-med"><div class="m-lvl">پێویستیی گرنگ</div><strong class="en">have/has to • need(s) to</strong><small>لەگەڵ تاک دەبێتە has / needs</small></div>
            <div class="info-meter-item m-warn"><div class="m-lvl">ئامۆژگاریی بەهێز</div><strong class="en">had ('d) better (not)</strong><small>نەرێ: had better not (✗ hadn't)</small></div>
            <div class="info-meter-item m-max"><div class="m-lvl">🔥 بەهێزترین</div><strong class="en">must / mustn't</strong><small>زۆر بەکارهێنانی گوێگر تووڕە دەکات!</small></div>
          </div>
          <div class="syn-row">
            ${tile("Subject", "b-blue")} ${plus()} ${tile("have to / need to / should / must / had better", "b-amber")} ${plus()} ${tile("BASE VERB (بێ s/ed/ing/to)", "b-green")}
          </div>
          <div class="info-compare-strip">
            <span class="pill-ok en">✓ First, you need to write / you write / write</span>
            <span class="pill-bad en">✗ hadn't better | ✗ ought to not | ✗ must not to</span>
          </div>
        </div>`;

    case "g2":
      return `
        <div class="info-visual">
          <div class="info-visual-title">🔀 نەخشەی دوولقی پێشنیارکردن (بەپێی کۆتایی ڕستە: ? یان .)</div>
          <div class="info-fork">
            <div class="fork-col fork-q">
              <div class="fork-head">❓ کۆتایی بە پرسیار (?)</div>
              <div class="syn-row">${tile("What about", "b-purple")} ${plus()} ${tile("V-ing / Noun", "b-green")} ${tile("?", "b-amber")}</div>
              <div class="syn-row">${tile("Why not", "b-purple")} ${plus()} ${tile("Base Verb", "b-green")} ${tile("?", "b-amber")}</div>
            </div>
            <div class="fork-col fork-s">
              <div class="fork-head">🔹 کۆتایی بە خاڵ (.)</div>
              <div class="syn-row">${tile("Let's", "b-blue")} ${plus()} ${tile("Base Verb", "b-green")} ${tile(".", "b-amber")}</div>
              <div class="syn-row">${tile("I suggest (we/you)", "b-blue")} ${plus()} ${tile("Base Verb", "b-green")} ${tile(".", "b-amber")}</div>
            </div>
          </div>
          <div class="info-fork" style="margin-top:10px;">
            <div class="fork-col" style="background:var(--success-soft);border-color:var(--success);">
              <strong>✅ ڕازیبوون (Agree / Accept / Approve):</strong>
              <div class="en" style="margin-top:4px;font-weight:700;">Good (idea). • Great (idea). • Fantastic idea!</div>
            </div>
            <div class="fork-col" style="background:var(--danger-soft);border-color:var(--danger);">
              <strong>❌ ڕەتکردنەوە (Disagree / Refuse):</strong>
              <div class="en" style="margin-top:4px;font-weight:700;">Maybe not. • I'm not sure. • No, I don't think so.</div>
            </div>
          </div>
        </div>`;

    case "g3":
      return `
        <div class="info-visual">
          <div class="info-visual-title">⚖️ تەرازووی پلەی بەراورد (Comparative) و پلەی باڵا (Superlative)</div>
          <div class="info-fork">
            <div class="fork-col fork-q">
              <div class="fork-head">⚖️ ٢ کەس یان ٢ شت (than / different from)</div>
              <div class="syn-row">${tile("1 بڕگە: adj + er", "b-blue")} ${arrow()} ${tile("quieter / safer", "b-green")}</div>
              <div class="syn-row">${tile("2+ بڕگە: more / less", "b-purple")} ${plus()} ${tile("adj", "b-green")}</div>
              <div class="syn-row">${tile("much / a lot", "b-amber")} ${plus()} ${tile("less busy / better", "b-green")}</div>
            </div>
            <div class="fork-col fork-s">
              <div class="fork-head">👑 ١ شت لەگەڵ کۆمەڵێک (the ... in / of / ever)</div>
              <div class="syn-row">${tile("1 بڕگە: the + adj + est", "b-blue")} ${arrow()} ${tile("the biggest", "b-green")}</div>
              <div class="syn-row">${tile("2+ بڕگە: the most / least", "b-purple")} ${plus()} ${tile("adj", "b-green")}</div>
              <div class="syn-row">${tile("یەکسانی: (not) as", "b-amber")} ${plus()} ${tile("adj(سادە)", "b-green")} ${plus()} ${tile("as", "b-amber")}</div>
            </div>
          </div>
          <div class="info-irreg-strip en">
            <span>good/well → <b>better</b> → <b>best</b></span>
            <span>bad/badly → <b>worse</b> → <b>worst</b></span>
            <span>little → <b>less</b> → <b>least</b></span>
            <span>much/many → <b>more</b> → <b>most</b></span>
          </div>
          <div class="info-compare-strip">
            <span class="pill-bad en">🚫 قەدەغەی دووبارە: ✗ more busier | ✗ less busier | ✗ more worse | ✗ more much</span>
          </div>
        </div>`;

    case "g4":
      return `
        <div class="info-visual">
          <div class="info-visual-title">🪞 ئاوێنەی کلکە پرسیار (Tag Questions) + تەڵەی زێڕینی Have</div>
          <div class="info-fork">
            <div class="fork-col" style="background:var(--success-soft);border-color:var(--success);text-align:center;">
              <strong>ڕستەی ئەرێ (+) ⇄ کلکی نەرێ (-)</strong>
              <div class="en" style="font-weight:700;margin-top:4px;">He <u>was</u> playing, <b>wasn't he?</b></div>
            </div>
            <div class="fork-col" style="background:var(--danger-soft);border-color:var(--danger);text-align:center;">
              <strong>ڕستەی نەرێ (-) ⇄ کلکی ئەرێ (+)</strong>
              <div class="en" style="font-weight:700;margin-top:4px;">You <u>can't</u> see it, <b>can you?</b></div>
            </div>
          </div>
          <div class="info-fork" style="margin-top:10px;">
            <div class="fork-col fork-q">
              <div class="fork-head">🔑 کەی have یاریدەدەرە؟</div>
              <div class="syn-row">${tile("have / has / had", "b-amber")} ${plus()} ${tile("V3 (p.p.)", "b-green")} ${arrow()} ${tile("haven't / hasn't / hadn't", "b-blue")}</div>
            </div>
            <div class="fork-col fork-s" style="border-color:var(--danger);">
              <div class="fork-head" style="color:var(--danger);">⚡ تەڵەی ٢٠٢٥: کەی have کاری سەرەکییە؟</div>
              <div class="syn-row">${tile("have / has / had", "b-amber")} ${plus()} ${tile("to / Noun", "b-red")} ${arrow()} ${tile("don't / doesn't / didn't", "b-red")}</div>
            </div>
          </div>
          <div class="info-irreg-strip en">
            <span>I am → <b>aren't I?</b></span>
            <span>Let's → <b>shall we?</b></span>
            <span>Everyone/Nobody → <b>they</b></span>
            <span>Nothing → <b>it</b></span>
            <span>'s + V-ing = <b>is</b> | 's + V3 = <b>has</b></span>
          </div>
        </div>`;

    case "g5":
      return `
        <div class="info-visual">
          <div class="info-visual-title">⏳ هێڵی کاتی ڕابردووی سادە و کاتە تەواوەکان</div>
          <div class="timeline-viz">
            <div class="tl-node tl-past">
              <div class="tl-dot">١</div>
              <strong class="en">Past Simple (V2)</strong>
              <small>لە ڕابردوودا تەواو بووە و پەیوەندی نەماوە</small>
              <div class="tl-tags en">in 2020 • ago • yesterday • last</div>
            </div>
            <div class="tl-line"></div>
            <div class="tl-node tl-perf">
              <div class="tl-dot">٢</div>
              <strong class="en">Present Perfect (have/has + V3)</strong>
              <small>لە ڕابردوو دەستی پێ کردووە و کاریگەریی ماوە</small>
              <div class="tl-tags en">already • just • yet • ever • never • since / for</div>
            </div>
            <div class="tl-line"></div>
            <div class="tl-node tl-cont">
              <div class="tl-dot">٣</div>
              <strong class="en">Present Perfect Cont. (have/has been + V-ing)</strong>
              <small>هێشتا بەردەوامە تا ئێستا (کاتی زۆر درێژ!)</small>
              <div class="tl-tags en">for hours • since morning • all day</div>
            </div>
          </div>
          <div class="info-compare-strip">
            <span class="pill-ok en">✓ lived IN 2020 = have been living SINCE 2020</span>
            <span class="pill-bad en">✗ haven't never | ✗ have just saw | ✗ Have been you</span>
          </div>
        </div>`;

    case "g6":
      return `
        <div class="info-visual">
          <div class="info-visual-title">🎬 نەخشەی دوو ڕووداوی ڕابردوو (کامە پێشتر بوو؟ کامە بڕی؟)</div>
          <div class="info-fork">
            <div class="fork-col fork-q">
              <div class="fork-head">١) بەدوای یەکدا (ڕووداوی ١ ➜ ڕووداوی ٢)</div>
              <div class="syn-row">${tile("After / Because", "b-purple")} ${plus()} ${tile("had + V3", "b-green")} , ${tile("V2", "b-blue")}</div>
              <div class="syn-row">${tile("Before / Until / By the time", "b-amber")} ${plus()} ${tile("V2", "b-blue")} , ${tile("had + V3", "b-green")}</div>
              <div class="syn-row">${tile("By / Before + ساڵ (1900)", "b-purple")} ${arrow()} ${tile("had + V3", "b-green")}</div>
            </div>
            <div class="fork-col fork-s">
              <div class="fork-head">٢) کاری درێژ + بڕین (Interruption ⚡)</div>
              <div class="syn-row">${tile("While / As", "b-purple")} ${plus()} ${tile("was/were + V-ing", "b-green")} , ${tile("V2", "b-blue")}</div>
              <div class="syn-row">${tile("was/were + V-ing", "b-green")} ${plus()} ${tile("when", "b-amber")} ${plus()} ${tile("V2", "b-blue")}</div>
              <div style="font-size:0.8rem;margin-top:6px;color:var(--text-muted);">نموونە: He <b>let</b> (V2) the dog out <b>while</b> his mother <b>was talking</b>.</div>
            </div>
          </div>
        </div>`;

    case "g7":
      return `
        <div class="info-visual">
          <div class="info-visual-title">🔺 هەرەمی زێڕینی ئامرازەکانی کات (IN ← ON ← AT)</div>
          <div class="pyramid-viz">
            <div class="pyr-tier pyr-in">
              <div class="pyr-badge en">IN</div>
              <div><strong>کاتە گەورە و فراوانەکان:</strong> <span class="en">in the 21st century • in 1970s • in 2020 • in spring • in April • in the morning/afternoon/evening • in 3 days • in the end</span></div>
            </div>
            <div class="pyr-tier pyr-on">
              <div class="pyr-badge en">ON</div>
              <div><strong>ڕۆژ و بەرواری دیاریکراو:</strong> <span class="en">on Friday • on February the 13th • on New Year's Day • on Thursday evening</span></div>
            </div>
            <div class="pyr-tier pyr-at">
              <div class="pyr-badge en">AT</div>
              <div><strong>خاڵی وردی کات:</strong> <span class="en">at 8 p.m. • at midnight • at night • at sunrise • at lunch • at the age of 18 • at the end OF...</span></div>
            </div>
          </div>
          <div class="info-irreg-strip en" style="margin-top:10px;">
            <span><b>from</b> 9:40 <b>to/till/until</b> 11:00</span>
            <span><b>between</b> 12 p.m. <b>and</b> 1 p.m.</span>
            <span><b>during</b> Week 2</span>
            <span><b>by</b> Friday (دوا مۆڵەت)</span>
          </div>
        </div>`;

    case "g8":
      return `
        <div class="info-visual">
          <div class="info-visual-title">❗ ئینفۆگرافیکی پرسیاری نەرێ (هەستی بەهێز و سەرسوڕمان)</div>
          <div class="syn-row">
            ${tile("Aux + n't (کورتکراو)", "b-red")} ${plus()} ${tile("Subject", "b-blue")} ${plus()} ${tile("Verb / Adj / Noun", "b-green")} ${tile("?", "b-amber")}
          </div>
          <div class="info-meter-grid" style="margin-top:10px;">
            <div class="info-meter-item m-soft"><strong class="en">Don't / Doesn't / Didn't</strong><small>+ Subj + Base / have to / have+N</small></div>
            <div class="info-meter-item m-med"><strong class="en">Isn't / Aren't / Wasn't / Weren't</strong><small>+ Subj + V-ing / <b>able / amazed</b> / Adj</small></div>
            <div class="info-meter-item m-warn"><strong class="en">Haven't / Hasn't / Hadn't</strong><small>+ Subj + V3 (p.p.)</small></div>
            <div class="info-meter-item m-max"><strong class="en">Won't / Can't / Shouldn't</strong><small>+ Subj + Base Verb</small></div>
          </div>
          <div class="info-compare-strip">
            <span class="pill-ok en">✓ Wasn't he able to escape? (2026)</span>
            <span class="pill-bad en">✗ Couldn't he able | ✗ Shouldn't have she | ✗ Why do you not</span>
          </div>
        </div>`;

    case "g9":
      return `
        <div class="info-visual">
          <div class="info-visual-title">🥪 ساندویچی پرسیاری داهاتووی بەردەوام (بکەر دەکەوێتە نێوان will و be!)</div>
          <div class="syn-row">
            ${tile("Wh-word (+ adj/noun)", "b-purple")} ${plus()} ${tile("will", "b-amber")} ${plus()} ${tile("👤 SUBJECT", "b-red")} ${plus()} ${tile("be + V-ing", "b-green")} ${tile("?", "b-blue")}
          </div>
          <div class="info-fork" style="margin-top:10px;">
            <div class="fork-col fork-q">
              <div class="fork-head">📌 نیشانەکانی کات</div>
              <div class="en" style="font-weight:700;font-size:0.86rem;">at this time tomorrow • this time next week/year • at the same time next...</div>
            </div>
            <div class="fork-col fork-s">
              <div class="fork-head">🎯 نموونەی ٢٠٢٥ و ٢٠٢٦</div>
              <div class="en" style="font-weight:700;font-size:0.86rem;">How high <b>will</b> <u>you</u> <b>be going</b>?<br/>When <b>will</b> <u>she</u> <b>be leaving</b>?</div>
            </div>
          </div>
          <div class="info-compare-strip">
            <span class="pill-bad en">✗ When will be she leaving? | ✗ Yes, I'll (لە وەڵامی کورتدا کورت ناکرێتەوە!)</span>
          </div>
        </div>`;

    case "g10":
      return `
        <div class="info-visual">
          <div class="info-visual-title">🔄 ڕاداری شوێنی too و enough (تاکە خشتە بۆ ٤١ پرسیاری وزاری!)</div>
          <div class="info-fork">
            <div class="fork-col fork-q">
              <div class="fork-head">١) لەگەڵ هاوەڵناو (Adjective)</div>
              <div class="syn-row">${tile("too", "b-red")} ${plus()} ${tile("Adj", "b-blue")} ${plus()} ${tile("to + Base", "b-green")}</div>
              <div class="syn-row">${tile("(not) Adj", "b-blue")} ${plus()} ${tile("enough", "b-amber")} ${plus()} ${tile("to + Base", "b-green")}</div>
              <small style="display:block;text-align:center;color:var(--danger);font-weight:700;">⚠️ enough دوای هاوەڵناو دێت: bright enough ✓ (✗ enough bright)</small>
            </div>
            <div class="fork-col fork-s">
              <div class="fork-head">٢) لەگەڵ ناو (Noun)</div>
              <div class="syn-row">${tile("enough", "b-amber")} ${plus()} ${tile("NOUN", "b-purple")} ${plus()} ${tile("to + Base", "b-green")}</div>
              <div class="syn-row">${tile("too many + کۆ", "b-red")} | ${tile("too much + نەژمێردراو", "b-red")}</div>
              <small style="display:block;text-align:center;color:var(--success);font-weight:700;">✅ enough پێش ناو دێت: enough time / enough food ✓</small>
            </div>
          </div>
          <div class="syn-row" style="margin-top:10px;background:var(--accent-soft);padding:8px;border-radius:10px;">
            ${tile("is too young to...", "b-red")} ${arrow("=")} ${tile("isn't", "b-purple")} ${plus()} ${tile("old (پێچەوانە!)", "b-blue")} ${plus()} ${tile("enough to...", "b-green")}
          </div>
        </div>`;

    case "g11":
      return `
        <div class="info-visual">
          <div class="info-visual-title">🔒 قوفڵی زێڕینی بکەرنادیار (Passive Voice = کۆمەڵەی be + V3 لە هەموو ٧ کاتەکەدا!)</div>
          <div class="syn-row" style="margin-bottom:10px;">
            ${tile("Object (بەرکار)", "b-purple")} ${plus()} ${tile("be-family (بەپێی کات)", "b-amber")} ${plus()} ${tile("V3 (p.p.)", "b-green")} ${plus()} ${tile("(by agent)", "b-blue")}
          </div>
          <div class="passive-grid">
            <div><small>Present Simple</small><strong class="en">is / are + V3</strong></div>
            <div><small>Present Cont. (now)</small><strong class="en">is / are being + V3</strong></div>
            <div><small>Past Simple (ago)</small><strong class="en">was / were + V3</strong></div>
            <div><small>Past Continuous</small><strong class="en">was / were being + V3</strong></div>
            <div><small>Present Perfect</small><strong class="en">has / have been + V3</strong></div>
            <div><small>Modals (will/must)</small><strong class="en">modal + be + V3</strong></div>
            <div><small>Going to</small><strong class="en">is/are going to be + V3</strong></div>
            <div style="background:var(--danger-soft);border-color:var(--danger);"><small>🚫 هەمیشە هەڵەن!</small><strong class="en" style="color:var(--danger);">was been • is been • will be finish</strong></div>
          </div>
        </div>`;

    case "g12":
      return `
        <div class="info-visual">
          <div class="info-visual-title">🎚️ پێوەری دڵنیابوون و لەوانەبوون (١٠٠٪ ← ٥٠٪ ← ٠٪)</div>
          <div class="info-meter-grid" style="grid-template-columns:repeat(3,1fr);">
            <div class="info-meter-item m-ok" style="background:var(--success-soft);border-color:var(--success);">
              <div class="m-lvl">✅ ١٠٠٪ دڵنیایی ئەرێ</div>
              <strong class="en" style="font-size:1.15rem;">must</strong>
              <small>بەدڵنیاییەوە وایە!</small>
            </div>
            <div class="info-meter-item m-warn">
              <div class="m-lvl">❓ ٥٠٪ لەوانەبوون (Not sure)</div>
              <strong class="en" style="font-size:1.15rem;">may / might / could</strong>
              <small>لەوانەیە وابێت (may not / might not)</small>
            </div>
            <div class="info-meter-item m-max">
              <div class="m-lvl">❌ ٠٪ مەحاڵە (دڵنیایی نەرێ)</div>
              <strong class="en" style="font-size:1.15rem;">can't / couldn't</strong>
              <small>هەرگیز mustn't نایەت!</small>
            </div>
          </div>
          <div class="info-fork" style="margin-top:10px;">
            <div class="fork-col fork-q">
              <div class="fork-head">لە ئێستادا (Present)</div>
              <div class="syn-row">${tile("Modal", "b-amber")} ${plus()} ${tile("Base / be + V-ing", "b-green")}</div>
            </div>
            <div class="fork-col fork-s">
              <div class="fork-head">لە ڕابردوودا (Past • وزاری!)</div>
              <div class="syn-row">${tile("Modal", "b-amber")} ${plus()} ${tile("have + V3", "b-green")} | ${tile("have been + V3", "b-purple")}</div>
            </div>
          </div>
        </div>`;

    case "g13":
      return `
        <div class="info-visual">
          <div class="info-visual-title">🎩 بەراوردی فەرمی (Formal Passive) و نافەرمی (Informal Active)</div>
          <div class="info-fork">
            <div class="fork-col fork-q">
              <div class="fork-head">💬 نافەرمی (Informal / Active)</div>
              <div class="syn-row">${tile("People / They", "b-blue")} ${plus()} ${tile("say / think / believe / hope", "b-amber")} ${plus()} ${tile("that ...", "b-green")}</div>
            </div>
            <div class="fork-col fork-s" style="background:var(--purple-soft);border-color:var(--purple);">
              <div class="fork-head" style="color:var(--purple);">🏛️ فەرمی (Formal / Passive)</div>
              <div class="syn-row">${tile("It is", "b-purple")} ${plus()} ${tile("said / thought / believed / hoped", "b-green")} ${plus()} ${tile("that ...", "b-blue")}</div>
            </div>
          </div>
          <div class="info-compare-strip">
            <span class="pill-ok en">✓ It is believed that the city was destroyed (2026)</span>
            <span class="pill-bad en">✗ It thought | ✗ It is believe | ✗ Many people has thought</span>
          </div>
        </div>`;

    case "g14":
      return `
        <div class="info-visual">
          <div class="info-visual-title">📊 دیواری بینراوی هەموو ١١ ڕێژە و کەرتەکەی سەنڕایز ١٢!</div>
          <div class="frac-wall">
            ${[
              ["5%", "1/20", "a twentieth", 5],
              ["10%", "1/10", "a tenth", 10],
              ["12.5%", "1/8", "an eighth", 12.5],
              ["20%", "1/5", "a fifth", 20],
              ["25%", "1/4", "a quarter", 25],
              ["33.3%", "1/3", "a third", 33.3],
              ["40%", "2/5", "two fifths", 40],
              ["50%", "1/2", "a half", 50],
              ["60%", "3/5", "three fifths", 60],
              ["66.7%", "2/3", "two thirds", 66.7],
              ["75%", "3/4", "three quarters", 75],
              ["80%", "4/5", "four fifths", 80]
            ]
              .map(
                ([pct, fr, txt, w]) => `
              <div class="frac-row">
                <span class="frac-pct en">${pct}</span>
                <span class="frac-num en">${fr}</span>
                <div class="frac-bar-bg"><div class="frac-bar-fg" style="width:${w}%"></div></div>
                <span class="frac-txt en">${txt}</span>
              </div>`
              )
              .join("")}
          </div>
        </div>`;

    case "g15":
      return `
        <div class="info-visual">
          <div class="info-visual-title">🚫 قەڵغانی قەدەغەکردنی will دوای ئامرازەکانی کات (Unit 5)</div>
          <div class="syn-row">
            ${tile("When / After / Soon after / As soon as / Before / As", "b-purple")} ${plus()} ${tile("Present Simple (V1 / V-s) 🚫 NO WILL", "b-red")} ${arrow("➜")} ${tile("will + Base  /  will be + V3", "b-green")}
          </div>
          <div class="info-compare-strip" style="margin-top:8px;">
            <span class="pill-ok en">✓ When the school GETS more money, classrooms WILL BE REPAINTED. (2026)</span>
            <span class="pill-bad en">✗ After he will finish... | ✗ When it will happen...</span>
          </div>
        </div>`;

    case "g16":
      return `
        <div class="info-visual">
          <div class="info-visual-title">🪜 پلیکانەی سێ جۆرەکەی مەرج (Conditionals 1st • 2nd • 3rd & If only)</div>
          <div class="staircase-viz">
            <div class="stair-step s-1">
              <span class="stair-num">1st</span>
              <div><strong>مەرجی یەکەم (ئەگەری ڕاستەقینە):</strong>
                <div class="syn-row">${tile("If", "b-green")} ${plus()} ${tile("Present Simple (V1/V-s)", "b-blue")} , ${tile("will / can / may + Base", "b-amber")}</div>
              </div>
            </div>
            <div class="stair-step s-2">
              <span class="stair-num">2nd</span>
              <div><strong>مەرجی دووەم (خەیاڵی ئێستا):</strong>
                <div class="syn-row">${tile("If", "b-amber")} ${plus()} ${tile("Past Simple (V2 / were)", "b-blue")} , ${tile("would / could / might + Base", "b-purple")}</div>
              </div>
            </div>
            <div class="stair-step s-3">
              <span class="stair-num">3rd</span>
              <div><strong>مەرجی سێیەم و پەشیمانیی ڕابردوو (If only = I wish):</strong>
                <div class="syn-row">${tile("If / If only", "b-red")} ${plus()} ${tile("had + V3", "b-blue")} , ${tile("would / could / might + have + V3", "b-green")}</div>
              </div>
            </div>
          </div>
        </div>`;

    case "g17":
      return `
        <div class="info-visual">
          <div class="info-visual-title">🧮 هاوکێشەی ماتماتیکیی گۆڕینەکانی مەرج (Unless • As long as • Or • To)</div>
          <div class="info-meter-grid" style="grid-template-columns:repeat(2,1fr);">
            <div class="info-meter-item m-ok" style="background:var(--success-soft);border-color:var(--success);">
              <strong class="en">as long as  =  if</strong>
              <small>هەتاوەکو / بە مەرجێک (ئەرێ)</small>
            </div>
            <div class="info-meter-item m-max">
              <strong class="en">unless  =  if ... not</strong>
              <small>مەگەر (🚫 هەرگیز not لەدوای unless نایەت!)</small>
            </div>
          </div>
          <div class="info-fork" style="margin-top:10px;">
            <div class="fork-col fork-q">
              <div class="fork-head">گۆڕینی (... , OR ...)</div>
              <div style="font-size:0.84rem;">• بۆ <b>Unless</b>: <span class="en">need to / or</span> لاببە ← ڕستەی ٢ <b>وەک خۆی بمێنێتەوە</b>!<br/>• بۆ <b>As long as</b>: <span class="en">need to / or</span> لاببە ← ڕستەی ٢ <b>پێچەوانە بکەوە</b>!</div>
            </div>
            <div class="fork-col fork-s">
              <div class="fork-head">گۆڕینی (To + Base , Subj need to...)</div>
              <div style="font-size:0.84rem;">١) <span class="en">To / should</span> لاببە • ٢) شوێنی هەردوو ڕستە بگۆڕەوە • ٣) <span class="en">will</span> بخەرە ڕستەی دووەم!</div>
            </div>
          </div>
        </div>`;

    case "g18":
      return `
        <div class="info-visual">
          <div class="info-visual-title">✂️ دەروازەی ٢ چرکەیی: لاببە (Reduced) یان بهێڵەرەوە (Full)؟</div>
          <div class="info-fork">
            <div class="fork-col" style="background:var(--success-soft);border-color:var(--success);">
              <div class="fork-head" style="color:var(--success);">✂️ دەکرێت لاببرێت (Reduced ✓)</div>
              <div class="syn-row">${tile("who / which / that", "b-amber")} ${plus()} ${tile("👤 Subject (ناو/جێناو)", "b-blue")}</div>
              <small style="display:block;margin-top:5px;">لێرە <b>Object</b>ـە ← not necessary = can be cancelled!</small>
              <div class="en" style="font-weight:700;margin-top:4px;">The book <s>(which)</s> <u>you</u> gave me.</div>
            </div>
            <div class="fork-col" style="background:var(--danger-soft);border-color:var(--danger);">
              <div class="fork-head" style="color:var(--danger);">🔒 لانابرێت (Full ONLY ✗)</div>
              <div class="syn-row">${tile("who / which / that", "b-amber")} ${plus()} ${tile("⚡ Verb (فرمان)", "b-red")}</div>
              <small style="display:block;margin-top:5px;">لێرە <b>Subject</b>ـە ← بە هیچ شێوەیەک لانابرێت!</small>
              <div class="en" style="font-weight:700;margin-top:4px;">An encyclopedia <b>which</b> <u>is</u> free.</div>
            </div>
          </div>
        </div>`;

    case "g19":
      return `
        <div class="info-visual">
          <div class="info-visual-title">🧲 موگناتیسی پێش بۆشایی (when • where • why • who • which)</div>
          <div class="magnet-grid">
            <div class="mag-card"><div class="mag-ico">⏰</div><strong class="en">when</strong><small>کات: year, day, Grade 12, decade, time</small></div>
            <div class="mag-card"><div class="mag-ico">📍</div><strong class="en">where</strong><small>شوێن + بکەر: city, hostel, island + we stayed</small></div>
            <div class="mag-card"><div class="mag-ico">❓</div><strong class="en">why</strong><small>هۆکار: reason, that's..., surprised</small></div>
            <div class="mag-card"><div class="mag-ico">👤</div><strong class="en">who</strong><small>مرۆڤ (person / people)</small></div>
            <div class="mag-card"><div class="mag-ico">📦</div><strong class="en">which</strong><small>شت + شوێن کاتێک ڕاستەوخۆ فرمان بێت!</small></div>
          </div>
          <div class="info-compare-strip" style="margin-top:8px;">
            <span class="pill-ok en">✓ hostel WHERE we stayed  |  museum WHICH showed photos</span>
            <span class="pill-bad en">✗ museum WHERE showed | ✗ reason WHICH</span>
          </div>
        </div>`;

    case "g20":
      return `
        <div class="info-visual">
          <div class="info-visual-title">🚦 چوار یاسا ئاسنینەکەی زانیاریی زیادە (Non-defining Relative Clauses)</div>
          <div class="info-meter-grid">
            <div class="info-meter-item m-ok" style="background:var(--success-soft);border-color:var(--success);"><div class="m-lvl">یاسای ١</div><strong class="en">, ... ,</strong><small>هەمیشە ١ یان ٢ کۆما هەیە</small></div>
            <div class="info-meter-item m-soft"><div class="m-lvl">یاسای ٢</div><strong class="en">who / which</strong><small>تەنها ئەم دووانە بەکاردێن</small></div>
            <div class="info-meter-item m-max"><div class="m-lvl">یاسای ٣</div><strong class="en">🚫 NO "that"</strong><small>کۆما + that = هەمیشە هەڵە!</small></div>
            <div class="info-meter-item m-warn"><div class="m-lvl">یاسای ٤</div><strong class="en">🚫 NO duplicate</strong><small>✗ who they | ✗ which it</small></div>
          </div>
        </div>`;

    case "g21":
      return `
        <div class="info-visual">
          <div class="info-visual-title">🚪 نەخشەی ٣ دەرگاکەی دەربڕینی مەبەست (سەیری دوای بۆشایی بکە!)</div>
          <div class="info-meter-grid" style="grid-template-columns:repeat(3,1fr);">
            <div class="info-meter-item m-soft">
              <div class="m-lvl">دەرگای ١ (+ Base)</div>
              <strong class="en">to / so as to / in order to</strong>
              <small>نەرێ: so as not to / in order not to</small>
            </div>
            <div class="info-meter-item m-warn">
              <div class="m-lvl">دەرگای ٢ (+ V-ing)</div>
              <strong class="en">for the purpose of</strong>
              <small>هەمیشە V-ing ی بەدواوە دێت</small>
            </div>
            <div class="info-meter-item m-ok" style="background:var(--purple-soft);border-color:var(--purple);">
              <div class="m-lvl">دەرگای ٣ (+ Subject)</div>
              <strong class="en">so that + Subj + can/could</strong>
              <small>ڕانەبردوو: can/will | ڕابردوو: could/would</small>
            </div>
          </div>
          <div class="info-compare-strip" style="margin-top:8px;">
            <span class="pill-ok en">پلەی فەرمی: to (informal) &lt; for the purpose of (quite formal) &lt; in order to (most formal)</span>
          </div>
        </div>`;

    default:
      return "";
  }
};
