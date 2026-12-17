/* IDT · מאמן מנטלי: כלי אחד עם 3 קטגוריות (אימון יומי, בדיקת ינשוף, עבודה לטווח ארוך).
   נבנה מעל מסך #calc-mental הקיים: נקודות, רצף וטבלת תחרות נשארים, ה-צ'ק-אין הישן נעטף בתוך הקטגוריות. */
(function () {
  if (window.__mc27) return; window.__mc27 = 1;
  function $(id) { return document.getElementById(id); }
  function E(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* ---------- תוכן ---------- */
  var EM = [
    { k: 'fear', n: 'פחד' }, { k: 'greed', n: 'חמדנות' }, { k: 'revenge', n: 'נקמה' },
    { k: 'fomo', n: 'FOMO' }, { k: 'overconf', n: 'ביטחון יתר' }, { k: 'boredom', n: 'שעמום' }, { k: 'calm', n: 'רגוע וממוקד' }
  ];
  function emName(k) { var e = EM.find(function (x) { return x.k === k; }); return e ? e.n : ''; }
  var TOOLS = {
    fear: { sign: 'מפספס כניסות טובות, יוצא מוקדם, מקטין יעד', tool: 'תן שם והקטן סיכון. אמור לעצמך "אני מרגיש פחד", ואז הקטן את הסיכון עד שהוא לא מפחיד. נכנס לפי הכללים, רק בגודל קטן יותר.', rule: 'אם אני רואה סטאפ ומתחיל להסס, אז אני כותב מה אני מפחד ממנו ונכנס בסיכון מוקטן.' },
    greed: { sign: 'מזיז יעד, מוסיף פוזיציה בלי תוכנית, "עוד קצת"', tool: 'יעד כתוב לפני הכניסה. קבע יעד ואל תשנה אותו תוך כדי. מותר רק לסגור חלק מהפוזיציה לפי התוכנית.', rule: 'אם המחיר מתקרב ליעד שקבעתי, אז אני סוגר לפי התוכנית ולא מזיז את היעד.' },
    revenge: { sign: 'נכנס מיד אחרי סטופ, מגדיל גודל, מחפש להחזיר', tool: 'הפסקה קבועה. 5 עד 15 דקות אחרי כל סטופ, ו-30 דקות או סוף יום אחרי שהגעת להפסד יומי שקבעת מראש. את הכלל קובעים בזמן רגוע, לא באמצע לחץ.', rule: 'אם נסגרתי בסטופ, אז אני קם מהמסך 10 דקות ורק אחר כך בודק אם יש סטאפ חדש.' },
    fomo: { sign: 'רואה תנועה ורץ אחריה בלי סטאפ', tool: 'מגבלת עסקאות. קבע מספר עסקאות מקסימלי ליום, ותחשיב יום בלי עסקה כי אין סטאפ כהצלחה.', rule: 'אם המחיר זז ואין לי סטאפ, אז אני כותב "אין סטאפ" ולא נכנס.' },
    overconf: { sign: 'אחרי רצף רווחים מגדיל סיכון ומתרופף בכללים', tool: 'בדוק תהליך ולא תוצאה. אחרי רצף רווחים הערך את עצמך לפי עמידה בכללים, ואל תגדיל סיכון.', rule: 'אם עשיתי כמה ימים ברווח, אז אני נשאר באותו סיכון ובודק שעמדתי בכל הכללים.' },
    boredom: { sign: 'נכנס כדי שיקרה משהו', tool: 'רשימת המתנה. הכן מראש מה עושים כשאין סטאפ: בדיקת גרפים, מילוי יומן, נשימה.', rule: 'אם אין סטאפ 20 דקות, אז אני קם, מתמתח וממלא יומן במקום לחפש עסקה.' }
  };
  var TOOL_ORDER = ['fear', 'greed', 'revenge', 'fomo', 'overconf', 'boredom'];
  var PATHS = {
    fear: { t: 'מסלול פחד', d: 'לסוחר שמפספס כניסות או יוצא מוקדם מדי', w: [
      ['בכל כניסה כתוב לפני במילה אחת מה אתה מרגיש.', 'בסוף היום ספור כמה סטאפים הוחמצו בגלל פחד.'],
      ['הקטן סיכון ב-30% ועבוד רק איתו, בלי להגדיל.', 'לפני כל כניסה נשימה איטית: 4 שניות פנימה, 6 החוצה.'],
      ['כתוב מה הדבר הגרוע ביותר שיכול לקרות בעסקה, ובדוק שהסטופ מכסה אותו.', 'כנס לכל הסטאפים לפי הכללים, גם כשזה לא נעים.'],
      ['השווה כמה סטאפים הוחמצו השבוע מול שבוע 1.', 'הגדל סיכון בצעד קטן רק אם עמדת בכל הכללים.']] },
    greed: { t: 'מסלול חמדנות', d: 'לסוחר שמזיז יעד או מוסיף בלי תוכנית', w: [
      ['כתוב יעד לפני כל כניסה ואל תזיז אותו.', 'סמן ביומן כל פעם שרצית להזיז יעד.'],
      ['סגור חלק מהפוזיציה ביעד הראשון, לפי תוכנית.', 'אל תוסיף לפוזיציה שלא תוכננה מראש.'],
      ['בבקטסט בדוק כמה R הפסדת בעסקאות שבהן הזזת יעד.', 'קבע יעד רווח יומי מקסימלי ועצור כשהגעת אליו.'],
      ['השווה כמה פעמים עמדת ביעד מול שבוע 1.', 'כתוב כלל אחד נגד חמדנות והוסף אותו לתוכנית המסחר.']] },
    revenge: { t: 'מסלול נקמה', d: 'לסוחר שנכנס מיד אחרי הפסד ורוצה להחזיר', w: [
      ['כתוב כלל הצטננות בזמן רגוע: כמה דקות ומה עושים.', 'אחרי כל סטופ קום מהמסך 10 דקות.'],
      ['קבע הפסד יומי מקסימלי ועצור מסחר כשהגעת אליו.', 'סמן ביומן כל עסקה שנפתחה תוך 5 דקות אחרי סטופ.'],
      ['כתוב לעצמך מה אתה מרגיש אחרי הפסד ומה אתה רוצה לעשות.', 'בדוק ביומן: האם עסקאות כאלה הפסידו יותר מהאחרות.'],
      ['נסה שבוע שלם בלי עסקה אחת מתוך נקמה.', 'שתף את הכלל שלך עם מנטור וחזק אותו.']] },
    overconf: { t: 'מסלול ביטחון יתר', d: 'לסוחר שמתרופף בכללים אחרי רצף רווחים', w: [
      ['אחרי ימים ברווח אל תגדיל סיכון.', 'סכם כל יום לפי עמידה בכללים בלבד.'],
      ['ציין 3 מקרים שבהם עסקה מוצלחת הייתה גם מזל.', 'בבקטסט מצא עסקאות מחוץ לכללים והשווה תוצאות.'],
      ['קבע גודל סיכון קבוע שלא משתנה לפי מצב הרוח.', 'בקש ממנטור לעבור על כמה עסקאות שלך.'],
      ['השווה ביצועים בימים אחרי רצף רווחים לשאר הימים.', 'כתוב כלל אחד נגד ביטחון יתר.']] },
    fomo: { t: 'מסלול FOMO', d: 'לסוחר שרץ אחרי תנועה בלי סטאפ', w: [
      ['קבע מספר עסקאות מקסימלי ליום.', 'כל בוקר כתוב איזה סטאפ מדויק אתה מחכה לו.'],
      ['יום בלי עסקה כי אין סטאפ נחשב הצלחה.', 'כשאתה רוצה להיכנס בלי סטאפ, חכה 5 דקות וכתוב מה קרה.'],
      ['בדוק ביומן כמה עסקאות FOMO הפסידו.', 'הכן רשימת פעולות להמתנה כשאין סטאפ.'],
      ['השווה מספר עסקאות ליום מול שבוע 1.', 'כתוב כלל אחד נגד FOMO והוסף אותו לתוכנית.']] }
  };
  var PATH_ORDER = ['fear', 'greed', 'revenge', 'overconf', 'fomo'];
  var TRIGS = ['נסגרתי בסטופ', 'יצאתי ברווח ואני מרגיש חזק', 'אני רואה תנועה בלי סטאפ', 'חשבתי להזיז סטופ או יעד', 'אני מרגיש שאני חייב להחזיר'];
  var ACTS = ['עוצר 10 דקות ונושם', 'כותב מה אני מרגיש', 'עובר על רשימת הכללים', 'לא נכנס עד הסטאפ הבא', 'מקטין את הסיכון'];

  /* ---------- CSS ---------- */
  var css = document.createElement('style');
  css.textContent = [
    '#mental-checkins{display:none !important}',
    '#mc27{margin:0 0 14px}',
    '.mc27-h{font-weight:600;font-size:11px;letter-spacing:.1em;color:#9a8f76;margin:18px 0 4px}',
    '.mc27-cat{display:flex;align-items:baseline;gap:12px;padding:13px 2px;border-bottom:1px solid rgba(60,50,30,.12);cursor:pointer}',
    '.mc27-cat:hover b{color:#0f4a31}',
    '.mc27-cat .no{flex:none;font:500 11.5px Heebo,sans-serif;color:#b39b5e;width:18px}',
    '.mc27-cat b{display:block;font-size:15px;font-weight:600;color:#1f1a10;margin-bottom:1px}.mc27-cat small{color:#6f6650;font-size:12.5px;line-height:1.45}',
    '.mc27-chip{margin-inline-start:auto;font-size:11.5px;font-weight:500;color:#9a8f76;flex:none;white-space:nowrap}',
    '.mc27-chip.ok{color:#0f4a31}.mc27-chip.warn{color:#9a6a00}.mc27-chip.bad{color:#a83a36}',
    '.mc27-card{padding:12px 0;margin:0;border-bottom:1px solid rgba(60,50,30,.12)}',
    '.mc27-card h3{font-size:14px;font-weight:600;margin:0 0 4px;color:#1f1a10}.mc27-card p{margin:3px 0;font-size:13px;line-height:1.6;color:#4a4332}',
    '.mc27-back{background:none;border:0;font:500 12.5px Heebo,sans-serif;color:#7a6f58;cursor:pointer;padding:2px 0;margin-bottom:4px}',
    '.mc27-chips{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}',
    '.mc27-pick{border:1px solid rgba(60,50,30,.2);background:transparent;border-radius:99px;padding:5px 12px;font:500 12.5px Heebo,sans-serif;cursor:pointer;color:#3b3426}',
    '.mc27-pick.on{background:#0f4a31;border-color:#0f4a31;color:#fff}',
    '.mc27-sel,.mc27-txt{width:100%;box-sizing:border-box;border:0;border-bottom:1px solid rgba(60,50,30,.3);border-radius:0;padding:9px 2px;font:13.5px Heebo,sans-serif;background:transparent;margin:3px 0;color:#2b2415}',
    '.mc27-btn{display:block;width:100%;border:0;border-radius:4px;padding:11px;background:#0f4a31;color:#fff;font:500 13.5px Heebo,sans-serif;cursor:pointer;margin-top:14px}',
    '.mc27-btn.l{background:transparent;color:#0f4a31;border:1px solid rgba(15,74,49,.45)}',
    '.mc27-sl{margin:10px 0}.mc27-sl label{display:flex;justify-content:space-between;font-size:13px;font-weight:500}.mc27-sl input{width:100%;accent-color:#0f4a31}',
    '.mc27-verdict{padding:6px 12px 6px 0;margin:12px 0;text-align:right;border-right:3px solid #bbb;line-height:1.6;font-size:13px;color:#3b3426}',
    '.mc27-verdict.g{border-right-color:#1f7a4f}.mc27-verdict.y{border-right-color:#c58a00}.mc27-verdict.r{border-right-color:#b3322f}',
    '.mc27-verdict b{font-size:15px;font-weight:600;display:block;margin-bottom:2px;color:#1f1a10}',
    '.mc27-task{display:flex;gap:10px;align-items:flex-start;padding:8px 0;font-size:13px;line-height:1.55;cursor:pointer}',
    '.mc27-task i{flex:none;width:16px;height:16px;border-radius:3px;border:1.5px solid #8a8068;display:flex;align-items:center;justify-content:center;font-style:normal;font-weight:700;color:#fff;font-size:10px;margin-top:2px}',
    '.mc27-task.done i{background:#0f4a31;border-color:#0f4a31}.mc27-task.done span{color:#9a8f76}',
    '.mc27-bar{height:2px;background:#e6dfcd;overflow:hidden;margin:6px 0}.mc27-bar div{height:100%;background:#0f4a31}',
    '.mc27-note{font-size:12px;color:#9a8f76;margin-top:6px;line-height:1.5}'
  ].join('');
  document.head.appendChild(css);

  /* ---------- מצב ---------- */
  var V = { v: 'home' }, ST = { loaded: false, daily: null, owl: null, path: null, rules: null, hist: [] };
  function wkStart(dt) { var d = new Date((dt || today()) + 'T12:00:00'); d.setDate(d.getDate() - d.getDay()); return d.toISOString().slice(0, 10); }
  function me() { return window.currentUser; }
  function today() { return typeof todayStr === 'function' ? todayStr() : new Date().toISOString().slice(0, 10); }
  function dbm() { return db.collection('mental'); }
  function id(kind, extra) { return me().uid + '_' + kind + '_' + (extra || today()); }
  function base(type, extra) {
    var d = { uid: me().uid, name: me().displayName || me().email || 'תלמיד', anon: !!($('mn-anon') && $('mn-anon').checked), type: type, date: today(), week: typeof isoWeek === 'function' ? isoWeek(new Date()) : '', month: typeof thisMonthStr === 'function' ? thisMonthStr() : today().slice(0, 7), score: 0, createdAt: firebase.firestore.FieldValue.serverTimestamp() };
    return Object.assign(d, extra || {});
  }
  function refreshScore() { try { if (!window.isAdmin && typeof loadMyMentalScore === 'function') loadMyMentalScore(); if (typeof loadMentalBoard === 'function') loadMentalBoard(); } catch (e) { } }
  function load() {
    if (!me()) return;
    var uid = me().uid;
    Promise.all([dbm().doc(id('daily')).get(), dbm().doc(id('owl')).get(), dbm().where('uid', '==', uid).where('type', '==', 'path').get(), dbm().doc(id('rules', wkStart())).get(), dbm().where('uid', '==', uid).where('type', '==', 'daily').get()]).then(function (r) {
      ST.rules = r[3].exists ? r[3].data() : null; ST.hist = r[4].docs.map(function (d) { return d.data(); });
      ST.daily = r[0].exists ? r[0].data() : null; ST.owl = r[1].exists ? r[1].data() : null;
      var ps = r[2].docs.map(function (d) { return d.data(); }); ps.sort(function (a, b) { return String(b.startDate).localeCompare(String(a.startDate)); });
      ST.paths = ps; ST.path = ps.find(function (p) { return !p.ended; }) || null; ST.loaded = true; render();
    }).catch(function (e) { ST.loaded = true; ST.err = e.message; render(); });
  }

  /* ---------- תצוגות ---------- */
  function root() { return $('mc27'); }
  function go(v) { V.v = v; render(); try { root().scrollIntoView({ block: 'start' }); } catch (e) { } }
  function pathProgress(p) { if (!p) return 0; var done = 0, tot = 8; Object.keys(p.done || {}).forEach(function (k) { if (p.done[k]) done++; }); return Math.round(done / tot * 100); }
  function verdictChip(o) { if (!o) return '<span class="mc27-chip">לא בוצע</span>'; var m = { g: ['ok', 'ירוק'], y: ['warn', 'צהוב'], r: ['bad', 'אדום'] }[o.verdict] || ['ok', 'בוצע']; return '<span class="mc27-chip ' + m[0] + '">' + m[1] + '</span>'; }

  function vHome() {
    var d = ST.daily, o = ST.owl, p = ST.path;
    var h = '<div class="mc27-h">מסגרת העבודה</div>' +
      '<div class="mc27-cat" onclick="mc27.go(\'daily\')"><span class="no">01</span><div><b>אימון יומי</b><small>כלל אחד להיום, זיהוי הרגש וכלי מעשי. כ-5 דקות.</small></div>' + (d ? '<span class="mc27-chip ok">הושלם היום</span>' : '<span class="mc27-chip">לא בוצע</span>') + '</div>' +
      '<div class="mc27-cat" onclick="mc27.go(\'owl\')"><span class="no">02</span><div><b>בדיקת ינשוף לפני מסחר</b><small>הערכת מוכנות קצרה: האם לסחור היום, ובאיזה היקף.</small></div>' + verdictChip(o) + '</div>' +
      '<div class="mc27-cat" onclick="mc27.go(\'paths\')"><span class="no">03</span><div><b>עבודה מנטלית לטווח ארוך</b><small>תהליך של ארבעה שבועות סביב דפוס אחד: פחד, חמדנות, נקמה ועוד.</small></div>' + (p ? '<span class="mc27-chip ok">' + pathProgress(p) + '%</span>' : '<span class="mc27-chip">בחירת מסלול</span>') + '</div>';
    if (o && o.verdict === 'r') h += '<div class="mc27-verdict r"><b>יום אדום</b>לפי הבדיקה שביצעת, עדיף לא לסחור היום, או לסחור בהיקף מינימלי.</div>';
    h += '<div class="mc27-note">הצ\'ק-אין המפורט של סוף היום והסיכום השבועי נמצאים בתוך האימון היומי והעבודה לטווח ארוך.</div>';
    return h;
  }

  function vDaily() {
    var di = Math.floor(Date.now() / 864e5), tk = TOOL_ORDER[di % TOOL_ORDER.length], T = TOOLS[tk];
    var done = ST.daily;
    var h = '<button class="mc27-back" onclick="mc27.go(\'home\')">‹ חזרה</button><div class="mc27-card"><h3>אימון יומי</h3><p>שלושה צעדים קצרים. המטרה היא לבנות הרגל שיהיה זמין לך ברגע של לחץ.</p></div>';
    if (done) {
      h += '<div class="mc27-verdict g"><b>האימון של היום הושלם</b>הכלל שלך: ' + E(done.rule || '') + '</div>';
    }
    h += '<div class="mc27-card"><h3>1. הכלל של היום (אם-אז)</h3><p>החלטה שנקבעה מראש מחזיקה טוב יותר מהחלטה שמתקבלת בלחץ.</p>' +
      '<select class="mc27-sel" id="mc27-t"><option value="">אם...</option>' + TRIGS.map(function (x) { return '<option>' + E(x) + '</option>'; }).join('') + '</select>' +
      '<select class="mc27-sel" id="mc27-a"><option value="">אז אני...</option>' + ACTS.map(function (x) { return '<option>' + E(x) + '</option>'; }).join('') + '</select></div>';
    h += '<div class="mc27-card"><h3>2. איזה רגש השפיע עליך יותר מכול במסחר האחרון?</h3><div class="mc27-chips" id="mc27-em">' + EM.map(function (e) { return '<span class="mc27-pick" data-k="' + e.k + '" onclick="mc27.pickEm(this)">' + e.n + '</span>'; }).join('') + '</div><div class="mc27-note">זיהוי מדויק של הרגש מקטין את השפעתו על ההחלטה הבאה.</div></div>';
    h += '<div class="mc27-card"><h3>3. כלי היום: ' + emName(tk) + '</h3><p><b>איך זה נראה:</b> ' + E(T.sign) + '</p><p>' + E(T.tool) + '</p><p><b>משפט אם-אז:</b> ' + E(T.rule) + '</p></div>';
    var rl = ST.rules && ST.rules.rules ? ST.rules.rules : [];
    h += '<div class="mc27-card"><h3>סיכום סוף יום: עמדתי בחוקים?</h3>' + (rl.length ? rl.map(function (t, i) { return '<p>' + E(t) + '</p><div class="mc27-chips">' + ['כן', 'לא'].map(function (x) { return '<span class="mc27-pick' + (done && done.kept && done.kept[i] === (x === 'כן') ? ' on' : '') + '" data-i="' + i + '" data-k="' + x + '" onclick="mc27.pickKept(this)">' + x + '</span>'; }).join('') + '</div>'; }).join('') + '<div class="mc27-note">מדד של תהליך, לא של רווח. עמידה בחוק היא ההצלחה.</div>' : '<p>עדיין לא הגדרת חוקים לשבוע הזה. חוקים שנקבעים בזמן רוגע הם הבסיס למדידה.</p>') +
      '<button class="mc27-btn l" onclick="mc27.go(\'rules\')">' + (rl.length ? 'עריכת החוקים לשבוע' : 'הגדרת חוקים לשבוע') + '</button><button class="mc27-btn l" onclick="mc27.go(\'prog\')">ההתקדמות שלי</button><button class="mc27-btn l" onclick="openCheckin(\'eod\')">צ\'ק-אין סוף יום מפורט (נקודות)</button></div>';
    h += '<button class="mc27-btn" onclick="mc27.saveDaily()">' + (done ? 'עדכון האימון של היום' : 'סיום אימון יומי') + '</button>';
    return h;
  }

  function vOwl() {
    var o = ST.owl, sl = function (k, l, v) { return '<div class="mc27-sl"><label><span>' + l + '</span><span id="mc27-v-' + k + '">' + v + '</span></label><input type="range" min="1" max="10" value="' + v + '" id="mc27-' + k + '" oninput="document.getElementById(\'mc27-v-' + k + '\').textContent=this.value"></div>'; };
    var h = '<button class="mc27-back" onclick="mc27.go(\'home\')">‹ חזרה</button><div class="mc27-card"><h3>בדיקת ינשוף לפני מסחר</h3><p>הערכה כנה של המצב שלך לפני שפותחים גרף. התוצאה היא החלטה: לסחור כרגיל, להקטין היקף, או לא לסחור.</p></div>';
    if (o) h += '<div class="mc27-verdict ' + o.verdict + '"><b>' + { g: 'ירוק', y: 'צהוב', r: 'אדום' }[o.verdict] + '</b>הבדיקה של היום כבר נשמרה. אפשר לעדכן אותה.</div>';
    h += '<div class="mc27-card">' + sl('sleep', 'איך ישנתי', o && o.a ? o.a.sleep : 7) + sl('calm', 'כמה אני רגוע מדברים שמחוץ למסחר', o && o.a ? o.a.calm : 7) + sl('energy', 'אנרגיה פיזית (אכלתי, שתיתי)', o && o.a ? o.a.energy : 7) + sl('press', 'כמה אני לחוץ להרוויח או להחזיר היום', o && o.a ? o.a.press : 3) + '</div>';
    h += '<div class="mc27-card"><h3>מה אני מרגיש עכשיו?</h3><div class="mc27-chips" id="mc27-oem">' + EM.map(function (e) { return '<span class="mc27-pick' + (o && o.emotion === e.k ? ' on' : '') + '" data-k="' + e.k + '" onclick="mc27.pickOem(this)">' + e.n + '</span>'; }).join('') + '</div>' +
      '<p>יש לי תוכנית כתובה להיום?</p><div class="mc27-chips" id="mc27-plan">' + ['כן', 'לא'].map(function (x) { return '<span class="mc27-pick' + (o && o.plan === x ? ' on' : '') + '" data-k="' + x + '" onclick="mc27.pickPlan(this)">' + x + '</span>'; }).join('') + '</div></div>';
    h += '<button class="mc27-btn" onclick="mc27.saveOwl()">חשב החלטה</button><div id="mc27-res"></div>';
    return h;
  }

  function vPaths() {
    var p = ST.path;
    var h = '<button class="mc27-back" onclick="mc27.go(\'home\')">‹ חזרה</button><div class="mc27-card"><h3>עבודה מנטלית לטווח ארוך</h3><p>כל דפוס דורש עבודה אחרת. בחר את הדפוס שפוגע בביצועים שלך יותר מכל, ועבוד עליו ארבעה שבועות. מסלול אחד בכל פעם.</p></div>';
    if (p) {
      var tr = PATHS[p.track];
      h += '<div class="mc27-card"><h3>המסלול הנוכחי: ' + E(tr.t) + '</h3><div class="mc27-bar"><div style="width:' + pathProgress(p) + '%"></div></div><p>' + pathProgress(p) + '% הושלמו.</p><button class="mc27-btn l" onclick="mc27.go(\'path\')">המשך למסלול</button></div>';
    }
    h += '<div class="mc27-h">מסלולים</div>' + PATH_ORDER.map(function (k, ix) { var x = PATHS[k]; return '<div class="mc27-cat" onclick="mc27.start(\'' + k + '\')"><span class="no">0' + (ix + 1) + '</span><div><b>' + E(x.t) + '</b><small>' + E(x.d) + '</small></div>' + (p && p.track === k ? '<span class="mc27-chip ok">פעיל</span>' : '') + '</div>'; }).join('');
    h += '<button class="mc27-btn l" onclick="openCheckin(\'weekstart\')">תחילת שבוע (צ\'ק-אין)</button><button class="mc27-btn l" onclick="openCheckin(\'weekend\')">סיכום שבועי (צ\'ק-אין)</button>';
    return h;
  }

  function vPath() {
    var p = ST.path; if (!p) return vPaths();
    var tr = PATHS[p.track], start = new Date(p.startDate), wk = Math.min(3, Math.max(0, Math.floor((new Date(today()) - start) / 6048e5)));
    var h = '<button class="mc27-back" onclick="mc27.go(\'paths\')">‹ חזרה</button><div class="mc27-card"><h3>' + E(tr.t) + '</h3><div class="mc27-bar"><div style="width:' + pathProgress(p) + '%"></div></div><p>שבוע ' + (wk + 1) + ' מתוך 4. ' + pathProgress(p) + '% הושלמו.</p></div>';
    tr.w.forEach(function (tasks, i) {
      h += '<div class="mc27-card"' + (i > wk ? ' style="opacity:.6"' : '') + '><h3>שבוע ' + (i + 1) + (i === wk ? ' (השבוע)' : '') + '</h3>' + tasks.map(function (t, j) { var k = i + '_' + j, dn = p.done && p.done[k]; return '<div class="mc27-task' + (dn ? ' done' : '') + '" onclick="mc27.toggle(\'' + k + '\')"><i>' + (dn ? '✓' : '') + '</i><span>' + E(t) + '</span></div>'; }).join('') + '</div>';
    });
    h += '<button class="mc27-btn l" onclick="mc27.endPath()">סיימתי / החלפת מסלול</button>';
    return h;
  }


  function vRules() {
    var rl = ST.rules && ST.rules.rules ? ST.rules.rules : [];
    var h = '<button class="mc27-back" onclick="mc27.go(\'daily\')">‹ חזרה</button><div class="mc27-card"><h3>החוקים שלי לשבוע</h3><p>עד שלושה חוקים בניסוח אם-אז. כתוב אותם עכשיו, בזמן רוגע. בסוף כל יום תסמן אם עמדת בהם, וכך נמדד התהליך.</p>' +
      [0, 1, 2].map(function (i) { return '<input class="mc27-txt" id="mc27-r' + i + '" placeholder="חוק ' + (i + 1) + ': אם..., אז אני..." value="' + E(rl[i] || '') + '">'; }).join('') + '<button class="mc27-btn" onclick="mc27.saveRules()">שמירת החוקים</button></div>';
    h += '<div class="mc27-h">הצעות לפי דפוס</div>' + TOOL_ORDER.map(function (k) { return '<div class="mc27-cat" onclick="mc27.fillRule(\'' + k + '\')"><span class="no"></span><div><b>' + E(EM.find(function (e) { return e.k === k; }).n) + '</b><small>' + E(TOOLS[k].rule) + '</small></div></div>'; }).join('');
    return h;
  }
  function vProg() {
    var H = (ST.hist || []).filter(function (d) { return d.kept && Object.keys(d.kept).length; }), h = '<button class="mc27-back" onclick="mc27.go(\'daily\')">‹ חזרה</button>';
    if (!H.length) return h + '<div class="mc27-card"><h3>ההתקדמות שלי</h3><p>אין עדיין נתונים. אחרי שתסמן עמידה בחוקים בסוף יום, תראה כאן אחוז עמידה לפי שבוע, איזה חוק נשבר הכי הרבה, ובאיזה רגש.</p></div>';
    var wk = {}, rule = {}, emo = {}, tot = 0, ok = 0;
    H.forEach(function (d) {
      var w = wkStart(d.date), rl = d.rules || [], keys = Object.keys(d.kept), broke = false;
      wk[w] = wk[w] || { n: 0, k: 0 };
      keys.forEach(function (i) { var v = d.kept[i]; wk[w].n++; tot++; if (v) { wk[w].k++; ok++; } else { broke = true; var t = rl[i] || 'חוק ' + (+i + 1); rule[t] = (rule[t] || 0) + 1; } });
      if (broke && d.emotion) emo[d.emotion] = (emo[d.emotion] || 0) + 1;
    });
    var ws = Object.keys(wk).sort().slice(-8), top = function (o) { var k = Object.keys(o).sort(function (a, b) { return o[b] - o[a]; })[0]; return k ? [k, o[k]] : null; }, tr = top(rule), te = top(emo);
    h += '<div class="mc27-card"><h3>עמידה בחוקים: ' + Math.round(ok / tot * 100) + '%</h3><div class="mc27-bar"><div style="width:' + Math.round(ok / tot * 100) + '%"></div></div><p>' + ok + ' מתוך ' + tot + ' בדיקות, ב-' + H.length + ' ימים.</p></div>';
    h += '<div class="mc27-card"><h3>לפי שבוע</h3>' + ws.map(function (k) { var x = wk[k], pc = Math.round(x.k / x.n * 100); return '<p>שבוע של ' + k.slice(8) + '.' + k.slice(5, 7) + ': <b>' + pc + '%</b></p><div class="mc27-bar"><div style="width:' + pc + '%"></div></div>'; }).join('') + '</div>';
    if (tr) h += '<div class="mc27-card"><h3>החוק שנשבר הכי הרבה</h3><p>' + E(tr[0]) + ' (' + tr[1] + ' פעמים)</p>' + (te ? '<p>הרגש שליווה הכי הרבה ימים עם הפרה: <b>' + E(emName(te[0])) + '</b></p>' : '') + '<div class="mc27-note">זה המקום להתחיל ממנו בשבוע הבא: לחדד את החוק הזה, או לבחור מסלול שעובד על הרגש.</div></div>';
    else h += '<div class="mc27-card"><p>לא נשברו חוקים בימים שנמדדו.</p></div>';
    return h;
  }
  function render() {
    var r = root(); if (!r) return;
    var h = ST.loaded ? (V.v === 'daily' ? vDaily() : V.v === 'owl' ? vOwl() : V.v === 'paths' ? vPaths() : V.v === 'rules' ? vRules() : V.v === 'prog' ? vProg() : V.v === 'path' ? vPath() : vHome()) : '<div class="mc27-card">טוען...</div>';
    if (ST.err) h = '<div class="mc27-card" style="color:#991b1b">שגיאה בטעינה: ' + E(ST.err) + '</div>' + h;
    r.innerHTML = h;
  }

  /* ---------- פעולות ---------- */
  var sel = { em: null, fol: null, oem: null, plan: null };
  function mark(el, grp) { [].forEach.call(el.parentNode.children, function (c) { c.classList.remove('on'); }); el.classList.add('on'); }
  window.mc27 = {
    go: go,
    pickEm: function (el) { sel.em = el.dataset.k; mark(el); },
    pickKept: function (el) { sel.kept = sel.kept || {}; sel.kept[el.dataset.i] = el.dataset.k === 'כן'; mark(el); },
    saveRules: function () {
      var rs = [0, 1, 2].map(function (i) { return ($('mc27-r' + i).value || '').trim(); }).filter(Boolean);
      if (!rs.length) { alert('כתוב לפחות חוק אחד'); return; }
      var d = base('rules', { rules: rs, weekStart: wkStart() });
      dbm().doc(id('rules', wkStart())).set(d).then(function () { ST.rules = d; go('daily'); }).catch(function (e) { alert('שגיאה בשמירה: ' + e.message); });
    },
    fillRule: function (k) { for (var i = 0; i < 3; i++) { var el = $('mc27-r' + i); if (el && !el.value.trim()) { el.value = TOOLS[k].rule; return; } } },
    pickOem: function (el) { sel.oem = el.dataset.k; mark(el); },
    pickPlan: function (el) { sel.plan = el.dataset.k; mark(el); },
    saveDaily: function () {
      var t = $('mc27-t').value, a = $('mc27-a').value;
      if (!t || !a) { alert('בחר כלל: אם... אז אני...'); return; }
      var rl = ST.rules && ST.rules.rules ? ST.rules.rules : [], kept = Object.assign({}, ST.daily && ST.daily.kept || {}, sel.kept), kv = rl.map(function (_, i) { return kept[i]; }).filter(function (x) { return x != null; }), fol = !kv.length ? '' : kv.every(Boolean) ? 'כן' : kv.some(Boolean) ? 'חלקית' : 'לא';
      var d = base('daily', { rule: 'אם ' + t + ', אז אני ' + a, emotion: sel.em || '', followed: fol, kept: kept, rules: rl, score: 10 });
      dbm().doc(id('daily')).set(d).then(function () { ST.daily = d; ST.hist = ST.hist.filter(function (x) { return x.date !== d.date; }).concat([d]); refreshScore(); render(); }).catch(function (e) { alert('שגיאה בשמירה: ' + e.message); });
    },
    saveOwl: function () {
      var g = function (k) { return +$('mc27-' + k).value; }, a = { sleep: g('sleep'), calm: g('calm'), energy: g('energy'), press: g('press') };
      var avg = (a.sleep + a.calm + a.energy + (11 - a.press)) / 4, v = avg >= 7 ? 'g' : avg >= 5 ? 'y' : 'r', em = sel.oem || (ST.owl && ST.owl.emotion) || '', plan = sel.plan || (ST.owl && ST.owl.plan) || '';
      if (!em || !plan) { alert('בחר מה אתה מרגיש, וענה אם יש תוכנית כתובה'); return; }
      var why = [];
      if ((em === 'revenge' || em === 'greed' || em === 'fomo') && v === 'g') { v = 'y'; why.push('הרגש שבחרת (' + emName(em) + ') עלול להוביל לטעות, גם כשהגוף במצב טוב'); }
      if (plan === 'לא' && v === 'g') { v = 'y'; why.push('אין תוכנית כתובה'); }
      if (a.press >= 8 && v !== 'r') { v = 'y'; why.push('הלחץ להרוויח או להחזיר גבוה'); }
      var d = base('owl', { a: a, emotion: em, plan: plan, verdict: v, readiness: Math.round(avg * 10), score: 10 });
      var act = { g: 'סוחרים כרגיל לפי הכללים. אם משהו משתנה באמצע, חוזרים לבדוק.', y: 'סוחרים קטן: חצי גודל, סטאפ אחד או שניים בלבד, ולא נכנסים אחרי סטופ בלי הפסקה.', r: 'היום עדיף לא לסחור. אם בכל זאת, גודל מינימלי, עסקה אחת, ועוצרים אחרי הפסד.' }[v];
      var tool = TOOLS[em] ? '<p><b>כלי לרגש שבחרת:</b> ' + E(TOOLS[em].tool) + '</p><p><b>אם-אז:</b> ' + E(TOOLS[em].rule) + '</p>' : '';
      dbm().doc(id('owl')).set(d).then(function () {
        ST.owl = d; refreshScore();
        $('mc27-res').innerHTML = '<div class="mc27-verdict ' + v + '"><b>' + { g: 'ירוק', y: 'צהוב', r: 'אדום' }[v] + '</b>' + act + (why.length ? '<br><small>' + E(why.join('. ')) + '.</small>' : '') + '<br><small>ציון מוכנות ' + d.readiness + ' מתוך 100</small></div>' + (tool ? '<div class="mc27-card">' + tool + '</div>' : '');
        try { $('mc27-res').scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { }
      }).catch(function (e) { alert('שגיאה בשמירה: ' + e.message); });
    },
    start: function (k) {
      if (ST.path && ST.path.track === k) { go('path'); return; }
      if (ST.path && !confirm('יש לך מסלול פעיל. להחליף ל"' + PATHS[k].t + '"?')) return;
      var jobs = [];
      if (ST.path) jobs.push(dbm().doc(id('path', ST.path.track + '_' + ST.path.startDate)).set({ ended: true }, { merge: true }));
      var d = base('path', { track: k, startDate: today(), done: {}, ended: false });
      Promise.all(jobs).then(function () { return dbm().doc(id('path', k + '_' + d.startDate)).set(d); }).then(function () { ST.path = d; go('path'); }).catch(function (e) { alert('שגיאה: ' + e.message); });
    },
    toggle: function (key) {
      var p = ST.path; if (!p) return; p.done = p.done || {}; p.done[key] = !p.done[key];
      dbm().doc(id('path', p.track + '_' + p.startDate)).set({ done: p.done }, { merge: true }).catch(function (e) { alert('שגיאה: ' + e.message); });
      render();
    },
    endPath: function () {
      var p = ST.path; if (!p) return; if (!confirm('לסיים את המסלול ולחזור לבחירה?')) return;
      dbm().doc(id('path', p.track + '_' + p.startDate)).set({ ended: true }, { merge: true }).then(function () { ST.path = null; go('paths'); });
    }
  };

  /* ---------- חיבור למסך הקיים ---------- */
  function build() {
    var cc = document.querySelector('#calc-mental .calc-content'); if (!cc || $('mc27')) return;
    var d = document.createElement('div'); d.id = 'mc27';
    var anchor = $('mental-checkins') || cc.firstChild; cc.insertBefore(d, anchor);
    var lab = anchor && anchor.querySelector && anchor.querySelector('label'); if (lab) { lab.style.display = 'flex'; cc.insertBefore(lab, anchor.nextSibling); }
  }
  function start() {
    if (typeof window.initMental !== 'function' || window.initMental.__mc) { return setTimeout(start, 600); }
    var o = window.initMental;
    window.initMental = function () { var r = o.apply(this, arguments); try { build(); V.v = 'home'; ST.loaded = false; render(); load(); } catch (e) { console.error(e); } return r; };
    window.initMental.__mc = 1;
  }
  start();
})();
