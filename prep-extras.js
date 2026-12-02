/* ============================================================
   IDT PREP — תוספות למכינה: מבחן סיכום + תרגול פקודות ותנועת מחיר
   נטען מ-index.html. מוסיף שני פרקים למסך הבית של המכינה (PP_CHAPTERS)
   ללא כלי חדש וללא שינוי בקוד הקיים.
   ============================================================ */
(function () {
  'use strict';
  if (window.__ofxLoaded) return;
  if (typeof PP_CHAPTERS === 'undefined' || typeof PP_SCREEN_RENDERERS === 'undefined') return;
  window.__ofxLoaded = true;

  /* ---------- CSS ---------- */
  var css = [
    '.ofx-card{border:1px solid var(--gray-100);border-radius:14px;padding:14px 16px;box-shadow:var(--shadow);margin-bottom:10px;background:#fff}',
    '.ofx-menu{display:flex;align-items:center;justify-content:space-between;gap:10px;cursor:pointer}',
    '.ofx-menu:hover{border-color:var(--green)}',
    '.ofx-menu .t{font-size:15px;font-weight:800;color:var(--black)}',
    '.ofx-menu .s{font-size:12px;color:var(--gray-500);margin-top:3px;line-height:1.5}',
    '.ofx-menu .ar{color:var(--gray-400);font-size:16px}',
    '.ofx-h{font-size:19px;font-weight:900;color:var(--black);line-height:1.4;margin-bottom:8px}',
    '.ofx-p{font-size:14px;color:var(--gray-500);line-height:1.7;margin-bottom:14px}',
    '.ofx-btn{display:block;width:100%;padding:13px;background:var(--green);color:#fff;border:none;border-radius:12px;font-family:inherit;font-size:15px;font-weight:800;cursor:pointer;margin-top:10px}',
    '.ofx-btn:hover{background:var(--green-dark)}',
    '.ofx-btn:disabled{opacity:.45;cursor:default}',
    '.ofx-btn.ghost{background:#fff;color:var(--green-dark);border:1.5px solid var(--green)}',
    '.ofx-prog{height:6px;background:var(--gray-100);border-radius:99px;overflow:hidden;margin:6px 0 16px}',
    '.ofx-prog i{display:block;height:100%;background:var(--green);border-radius:99px;transition:width .3s}',
    '.ofx-plabel{display:flex;justify-content:space-between;font-size:12px;font-weight:800;color:var(--green-dark)}',
    '.ofx-tag{font-size:11px;font-weight:800;color:var(--gray-500);letter-spacing:.5px;margin-bottom:8px}',
    '.ofx-back{text-align:center;font-size:13px;color:var(--gray-500);cursor:pointer;margin-top:16px;font-weight:700}',
    '.ofx-big{font-size:44px;font-weight:900;color:var(--green);text-align:center;line-height:1}',
    '.ofx-sub{font-size:13px;color:var(--gray-500);text-align:center;margin:8px 0 16px;font-weight:700}',
    '.ofx-row{margin-bottom:13px}',
    '.ofx-rl{display:flex;justify-content:space-between;font-size:12.5px;font-weight:700;color:var(--black);margin-bottom:4px}',
    '.ofx-rl span+span{color:var(--gray-500);font-weight:700}',
    '.ofx-bar{height:8px;background:var(--gray-100);border-radius:99px;overflow:hidden;margin-bottom:3px}',
    '.ofx-bar i{display:block;height:100%;border-radius:99px}',
    '.ofx-bar.before i{background:#9ca3af}.ofx-bar.after i{background:var(--green)}.ofx-bar.after.weak i{background:#ef4444}',
    '.ofx-legend{display:flex;gap:14px;justify-content:center;font-size:11.5px;color:var(--gray-500);margin-bottom:14px;font-weight:700}',
    '.ofx-legend b{display:inline-block;width:10px;height:10px;border-radius:3px;margin-left:4px;vertical-align:middle}',
    '.ofx-note{background:#fef3c7;color:#92400e;border-radius:10px;padding:11px 13px;font-size:13px;font-weight:700;line-height:1.6;margin:12px 0}',
    '.ofx-ok{background:var(--green-pale);border:1px solid var(--green-light);color:var(--green-dark);border-radius:12px;padding:13px 15px;font-size:13.5px;font-weight:700;line-height:1.7;margin-top:12px}',
    '.ofx-bad{background:#fef2f2;border:1px solid #fecaca;color:#b91c1c;border-radius:12px;padding:13px 15px;font-size:13.5px;font-weight:700;line-height:1.7;margin-top:12px}',
    '.ofx-wrong{border:1px solid var(--gray-100);border-radius:10px;padding:11px 13px;margin-bottom:8px;font-size:13px;line-height:1.6}',
    '.ofx-wrong .q{font-weight:800;color:var(--black);margin-bottom:4px}',
    '.ofx-wrong .a{color:#b91c1c;font-weight:700}.ofx-wrong .c{color:var(--green-dark);font-weight:700}.ofx-wrong .w{color:var(--gray-500);margin-top:3px}',
    /* practice */
    '.ofx-tabs{display:flex;gap:6px;margin-bottom:12px}',
    '.ofx-tabs button{flex:1;border:1.5px solid var(--gray-200);background:#fff;border-radius:10px;padding:8px 4px;font-family:inherit;font-size:12px;font-weight:800;color:var(--gray-500);cursor:pointer}',
    '.ofx-tabs button.on{border-color:var(--green);background:var(--green-pale);color:var(--green-dark)}',
    '.ofx-goal{background:#0f172a;color:#fff;border-radius:12px;padding:13px 15px;font-size:15px;font-weight:800;line-height:1.6;margin-bottom:10px}',
    '.ofx-goal small{display:block;font-size:11px;font-weight:700;color:#4ade80;letter-spacing:.5px;margin-bottom:4px}',
    '.ofx-chart{background:#0f172a;border-radius:12px;padding:6px 4px 2px;margin-bottom:10px}',
    '.ofx-chart svg{display:block;width:100%;height:auto}',
    '.ofx-cap{font-size:12.5px;font-weight:700;color:var(--black);min-height:20px;margin:4px 2px 8px;line-height:1.6}',
    '.ofx-types{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-bottom:8px}',
    '.ofx-types button{border:1.5px solid var(--gray-200);background:#fff;border-radius:10px;padding:10px 4px;font-family:inherit;font-size:12.5px;font-weight:800;cursor:pointer;line-height:1.3}',
    '.ofx-types button.buy{color:#15803d}.ofx-types button.sell{color:#b91c1c}',
    '.ofx-types button.on.buy{border-color:#16a34a;background:#dcfce7}.ofx-types button.on.sell{border-color:#ef4444;background:#fee2e2}',
    '.ofx-types button:disabled{opacity:.5}',
    '.ofx-lbl{font-size:11px;font-weight:800;color:var(--gray-500);letter-spacing:.5px;margin:10px 0 5px}',
    '.ofx-prices{display:flex;flex-wrap:wrap;gap:5px}',
    '.ofx-prices button{min-width:44px;border:1.5px solid var(--gray-200);background:#fff;border-radius:8px;padding:7px 6px;font-family:inherit;font-size:13px;font-weight:800;cursor:pointer;direction:ltr}',
    '.ofx-prices button.on{border-color:var(--green);background:var(--green-pale);color:var(--green-dark)}',
    '.ofx-prices button.cur{border-style:dashed;color:var(--gray-500)}',
    '.ofx-prices button:disabled{opacity:.5}',
    '.ofx-stars{text-align:center;font-size:26px;color:#f59e0b;letter-spacing:3px}',
    '.ofx-dom{border:1px solid var(--gray-200);border-radius:12px;overflow:hidden;margin:8px 0;font-size:12.5px;direction:ltr}',
    '.ofx-dr{display:flex;align-items:center;gap:8px;padding:5px 10px;position:relative;border-bottom:1px solid var(--gray-100);cursor:default}',
    '.ofx-dr.tap{cursor:pointer}.ofx-dr.tap:hover{background:#f3f4f6}',
    '.ofx-dr .p{width:42px;font-weight:900}',
    '.ofx-dr .q{width:54px;font-weight:700;color:var(--gray-500);text-align:right}',
    '.ofx-dr .b{flex:1;height:10px;position:relative}',
    '.ofx-dr .b i{position:absolute;left:0;top:0;bottom:0;border-radius:3px}',
    '.ofx-dr.ask .p{color:#dc2626}.ofx-dr.ask .b i{background:#fca5a5}',
    '.ofx-dr.bid .p{color:#16a34a}.ofx-dr.bid .b i{background:#86efac}',
    '.ofx-dr .b i.me{background:#2563eb}',
    '.ofx-dr.hit{background:#fef9c3}',
    '.ofx-dr.ok{background:#dcfce7}.ofx-dr.no{background:#fee2e2}',
    '.ofx-dr .tg{font-size:10.5px;font-weight:800;color:#2563eb}',
    '.ofx-cur{background:#0f172a;color:#fff;text-align:center;padding:6px;font-weight:900;font-size:13px}',
    '.ofx-opts{display:flex;flex-direction:column;gap:8px;margin-top:10px}',
    '.ofx-opts button{border:1.5px solid var(--gray-200);background:#fff;border-radius:10px;padding:12px;font-family:inherit;font-size:13.5px;font-weight:700;text-align:right;cursor:pointer;color:var(--black)}',
    '.ofx-opts button.ok{border-color:var(--green);background:var(--green-pale)}.ofx-opts button.no{border-color:#ef4444;background:#fef2f2}',
    '.ofx-ol{font-size:12px;border:1px solid var(--gray-100);border-radius:9px;padding:7px 10px;margin-bottom:5px;display:flex;justify-content:space-between;gap:8px;font-weight:700}',
    '.ofx-ol.f{background:var(--green-pale);color:var(--green-dark)}',
    '.ofx-log{font-size:12px;line-height:1.7;color:var(--black);border-top:1px dashed var(--gray-200);padding-top:6px;margin-top:6px}',
    '.ofx-log div{padding:3px 0;border-bottom:1px solid var(--gray-100)}',
    '.ofx-wave{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:6px}',
    '.ofx-wave button{border:none;border-radius:10px;padding:11px 4px;font-family:inherit;font-size:12.5px;font-weight:800;cursor:pointer;color:#fff}',
    '.ofx-wave .b{background:#16a34a}.ofx-wave .s{background:#dc2626}',
    '.ofx-chart{background:#0b1220}',
    '.ofx-lad{border:1px solid var(--gray-200);border-radius:12px;overflow:hidden;margin:8px 0;font-size:12px;direction:ltr;background:#0b1220;color:#e2e8f0}',
    '.ofx-lad .lh{display:grid;grid-template-columns:1fr 70px 1fr;padding:5px 8px;font-size:10.5px;font-weight:800;color:#64748b;text-align:center;border-bottom:1px solid #1b2538}',
    '.ofx-lad .lr{display:grid;grid-template-columns:1fr 70px 1fr;border-bottom:1px solid #131c2e;align-items:stretch;min-height:23px}',
    '.ofx-lad .lr.tap{cursor:pointer}.ofx-lad .lr.tap:hover{background:#16213a}',
    '.ofx-lad .c{position:relative;display:flex;align-items:center;padding:0 7px;font-weight:700;font-size:11.5px}',
    '.ofx-lad .c i{position:absolute;top:3px;bottom:3px;border-radius:2px;opacity:.55}',
    '.ofx-lad .c.b{justify-content:flex-end}.ofx-lad .c.b i{right:0;background:#26a69a}',
    '.ofx-lad .c.a{justify-content:flex-start}.ofx-lad .c.a i{left:0;background:#ef5350}',
    '.ofx-lad .c b{position:relative;z-index:1}',
    '.ofx-lad .c u{text-decoration:none;color:#fff;background:#2563eb;border-radius:4px;padding:0 4px;font-size:10px;margin:0 2px}',
    '.ofx-lad .pc{display:flex;align-items:center;justify-content:center;font-family:monospace;font-weight:800;background:#111b2e;color:#cbd5e1}',
    '.ofx-lad .pc.last{background:#facc15;color:#111}',
    '.ofx-lad .cur .c em{font-style:normal;font-size:10px;color:#facc15;font-weight:800}',
    '.ofx-lad .lr.hit{background:#3b3512}.ofx-lad .lr.ok{background:#12351f}.ofx-lad .lr.no{background:#3a1717}',
    '.ofx-tape{direction:ltr;background:#0b1220;border-radius:10px;padding:6px 10px;margin-bottom:8px;font-family:monospace;font-size:11.5px;font-weight:700}',
    '.ofx-tape>div{display:grid;grid-template-columns:70px 1fr 90px;padding:2px 0;color:#94a3b8}',
    '.ofx-tape .th{font-size:10px;color:#475569;border-bottom:1px solid #1b2538;margin-bottom:2px}',
    '.ofx-tape .b span:nth-child(2){color:#26a69a}.ofx-tape .s span:nth-child(2){color:#ef5350}',
    '.ofx-tape .me{background:#1e3a8a;border-radius:4px;color:#fff;padding:2px 4px}',
    '.ofx-tape>div span:last-child{text-align:right}'
  ].join('\n');
  var st = document.createElement('style'); st.id = 'ofx-style'; st.textContent = css; document.head.appendChild(st);

  /* ---------- helpers ---------- */
  var LET = ['א', 'ב', 'ג', 'ד'];
  function $(id) { return document.getElementById(id); }
  function root() { return $('ofx-root'); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function mount(fn) { setTimeout(function () { if (root()) fn(); }, 0); return '<div id="ofx-root"></div>'; }
  var timer = null;
  function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }
  function catName(c) { return (typeof LT_CATEGORIES !== 'undefined' && LT_CATEGORIES[c]) ? LT_CATEGORIES[c].full : c; }

  /* ============================================================
     א. מבחן סיכום — 15 שאלות פשוטות, מי נגד מי
     ============================================================ */
  var SX_Q = [
    { cat: 'market', q: 'בכל עסקה בשוק יש שני צדדים. מי נפגש עם מי?', a: ['קונה עם מוכר', 'קונה עם קונה', 'מוכר עם מוכר', 'סוחר מול הבורסה בלבד'], c: 0, why: 'בכל עסקה יש קונה ומוכר. הברוקר רק מחבר ביניהם.' },
    { cat: 'market', q: 'פקודת מרקאט (שוק) ופקודת לימיט. מי מהן "לוקחת" נזילות ומי "מספקת" אותה?', a: ['מרקאט לוקח, לימיט מספק', 'לימיט לוקח, מרקאט מספק', 'שתיהן לוקחות', 'שתיהן מספקות'], c: 0, why: 'מרקאט מבצע מיד מול מה שכבר מחכה בספר (אגרסיבי). לימיט מחכה בספר (פסיבי).' },
    { cat: 'market', q: 'מה זה ספר פקודות (DOM)?', a: ['רשימת הפקודות שממתינות במחיר: קונים מתחת, מוכרים מעל', 'יומן העסקאות של הסוחר', 'רשימת מניות מומלצות', 'הדוח השנתי של חברה'], c: 0, why: 'ספר הפקודות מראה מי מחכה לקנות (Bid) ומי מחכה למכור (Ask), ובאיזה מחיר.' },
    { cat: 'charts', q: 'מה מראה נר יפני אחד?', a: ['את תנועת המחיר בפרק זמן אחד: פתיחה, שיא, שפל וסגירה', 'מחיר אחד בלבד', 'רק את כמות הקונים', 'את הרווח של הסוחר'], c: 0, why: 'נר מסכם פרק זמן אחד לארבעה מחירים: Open, High, Low, Close.' },
    { cat: 'charts', q: 'נר עולה (בדרך כלל ירוק) אומר ש...', a: ['המחיר נסגר גבוה מהפתיחה', 'המחיר נסגר נמוך מהפתיחה', 'לא היו עסקאות', 'המחיר לא זז'], c: 0, why: 'בנר עולה הסגירה גבוהה מהפתיחה.' },
    { cat: 'charts', q: 'המחיר יוצר שיאים ושפלים גבוהים יותר. איזו מגמה זו?', a: ['עלייה', 'ירידה', 'דשדוש', 'אי אפשר לדעת'], c: 0, why: 'שיאים ושפלים עולים הם הסימן למגמת עלייה.' },
    { cat: 'longshort', q: 'מה זה Long?', a: ['קונים בציפייה שהמחיר יעלה', 'מוכרים בציפייה שהמחיר יעלה', 'קונים בציפייה שהמחיר ירד', 'לא עושים כלום'], c: 0, why: 'Long = קנייה בציפייה לעלייה.' },
    { cat: 'longshort', q: 'איזה Short מרוויח?', a: ['מוכרים ב-100 וקונים בחזרה ב-90', 'קונים ב-100 ומוכרים ב-90', 'קונים ב-90 ומוכרים ב-80', 'מוכרים ב-100 וקונים בחזרה ב-110'], c: 0, why: 'ב-Short מוכרים קודם וקונים אחר כך. מרוויחים כשהמחיר יורד.' },
    { cat: 'longshort', q: 'אתה בעסקת Long ורוצה לסגור אותה. מה עושים?', a: ['מוכרים', 'קונים עוד', 'מחכים לתפוגה', 'לא עושים כלום'], c: 0, why: 'סוגרים Long במכירה.' },
    { cat: 'orders', q: 'שלחת פקודת שוק לקנייה. מול מי היא תתבצע?', a: ['מול מוכר שכבר מחכה בלימיט (Ask)', 'מול קונה אחר', 'מול הברוקר בלבד, בלי צד שני', 'מול אף אחד'], c: 0, why: 'קנייה בשוק פוגשת את המוכרים שמחכים ב-Ask. אגרסיבי פוגש פסיבי.' },
    { cat: 'orders', q: 'מי נקרא "פסיבי" בשוק?', a: ['מי שמניח פקודת לימיט וממתין', 'מי ששולח פקודת שוק', 'מי שלא סוחר', 'הברוקר'], c: 0, why: 'פסיבי = לימיט שמחכה בספר. אגרסיבי = מרקאט שמבצע מיד.' },
    { cat: 'orders', q: 'המחיר 100. אתה רוצה לקנות רק אם הוא ירד ל-95. איזו פקודה?', a: ['Buy Limit ב-95', 'Buy Market', 'Buy Stop ב-95', 'Sell Limit ב-95'], c: 0, why: 'כניסה במחיר נמוך מהנוכחי היא Buy Limit. היא מחכה בספר עד שמוכר אגרסיבי יורד אליה.' },
    { cat: 'risk', q: 'מה התפקיד של Stop Loss?', a: ['להגביל הפסד: לצאת אוטומטית אם המחיר הולך נגדך', 'להגדיל רווחים', 'לקבוע את מחיר הכניסה', 'לבטל עסקה אחרי רווח'], c: 0, why: 'Stop Loss מגביל את ההפסד לסכום שתכננת מראש.' },
    { cat: 'risk', q: 'קנית ב-100 ושמת Stop ב-98. מה ההפסד המתוכנן ליחידה?', a: ['2 נקודות', '98 נקודות', 'אפס', '100 נקודות'], c: 0, why: 'ההפסד הוא המרחק בין הכניסה ל-Stop: 100 פחות 98.' },
    { cat: 'risk', q: 'יחס סיכוי-סיכון של 1:2 אומר:', a: ['מסכנים 1 כדי לכוון ל-2', 'מסכנים 2 כדי לכוון ל-1', 'תמיד מרוויחים פי 2', 'שתי עסקאות מתוך שלוש מצליחות'], c: 0, why: 'מסכנים יחידה אחת ומכוונים לרווח של שתיים.' }
  ];
  var SX = { i: 0, qs: [], ans: [], saved: false };

  function sxIntro() {
    root().innerHTML =
      '<div class="ofx-h">מבחן סיכום</div>' +
      '<div class="ofx-p">15 שאלות קצרות וקלות. המטרה היא לראות שהבנת <b>מי נגד מי</b> בשוק, ולהשוות לתוצאה שלך במבחן הרמה שלפני המכינה.<br>אין ציון עובר או נכשל.</div>' +
      '<button class="ofx-btn" onclick="ofx.sxBegin()">מתחילים</button>';
  }
  function sxBegin() {
    var order = ['market', 'charts', 'longshort', 'orders', 'risk'];
    var out = [];
    order.forEach(function (c) { out = out.concat(shuffle(SX_Q.filter(function (q) { return q.cat === c; }))); });
    SX.qs = out.map(function (q) {
      var ans = shuffle(q.a.map(function (t, i) { return { t: t, o: i }; }));
      return { cat: q.cat, q: q.q, c: q.c, why: q.why, ans: ans, a: q.a };
    });
    SX.i = 0; SX.ans = []; SX.saved = false;
    sxQuestion();
  }
  function sxQuestion() {
    var q = SX.qs[SX.i], n = SX.i + 1, tot = SX.qs.length, pct = Math.round(n / tot * 100), ex = SX.ans[SX.i];
    var h = '<div class="ofx-plabel"><span>שאלה ' + n + ' / ' + tot + '</span><span>' + pct + '%</span></div><div class="ofx-prog"><i style="width:' + pct + '%"></i></div>';
    h += '<div class="ofx-tag">' + esc(catName(q.cat)) + '</div><div class="pp-question">' + esc(q.q) + '</div><div class="pp-choices">';
    q.ans.forEach(function (a, i) {
      h += '<div class="pp-choice' + (ex && ex.sel === i ? ' selected' : '') + '" onclick="ofx.sxPick(' + i + ')"><span class="pp-choice-letter">' + LET[i] + '</span><span>' + esc(a.t) + '</span></div>';
    });
    h += '</div>';
    if (SX.i > 0) h += '<div class="ofx-back" onclick="ofx.sxPrev()">← חזרה לשאלה הקודמת</div>';
    root().innerHTML = h;
    $('pp-content').scrollTop = 0;
  }
  function sxPick(i) {
    var q = SX.qs[SX.i];
    SX.ans[SX.i] = { sel: i, ok: q.ans[i].o === q.c };
    var els = root().querySelectorAll('.pp-choice');
    for (var k = 0; k < els.length; k++) els[k].classList.toggle('selected', k === i);
    setTimeout(function () {
      if (!root()) return;
      if (SX.i < SX.qs.length - 1) { SX.i++; sxQuestion(); } else sxFinish();
    }, 300);
  }
  function sxPrev() { if (SX.i > 0) { SX.i--; sxQuestion(); } }
  function sxCompute() {
    var cs = { market: 0, charts: 0, longshort: 0, orders: 0, risk: 0 }, total = 0, answers = [];
    SX.qs.forEach(function (q, i) {
      var a = SX.ans[i], ok = !!(a && a.ok);
      if (ok) { total++; cs[q.cat]++; }
      answers.push({
        question: q.q, category: q.cat, isCorrect: ok,
        selectedText: a ? q.ans[a.sel].t : '', correctText: q.a[q.c], why: q.why
      });
    });
    return { total: total, cs: cs, answers: answers };
  }
  function sxFinish() {
    root().innerHTML = '<div class="lt-analyzing" style="text-align:center;padding:60px 20px;color:var(--gray-500);font-weight:700"><div class="lt-spinner"></div>מחשב תוצאות...</div>';
    var r = sxCompute();
    sxSave(r, function () { sxResults(r); });
  }
  function sxSave(r, cb) {
    if (SX.saved || !PP.studentId) { cb(); return; }
    SX.saved = true;
    db.collection('quizAttempts').where('studentId', '==', PP.studentId).where('quizType', '==', 'summary-test').get().then(function (snap) {
      return db.collection('quizAttempts').add({
        studentId: PP.studentId, studentName: PP.studentName || '', quizType: 'summary-test',
        date: new Date().toISOString().split('T')[0], overallScore: r.total, maxScore: SX.qs.length,
        categoryScores: r.cs, track: 'summary', trackLabel: 'מבחן סיכום מכינה',
        attemptNumber: snap.size + 1, answers: r.answers,
        createdAt: firebase.firestore.FieldValue.serverTimestamp(), mentorId: currentUser.uid
      });
    }).then(function () { cb(); }).catch(function (e) { alert('שגיאה בשמירת התוצאה: ' + e.message); cb(); });
  }
  function pct(a, b) { return b ? Math.round(a / b * 100) : 0; }
  function compareHtml(cs, total, max, lvl) {
    var h = '';
    if (lvl) {
      h += '<div class="ofx-legend"><span><b style="background:#9ca3af"></b>מבחן רמה (לפני)</span><span><b style="background:var(--green)"></b>מבחן סיכום (אחרי)</span></div>';
    }
    Object.keys(cs).forEach(function (c) {
      var after = pct(cs[c], 3), weak = cs[c] <= 1;
      h += '<div class="ofx-row"><div class="ofx-rl"><span>' + esc(catName(c)) + '</span><span>';
      if (lvl && lvl.categoryScores && lvl.categoryScores[c] !== undefined) {
        var before = pct(lvl.categoryScores[c], 4);
        h += before + '% ← ' + after + '%</span></div><div class="ofx-bar before"><i style="width:' + before + '%"></i></div>';
      } else { h += cs[c] + '/3</span></div>'; }
      h += '<div class="ofx-bar after' + (weak ? ' weak' : '') + '"><i style="width:' + after + '%"></i></div></div>';
    });
    return h;
  }
  function sxResults(r) {
    var lvl = PP.latestAttempt || null, max = SX.qs.length, h = '';
    h += '<div class="ofx-big">' + r.total + '/' + max + '</div><div class="ofx-sub">' + esc(PP.studentName || '') + '</div>';
    if (lvl && lvl.overallScore !== undefined) {
      var b = pct(lvl.overallScore, 20), a = pct(r.total, max), d = a - b;
      h += '<div class="ofx-ok" style="text-align:center">מבחן רמה: ' + b + '% ← מבחן סיכום: ' + a + '%' + (d > 0 ? ' (+' + d + ' נקודות אחוז)' : d < 0 ? ' (' + d + ')' : '') + '</div>';
    }
    h += '<div style="height:12px"></div>' + compareHtml(r.cs, r.total, max, lvl);
    var weak = Object.keys(r.cs).filter(function (c) { return r.cs[c] <= 1; }).map(catName);
    if (weak.length) h += '<div class="ofx-note">כדאי לחזור על: ' + esc(weak.join(', ')) + '.</div>';
    var wrong = r.answers.filter(function (x) { return !x.isCorrect; });
    h += '<div class="ofx-tag" style="margin-top:18px">שאלות שהוחמצו (' + wrong.length + ')</div>';
    if (!wrong.length) h += '<div class="ofx-ok">אין שאלות שהוחמצו. מצוין!</div>';
    wrong.forEach(function (x) {
      h += '<div class="ofx-wrong"><div class="q">' + esc(x.question) + '</div><div class="a">✗ ' + esc(x.selectedText) + '</div><div class="c">✓ ' + esc(x.correctText) + '</div><div class="w">' + esc(x.why) + '</div></div>';
    });
    h += '<button class="ofx-btn" onclick="ppBackNav()">חזרה למכינה</button>';
    root().innerHTML = h;
    $('pp-content').scrollTop = 0;
  }

  /* היסטוריית מבחנים: מציגה גם מבחני סיכום */
  var _origDetail = window.ltRenderDetail;
  window.ltRenderHistory = function () {
    var content = $('lt-content');
    content.innerHTML = '<div class="lt-analyzing"><div class="lt-spinner"></div>טוען היסטוריה...</div>';
    var types = ['level-test', 'summary-test'], all = [], left = types.length;
    types.forEach(function (t) {
      db.collection('quizAttempts').where('quizType', '==', t).get().then(function (snap) {
        snap.forEach(function (d) { all.push(Object.assign({ id: d.id }, d.data())); });
      }).catch(function () { }).then(function () {
        if (--left) return;
        all.sort(function (a, b) {
          var ta = a.createdAt && a.createdAt.toMillis ? a.createdAt.toMillis() : 0;
          var tb = b.createdAt && b.createdAt.toMillis ? b.createdAt.toMillis() : 0;
          return tb - ta;
        });
        LT.attemptsCache = all;
        var html = '<div class="lt-slide">';
        if (!all.length) html += '<div class="lt-empty">עדיין אין מבחנים שנשמרו.</div>';
        all.forEach(function (a) {
          var sum = a.quizType === 'summary-test';
          html += '<div class="lt-attempt-row" onclick="ltRenderDetail(\'' + a.id + '\')">' +
            '<div class="lt-attempt-top"><span class="lt-attempt-name">' + (a.studentName || 'תלמיד') + (sum ? ' · מבחן סיכום' : '') + '</span><span class="lt-attempt-score">' + a.overallScore + '/' + (a.maxScore || 20) + '</span></div>' +
            '<div class="lt-attempt-meta">' + (a.date || '') + ' · ניסיון #' + (a.attemptNumber || 1) + ' · ' + (a.trackLabel || '') + '</div></div>';
        });
        content.innerHTML = html + '</div>';
      });
    });
  };
  window.ltRenderDetail = function (id) {
    var a = (LT.attemptsCache || []).find(function (x) { return x.id === id; });
    if (!a || a.quizType !== 'summary-test') return _origDetail(id);
    ltPush(LT.screen); LT.screen = 'detail';
    var cs = a.categoryScores || {};
    var h = '<div class="lt-slide"><div class="lt-score-hero"><div class="lt-score-big">' + a.overallScore + '/' + (a.maxScore || 15) + '</div><div class="lt-score-sub">' + (a.studentName || '') + ' · ' + (a.date || '') + ' · ניסיון #' + (a.attemptNumber || 1) + '</div><div class="lt-track-pill">מבחן סיכום</div></div>';
    Object.keys(LT_CATEGORIES).forEach(function (c) {
      var s = cs[c] || 0, weak = s <= 1;
      h += '<div class="lt-cat-bar-row"><div class="lt-cat-bar-label"><span>' + LT_CATEGORIES[c].full + '</span><span>' + s + '/3</span></div><div class="lt-cat-bar-track"><div class="lt-cat-bar-fill ' + (weak ? 'weak' : 'ok') + '" style="width:' + (s / 3 * 100) + '%"></div></div></div>';
    });
    var wrong = (a.answers || []).filter(function (r) { return !r.isCorrect; });
    h += '<div class="lt-section-lbl">שאלות שהוחמצו (' + wrong.length + ')</div>';
    if (!wrong.length) h += '<div class="lt-empty">אין שאלות שהוחמצו 🎉</div>';
    wrong.forEach(function (r) { h += '<div class="lt-wrong-card"><div class="lt-wrong-q">' + r.question + '</div><div class="lt-wrong-ans">✗ תשובת התלמיד: ' + r.selectedText + '</div><div class="lt-wrong-correct">✓ תשובה נכונה: ' + r.correctText + '</div></div>'; });
    h += '</div>';
    $('lt-content').innerHTML = h;
  };

  window.ofx = { sxBegin: sxBegin, sxPick: sxPick, sxPrev: sxPrev };

  /* ============================================================
     ב. תרגול פקודות ותנועת מחיר (גרסה ריאליסטית)
        נרות + נפח, סולם מחירים (DOM), סרט עסקאות (Time & Sales)
        1) איזו פקודה מתאימה?  2) מי פוגש את מי?  3) מעבדה חופשית
     ============================================================ */
  var TYPES = [
    ['buyMarket', 'קנה Market', 'buy'], ['buyLimit', 'קנה Limit', 'buy'], ['buyStop', 'קנה Stop', 'buy'],
    ['sellMarket', 'מכור Market', 'sell'], ['sellLimit', 'מכור Limit', 'sell'], ['sellStop', 'מכור Stop', 'sell']
  ];
  function typeName(t) { for (var i = 0; i < TYPES.length; i++) if (TYPES[i][0] === t) return TYPES[i][1]; return t; }
  function isMarket(t) { return t === 'buyMarket' || t === 'sellMarket'; }
  function isBuy(t) { return t.indexOf('buy') === 0; }
  function rng(seed) { var a = seed >>> 0; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function q25(x) { return Math.round(x * 4) / 4; }
  function f2(x) { return Number(x).toFixed(2); }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function clock(sec) { sec = 34200 + sec; return pad2(Math.floor(sec / 3600) % 24) + ':' + pad2(Math.floor(sec / 60) % 60) + ':' + pad2(sec % 60); }

  /* ---- מסלול מחיר עם רעש ריאליסטי (טיקים של 0.25) ---- */
  function makePath(points, seed) {
    var n = 72, r = rng(seed), out = [], j = 0;
    var P = points.map(function (p) { return [p[0] * 2, p[1]]; });
    for (var i = 0; i < n; i++) {
      var k = 0; while (k < P.length - 2 && i > P[k + 1][0]) k++;
      var a = P[k], b = P[k + 1], t = (i - a[0]) / (b[0] - a[0]); t = Math.max(0, Math.min(1, t));
      var base = a[1] + (b[1] - a[1]) * t;
      j = 0.55 * j + (r() - 0.5) * 0.9;
      var onW = P.some(function (p) { return p[0] === i; });
      out.push(q25(base + (onW ? 0 : j * 0.6)));
    }
    out[0] = P[0][1];
    return out;
  }
  function tickVol(prev, cur, i) { return Math.round(9 + Math.abs(cur - prev) * 55 + (i * 37) % 13); }
  /* טיקים -> נרות (g טיקים בנר). open = סגירת הנר הקודם */
  function toCandles(ticks, g, prevClose) {
    var cs = [], pc = prevClose;
    for (var i = 0; i < ticks.length; i += g) {
      var sl = ticks.slice(i, i + g), o = pc !== undefined ? pc : sl[0], h = o, l = o, v = 0;
      sl.forEach(function (p, k) { h = Math.max(h, p); l = Math.min(l, p); v += tickVol(k ? sl[k - 1] : o, p, i + k); });
      cs.push({ o: o, h: h, l: l, c: sl[sl.length - 1], v: v }); pc = sl[sl.length - 1];
    }
    return cs;
  }
  /* היסטוריה לפני הפעולה: הליכה אקראית שמסתיימת בדיוק במחיר הנוכחי */
  function history(seed, n, endPx) {
    var r = rng(seed), px = endPx - 1.5 + (r() - 0.5) * 2, ticks = [], total = n * 3;
    for (var i = 0; i < total; i++) {
      var pull = (endPx - px) * (0.04 + 0.5 * Math.pow(i / total, 3));
      px = q25(px + pull + (r() - 0.5) * 0.9); ticks.push(px);
    }
    ticks[total - 1] = endPx;
    return toCandles(ticks, 3, ticks[0]);
  }

  /* ---- גרף נרות + נפח ---- */
  function candleSvg(cs, o) {
    var W = 330, H = 206, pl = 6, pr = 50, pt = 8, pvH = 32, pb = 6, ph = H - pt - pvH - pb - 6, N = o.N || 26;
    var off = Math.max(0, cs.length - N), cw = (W - pl - pr) / N;
    var lo = o.lo, hi = o.hi;
    function X(i) { return pl + cw * (i - off) + cw / 2; }
    function Y(p) { return pt + ph * (1 - (p - lo) / (hi - lo)); }
    var vmax = 1; cs.slice(off).forEach(function (c) { vmax = Math.max(vmax, c.v); });
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg" direction="ltr">';
    for (var g = Math.ceil(lo); g <= hi; g++) {
      s += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + Y(g).toFixed(1) + '" y2="' + Y(g).toFixed(1) + '" stroke="#1b2538" stroke-width="1"/>' +
        '<text x="' + (W - pr + 5) + '" y="' + (Y(g) + 3.5).toFixed(1) + '" fill="#5b6b82" font-size="9.5" font-family="monospace">' + f2(g) + '</text>';
    }
    for (var i = off; i < cs.length; i++) {
      var c = cs[i], up = c.c >= c.o, col = up ? '#26a69a' : '#ef5350', x = X(i), bw = Math.max(3, cw * 0.62);
      var yo = Y(c.o), yc = Y(c.c), top = Math.min(yo, yc), bh = Math.max(1.5, Math.abs(yo - yc));
      s += '<line x1="' + x.toFixed(1) + '" x2="' + x.toFixed(1) + '" y1="' + Y(c.h).toFixed(1) + '" y2="' + Y(c.l).toFixed(1) + '" stroke="' + col + '" stroke-width="1"/>' +
        '<rect x="' + (x - bw / 2).toFixed(1) + '" y="' + top.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + bh.toFixed(1) + '" fill="' + col + '"/>';
      var vh = Math.max(1.5, c.v / vmax * pvH);
      s += '<rect x="' + (x - bw / 2).toFixed(1) + '" y="' + (H - pb - vh).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + vh.toFixed(1) + '" fill="' + col + '" opacity=".45"/>';
    }
    (o.lines || []).forEach(function (l) {
      var y = Y(l.p), col = l.col || '#facc15', txt = l.label;
      s += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + y.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="' + col + '" stroke-width="1.3" stroke-dasharray="5 4"/>' +
        '<rect x="' + (W - pr - 98) + '" y="' + (y - 15).toFixed(1) + '" width="96" height="13" rx="3" fill="' + col + '" opacity=".16"/>' +
        '<text x="' + (W - pr - 4) + '" y="' + (y - 5.5).toFixed(1) + '" fill="' + col + '" font-size="10" font-weight="800" text-anchor="end" font-family="sans-serif">' + txt + '</text>';
    });
    (o.marks || []).forEach(function (m) {
      if (m.c < off) return;
      var x = X(m.c), y = Y(m.p), up = m.dir !== 'down', ty = up ? y + 12 : y - 12;
      s += '<path d="M' + x.toFixed(1) + ' ' + (up ? y + 2 : y - 2) + ' l-5 ' + (up ? 8 : -8) + ' h10 z" fill="' + (m.col || '#22c55e') + '" stroke="#fff" stroke-width="1"/>' +
        '<text x="' + x.toFixed(1) + '" y="' + (up ? y + 28 : y - 20) + '" fill="#fff" font-size="9.5" font-weight="800" text-anchor="middle" font-family="sans-serif">' + m.txt + '</text>';
    });
    var last = cs[cs.length - 1], lp = last.c, lc = last.c >= last.o ? '#26a69a' : '#ef5350';
    s += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + Y(lp).toFixed(1) + '" y2="' + Y(lp).toFixed(1) + '" stroke="' + lc + '" stroke-width=".8" stroke-dasharray="2 3"/>' +
      '<rect x="' + (W - pr + 1) + '" y="' + (Y(lp) - 7).toFixed(1) + '" width="46" height="14" rx="3" fill="' + lc + '"/>' +
      '<text x="' + (W - pr + 24) + '" y="' + (Y(lp) + 3.5).toFixed(1) + '" fill="#fff" font-size="10" font-weight="800" text-anchor="middle" font-family="monospace">' + f2(lp) + '</text>';
    return s + '</svg>';
  }
  function tapeHtml(items) {
    var h = '<div class="ofx-tape"><div class="th"><span>זמן</span><span>מחיר</span><span>כמות</span></div>';
    items.slice(0, 6).forEach(function (t) {
      h += '<div class="' + t.s + '"><span>' + t.t + '</span><span>' + f2(t.p) + '</span><span>' + (t.s === 'me' ? 'אתה · ' : '') + t.n + '</span></div>';
    });
    if (!items.length) h += '<div class="e"><span></span><span>ממתין לעסקאות...</span><span></span></div>';
    return h + '</div>';
  }

  /* ---- סולם מחירים (DOM): Bid | מחיר | Ask ---- */
  function domHtml(levels, o) {
    o = o || {};
    var ps = Object.keys(levels).map(Number).sort(function (a, b) { return b - a; });
    var mx = 1; ps.forEach(function (p) { mx = Math.max(mx, levels[p].ask, levels[p].bid); });
    var h = '<div class="ofx-lad"><div class="lh"><span>Bid · קונים</span><span>מחיר</span><span>Ask · מוכרים</span></div>', lastDone = false;
    function lastRow() { return '<div class="lr cur"><span class="c"></span><span class="pc last">' + f2(o.last) + '</span><span class="c"><em>מחיר אחרון</em></span></div>'; }
    ps.forEach(function (p) {
      var L = levels[p]; if (!L.ask && !L.bid) return;
      if (!lastDone && p < o.last) { h += lastRow(); lastDone = true; }
      var isLast = p === o.last; if (isLast) lastDone = true;
      var cls = 'lr' + (o.tap ? ' tap' : '') + ((o.hit || []).indexOf(p) >= 0 ? ' hit' : '') + (o.mark && o.mark[p] ? ' ' + o.mark[p] : '');
      var bidC = L.bid ? '<span class="c b"><i style="width:' + Math.max(8, L.bid / mx * 100) + '%"></i><b>' + (L.me && L.bid ? '<u>שלך ' + L.me + '</u> ' : '') + L.bid + '</b></span>' : '<span class="c"></span>';
      var askC = L.ask ? '<span class="c a"><i style="width:' + Math.max(8, L.ask / mx * 100) + '%"></i><b>' + L.ask + (L.me && L.ask ? ' <u>שלך ' + L.me + '</u>' : '') + '</b></span>' : '<span class="c"></span>';
      h += '<div class="' + cls + '"' + (o.tap ? ' onclick="ofx.tap(' + p + ')"' : '') + '>' + bidC + '<span class="pc' + (isLast ? ' last' : '') + '">' + f2(p) + '</span>' + askC + '</div>';
    });
    if (!lastDone) h += lastRow();
    return h + '</div>';
  }
  var ASK_SZ = [30, 40, 57, 73, 91, 118], BID_SZ = [34, 48, 63, 79, 102, 126];
  function baseLevels() {
    var L = {};
    [101, 102, 103, 104, 105, 106].forEach(function (p, i) { L[p] = { ask: ASK_SZ[i], bid: 0 }; });
    [99, 98, 97, 96, 95, 94].forEach(function (p, i) { L[p] = { ask: 0, bid: BID_SZ[i] }; });
    return L;
  }

  /* ---------- תפריט ---------- */
  var PR = { tab: null };
  function prMenu() {
    stopTimer(); PR.tab = null;
    root().innerHTML =
      '<div class="ofx-h">תרגול פקודות ותנועת מחיר</div>' +
      '<div class="ofx-p">שלוש תחנות קצרות. מתחילים ממשימות קלות: איזו פקודה מתאימה למה, ומי פוגש את מי בספר, ומסיימים במעבדה שבה אתה משחק עם השוק ורואה את הגרף זז.</div>' +
      '<div class="ofx-card ofx-menu" onclick="ofx.go(\'m\')"><div><div class="t">1 · איזו פקודה מתאימה?</div><div class="s">8 משימות מקלות לקשות. בוחרים סוג פקודה ומחיר, ורואים על גרף נרות מה קורה.</div></div><span class="ar">‹</span></div>' +
      '<div class="ofx-card ofx-menu" onclick="ofx.go(\'w\')"><div><div class="t">2 · מי פוגש את מי?</div><div class="s">6 שאלות קצרות על סולם המחירים: מי הצד האגרסיבי, מי הפסיבי, ומה קורה למחיר.</div></div><span class="ar">‹</span></div>' +
      '<div class="ofx-card ofx-menu" onclick="ofx.go(\'l\')"><div><div class="t">3 · מעבדה חופשית</div><div class="s">מניחים פקודות, שולחים גלי קנייה ומכירה, ורואים נרות, סרט עסקאות וסולם מחירים מגיבים.</div></div><span class="ar">‹</span></div>';
  }
  function prTabs(cur) {
    return '<div class="ofx-tabs">' + [['m', '1 · פקודות'], ['w', '2 · מי פוגש'], ['l', '3 · מעבדה']].map(function (t) {
      return '<button class="' + (cur === t[0] ? 'on' : '') + '" onclick="ofx.go(\'' + t[0] + '\')">' + t[1] + '</button>';
    }).join('') + '</div>';
  }
  function go(t) { stopTimer(); PR.tab = t; if (t === 'm') mStart(); else if (t === 'w') wStart(); else if (t === 'l') lStart(); else prMenu(); $('pp-content').scrollTop = 0; }

  /* ============ 1) משימות: איזו פקודה מתאימה ============ */
  var ASK = 101, BID = 99, LAST = 100, LO = 93.5, HI = 107.5;
  var MS = [
    { goal: 'אתה רוצה להיכנס ל-Long <b>עכשיו, מיד</b>. מה שולחים?', type: 'buyMarket', pts: [[0, 100], [12, 101], [35, 104]] },
    { goal: 'אתה ב-Long ורוצה <b>לצאת מיד</b> מהעסקה. מה שולחים?', type: 'sellMarket', pts: [[0, 100], [12, 99], [35, 96]] },
    { goal: 'המחיר 100. אתה רוצה <b>לקנות זול יותר</b>, רק אם המחיר ירד ל-97.', type: 'buyLimit', price: 97, pts: [[0, 100], [14, 96.5], [22, 97.5], [35, 102]] },
    { goal: 'המחיר 100. אתה רוצה <b>למכור ביוקר</b>, רק אם המחיר יעלה ל-104.', type: 'sellLimit', price: 104, pts: [[0, 100], [14, 104.5], [24, 103], [35, 100]] },
    { goal: 'אתה רוצה לקנות <b>רק אם המחיר פורץ למעלה</b> ומראה כוח: כניסה ב-103.', type: 'buyStop', price: 103, pts: [[0, 100], [10, 101], [18, 103.5], [35, 106]] },
    { goal: 'קנית ב-100. <b>הגנה:</b> אם המחיר יורד ל-98, אתה יוצא.', type: 'sellStop', price: 98, pts: [[0, 100], [10, 99], [18, 97.5], [35, 95]] },
    { goal: 'קנית ב-100 ויש לך <b>יעד רווח של 5 נקודות</b>. איזו פקודה ובאיזה מחיר?', type: 'sellLimit', price: 105, pts: [[0, 100], [16, 105.5], [26, 103], [35, 101]] },
    { goal: 'מכרת Short ב-100. <b>הגנה:</b> אם המחיר עולה ב-2 נקודות אתה יוצא. איזו פקודה ובאיזה מחיר?', type: 'buyStop', price: 102, pts: [[0, 100], [12, 101], [20, 102.5], [35, 105]] }
  ];
  var M = { i: 0, tries: 0, type: null, price: null, stars: [], busy: false };

  function mStart() { M.i = 0; M.stars = []; mLoad(); }
  function mChart(cs, lines, marks) { return candleSvg(cs, { lo: LO, hi: HI, N: 26, lines: lines || [], marks: marks || [] }); }
  function mLoad() {
    var m = MS[M.i]; M.tries = 0; M.type = null; M.price = null; M.busy = false;
    var dots = ''; MS.forEach(function (_, k) { dots += '<span class="pp-dot' + (k <= M.i ? ' filled' : '') + '" style="' + (k === M.i ? 'transform:scale(1.4)' : '') + '"></span>'; });
    M.pre = history(100 + M.i, 14, LAST);
    root().innerHTML = prTabs('m') +
      '<div style="display:flex;gap:4px;justify-content:center;margin-bottom:10px">' + dots + '</div>' +
      '<div class="ofx-goal"><small>משימה ' + (M.i + 1) + ' מתוך ' + MS.length + '</small>' + m.goal + '</div>' +
      '<div class="ofx-chart" id="ofx-chart">' + mChart(M.pre) + '</div>' +
      '<div class="ofx-cap" id="ofx-cap">מחיר נוכחי ' + f2(LAST) + '. קונה אגרסיבי יפגוש מוכר ב-' + f2(ASK) + ', מוכר אגרסיבי יפגוש קונה ב-' + f2(BID) + '.</div>' +
      '<div id="ofx-tape">' + tapeHtml([]) + '</div>' +
      '<div class="ofx-lbl">סוג פקודה</div><div class="ofx-types" id="ofx-types"></div>' +
      '<div id="ofx-pbox"></div>' +
      '<button class="ofx-btn" id="ofx-send" disabled onclick="ofx.mSend()">שלח פקודה</button>' +
      '<div id="ofx-fb"></div>';
    mDraw();
  }
  function mDraw() {
    var h = '';
    TYPES.forEach(function (t) { h += '<button class="' + t[2] + (M.type === t[0] ? ' on' : '') + '" ' + (M.busy ? 'disabled ' : '') + 'onclick="ofx.mType(\'' + t[0] + '\')">' + t[1] + '</button>'; });
    $('ofx-types').innerHTML = h;
    var pb = '';
    if (M.type && !isMarket(M.type)) {
      pb = '<div class="ofx-lbl">מחיר הפקודה</div><div class="ofx-prices">';
      for (var p = 95; p <= 106; p++) pb += '<button class="' + (M.price === p ? 'on' : '') + (p === LAST ? ' cur' : '') + '" ' + (M.busy ? 'disabled ' : '') + 'onclick="ofx.mPrice(' + p + ')">' + f2(p) + '</button>';
      pb += '</div>';
    }
    $('ofx-pbox').innerHTML = pb;
    $('ofx-send').disabled = M.busy || !M.type || (!isMarket(M.type) && M.price === null);
  }
  function mType(t) { if (M.busy) return; M.type = t; if (isMarket(t)) M.price = null; mDraw(); }
  function mPrice(p) { if (M.busy) return; M.price = p; mDraw(); }

  /* מה הפקודה עושה בנקודת ההתחלה (מחיר 100, Ask 101, Bid 99) */
  function orderInfo(t, p) {
    switch (t) {
      case 'buyMarket': return { ok: true, fillNow: true, role: 'אגרסיבי', text: 'קונה <b>מיד</b> מול המוכר הפסיבי שיושב ב-Best Ask (' + f2(ASK) + '). לוקח נזילות.' };
      case 'sellMarket': return { ok: true, fillNow: true, role: 'אגרסיבי', text: 'מוכר <b>מיד</b> מול הקונה הפסיבי שיושב ב-Best Bid (' + f2(BID) + '). לוקח נזילות.' };
      case 'buyLimit':
        if (p >= ASK) return { ok: false, fillNow: true, text: 'Buy Limit ב-' + f2(p) + ' נמצא <b>במחיר השוק או מעליו</b>, ולכן יתבצע מיד כמו Market. כדי לקנות זול יותר, Limit לקנייה צריך להיות <b>מתחת</b> למחיר.' };
        return { ok: true, role: 'פסיבי', text: 'מצטרף לצד ה-Bid ב-' + f2(p) + ' וממתין. יתבצע רק כשמוכר אגרסיבי ירד עד אליו.' };
      case 'sellLimit':
        if (p <= BID) return { ok: false, fillNow: true, text: 'Sell Limit ב-' + f2(p) + ' נמצא <b>במחיר השוק או מתחתיו</b>, ולכן יתבצע מיד כמו Market. כדי למכור ביוקר, Limit למכירה צריך להיות <b>מעל</b> המחיר.' };
        return { ok: true, role: 'פסיבי', text: 'מצטרף לצד ה-Ask ב-' + f2(p) + ' וממתין. יתבצע רק כשקונה אגרסיבי יעלה עד אליו.' };
      case 'buyStop':
        if (p <= LAST) return { ok: false, fillNow: true, text: 'Buy Stop ב-' + f2(p) + ' נמצא <b>מתחת למחיר</b> (או בו), ולכן הוא לא עושה מה שסטופ אמור לעשות. Stop לקנייה צריך להיות <b>מעל</b> המחיר.' };
        return { ok: true, role: 'ממתין לטריגר', text: 'לא יושב בספר. כשהמחיר יעלה ויגיע ל-' + f2(p) + ', הוא <b>הופך ל-Buy Market</b> (קונה אגרסיבי).' };
      case 'sellStop':
        if (p >= LAST) return { ok: false, fillNow: true, text: 'Sell Stop ב-' + f2(p) + ' נמצא <b>מעל המחיר</b> (או בו), ולכן הוא לא עושה מה שסטופ אמור לעשות. Stop למכירה צריך להיות <b>מתחת</b> למחיר.' };
        return { ok: true, role: 'ממתין לטריגר', text: 'לא יושב בספר. כשהמחיר ירד ויגיע ל-' + f2(p) + ', הוא <b>הופך ל-Sell Market</b> (מוכר אגרסיבי).' };
    }
    return { ok: false, text: '' };
  }
  function simFill(t, p, path) {
    var info = orderInfo(t, p);
    if (isMarket(t) || info.fillNow) return { i: 0, px: isBuy(t) ? ASK : BID };
    for (var i = 1; i < path.length; i++) {
      var v = path[i];
      if ((t === 'buyLimit' && v <= p) || (t === 'sellLimit' && v >= p) || (t === 'buyStop' && v >= p) || (t === 'sellStop' && v <= p)) return { i: i, px: p };
    }
    return null;
  }
  function meetText(t, p, px) {
    switch (t) {
      case 'buyMarket': return 'קנית ב-' + f2(px) + ': קונה אגרסיבי (אתה) פגש מוכר פסיבי שחיכה ב-Ask.';
      case 'sellMarket': return 'מכרת ב-' + f2(px) + ': מוכר אגרסיבי (אתה) פגש קונה פסיבי שחיכה ב-Bid.';
      case 'buyLimit': return 'ישבת פסיבי ב-' + f2(px) + '. מוכר אגרסיבי ירד אל המחיר שלך ופגש אותך.';
      case 'sellLimit': return 'ישבת פסיבי ב-' + f2(px) + '. קונה אגרסיבי עלה אל המחיר שלך ופגש אותך.';
      case 'buyStop': return 'המחיר נגע ב-' + f2(px) + ': הסטופ התעורר והפך ל-Buy Market. קונה אגרסיבי פגש מוכר פסיבי.';
      case 'sellStop': return 'המחיר נגע ב-' + f2(px) + ': הסטופ התעורר והפך ל-Sell Market. מוכר אגרסיבי פגש קונה פסיבי.';
    }
    return '';
  }
  function mSend() {
    if (M.busy || !M.type) return;
    var m = MS[M.i], t = M.type, p = isMarket(t) ? null : M.price;
    M.busy = true; M.tries++; mDraw(); $('ofx-fb').innerHTML = '';
    var path = makePath(m.pts, 500 + M.i * 7), fill = simFill(t, p, path), info = orderInfo(t, p);
    var k = 0, cap = $('ofx-cap'), r = rng(900 + M.i), tape = [];
    var buyCol = '#22c55e', sellCol = '#ef4444', mcol = isBuy(t) ? buyCol : sellCol;
    cap.innerHTML = 'הפקודה נשלחה...';
    function frame() {
      var ticks = path.slice(0, k + 1), cs = M.pre.concat(toCandles(ticks, 3, LAST));
      var filled = fill && k >= fill.i, lines = [], marks = [];
      if (p !== null && !info.fillNow && !filled) lines.push({ p: p, label: typeName(t) + ' ' + f2(p), col: isBuy(t) ? '#4ade80' : '#f87171' });
      if (filled) marks.push({ c: M.pre.length + Math.floor(fill.i / 3), p: fill.px, txt: (isBuy(t) ? 'קנית ' : 'מכרת ') + f2(fill.px), col: mcol, dir: isBuy(t) ? 'up' : 'down' });
      $('ofx-chart').innerHTML = mChart(cs, lines, marks);
      $('ofx-tape').innerHTML = tapeHtml(tape);
    }
    function pushTape(i) {
      if (i === 0) return;
      var d = path[i] - path[i - 1]; if (d === 0) return;
      tape.unshift({ t: clock(i * 2), p: path[i], n: 1 + Math.floor(r() * 18), s: d > 0 ? 'b' : 's' });
    }
    function atFill() {
      tape.unshift({ t: clock(fill.i * 2), p: fill.px, n: 1, s: 'me' });
      cap.innerHTML = (isMarket(t) || !info.fillNow) ? meetText(t, p, fill.px) : 'הפקודה לא הגיונית במחיר הזה, ולכן התבצעה מיד כמו Market ב-' + f2(fill.px) + '.';
    }
    if (fill && fill.i === 0) atFill();
    frame();
    stopTimer();
    timer = setInterval(function () {
      if (!root()) { stopTimer(); return; }
      k++;
      if (k >= path.length) { stopTimer(); mFeedback(path, fill, info, t, p); return; }
      pushTape(k);
      if (fill && fill.i === k && k > 0) atFill();
      frame();
    }, 65);
  }
  function mFeedback(path, fill, info, t, p) {
    var m = MS[M.i], right = t === m.type && (m.price === undefined || p === m.price), h = '';
    var what = '<b>' + typeName(t) + (p !== null ? ' ב-' + f2(p) : '') + '</b>: ' + info.text;
    if (right) {
      var st = M.tries === 1 ? 3 : M.tries === 2 ? 2 : 1; M.stars[M.i] = st;
      h = '<div class="ofx-ok"><div class="ofx-stars">' + '★'.repeat(st) + '☆'.repeat(3 - st) + '</div>נכון! ' + what + '</div>';
      h += '<button class="ofx-btn" onclick="ofx.mNext()">' + (M.i < MS.length - 1 ? 'משימה הבאה' : 'סיום') + '</button>';
    } else {
      var out = !fill ? 'הפקודה שלך <b>לא התמלאה</b> במהלך המחיר הזה, והמטרה לא הושגה.' : 'הפקודה התמלאה, אבל <b>לא באופן שהמשימה ביקשה</b>.';
      h = '<div class="ofx-bad">לא מתאים. ' + what + '<br>' + out + '</div>';
      if (M.tries >= 3) {
        h += '<div class="ofx-ok">התשובה: <b>' + typeName(m.type) + (m.price ? ' ב-' + f2(m.price) : '') + '</b>.<br>' + orderInfo(m.type, m.price || null).text + '</div>';
        M.stars[M.i] = 1;
        h += '<button class="ofx-btn" onclick="ofx.mNext()">' + (M.i < MS.length - 1 ? 'משימה הבאה' : 'סיום') + '</button>';
      } else {
        h += '<button class="ofx-btn ghost" onclick="ofx.mRetry()">נסה שוב</button>';
      }
    }
    $('ofx-fb').innerHTML = h;
    $('ofx-send').style.display = 'none';
    $('pp-content').scrollTop = $('pp-content').scrollHeight;
  }
  function mRetry() {
    M.busy = false; M.type = null; M.price = null; $('ofx-fb').innerHTML = ''; $('ofx-send').style.display = '';
    $('ofx-chart').innerHTML = mChart(M.pre);
    $('ofx-tape').innerHTML = tapeHtml([]);
    $('ofx-cap').innerHTML = 'נסה פקודה אחרת.';
    mDraw();
  }
  function mNext() {
    if (M.i < MS.length - 1) { M.i++; mLoad(); $('pp-content').scrollTop = 0; return; }
    var tot = M.stars.reduce(function (a, b) { return a + (b || 0); }, 0);
    root().innerHTML = prTabs('m') + '<div class="ofx-stars" style="font-size:34px;margin-top:10px">' + tot + ' / ' + (MS.length * 3) + ' ★</div>' +
      '<div class="ofx-h" style="text-align:center;margin-top:8px">סיימת את המשימות</div>' +
      '<div class="ofx-p" style="text-align:center">עכשיו נבדוק שאתה יודע מי פוגש את מי, ואחר כך תשחק במעבדה.</div>' +
      '<button class="ofx-btn" onclick="ofx.go(\'w\')">לתחנה הבאה: מי פוגש את מי</button><button class="ofx-btn ghost" onclick="ofx.go(\'m\')">שחק שוב</button>';
  }

  /* ============ 2) מי פוגש את מי ============ */
  var WQ = [
    { type: 'tap', q: 'קונה שולח <b>Buy Market</b>. עם איזו שורה בסולם הוא נפגש? (לחץ על השורה)', ans: [101], why: 'קנייה בשוק פוגשת את המוכר הפסיבי הקרוב ביותר: ה-<b>Best Ask</b> ב-101.00. אגרסיבי פוגש פסיבי.' },
    { type: 'tap', q: 'מוכר שולח <b>Sell Market</b>. עם איזו שורה בסולם הוא נפגש? (לחץ על השורה)', ans: [99], why: 'מכירה בשוק פוגשת את הקונה הפסיבי הקרוב ביותר: ה-<b>Best Bid</b> ב-99.00.' },
    { type: 'opt', q: 'מישהו הניח <b>Buy Limit ב-98.00</b> והוא ממתין. מי יכול לפגוש אותו?', opts: ['מוכר אגרסיבי (Sell Market) שהמחיר ירד אליו', 'קונה אגרסיבי (Buy Market)', 'עוד קונה פסיבי (Buy Limit)'], ok: 0, why: 'Limit לקנייה מחכה בצד ה-Bid. מי שמגיע אליו הוא <b>מוכר אגרסיבי</b> שמוכר בשוק וירד עד 98.00.' },
    { type: 'opt', q: 'מישהו הניח <b>Sell Limit ב-103.00</b> והוא ממתין. מי יכול לפגוש אותו?', opts: ['קונה אגרסיבי (Buy Market) שהמחיר עלה אליו', 'מוכר אגרסיבי (Sell Market)', 'עוד מוכר פסיבי (Sell Limit)'], ok: 0, why: 'Limit למכירה מחכה בצד ה-Ask. מי שמגיע אליו הוא <b>קונה אגרסיבי</b> שעלה עד 103.00.' },
    { type: 'move', q: 'קונה שולח <b>Buy Market ל-60 חוזים</b>. ב-101.00 יושבים רק 30, וב-102.00 יושבים 40. מה יקרה למחיר?', opts: ['יעלה ל-102.00', 'יישאר ב-101.00', 'ירד'], ok: 0, why: '30 חוזים סוגרים את 101.00 והחוזים הנותרים לוקחים מ-102.00. ברגע שהנזילות ברמה <b>נגמרה</b>, המחיר עובר לרמה הבאה.' },
    { type: 'opt', q: 'יש <b>Buy Stop ב-103.00</b>. מה הוא כשהמחיר מגיע ל-103.00?', opts: ['הופך ל-Buy Market: קונה אגרסיבי', 'הופך ל-Buy Limit: קונה פסיבי', 'מתבטל'], ok: 0, why: 'Stop הוא פקודה "ישנה" שמתעוררת בטריגר ופועלת כמו <b>פקודת שוק</b>. לכן הוא אגרסיבי ופוגש מוכר פסיבי.' }
  ];
  var W = { i: 0, done: false, score: 0 };
  function wStart() { W.i = 0; W.score = 0; wLoad(); }
  function wLoad() {
    var q = WQ[W.i]; W.done = false;
    var h = prTabs('w') + '<div class="ofx-plabel"><span>שאלה ' + (W.i + 1) + ' / ' + WQ.length + '</span></div><div class="ofx-prog"><i style="width:' + ((W.i + 1) / WQ.length * 100) + '%"></i></div>';
    h += '<div class="pp-question" style="font-size:16px">' + q.q + '</div>';
    h += '<div id="ofx-dom">' + domHtml(baseLevels(), { last: 100, tap: q.type === 'tap' }) + '</div>';
    if (q.type !== 'tap') {
      h += '<div class="ofx-opts">';
      q.opts.forEach(function (o, i) { h += '<button onclick="ofx.wOpt(' + i + ')">' + esc(o) + '</button>'; });
      h += '</div>';
    }
    h += '<div id="ofx-fb"></div>';
    root().innerHTML = h;
  }
  function wShow(ok) {
    var q = WQ[W.i]; W.done = true; if (ok) W.score++;
    var h = '<div class="' + (ok ? 'ofx-ok' : 'ofx-bad') + '">' + (ok ? 'נכון! ' : 'לא בדיוק. ') + q.why + '</div>';
    h += '<button class="ofx-btn" onclick="ofx.wNext()">' + (W.i < WQ.length - 1 ? 'הבא' : 'סיום') + '</button>';
    $('ofx-fb').innerHTML = h;
    $('pp-content').scrollTop = $('pp-content').scrollHeight;
  }
  function wTap(p) {
    if (W.done || PR.tab !== 'w') return;
    var q = WQ[W.i]; if (q.type !== 'tap') return;
    var ok = q.ans.indexOf(p) >= 0, mk = {}; mk[p] = ok ? 'ok' : 'no'; if (!ok) q.ans.forEach(function (a) { mk[a] = 'ok'; });
    $('ofx-dom').innerHTML = domHtml(baseLevels(), { last: 100, mark: mk });
    wShow(ok);
  }
  function wOpt(i) {
    if (W.done) return;
    var q = WQ[W.i], ok = i === q.ok, bs = root().querySelectorAll('.ofx-opts button');
    for (var k = 0; k < bs.length; k++) bs[k].className = k === q.ok ? 'ok' : (k === i ? 'no' : '');
    if (q.type === 'move') {
      var lv = baseLevels();
      $('ofx-dom').innerHTML = domHtml({ 102: { ask: 10, bid: 0 }, 103: lv[103], 104: lv[104], 105: lv[105], 99: lv[99], 98: lv[98], 97: lv[97] }, { last: 102 }) +
        '<div class="ofx-cap">נצרכו 30 ב-101.00 ו-30 ב-102.00. המחיר עלה ל-102.00.</div>';
    }
    wShow(ok);
  }
  function wNext() {
    if (W.i < WQ.length - 1) { W.i++; wLoad(); $('pp-content').scrollTop = 0; return; }
    root().innerHTML = prTabs('w') + '<div class="ofx-big">' + W.score + '/' + WQ.length + '</div><div class="ofx-sub">מי פוגש את מי</div>' +
      '<div class="ofx-p" style="text-align:center">עכשיו למעבדה: תניח פקודות ותראה את הגרף מגיב.</div>' +
      '<button class="ofx-btn" onclick="ofx.go(\'l\')">למעבדה החופשית</button><button class="ofx-btn ghost" onclick="ofx.go(\'w\')">שחק שוב</button>';
  }

  /* ============ 3) מעבדה חופשית ============ */
  var S = null, LQ = 10, LTYPE = null, LPRICE = null;
  function lInit() {
    S = { last: 100, path: [100], cands: history(31, 18, 100), marks: [], orders: [], log: [], tape: [], nid: 1, vol: 0, clk: 0, lv: {}, hidden: [
      { type: 'buyStop', price: 103, qty: 40 }, { type: 'sellStop', price: 97, qty: 40 }] };
    [101, 102, 103, 104, 105, 106].forEach(function (p, i) { S.lv[p] = { ask: [{ id: 0, n: ASK_SZ[i] }], bid: [] }; });
    [99, 98, 97, 96, 95, 94].forEach(function (p, i) { S.lv[p] = { ask: [], bid: [{ id: 0, n: BID_SZ[i] }] }; });
  }
  function qsum(a) { return a.reduce(function (s, x) { return s + x.n; }, 0); }
  function bestAsk() { var b = null; Object.keys(S.lv).forEach(function (k) { k = +k; if (qsum(S.lv[k].ask) > 0 && (b === null || k < b)) b = k; }); return b; }
  function bestBid() { var b = null; Object.keys(S.lv).forEach(function (k) { k = +k; if (qsum(S.lv[k].bid) > 0 && (b === null || k > b)) b = k; }); return b; }
  function lLog(t) { S.log.unshift(t); if (S.log.length > 8) S.log.pop(); }
  function ord(id) { return S.orders.filter(function (o) { return o.id === id; })[0]; }
  function lTape(p, n, s) { S.clk += 1; S.tape.unshift({ t: clock(S.clk), p: p, n: n, s: s }); if (S.tape.length > 12) S.tape.pop(); }
  function lFill(id, n, px, how) {
    var o = ord(id); if (!o) return;
    o.filled += n; o.fills.push({ p: px, n: n });
    if (o.filled >= o.qty) o.state = 'filled';
    S.marks.push({ c: null, p: px, txt: (isBuy(o.type) ? 'קנית ' : 'מכרת ') + n, col: isBuy(o.type) ? '#22c55e' : '#ef4444', dir: isBuy(o.type) ? 'up' : 'down' });
    lTape(px, n, 'me');
    if (how === 'passive') lLog('<b>הפקודה שלך (' + typeName(o.type) + ' ' + f2(o.price) + ') נפגשה:</b> ' + (isBuy(o.type) ? 'מוכר אגרסיבי ירד אליך' : 'קונה אגרסיבי עלה אליך') + ' ו' + (isBuy(o.type) ? 'קנית' : 'מכרת') + ' ' + n + ' ב-' + f2(px) + '.');
  }
  function aggr(side, qty, owner, limitPx, who) {
    var rem = qty, first = true;
    while (rem > 0) {
      var px = side === 'buy' ? bestAsk() : bestBid();
      if (px === null) break;
      if (limitPx != null && (side === 'buy' ? px > limitPx : px < limitPx)) break;
      var q = S.lv[px][side === 'buy' ? 'ask' : 'bid'], took = 0;
      while (rem > 0 && q.length) {
        var e = q[0], f = Math.min(rem, e.n); e.n -= f; rem -= f; took += f;
        if (e.n === 0) q.shift();
        if (e.id) lFill(e.id, f, px, 'passive');
        if (owner) lFill(owner, f, px, 'aggr');
      }
      S.vol += took; if (!owner || took) lTape(px, took, side === 'buy' ? 'b' : 's');
      S.last = px; S.path.push(px);
      if (first) { lLog(who + ' ' + (side === 'buy' ? 'לקח' : 'מכר') + ' ' + took + ' ב-' + f2(px) + ' מול ' + (side === 'buy' ? 'מוכרים' : 'קונים') + ' פסיביים.'); first = false; }
      else lLog('הרמה התרוקנה, אז ' + (side === 'buy' ? 'הקנייה' : 'המכירה') + ' המשיכה ל-' + f2(px) + ' (' + took + ').');
    }
    if (rem > 0 && limitPx == null) lLog('לא נשארה נזילות בצד הזה: ' + rem + ' חוזים לא בוצעו.');
    return rem;
  }
  function lStops() {
    var again = true, guard = 0;
    while (again && guard++ < 20) {
      again = false;
      S.orders.forEach(function (o) {
        if (o.state !== 'working' || (o.type !== 'buyStop' && o.type !== 'sellStop')) return;
        if ((o.type === 'buyStop' && S.last >= o.price) || (o.type === 'sellStop' && S.last <= o.price)) {
          o.state = 'triggered'; again = true;
          lLog('<b>הסטופ שלך ב-' + f2(o.price) + ' התעורר</b> והפך ל-' + (o.type === 'buyStop' ? 'Buy' : 'Sell') + ' Market.');
          aggr(o.type === 'buyStop' ? 'buy' : 'sell', o.qty, o.id, null, o.type === 'buyStop' ? 'הסטופ שלך (קונה אגרסיבי)' : 'הסטופ שלך (מוכר אגרסיבי)');
          o.state = 'filled';
        }
      });
      S.hidden.forEach(function (h) {
        if (h.done) return;
        if ((h.type === 'buyStop' && S.last >= h.price) || (h.type === 'sellStop' && S.last <= h.price)) {
          h.done = true; again = true;
          lLog('<b>מקבץ סטופים של סוחרים אחרים הופעל ב-' + f2(h.price) + '</b> (' + h.qty + ' חוזים). הוא הפך לפקודת שוק ודחף את המחיר עוד.');
          aggr(h.type === 'buyStop' ? 'buy' : 'sell', h.qty, 0, null, 'סטופים של אחרים');
        }
      });
    }
  }
  /* עוטף פעולה: אחרי הפעולה נוצר נר חדש מהמחירים שנגעו בהם */
  function lRun(fn) {
    var s0 = S.path.length, v0 = S.vol, m0 = S.marks.length, open = S.last;
    fn(); lStops();
    if (S.path.length > s0) {
      var px = S.path.slice(s0), h = open, l = open;
      px.forEach(function (p) { h = Math.max(h, p); l = Math.min(l, p); });
      S.cands.push({ o: open, h: h, l: l, c: S.last, v: Math.max(6, S.vol - v0) });
      for (var i = m0; i < S.marks.length; i++) S.marks[i].c = S.cands.length - 1;
    }
    S.marks = S.marks.filter(function (m) { return m.c !== null; });
    lDraw();
  }
  function lPlace() {
    if (!LTYPE) return;
    var t = LTYPE, p = LPRICE, q = LQ;
    if (!isMarket(t) && p === null) return;
    if (t === 'buyStop' && p <= S.last) { lLog('Buy Stop חייב להיות <b>מעל</b> המחיר הנוכחי (' + f2(S.last) + ').'); return lDraw(); }
    if (t === 'sellStop' && p >= S.last) { lLog('Sell Stop חייב להיות <b>מתחת</b> למחיר הנוכחי (' + f2(S.last) + ').'); return lDraw(); }
    var o = { id: S.nid++, type: t, price: isMarket(t) ? null : p, qty: q, filled: 0, fills: [], state: 'working' };
    S.orders.push(o);
    lRun(function () {
      if (t === 'buyMarket') { aggr('buy', q, o.id, null, 'אתה (קונה אגרסיבי)'); o.state = o.filled >= o.qty ? 'filled' : 'cancel'; }
      else if (t === 'sellMarket') { aggr('sell', q, o.id, null, 'אתה (מוכר אגרסיבי)'); o.state = o.filled >= o.qty ? 'filled' : 'cancel'; }
      else if (t === 'buyLimit' || t === 'sellLimit') {
        var buy = t === 'buyLimit', crosses = buy ? (bestAsk() !== null && p >= bestAsk()) : (bestBid() !== null && p <= bestBid());
        if (crosses) {
          lLog('ה-Limit שלך ב-' + f2(p) + ' חוצה את הספר, אז הוא מתבצע מיד כמו שוק.');
          var rem = aggr(buy ? 'buy' : 'sell', q, o.id, p, 'אתה (' + (buy ? 'קונה' : 'מוכר') + ' אגרסיבי)');
          if (rem > 0) { S.lv[p] = S.lv[p] || { ask: [], bid: [] }; S.lv[p][buy ? 'bid' : 'ask'].push({ id: o.id, n: rem }); lLog(rem + ' חוזים נשארו בסולם ב-' + f2(p) + '.'); }
          else o.state = 'filled';
        } else {
          S.lv[p] = S.lv[p] || { ask: [], bid: [] };
          S.lv[p][buy ? 'bid' : 'ask'].push({ id: o.id, n: q });
          lLog('<b>' + typeName(t) + ' ב-' + f2(p) + '</b> הוצבה בסולם: אתה <b>פסיבי</b>, בסוף התור. מחכים שהצד השני יגיע אליך.');
        }
      } else { lLog('<b>' + typeName(t) + ' ב-' + f2(p) + '</b> נשמרה מחוץ לסולם. היא תתעורר כשהמחיר ייגע בה.'); }
    });
  }
  function lWave(side, qty) {
    lRun(function () { aggr(side, qty, 0, null, side === 'buy' ? 'גל קנייה של שוק' : 'גל מכירה של שוק'); });
  }
  function lLevels() {
    var out = {};
    Object.keys(S.lv).forEach(function (k) {
      var L = S.lv[k], a = qsum(L.ask), b = qsum(L.bid); if (!a && !b) return;
      var me = 0; L.ask.concat(L.bid).forEach(function (e) { if (e.id && ord(e.id) && ord(e.id).state === 'working') me += e.n; });
      out[k] = { ask: a, bid: b, me: me };
    });
    return out;
  }
  function lStart() { lInit(); LTYPE = null; LPRICE = null; LQ = 10; root().innerHTML = prTabs('l') + '<div id="ofx-lab"></div>'; lDraw(); }
  function lDraw() {
    var lines = [], lo = 1e9, hi = -1e9;
    S.cands.slice(-26).forEach(function (c) { lo = Math.min(lo, c.l); hi = Math.max(hi, c.h); });
    S.orders.forEach(function (o) { if (o.state === 'working' && o.price !== null) { lines.push({ p: o.price, label: typeName(o.type) + ' ' + f2(o.price), col: isBuy(o.type) ? '#4ade80' : '#f87171' }); lo = Math.min(lo, o.price); hi = Math.max(hi, o.price); } });
    lo = Math.floor(lo - 1.5); hi = Math.ceil(hi + 1.5); if (hi - lo < 10) { var mid = (hi + lo) / 2; lo = Math.floor(mid - 5); hi = Math.ceil(mid + 5); }
    var h = '<div class="ofx-p" style="margin-bottom:8px">הנח פקודה משלך, ואז שלח גל קנייה או מכירה של שוק ותראה מי פוגש את מי. שים לב שסטופים מופעלים בשרשרת.</div>';
    h += '<div class="ofx-chart">' + candleSvg(S.cands, { lo: lo, hi: hi, N: 26, lines: lines, marks: S.marks }) + '</div>';
    h += '<div class="ofx-lbl">הפקודה שלך</div><div class="ofx-types">';
    TYPES.forEach(function (t) { h += '<button class="' + t[2] + (LTYPE === t[0] ? ' on' : '') + '" onclick="ofx.lType(\'' + t[0] + '\')">' + t[1] + '</button>'; });
    h += '</div>';
    if (LTYPE && !isMarket(LTYPE)) {
      h += '<div class="ofx-prices">';
      for (var p = 94; p <= 106; p++) h += '<button class="' + (LPRICE === p ? 'on' : '') + (p === S.last ? ' cur' : '') + '" onclick="ofx.lPrice(' + p + ')">' + f2(p) + '</button>';
      h += '</div>';
    }
    h += '<div class="ofx-lbl">כמות (חוזים)</div><div class="ofx-prices">';
    [5, 10, 20].forEach(function (n) { h += '<button class="' + (LQ === n ? 'on' : '') + '" onclick="ofx.lQty(' + n + ')">' + n + '</button>'; });
    h += '</div>';
    h += '<button class="ofx-btn" ' + (!LTYPE || (!isMarket(LTYPE) && LPRICE === null) ? 'disabled ' : '') + 'onclick="ofx.lPlace()">שלח פקודה</button>';
    h += '<div class="ofx-lbl">שלח גל של סוחרים אחרים</div><div class="ofx-wave"><button class="b" onclick="ofx.lWave(\'buy\',25)">קנייה אגרסיבית · 25</button><button class="s" onclick="ofx.lWave(\'sell\',25)">מכירה אגרסיבית · 25</button><button class="b" onclick="ofx.lWave(\'buy\',70)">קנייה גדולה · 70</button><button class="s" onclick="ofx.lWave(\'sell\',70)">מכירה גדולה · 70</button></div>';
    h += '<div class="ofx-lbl">סולם מחירים (הכמות שלך מסומנת בכחול)</div>' + domHtml(lLevels(), { last: S.last });
    h += '<div class="ofx-lbl">סרט עסקאות (Time &amp; Sales)</div>' + tapeHtml(S.tape);
    if (S.orders.length) {
      h += '<div class="ofx-lbl">הפקודות שלך</div>';
      S.orders.slice().reverse().slice(0, 6).forEach(function (o) {
        var stt = o.state === 'working' ? 'ממתינה' : o.state === 'filled' ? 'בוצעה' : o.state === 'triggered' ? 'הופעלה' : 'בוטלה';
        h += '<div class="ofx-ol ' + (o.state === 'filled' ? 'f' : '') + '"><span>' + typeName(o.type) + (o.price !== null ? ' ' + f2(o.price) : '') + ' · ' + o.qty + '</span><span>' + stt + (o.filled ? ' (' + o.filled + ')' : '') + '</span></div>';
      });
    }
    h += '<div class="ofx-lbl">מי פגש את מי</div><div class="ofx-log">' + (S.log.length ? S.log.map(function (x) { return '<div>' + x + '</div>'; }).join('') : '<div style="color:var(--gray-500)">עדיין לא קרה כלום. שלח גל או הנח פקודה.</div>') + '</div>';
    h += '<button class="ofx-btn ghost" onclick="ofx.go(\'l\')">איפוס</button>';
    $('ofx-lab').innerHTML = h;
  }

  /* ---------- פרק התרגול ---------- */
  function practiceRender() { return mount(prMenu); }
  function tap(p) { wTap(p); }
  var api = window.ofx;
  api.go = go; api.tap = tap;
  api.mType = mType; api.mPrice = mPrice; api.mSend = mSend; api.mRetry = mRetry; api.mNext = mNext;
  api.wOpt = wOpt; api.wNext = wNext;
  api.lType = function (t) { LTYPE = t; if (isMarket(t)) LPRICE = null; lDraw(); };
  api.lPrice = function (p) { LPRICE = p; lDraw(); };
  api.lQty = function (n) { LQ = n; lDraw(); };
  api.lPlace = lPlace; api.lWave = lWave;
  api.menu = prMenu;



  /* ---------- כניסות ממסך הבית של מבחן הרמה ---------- */
  var pendingChapter = null, _ppHome = window.ppRenderHome;
  window.ppRenderHome = function () {
    if (pendingChapter) { var id = pendingChapter; pendingChapter = null; _ppHome(); ppOpenChapter(id); return; }
    _ppHome();
  };
  function openChapter(id, sid, name) { pendingChapter = id; hideCalc(); ppEnter(sid || '', name || ''); }
  window.ltRenderHome = function () {
    LT.mode = null;
    $('lt-content').innerHTML =
      '<div class="lt-slide">' +
      '<div class="lt-section-lbl">מבחן רמה חדש</div>' +
      '<div class="lt-student-item" onclick="ltGoTo(\'pickStudent\')"><span>▶ התחל מבחן רמה לתלמיד</span><span class="arrow">‹</span></div>' +
      '<div class="lt-section-lbl">אחרי המכינה</div>' +
      '<div class="lt-student-item" onclick="ofx.ltPick()"><span>✅ מבחן סיכום לתלמיד</span><span class="arrow">‹</span></div>' +
      '<div class="lt-student-item" onclick="ofx.ltPractice()"><span>🎯 תרגול פקודות ותנועת מחיר</span><span class="arrow">‹</span></div>' +
      '<div class="lt-section-lbl">תיעוד</div>' +
      '<div class="lt-student-item" onclick="ltGoTo(\'history\')"><span>📋 היסטוריית מבחנים</span><span class="arrow">‹</span></div>' +
      '</div>';
  };
  window.ofx.ltPick = function () {
    ltGoTo('pickStudent');
    var items = document.querySelectorAll('#lt-student-list .lt-student-item');
    for (var i = 0; i < items.length; i++) items[i].setAttribute('onclick', items[i].getAttribute('onclick').replace('ltStartForStudent(', 'ofx.ltSum('));
    var lbl = document.getElementById('lt-student-search');
    if (lbl) lbl.placeholder = '🔍 מבחן סיכום: חיפוש תלמיד...';
  };
  window.ofx.ltSum = function (sid) {
    var s = allStudents.find(function (x) { return x.id === sid; });
    openChapter('ch-summary', sid, s ? adminName(s) : 'תלמיד');
  };
  window.ofx.ltPractice = function () { openChapter('ch-practice', '', 'תרגול'); };

  /* ---------- registration ---------- */
  PP_SCREEN_RENDERERS['ofx-summary'] = function () { return mount(sxIntro); };
  if (!PP_CHAPTERS.some(function (c) { return c.id === 'ch-summary'; })) {
    PP_CHAPTERS.push({ id: 'ch-summary', num: '02', title: 'מבחן סיכום', category: 'summary', screens: [{ id: 'sx1', type: 'ofx-summary' }] });
  }
  PP_SCREEN_RENDERERS['ofx-practice'] = practiceRender;
  if (!PP_CHAPTERS.some(function (c) { return c.id === 'ch-practice'; })) {
    PP_CHAPTERS.push({ id: 'ch-practice', num: '03', title: 'תרגול פקודות ותנועת מחיר', category: 'orders', screens: [{ id: 'px1', type: 'ofx-practice' }] });
  }
})();
