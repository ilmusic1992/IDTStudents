/* IDT — יומן בקטסט (שלב 1: בית, אסטרטגיות, הגדרות) — נטען משורה אחת ב-index.html */
(function () {
  'use strict';
  if (window.__btLoaded) return; window.__btLoaded = true;

  var VERSION = 'bt-4';
  var BT = { list: [], sid: null, view: 'home', loaded: false, err: '' };
  var SW = ['TradingView', 'ATAS', 'Tradezella', 'אחר'];
  var RL = [
    ['w', 'לכתוב מראש כללי כניסה, סטופ, יעד וגודל פוזיציה, לפני שפותחים גרף', 'MQL5'],
    ['f', 'להסתיר נרות עתידיים: מתקדמים נר-נר ב-Bar Replay ולא מציצים קדימה', 'MQL5'],
    ['h', 'לבדוק רק בשעות שבהן אפשר באמת לסחור (חלון הזמן שהגדרת)', 'Indeed'],
    ['a', 'לתעד כל סטאפ שעומד בכללים, גם הפסדים, ולא לבחור רק את היפים (Cherry-picking)', 'MQL5'],
    ['n', 'מינימום 100 עסקאות לשלב: 30–50 הוא הרף התחתון, ומתחת ל-100 התוצאה לא אמינה', 'Tradeciety'],
    ['m', 'לא לשנות כללים באמצע 100. שינוי = גרסה חדשה והתחלה של ספירה', 'IDT'],
    ['c', 'לכלול עלויות: עמלה וסליפג\', בעיקר כשהיעד קרוב', 'TradeZella'],
    ['r', 'לתעד כל עסקה ב-R לפי סיכון קבוע (1R), לא בדולרים', 'IDT'],
    ['s', 'אחוז הצלחה מעל 70%? חשד: בדוק שלא הצצת קדימה או בחרת רק מנצחות', 'TradeZella'],
    ['o', 'לשמור חלק מהתקופה (למשל החודשים האחרונים) לבדיקה אחת בסוף, בלי לגעת בה קודם', 'TradeZella']
  ];
  var TPL = {
    blank: { name: '', checklist: [] },
    sb: { name: 'Silver Bullet קלאסי', checklist: ['לקיחת נזילות', 'FVG חדש', 'ריטסט'] },
    it: { name: 'המודל של איתמר', checklist: ['CISD', 'הפרת OB', 'Unicorn'] }
  };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(id) { return document.getElementById(id); }
  function strat() { return BT.list.concat(BT.other || []).find(function (s) { return s.id === BT.sid; }); }

  /* ---------- CSS ---------- */
  var css = document.createElement('style');
  css.textContent = [
    '#calc-backtest{background:#fff}',
    '.bt-head{display:flex;align-items:center;gap:10px;padding:14px 16px 6px}',
    '.bt-back{background:none;border:0;font-size:28px;color:#6b7280;cursor:pointer;padding:0 6px;font-family:inherit}',
    '.bt-logo{font-size:28px;font-weight:800;color:var(--green)}',
    '.bt-hi{font-size:20px;color:var(--black)}',
    '.bt-c{padding:6px 16px 110px;overflow-y:auto}',
    '.bt-hero{width:100%;display:block;border-radius:20px;margin:8px 0 16px}',
    '.bt-herofb{background:#0f6b2a;color:#fff;border-radius:20px;padding:34px 22px;margin:8px 0 16px;font-size:32px;font-weight:800}',
    '.bt-card{background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:14px;box-shadow:var(--shadow);margin-bottom:12px}',
    '.bt-cont{background:#f0fdf4;border-color:#dcfce7;box-shadow:none;cursor:pointer}',
    '.bt-bar{height:10px;background:#dcfce7;border-radius:9px;overflow:hidden;margin-top:8px}.bt-bar i{display:block;height:100%;background:var(--green)}',
    '.bt-btn{display:block;width:100%;padding:13px;border-radius:8px;border:0;background:var(--green);color:#fff;font:700 15px Heebo,sans-serif;cursor:pointer;margin-top:10px}',
    '.bt-btn.l{background:#fff;color:var(--green);border:1.5px solid var(--green)}',
    '.bt-h2{font-size:24px;font-weight:800;margin:22px 0 12px}',
    '.bt-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}',
    '.bt-step{background:#fff;border:1px solid #e5e7eb;border-radius:14px;padding:14px;min-height:100px;position:relative}',
    '.bt-step i{position:absolute;top:10px;inset-inline-start:10px;width:34px;height:34px;border-radius:50%;background:#dcfce7;color:#15803d;font-style:normal;font-weight:800;display:flex;align-items:center;justify-content:center}',
    '.bt-step b{display:block;margin-top:32px;font-size:18px;line-height:1.2;font-weight:800}',
    '.bt-in{width:100%;padding:11px;border:1px solid #e5e7eb;border-radius:8px;font:15px Heebo,sans-serif;margin-top:6px;background:#fff}',
    '.bt-lbl{font-size:12px;font-weight:700;color:#374151;display:block;margin-top:10px}',
    '.bt-sec{display:flex;align-items:center;gap:10px;margin:22px 0 10px}.bt-sec i{width:30px;height:30px;border-radius:50%;background:#dcfce7;color:#15803d;font-style:normal;font-weight:800;display:flex;align-items:center;justify-content:center}.bt-sec h3{margin:0;font-size:20px;font-weight:800}',
    '.bt-sw{display:grid;grid-template-columns:1fr 1fr;gap:8px}.bt-sw div{padding:13px;text-align:center;border-radius:10px;font-weight:700;cursor:pointer;border:1.5px solid #e5e7eb;color:#374151}.bt-sw div.on{border-color:var(--green);background:#f0fdf4;color:#15803d}',
    '.bt-rule{display:flex;gap:10px;padding:10px 0;border-top:1px solid #f3f4f6;cursor:pointer;line-height:1.45}',
    '.bt-ck{flex:none;width:24px;height:24px;border-radius:7px;border:1.5px solid #d1d5db;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:800}.bt-rule.on .bt-ck{background:var(--green);border-color:var(--green)}',
    '.bt-chip{background:#f0fdf4;color:#15803d;padding:3px 10px;border-radius:99px;font-weight:700;font-size:12px}',
    '.bt-hint{color:#6b7280;font-size:12px;margin-top:8px;line-height:1.5}.bt-hint a{color:var(--green)}',
    '.bt-row{display:flex;gap:8px}.bt-row>*{flex:1}',
    '.bt-nav{position:fixed;bottom:0;left:50%;transform:translateX(-50%);width:100%;max-width:430px;background:#fff;border-top:1px solid #f3f4f6;display:flex;z-index:210;padding:6px 0 8px}',
    '.bt-nav div{flex:1;text-align:center;font-size:11px;color:#6b7280;cursor:pointer;padding:4px 0}.bt-nav svg{display:block;margin:0 auto 2px;width:24px;height:24px;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.bt-nav div.on{color:var(--green);font-weight:800}',
    '.bt-saved{position:fixed;top:12px;left:50%;transform:translateX(-50%);background:#15803d;color:#fff;padding:6px 14px;border-radius:99px;font-size:12px;font-weight:700;z-index:300;opacity:0;transition:opacity .2s;pointer-events:none}.bt-saved.on{opacity:1}',
    '.bt-num{display:block;text-align:right;direction:ltr;unicode-bidi:isolate;font-weight:800}.bt-in[type=number],.bt-in[type=time]{text-align:right;direction:ltr}.bt-pill{display:inline-block;background:#fef3c7;color:#92400e;border-radius:99px;padding:2px 10px;font-size:11px;font-weight:700}'
  ].join('');
  document.head.appendChild(css);

  /* ---------- מסך ---------- */
  var scr = document.createElement('div');
  scr.className = 'calc-screen'; scr.id = 'calc-backtest';
  scr.innerHTML = '<div class="bt-head"><button class="bt-back" onclick="hideCalc()">‹</button><span class="bt-logo">IDT</span><span class="bt-hi" id="bt-hi"></span></div><div class="bt-c" id="bt-c"></div><div class="bt-nav" id="bt-nav"></div><div class="bt-saved" id="bt-saved">נשמר ✓</div>';
  document.body.appendChild(scr);

  var _hide = window.hideCalc;
  window.hideCalc = function () { scr.classList.remove('active'); _hide(); };

  var IC = {
    home: '<svg viewBox="0 0 24 24"><path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
    list: '<svg viewBox="0 0 24 24"><path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/></svg>',
    journal: '<svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6"/></svg>',
    data: '<svg viewBox="0 0 24 24"><path d="M6 20V12M12 20V5M18 20v-9"/></svg>'
  };

  function nav() {
    var on = BT.view === 'settings' || BT.view === 'new' || BT.view === 'mentor' ? 'list' : BT.view;
    $('bt-nav').innerHTML = [['home', 'בית'], ['list', 'אסטרטגיות'], ['journal', 'יומן'], ['data', 'נתונים']].map(function (x) {
      return '<div class="' + (on === x[0] ? 'on' : '') + '" onclick="btx.go(\'' + x[0] + '\')">' + IC[x[0]] + x[1] + '</div>';
    }).join('');
  }

  function render() {
    var n = (window.currentUser && (currentUser.displayName || currentUser.name || '')) || '';
    $('bt-hi').textContent = 'היי, ' + (n.split(' ')[0] || 'איתמר');
    var h;
    if (BT.err) h = '<div class="bt-card" style="color:#dc2626">' + esc(BT.err) + '</div>';
    else if (!BT.loaded) h = '<div class="bt-card">טוען...</div>';
    else h = ({ home: vHome, list: vList, settings: vSettings, new: vNew, journal: vJournal, data: vData, mentor: vMentor })[BT.view]();
    $('bt-c').innerHTML = h; nav();
    scr.scrollTop = 0; $('bt-c').scrollTop = 0;
  }

  function vHome() {
    var last = BT.list[0];
    var hero = '<img class="bt-hero" src="backtest-hero.jpg?' + VERSION + '" onerror="this.outerHTML=\'<div class=&quot;bt-herofb&quot;>כוח נבנה בחזרות</div>\'">';
    var cont = last ? '<div class="bt-card bt-cont" onclick="btx.open(\'' + last.id + '\',\'journal\')"><div style="display:flex;justify-content:space-between;align-items:center"><div><div style="font-weight:800;font-size:18px">ממשיכים מאיפה שעצרת</div><div style="color:#6b7280;margin-top:2px">' + esc(last.name) + ' · עסקאות שתועדו</div></div><span style="font-size:26px;color:#6b7280">‹</span></div><div class="bt-num" style="margin-top:12px">' + (last.tradeCount || 0) + ' / 100</div><div class="bt-bar"><i style="width:' + Math.min(100, last.tradeCount || 0) + '%"></i></div></div>' : '';
    var st = ['מגדירים אסטרטגיה', 'מתעדים 100 עסקאות', 'קוראים את המספרים', 'משפרים את השיטה'];
    return hero + cont + '<button class="bt-btn" onclick="btx.newS()">+ אסטרטגיה חדשה</button><button class="bt-btn l" onclick="btx.newS(\'sb\')">התחלה מתבנית IDT</button>' +
      '<div class="bt-h2">מהשיטה לנתונים</div><div class="bt-grid">' + st.map(function (s, i) { return '<div class="bt-step"><i>' + (i + 1) + '</i><b>' + s + '</b></div>'; }).join('') + '</div>';
  }

  function vList() {
    var h = '<div class="bt-h2" style="margin-top:12px">האסטרטגיות שלי</div>';
    if (!BT.list.length) h += '<div class="bt-card" style="color:#6b7280">עוד אין אסטרטגיות. פתח את הראשונה.</div>';
    BT.list.forEach(function (s) {
      h += '<div class="bt-card" style="cursor:pointer" onclick="btx.open(\'' + s.id + '\',\'journal\')"><div style="display:flex;justify-content:space-between"><b style="font-size:17px">' + esc(s.name) + '</b><span class="bt-chip">' + esc(s.asset || '') + '</span></div><div style="color:#6b7280;margin-top:4px">' + esc(s.software || '') + ' · ' + (s.checklist || []).length + ' רכיבי סטאפ</div><div class="bt-bar"><i style="width:' + Math.min(100, s.tradeCount || 0) + '%"></i></div><div class="bt-num" style="font-size:12px;color:#6b7280;font-weight:500;margin-top:4px">' + (s.tradeCount || 0) + ' / 100</div></div>';
    });
    return h + '<button class="bt-btn" onclick="btx.newS()">+ אסטרטגיה חדשה</button><button class="bt-btn l" onclick="btx.newS(\'sb\')">התחלה מתבנית IDT</button>' + (isAdmin ? '<button class="bt-btn l" style="margin-top:18px" onclick="btx.mentor()">👨‍🏫 אזור מנטור: תלמידים</button>' : '');
  }

  var newTpl = 'blank';
  function vNew() {
    var t = TPL[newTpl];
    var opts = [['blank', 'ריקה'], ['sb', 'Silver Bullet קלאסי'], ['it', 'המודל של איתמר']];
    return '<div class="bt-h2" style="margin-top:12px">אסטרטגיה חדשה</div><div class="bt-card"><label class="bt-lbl">תבנית</label><div class="bt-sw" style="grid-template-columns:1fr">' +
      opts.map(function (o) { return '<div class="' + (newTpl === o[0] ? 'on' : '') + '" onclick="btx.tpl(\'' + o[0] + '\')">' + (newTpl === o[0] ? '✓ ' : '') + o[1] + '</div>'; }).join('') + '</div>' +
      '<label class="bt-lbl">שם האסטרטגיה</label><input class="bt-in" id="bt-n-name" value="' + esc(t.name) + '" placeholder="למשל: Silver Bullet"><label class="bt-lbl">נכס</label><input class="bt-in" id="bt-n-asset" value="NQ">' +
      (t.checklist.length ? '<div class="bt-hint">רכיבי סטאפ מהתבנית: ' + t.checklist.map(esc).join(' · ') + ' (אפשר לערוך אחר כך)</div>' : '') +
      '<button class="bt-btn" onclick="btx.create()">צור אסטרטגיה</button></div>';
  }

  function sec(n, t) { return '<div class="bt-sec"><i>' + n + '</i><h3>' + t + '</h3></div>'; }
  function vSettings() {
    var s = strat(); if (!s) { BT.view = 'list'; return vList(); }
    var rules = s.rules || {}, win = s.timeWindow || { start: '10:00', end: '11:00' };
    var done = RL.filter(function (r) { return rules[r[0]] !== false; }).length;
    var h = sec(1, 'בחירת אסטרטגיה') + '<div class="bt-card"><select class="bt-in" style="margin-top:0" onchange="btx.open(this.value,\'settings\')">' + BT.list.map(function (x) { return '<option value="' + x.id + '"' + (x.id === s.id ? ' selected' : '') + '>' + esc(x.name) + '</option>'; }).join('') + '</select>' +
      '<div class="bt-row"><input class="bt-in" value="' + esc(s.name) + '" onchange="btx.set(\'name\',this.value)"><input class="bt-in" style="max-width:96px;text-align:center" value="' + esc(s.asset || '') + '" onchange="btx.set(\'asset\',this.value)"></div><button class="bt-btn l" onclick="btx.newS()">+ אסטרטגיה חדשה</button></div>';
    h += sec(2, 'באיזו תוכנה עושים את הבקטסט?') + '<div class="bt-card"><div class="bt-sw">' + SW.map(function (x) { return '<div class="' + (s.software === x ? 'on' : '') + '" onclick="btx.set(\'software\',\'' + x + '\',1)">' + (s.software === x ? '✓ ' : '') + x + '</div>'; }).join('') + '</div>' +
      (s.software === 'אחר' ? '<input class="bt-in" placeholder="איזו תוכנה?" value="' + esc(s.softwareOther || '') + '" onchange="btx.set(\'softwareOther\',this.value)">' : '') +
      (s.software === 'TradingView' ? '<div class="bt-hint">ב-TradingView משתמשים ב-Bar Replay (Shift+→ לנר הבא). הוא לא עובד על גרפים מסוג Renko, Range, Kagi ודומיהם, ובחשבון חינמי העומק התוך-יומי מוגבל. <a target="_blank" href="https://www.tradingview.com/support/solutions/43000712747-bar-replay-how-and-why-to-test-a-strategy-in-the-past/">מקור</a></div>' : '') + '</div>';
    h += sec(3, 'חוקי הבקטסט') + '<div class="bt-card"><div class="bt-row"><div><label class="bt-lbl" style="margin-top:0">חלון מסחר – התחלה</label><input class="bt-in" type="time" value="' + esc(win.start) + '" onchange="btx.win(0,this.value)"></div><div><label class="bt-lbl" style="margin-top:0">סיום</label><input class="bt-in" type="time" value="' + esc(win.end) + '" onchange="btx.win(1,this.value)"></div></div>' +
      '<div class="bt-row"><div><label class="bt-lbl">אזור זמן</label><select class="bt-in" onchange="btx.set(\'tz\',this.value)"><option value="ET"' + (s.tz !== 'IL' ? ' selected' : '') + '>ניו יורק (ET)</option><option value="IL"' + (s.tz === 'IL' ? ' selected' : '') + '>ישראל</option></select></div><div><label class="bt-lbl">עסקאות לשלב</label><input class="bt-in" type="number" value="' + (s.minTrades || 100) + '" onchange="btx.set(\'minTrades\',+this.value)"></div></div>' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin:18px 0 6px"><b>צ\'קליסט חוקים מומלץ</b><span class="bt-chip">' + done + ' / ' + RL.length + '</span></div><div class="bt-bar" style="margin:0 0 6px"><i style="width:' + (done / RL.length * 100) + '%"></i></div>' +
      RL.map(function (r) { var on = rules[r[0]] !== false; return '<div class="bt-rule ' + (on ? 'on' : '') + '" onclick="btx.rule(\'' + r[0] + '\')"><span class="bt-ck">' + (on ? '✓' : '') + '</span><span>' + r[1] + ' <small style="color:#9ca3af">· ' + r[2] + '</small></span></div>'; }).join('') +
      '<div class="bt-hint">הרשימה נבנתה ממקורות חינוך למסחר (<a target="_blank" href="https://www.mql5.com/en/blogs/post/773693">MQL5</a>, <a target="_blank" href="https://tradeciety.com/the-ultimate-guide-to-backtesting">Tradeciety</a>, <a target="_blank" href="https://www.tradezella.com/blog/backtesting-trading-strategies">TradeZella</a>). המספרים הם כללי אצבע ולא תקן.</div></div>';
    h += sec(4, 'רכיבי הסטאפ (צ\'קליסט העסקה)') + '<div class="bt-card"><div class="bt-hint" style="margin:0 0 6px">כל רכיב יהפוך לעמודת כן/לא ביומן ולפילוח בדשבורד.</div>' +
      (s.checklist || []).map(function (c, i) { return '<div class="bt-row" style="align-items:center"><input class="bt-in" value="' + esc(c.name) + '" onchange="btx.comp(' + i + ',this.value)"><button class="bt-back" style="flex:none;width:36px;font-size:20px" onclick="btx.delComp(' + i + ')">✕</button></div>'; }).join('') +
      '<button class="bt-btn l" onclick="btx.addComp()">+ רכיב</button></div>';
    h += '<button class="bt-btn" style="margin-bottom:90px" onclick="btx.open(\'' + s.id + '\',\'journal\')">▶ התחל בקטסט</button>';
    return h;
  }

  function vSoon() {
    return '<div class="bt-h2" style="margin-top:12px">' + (BT.view === 'journal' ? 'יומן עסקאות' : 'נתונים') + '</div><div class="bt-card"><span class="bt-pill">בבנייה</span><div style="margin-top:10px;line-height:1.6">' + (BT.view === 'journal' ? 'טבלת העסקאות עם חישובי R אוטומטיים תיבנה בשלב הבא.' : 'הדשבורד והפילוחים ייבנו אחרי היומן.') + '</div></div>';
  }

  /* ---------- נתונים ---------- */
  function toast() { var t = $('bt-saved'); t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(function () { t.classList.remove('on'); }, 1100); }
  function persist(s, patch) {
    Object.assign(s, patch);
    return db.collection('strategies').doc(s.id).set(patch, { merge: true }).then(toast).catch(function (e) { alert('השמירה נכשלה: ' + e.message); });
  }
  function load() {
    BT.loaded = false; BT.err = ''; render();
    db.collection('strategies').where('ownerId', '==', currentUser.uid).get().then(function (snap) {
      BT.list = snap.docs.map(function (d) { var x = d.data(); x.id = d.id; return x; });
      BT.list.sort(function (a, b) { return ((b.createdAt && b.createdAt.seconds) || 0) - ((a.createdAt && a.createdAt.seconds) || 0); });
      BT.loaded = true; render();
    }).catch(function (e) { BT.err = 'לא ניתן לטעון: ' + e.message + ' (בדוק שחוקי Firestore פורסמו)'; BT.loaded = true; render(); });
  }

  window.btx = {
    go: function (v) { BT.view = v; if (v !== 'journal' && v !== 'data') BT.ro = false; render(); },
    open: function (id, view) { BT.sid = id; BT.view = view || 'settings'; render(); },
    newS: function (t) { newTpl = t || 'blank'; BT.view = 'new'; render(); },
    tpl: function (t) {
      var n = $('bt-n-name').value, a = $('bt-n-asset').value;
      var isTpl = !n || Object.keys(TPL).some(function (k) { return TPL[k].name === n; });
      newTpl = t; render();
      $('bt-n-name').value = isTpl ? TPL[t].name : n; $('bt-n-asset').value = a;
    },
    create: function () {
      var name = $('bt-n-name').value.trim(); if (!name) { alert('צריך שם לאסטרטגיה'); return; }
      var doc = {
        ownerId: currentUser.uid, name: name, asset: $('bt-n-asset').value.trim() || 'NQ', timeWindow: { start: '10:00', end: '11:00' }, tz: 'ET', minTrades: 100,
        software: 'TradingView', softwareOther: '', rules: {}, entryRules: '', tags: [], currentStage: 1, rulesVersion: 1, archived: false, tradeCount: 0,
        checklist: TPL[newTpl].checklist.map(function (n, i) { return { id: 'c' + Date.now() + i, name: n }; }), createdAt: firebase.firestore.FieldValue.serverTimestamp()
      };
      db.collection('strategies').add(doc).then(function (ref) { doc.id = ref.id; doc.createdAt = { seconds: Date.now() / 1000 }; BT.list.unshift(doc); BT.sid = ref.id; BT.view = 'settings'; render(); toast(); })
        .catch(function (e) { alert('יצירה נכשלה: ' + e.message); });
    },
    set: function (k, v, rerender) { var s = strat(), p = {}; p[k] = v; persist(s, p); if (rerender) render(); },
    win: function (i, v) { var s = strat(), w = Object.assign({ start: '10:00', end: '11:00' }, s.timeWindow); w[i ? 'end' : 'start'] = v; persist(s, { timeWindow: w }); },
    rule: function (id) { var s = strat(), r = Object.assign({}, s.rules); r[id] = r[id] === false; persist(s, { rules: r }); render(); },
    comp: function (i, v) { var s = strat(), c = s.checklist.map(function (x) { return { id: x.id, name: x.name }; }); c[i].name = v; persist(s, { checklist: c }); },
    addComp: function () { var s = strat(); if ((s.tradeCount || 0) > 0 && !confirm('לא משנים כללים באמצע 100. להמשיך? גרסת הכללים תעלה.')) return; persist(s, { rulesVersion: (s.rulesVersion || 1) + 1 }); var c = (s.checklist || []).concat([{ id: 'c' + Date.now(), name: 'רכיב חדש' }]); persist(s, { checklist: c }); render(); },
    delComp: function (i) { var s = strat(); if (!confirm('למחוק את הרכיב "' + s.checklist[i].name + '"?')) return; if ((s.tradeCount || 0) > 0) { if (!confirm('לא משנים כללים באמצע 100. בטוח? גרסת הכללים תעלה.')) return; persist(s, { rulesVersion: (s.rulesVersion || 1) + 1 }); } var c = s.checklist.slice(); c.splice(i, 1); persist(s, { checklist: c }); render(); }
  };

  /* ============ שלבים 2-4: יומן עסקאות, דשבורד, שלב 1, השוואה, מנטור, ייצוא ============ */
  var TR = {}, AN = {};
  var BIAS = ['שורי', 'דובי', 'דשדוש'], ERR = ['ללא', 'כניסה מוקדמת', 'הזזת סטופ', 'FOMO', 'יציאה מוקדמת', 'מחוץ לכללים', 'נקמה', 'חמדנות', 'פחד', 'ביטחון יתר', 'אחר'];
  var YN = ['כן', 'לא'];
  var extCss = document.createElement('style');
  extCss.textContent = [
    '.bt-tw{background:#fff;border:1px solid #e5e7eb;border-radius:12px;overflow:auto;max-height:62vh;box-shadow:var(--shadow);-webkit-overflow-scrolling:touch}',
    '.bt-t{border-collapse:separate;border-spacing:0;width:max-content;min-width:100%}',
    '.bt-t th{position:sticky;top:0;background:#f9fafb;border-bottom:1px solid #e5e7eb;border-inline-start:1px solid #e5e7eb;padding:8px 6px;font-size:11px;white-space:nowrap;z-index:3;font-weight:700}',
    '.bt-t td{border-bottom:1px solid #f3f4f6;border-inline-start:1px solid #f3f4f6;padding:0;height:36px}',
    '.bt-t .n{position:sticky;inset-inline-start:0;background:#f9fafb;z-index:4;text-align:center;min-width:34px;font-weight:700;color:#6b7280;font-size:12px}',
    '.bt-t td input,.bt-t td select{width:100%;min-width:64px;height:36px;border:0;background:transparent;padding:0 6px;font:13px Heebo,sans-serif;outline:0;text-align:center;color:#111827}',
    '.bt-t td input[type=text]{min-width:120px}',
    '.bt-t td input:focus,.bt-t td select:focus{outline:2px solid #16a34a;outline-offset:-2px;background:#f0fdf4}',
    '.bt-t td.a{background:#f3f4f6;text-align:center;padding:0 8px;white-space:nowrap;font-size:13px}',
    '.bt-pos{color:#16a34a;font-weight:800}.bt-neg{color:#dc2626;font-weight:800}',
    '.bt-t tr.ne td{opacity:.7}',
    '.bt-kp{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px}.bt-k{background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:12px;box-shadow:var(--shadow)}.bt-k small{color:#6b7280;display:block;font-size:12px}.bt-k b{font-size:24px;font-weight:800}',
    '@media(min-width:760px){.bt-kp{grid-template-columns:repeat(4,1fr)}}',
    '.bt-seg{width:100%;border-collapse:collapse}.bt-seg td,.bt-seg th{padding:7px 6px;text-align:center;font-size:13px;border-top:1px solid #f3f4f6}.bt-seg td:first-child{text-align:start}.bt-seg th{font-size:11px;color:#6b7280}',
    '.bt-tabs{display:flex;gap:4px;margin-bottom:12px;overflow-x:auto}.bt-tabs div{padding:9px 14px;border-radius:99px;font-weight:700;font-size:13px;cursor:pointer;white-space:nowrap;background:#f3f4f6;color:#374151}.bt-tabs div.on{background:var(--green);color:#fff}',
    '.bt-ov{position:fixed;inset:0;background:#0007;z-index:400;display:flex;align-items:flex-end;justify-content:center}.bt-sheet{background:#fff;width:100%;max-width:430px;border-radius:18px 18px 0 0;padding:18px;max-height:80vh;overflow:auto}',
    '.bt-cm{border-top:1px solid #f3f4f6;padding:8px 0;font-size:14px;line-height:1.5}.bt-cm small{color:#9ca3af;display:block}',
    '.bt-ro{background:#fef3c7;color:#92400e;border-radius:10px;padding:8px 12px;font-size:12px;font-weight:700;margin-bottom:10px}'
  ].join('');
  document.head.appendChild(extCss);

  function today() { return new Date().toISOString().slice(0, 10); }
  function num(x) { return x === '' || x == null || isNaN(+x) ? null : +x; }
  function f2(x) { return x == null ? '' : x.toFixed(2); }
  function ro() { return !!BT.ro; }
  function curS() { var s = strat(); if (!s && BT.list.length) { BT.sid = BT.list[0].id; s = BT.list[0]; } return s; }
  function allS() { return BT.ro ? (BT.other || []) : BT.list; }
  function picker(s) { return '<select class="bt-in" style="margin:0 0 10px" onchange="btx.pick(this.value)">' + allS().map(function (x) { return '<option value="' + x.id + '"' + (x.id === s.id ? ' selected' : '') + '>' + esc(x.name) + (BT.ro ? ' · ' + esc(x.ownerName || '') : '') + '</option>'; }).join('') + '</select>'; }
  function noStrat() { return '<div class="bt-card" style="margin-top:12px">צריך קודם אסטרטגיה.<button class="bt-btn" onclick="btx.newS()">+ אסטרטגיה חדשה</button></div>'; }
  function roBar() { return BT.ro ? '<div class="bt-ro">מצב מנטור: צפייה בלבד. אפשר להשאיר הערות על עסקאות (💬).</div>' : ''; }

  function loadTr(sid, what) {
    var store = what === 'an' ? AN : TR, coll = what === 'an' ? 'analyses' : 'trades';
    return db.collection('strategies').doc(sid).collection(coll).get().then(function (snap) {
      var a = snap.docs.map(function (d) { var x = d.data(); x.id = d.id; return x; });
      a.sort(function (p, q) { return (p.seq || 0) - (q.seq || 0); });
      store[sid] = a; return a;
    });
  }
  function need(sid, what) {
    var store = what === 'an' ? AN : TR;
    if (store[sid]) return true;
    if (!need.p) need.p = {};
    var key = what + sid;
    if (!need.p[key]) { need.p[key] = loadTr(sid, what).then(function () { delete need.p[key]; render(); }).catch(function (e) { delete need.p[key]; BT.err = 'טעינה נכשלה: ' + e.message; render(); }); }
    return false;
  }

  /* ---------- חישובים ---------- */
  function calc(s, t) {
    var e = num(t.entry), st = num(t.stop), tg = num(t.target), ex = num(t.exit), o = {};
    o.has = e != null && st != null && e !== st;
    o.plan = o.has && tg != null ? (tg - e) / (e - st) : null;
    o.R = o.has && ex != null ? (ex - e) / (e - st) : null;
    var mt = num(t.maxT), ms = num(t.minStop);
    o.maxR = o.has && mt != null ? Math.max(0, (mt - e) / (e - st)) : null;
    o.util = o.maxR > 0.05 && o.R != null ? Math.max(0, Math.min(1, o.R / o.maxR)) : null;
    o.unn = o.has && ms != null ? Math.max(0, Math.min(1, 1 - ((e - ms) / (e - st)))) : null;
    o.res = o.R == null ? '' : (Math.abs(o.R) < 0.1 ? 'BE' : o.R > 0 ? 'רווח' : 'הפסד');
    o.wb = t.bias === 'דשדוש' ? 'ללא ביאס' : ((t.dir === 'לונג' && t.bias === 'שורי') || (t.dir === 'שורט' && t.bias === 'דובי') ? 'עם' : 'נגד');
    var w = s.timeWindow || { start: '10:00', end: '11:00' };
    o.win = t.time && t.time >= w.start && t.time <= w.end ? 'כן' : 'לא';
    return o;
  }
  function stats(rows, s) {
    var tt = rows.map(function (t) { return calc(s, t).R; }).filter(function (r) { return r != null; });
    var wins = tt.filter(function (r) { return r >= 0.1; }).length, sum = tt.reduce(function (a, b) { return a + b; }, 0);
    var pos = tt.filter(function (r) { return r > 0; }).reduce(function (a, b) { return a + b; }, 0), neg = Math.abs(tt.filter(function (r) { return r < 0; }).reduce(function (a, b) { return a + b; }, 0));
    var cum = 0, pk = 0, dd = 0, ls = 0, ml = 0;
    tt.forEach(function (r) { cum += r; pk = Math.max(pk, cum); dd = Math.max(dd, pk - cum); if (r < 0) { ls++; ml = Math.max(ml, ls); } else ls = 0; });
    return { n: rows.length, tr: tt.length, wr: tt.length ? wins / tt.length : 0, avg: tt.length ? sum / tt.length : 0, sum: sum, pf: neg ? pos / neg : (pos ? 99 : 0), dd: dd, ml: ml, rules: rows.length ? rows.filter(function (t) { return t.ok === 'כן'; }).length / rows.length : 0, Rs: tt };
  }
  function seg(rows, s, fn) {
    var m = {};
    rows.forEach(function (t) { var c = calc(s, t); if (c.R == null) return; var k = fn(t, c); (m[k] = m[k] || []).push(c.R); });
    return Object.keys(m).sort().map(function (k) { var a = m[k], w = a.filter(function (r) { return r >= 0.1; }).length; return [k, a.length, Math.round(w / a.length * 100) + '%', (a.reduce(function (x, y) { return x + y; }, 0) / a.length).toFixed(2)]; });
  }
  function segTbl(title, data) {
    return '<div class="bt-card"><b>' + title + '</b><table class="bt-seg"><tr><th></th><th>עסקאות</th><th>הצלחה</th><th>R ממוצע</th></tr>' +
      (data.length ? data.map(function (r) { return '<tr><td>' + esc(r[0]) + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td><td class="' + (+r[3] >= 0 ? 'bt-pos' : 'bt-neg') + '">' + r[3] + '</td></tr>'; }).join('') : '<tr><td colspan="4" style="color:#9ca3af">אין עדיין נתונים</td></tr>') + '</table></div>';
  }

  /* ---------- יומן עסקאות ---------- */
  function cols(s) {
    var c = [
      { k: 'date', t: 'date', h: 'תאריך' }, { k: 'time', t: 'time', h: 'שעה' }, { k: 'stage', t: 'sel', o: [2, 3, 4, 5], h: 'שלב' }, { k: 'q', t: 'sel', o: ['Q1', 'Q2', 'Q3', 'Q4'], h: 'רבע' },
      { k: 'bias', t: 'sel', o: BIAS, h: 'ביאס' }, { k: 'dir', t: 'sel', o: ['לונג', 'שורט'], h: 'כיוון' }, { a: 'wb', h: 'עם/נגד' },
      { k: 'liq', t: 'sel', o: YN, h: 'נזילות מסומנת' }, { a: 'win', h: 'בתוך חלון' }
    ];
    (s.checklist || []).forEach(function (x) { c.push({ c: x.id, t: 'sel', o: YN, h: x.name }); });
    c.push({ k: 'entry', t: 'num', h: 'כניסה' }, { k: 'stop', t: 'num', h: 'סטופ' }, { k: 'target', t: 'num', h: 'יעד' }, { k: 'exit', t: 'num', h: 'יציאה' },
      { a: 'plan', h: 'R מתוכנן' }, { a: 'R', h: 'תוצאה R' }, { a: 'res', h: 'תוצאה' },
      { k: 'maxT', t: 'num', h: 'יעד מקס׳ (מחיר)' }, { a: 'maxR', h: 'יעד מקס׳ R' }, { k: 'minStop', t: 'num', h: 'סטופ מינימלי (מחיר)' }, { k: 'stype', t: 'text', h: 'סוג סטופ' }, { k: 'img', t: 'text', h: 'קישור לתמונה' },
      { k: 'ok', t: 'sel', o: YN, h: 'עמד בכללים' }, { k: 'err', t: 'sel', o: ERR, h: 'טעות/רגש' }, { k: 'note', t: 'text', h: 'הערה' });
    return c;
  }
  function cell(c, t, i) {
    var dis = ro() ? ' disabled' : '', v = c.c ? (t.chk && t.chk[c.c] === true ? 'כן' : 'לא') : t[c.k];
    var at = ' data-i="' + i + '" ' + (c.c ? 'data-c="' + c.c + '"' : 'data-k="' + c.k + '"') + ' onchange="btx.ed(this)"' + dis;
    if (c.t === 'sel') return '<td><select' + at + '>' + c.o.map(function (o) { return '<option' + (String(o) === String(v) ? ' selected' : '') + '>' + o + '</option>'; }).join('') + '</select></td>';
    return '<td><input type="' + (c.t === 'num' ? 'number' : c.t) + '"' + (c.t === 'num' ? ' step="any" inputmode="decimal"' : '') + ' value="' + esc(v == null ? '' : v) + '"' + at + '></td>';
  }
  function rowHtml(s, cs, t, i) {
    var cc = calc(s, t);
    return '<tr id="bt-r' + i + '" class="' + (cc.has ? '' : 'ne') + '"><td class="n">' + (i + 1) + '</td>' + cs.map(function (c) { return c.a ? '<td class="a" id="bt-a' + i + c.a + '"></td>' : cell(c, t, i); }).join('') +
      '<td class="a" style="cursor:pointer" onclick="btx.cmt(' + i + ')">💬</td>' + (ro() ? '' : '<td class="a" style="cursor:pointer;color:#dc2626" onclick="btx.del(' + i + ')">✕</td>') + '</tr>';
  }
  function paintAuto(i) {
    var s = curS(), t = TR[s.id][i], c = calc(s, t), g = function (k) { return document.getElementById('bt-a' + i + k); };
    if (!g('wb')) return;
    g('wb').textContent = c.wb; g('win').textContent = c.win; g('plan').textContent = f2(c.plan); if (g('maxR')) g('maxR').textContent = f2(c.maxR);
    var R = g('R'); R.textContent = c.R == null ? '' : (c.R > 0 ? '+' : '') + f2(c.R); R.className = 'a ' + (c.R == null ? '' : c.R > 0 ? 'bt-pos' : c.R < 0 ? 'bt-neg' : ''); g('res').textContent = c.res;
    document.getElementById('bt-r' + i).className = c.has ? '' : 'ne';
  }
  function paintAll() { var s = curS(); (TR[s.id] || []).forEach(function (_, i) { paintAuto(i); }); }

  function vJournal() {
    var s = curS(); if (!s) return noStrat();
    if (!need(s.id, 'tr')) return '<div class="bt-card" style="margin-top:12px">טוען עסקאות...</div>';
    var rows = TR[s.id], cs = cols(s);
    var h = '<div style="margin-top:10px"></div>' + roBar() + picker(s) +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><b>' + rows.length + ' / ' + (s.minTrades || 100) + ' עסקאות</b><span class="bt-chip">גרסת כללים ' + (s.rulesVersion || 1) + '</span></div>' +
      (ro() ? '' : '<div class="bt-row" style="margin-bottom:8px"><button class="bt-btn" style="margin:0" onclick="btx.addRow()">+ שורה חדשה</button><button class="bt-btn l" style="margin:0" onclick="btx.quick()">⚡ טופס מהיר</button></div><div id="bt-q"></div>') +
      '<div class="bt-tw" id="bt-tw"><table class="bt-t" id="bt-tb"><thead><tr><th class="n">#</th>' + cs.map(function (c) { return '<th>' + esc(c.h) + '</th>'; }).join('') + '<th>💬</th>' + (ro() ? '' : '<th></th>') + '</tr></thead><tbody>' +
      rows.map(function (t, i) { return rowHtml(s, cs, t, i); }).join('') + '</tbody></table></div>' +
      '<div class="bt-hint">עמודות באפור מחושבות אוטומטית. Enter עובר שורה למטה (בשורה האחרונה פותח שורה חדשה). אפשר להדביק כמה תאים מאקסל. שורה בלי מחיר כניסה נספרת ב-100 אבל לא בהצלחה וב-R.</div>' +
      '<button class="bt-btn l" onclick="btx.csv()">⬇ ייצוא CSV (נפתח באקסל)</button>';
    setTimeout(function () { var tb = document.getElementById('bt-tb'); if (!tb) return; paintAll(); tb.addEventListener('keydown', kd); tb.addEventListener('paste', pst); }, 0);
    return h;
  }
  function kd(e) {
    var el = e.target; if (!el.dataset || el.dataset.i == null || e.key !== 'Enter') return;
    e.preventDefault(); var tr = el.closest('tr'), idx = [].indexOf.call(tr.children, el.closest('td')), nx = tr.nextElementSibling;
    if (!nx) { if (!ro()) btx.addRow(); return; }
    var c = nx.children[idx].querySelector('input,select'); if (c) c.focus();
  }
  function newTrade(s) {
    var L = TR[s.id], p = L[L.length - 1] || {}, ck = {};
    (s.checklist || []).forEach(function (c) { ck[c.id] = true; });
    return { date: p.date || today(), time: '', stage: p.stage || Math.max(2, s.currentStage || 2), q: p.q || 'Q1', bias: 'שורי', dir: 'לונג', liq: 'כן', chk: ck, entry: '', stop: '', target: '', exit: '', ok: 'כן', err: 'ללא', note: '', rulesVersion: s.rulesVersion || 1, seq: L.length + 1, createdAt: firebase.firestore.FieldValue.serverTimestamp() };
  }
  function addTrade(s, over) {
    var t = Object.assign(newTrade(s), over || {});
    return db.collection('strategies').doc(s.id).collection('trades').add(t).then(function (ref) { t.id = ref.id; TR[s.id].push(t); return t; });
  }
  function syncCount(s) { s.tradeCount = TR[s.id].length; db.collection('strategies').doc(s.id).set({ tradeCount: s.tradeCount }, { merge: true }); }
  function trDoc(s, t) { return db.collection('strategies').doc(s.id).collection('trades').doc(t.id); }

  /* ---------- שלב 1: ניתוחים ---------- */
  var ACOL = [{ k: 'date', t: 'date', h: 'תאריך' }, { k: 'q', t: 'sel', o: ['Q1', 'Q2', 'Q3', 'Q4'], h: 'רבע' }, { k: 'bias', t: 'sel', o: BIAS, h: 'ביאס' }, { k: 'reason', t: 'text', h: 'סיבה' }, { k: 'liquidity', t: 'text', h: 'נזילות' }, { k: 'target', t: 'text', h: 'יעד' }, { k: 'actualDirection', t: 'sel', o: BIAS, h: 'כיוון בפועל' }, { k: 'reachedTarget', t: 'sel', o: YN, h: 'הגיע ליעד' }, { k: 'note', t: 'text', h: 'הערה' }];
  function vStage1Body(s) {
    if (!need(s.id, 'an')) return '<div class="bt-card">טוען ניתוחים...</div>';
    var L = AN[s.id], ok = L.filter(function (a) { return a.bias === a.actualDirection; }).length, hit = L.filter(function (a) { return a.reachedTarget === 'כן'; }).length;
    return '<div class="bt-kp"><div class="bt-k"><small>ניתוחים</small><b>' + L.length + ' / 100</b></div><div class="bt-k"><small>ביאס נכון</small><b>' + (L.length ? Math.round(ok / L.length * 100) : 0) + '%</b></div><div class="bt-k"><small>הגעה ליעד</small><b>' + (L.length ? Math.round(hit / L.length * 100) : 0) + '%</b></div></div>' +
      (ro() ? '' : '<button class="bt-btn" style="margin:0 0 8px" onclick="btx.addAn()">+ ניתוח חדש</button>') +
      '<div class="bt-tw"><table class="bt-t"><thead><tr><th class="n">#</th>' + ACOL.map(function (c) { return '<th>' + c.h + '</th>'; }).join('') + '<th>ביאס נכון?</th>' + (ro() ? '' : '<th></th>') + '</tr></thead><tbody>' +
      L.map(function (a, i) {
        return '<tr><td class="n">' + (i + 1) + '</td>' + ACOL.map(function (c) {
          var dis = ro() ? ' disabled' : '', at = ' data-i="' + i + '" data-k="' + c.k + '" onchange="btx.edAn(this)"' + dis;
          if (c.t === 'sel') return '<td><select' + at + '>' + c.o.map(function (o) { return '<option' + (o === a[c.k] ? ' selected' : '') + '>' + o + '</option>'; }).join('') + '</select></td>';
          return '<td><input type="' + c.t + '" value="' + esc(a[c.k] || '') + '"' + at + '></td>';
        }).join('') + '<td class="a ' + (a.bias === a.actualDirection ? 'bt-pos' : 'bt-neg') + '">' + (a.bias === a.actualDirection ? '✓' : '✗') + '</td>' + (ro() ? '' : '<td class="a" style="cursor:pointer;color:#dc2626" onclick="btx.delAn(' + i + ')">✕</td>') + '</tr>';
      }).join('') + '</tbody></table></div><div class="bt-hint">בשלב הזה אין עסקאות, רק ניתוח בקריאה ובדיקה אם צדקת.</div>';
  }

  /* ---------- דשבורד ---------- */
  function vDash(s) {
    if (!need(s.id, 'tr')) return '<div class="bt-card">טוען...</div>';
    var all = TR[s.id], F = BT.stage || 'all', rows = F === 'all' ? all : all.filter(function (t) { return String(t.stage) === String(F); }), st = stats(rows, s);
    var h = '<div class="bt-row" style="margin-bottom:10px;align-items:center"><select class="bt-in" style="margin:0" onchange="btx.stage(this.value)">' + ['all', 2, 3, 4, 5].map(function (x) { return '<option value="' + x + '"' + (String(x) === String(F) ? ' selected' : '') + '>' + (x === 'all' ? 'כל השלבים' : 'שלב ' + x) + '</option>'; }).join('') + '</select></div>';
    var need100 = s.minTrades || 100;
    if (F !== 'all' && st.n >= need100) h += '<div class="bt-card bt-cont" style="cursor:default"><b>🎉 שלב ' + F + ' הושלם: ' + st.n + ' רשומות</b><div style="margin-top:6px;line-height:1.5">הסיכום למטה נשמר ואפשר לחזור אליו. ' + (ro() ? '' : 'אפשר לעבור לשלב הבא.') + '</div>' + (ro() || (s.currentStage || 1) > +F ? '' : '<button class="bt-btn" onclick="btx.nextStage(' + (+F + 1) + ')">עבור לשלב ' + (+F + 1) + '</button>') + '</div>';
    h += '<div class="bt-kp">' + [['התקדמות', st.n + ' / ' + need100], ['עסקאות', st.tr], ['אחוז הצלחה', Math.round(st.wr * 100) + '%'], ['R ממוצע', st.avg.toFixed(2)], ['סה"כ R', st.sum.toFixed(1)], ['Profit Factor', st.pf >= 99 ? '∞' : st.pf.toFixed(2)], ['ירידה מקס׳', st.dd.toFixed(1) + ' R'], ['רצף הפסדים', st.ml], ['עמידה בכללים', Math.round(st.rules * 100) + '%']].map(function (k) { return '<div class="bt-k"><small>' + k[0] + '</small><b>' + k[1] + '</b></div>'; }).join('') + '</div>';
    var cum = 0, pts = st.Rs.map(function (r) { cum += r; return cum; }), W = 400, H = 150, mx = Math.max.apply(null, pts.concat([1])), mn = Math.min.apply(null, pts.concat([0]));
    var X = function (i) { return 8 + i * (W - 16) / Math.max(1, pts.length - 1); }, Y = function (v) { return H - 10 - (v - mn) / (mx - mn || 1) * (H - 20); };
    h += '<div class="bt-card"><b>עקומת R מצטברת</b><svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%"><line x1="8" x2="' + (W - 8) + '" y1="' + Y(0) + '" y2="' + Y(0) + '" stroke="#d1d5db" stroke-dasharray="4"/>' + (pts.length ? '<polyline fill="none" stroke="#16a34a" stroke-width="2.5" points="' + pts.map(function (v, i) { return X(i) + ',' + Y(v); }).join(' ') + '"/>' : '') + '</svg></div>';
    var bins = {}; st.Rs.forEach(function (r) { var b = Math.max(-2, Math.min(4, Math.round(r))); bins[b] = (bins[b] || 0) + 1; });
    var bm = Math.max.apply(null, Object.keys(bins).map(function (k) { return bins[k]; }).concat([1]));
    h += '<div class="bt-card"><b>התפלגות תוצאות (R)</b><svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%">' + [-2, -1, 0, 1, 2, 3, 4].map(function (b, i) { var v = bins[b] || 0, hh = v / bm * (H - 44); return '<rect x="' + (14 + i * 54) + '" y="' + (H - 24 - hh) + '" width="40" height="' + hh + '" rx="4" fill="' + (b < 0 ? '#dc2626' : b === 0 ? '#9ca3af' : '#16a34a') + '"/><text x="' + (34 + i * 54) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="11">' + (b > 0 ? '+' : '') + b + 'R</text><text x="' + (34 + i * 54) + '" y="' + (H - 28 - hh) + '" text-anchor="middle" font-size="10">' + (v || '') + '</text>'; }).join('') + '</svg></div>';
    h += segTbl('עם הביאס מול נגדו', seg(rows, s, function (t, c) { return c.wb; })) + segTbl('נזילות שסומנה מראש', seg(rows, s, function (t) { return t.liq === 'כן' ? 'סומנה' : 'לא סומנה'; })) +
      segTbl('בתוך החלון מול מחוצה לו', seg(rows, s, function (t, c) { return c.win === 'כן' ? 'בתוך החלון' : 'מחוץ לחלון'; })) + segTbl('עמד בכללים', seg(rows, s, function (t) { return t.ok === 'כן' ? 'עמד' : 'לא עמד'; })) +
      (s.checklist || []).map(function (c) { return segTbl('רכיב: ' + esc(c.name), seg(rows, s, function (t) { return t.chk && t.chk[c.id] === true ? 'התקיים' : 'לא התקיים'; })); }).join('') +
      segTbl('לפי רבע', seg(rows, s, function (t) { return t.q; })) + segTbl('לפי יום בשבוע', seg(rows, s, function (t) { return t.date ? ['א׳', 'ב׳', 'ג׳', 'ד׳', 'ה׳', 'ו׳', 'ש׳'][new Date(t.date).getDay()] : '?'; })) +
      segTbl('לפי שעה', seg(rows, s, function (t) { return t.time ? t.time.slice(0, 2) + ':00' : '?'; })) + segTbl('לפי סוג טעות', seg(rows, s, function (t) { return t.err || 'ללא'; }));
    return h;
  }
  function vCompare() {
    var L = allS(), h = '';
    var miss = L.filter(function (x) { return !TR[x.id]; });
    if (miss.length) { miss.forEach(function (x) { need(x.id, 'tr'); }); return '<div class="bt-card">טוען...</div>'; }
    if (L.length < 1) return noStrat();
    return '<div class="bt-tw"><table class="bt-t"><thead><tr><th class="n"></th><th>אסטרטגיה</th><th>עסקאות</th><th>הצלחה</th><th>R ממוצע</th><th>סה"כ R</th><th>PF</th><th>ירידה</th><th>רצף הפסדים</th><th>עמידה בכללים</th></tr></thead><tbody>' +
      L.map(function (x, i) { var st = stats(TR[x.id], x); return '<tr><td class="n">' + (i + 1) + '</td><td class="a" style="background:#fff;text-align:start">' + esc(x.name) + '</td><td class="a" style="background:#fff">' + st.n + '</td><td class="a" style="background:#fff">' + Math.round(st.wr * 100) + '%</td><td class="a ' + (st.avg >= 0 ? 'bt-pos' : 'bt-neg') + '" style="background:#fff">' + st.avg.toFixed(2) + '</td><td class="a" style="background:#fff">' + st.sum.toFixed(1) + '</td><td class="a" style="background:#fff">' + (st.pf >= 99 ? '∞' : st.pf.toFixed(2)) + '</td><td class="a" style="background:#fff">' + st.dd.toFixed(1) + '</td><td class="a" style="background:#fff">' + st.ml + '</td><td class="a" style="background:#fff">' + Math.round(st.rules * 100) + '%</td></tr>'; }).join('') + '</tbody></table></div><div class="bt-hint">אותם מדדים לכל האסטרטגיות שלך, זה לצד זה.</div>';
  }
  function vLearn(s) {
    if (!need(s.id, 'tr')) return '<div class="bt-card">טוען...</div>';
    var rows = TR[s.id], cs = rows.map(function (t) { return calc(s, t); }), W = 400, H = 130;
    var avg = function (a) { a = a.filter(function (x) { return x != null; }); return a.length ? a.reduce(function (x, y) { return x + y; }, 0) / a.length : null; };
    var mets = [
      ['ניצול היעד המקסימלי (%)', function (i) { return cs[i].util == null ? null : cs[i].util * 100; }, '#16a34a', 100],
      ['סטופ מיותר (%)', function (i) { return cs[i].unn == null ? null : cs[i].unn * 100; }, '#dc2626', 100],
      ['עמידה בכללים (%)', function (i) { return rows[i].ok === 'כן' ? 100 : 0; }, '#2563eb', 100],
      ['יעד מקסימלי (R)', function (i) { return cs[i].maxR; }, '#a8873f', 0]
    ];
    var h = '<div class="bt-hint" style="margin-top:0">עקומות למידה: ממוצע נע של 5 עסקאות. הכיוון הרצוי: ניצול יעד ועמידה בכללים עולים, סטופ מיותר יורד.</div>';
    mets.forEach(function (m) {
      var raw = rows.map(function (_, i) { return m[1](i); }), pts = [];
      for (var i = 0; i < raw.length; i++) { var v = avg(raw.slice(Math.max(0, i - 4), i + 1)); if (v != null) pts.push(v); }
      var mx = m[3] || Math.max.apply(null, pts.concat([1])), X = function (i) { return 8 + i * (W - 16) / Math.max(1, pts.length - 1); }, Y = function (v) { return H - 10 - v / mx * (H - 20); };
      var all = avg(raw);
      h += '<div class="bt-card"><b>' + m[0] + '</b> <small style="color:#6b7280">ממוצע כללי: ' + (all == null ? '-' : all.toFixed(m[3] ? 0 : 2)) + '</small><svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%">' + (pts.length > 1 ? '<polyline fill="none" stroke="' + m[2] + '" stroke-width="2.5" points="' + pts.map(function (v, i) { return X(i) + ',' + Y(v); }).join(' ') + '"/>' : '<text x="200" y="65" text-anchor="middle" font-size="12" fill="#9ca3af">צריך לפחות 2 עסקאות עם הנתון</text>') + '</svg></div>';
    });
    var ty = {}; rows.forEach(function (t, i) { var k = (t.stype || '').trim(); if (!k || cs[i].R == null) return; (ty[k] = ty[k] || []).push(i); });
    h += '<div class="bt-card"><b>לפי סוג סטופ</b><table class="bt-seg"><tr><th></th><th>עסקאות</th><th>הצלחה</th><th>R ממוצע</th><th>סטופ מיותר</th></tr>' +
      (Object.keys(ty).length ? Object.keys(ty).map(function (k) { var ix = ty[k], R = ix.map(function (i) { return cs[i].R; }), w = R.filter(function (r) { return r >= 0.1; }).length, u = avg(ix.map(function (i) { return cs[i].unn; })); return '<tr><td>' + esc(k) + '</td><td>' + ix.length + '</td><td>' + Math.round(w / ix.length * 100) + '%</td><td>' + avg(R).toFixed(2) + '</td><td>' + (u == null ? '-' : Math.round(u * 100) + '%') + '</td></tr>'; }).join('') : '<tr><td colspan="5" style="color:#9ca3af">אין עדיין נתונים</td></tr>') + '</table></div>';
    return h;
  }
  var PV = { MNQ: 2, NQ: 20, MES: 5, ES: 50 };
  function pnlOf(s, t) {
    var e = num(t.entry), ex = num(t.exit); if (e == null || ex == null) return null;
    var pts = t.dir === 'לונג' ? ex - e : e - ex, n = s.pvN != null ? +s.pvN : 1, fee = s.pvFee != null ? +s.pvFee : 0;
    return pts * (PV[s.pvSym || 'MNQ'] || 2) * n - fee * n;
  }
  function usd(v) { return (v < 0 ? '-' : '') + '$' + Math.abs(v).toLocaleString('en-US', { maximumFractionDigits: 0 }); }
  function vPro(s) {
    if (!need(s.id, 'tr')) return '<div class="bt-card">טוען...</div>';
    var rows = TR[s.id].filter(function (t) { return pnlOf(s, t) != null; });
    var sym = s.pvSym || 'MNQ';
    var h = '<div class="bt-card"><b>הגדרות חישוב בדולרים</b><div class="bt-row" style="margin-top:6px"><div><label class="bt-lbl" style="margin-top:0">חוזה</label><select class="bt-in" onchange="btx.pv(\'pvSym\',this.value)">' + Object.keys(PV).map(function (k) { return '<option' + (k === sym ? ' selected' : '') + '>' + k + '</option>'; }).join('') + '</select></div><div><label class="bt-lbl" style="margin-top:0">כמות חוזים</label><input class="bt-in" type="number" min="1" value="' + (s.pvN != null ? s.pvN : 1) + '" onchange="btx.pv(\'pvN\',this.value)"></div><div><label class="bt-lbl" style="margin-top:0">עמלה לחוזה ($)</label><input class="bt-in" type="number" step="any" value="' + (s.pvFee != null ? s.pvFee : 0) + '" onchange="btx.pv(\'pvFee\',this.value)"></div></div></div>';
    if (!rows.length) return h + '<div class="bt-card" style="color:#6b7280">אין עדיין עסקאות עם כניסה ויציאה.</div>';
    var P = rows.map(function (t) { return pnlOf(s, t); }), net = P.reduce(function (a, b) { return a + b; }, 0);
    var W = P.filter(function (p) { return p > 0; }), L = P.filter(function (p) { return p < 0; });
    var gw = W.reduce(function (a, b) { return a + b; }, 0), gl = Math.abs(L.reduce(function (a, b) { return a + b; }, 0));
    var avgW = W.length ? gw / W.length : 0, avgL = L.length ? gl / L.length : 0;
    var days = {}; rows.forEach(function (t, i) { var d = t.date || '?'; days[d] = (days[d] || 0) + P[i]; });
    var dk = Object.keys(days).sort(), dw = dk.filter(function (k) { return days[k] > 0; }).length;
    var mw = 0, ml = 0, cw = 0, cl = 0; P.forEach(function (p) { if (p > 0) { cw++; cl = 0; } else if (p < 0) { cl++; cw = 0; } else { cw = 0; cl = 0; } mw = Math.max(mw, cw); ml = Math.max(ml, cl); });
    var cum = 0, pk = 0, dd = 0, eq = [0], ddl = []; P.forEach(function (p) { cum += p; eq.push(cum); pk = Math.max(pk, cum); dd = Math.max(dd, pk - cum); ddl.push(pk - cum); });
    var avgdd = ddl.length ? ddl.reduce(function (a, b) { return a + b; }, 0) / ddl.length : 0;
    var exp = net / P.length, wr = W.length / P.length;
    h += '<div class="bt-kp">' + [['רווח נקי', '<span class="' + (net >= 0 ? 'bt-pos' : 'bt-neg') + '">' + usd(net) + '</span>'], ['אחוז הצלחה', Math.round(wr * 100) + '%'], ['ימי רווח', dk.length ? Math.round(dw / dk.length * 100) + '% (' + dw + '/' + dk.length + ')' : '-'], ['Profit Factor', gl ? (gw / gl).toFixed(2) : (gw ? '∞' : '0')], ['ממוצע רווח', usd(avgW)], ['ממוצע הפסד', usd(-avgL)], ['יחס רווח/הפסד', avgL ? (avgW / avgL).toFixed(2) : '-'], ['תוחלת לעסקה', usd(exp)], ['רצף רווחים', mw], ['רצף הפסדים', ml], ['ירידה מקסימלית', usd(-dd)], ['ירידה ממוצעת', usd(-avgdd)]].map(function (k) { return '<div class="bt-k"><small>' + k[0] + '</small><b>' + k[1] + '</b></div>'; }).join('') + '</div>';
    var Wd = 400, H = 150, mx = Math.max.apply(null, eq), mn = Math.min.apply(null, eq), X = function (i) { return 8 + i * (Wd - 16) / Math.max(1, eq.length - 1); }, Y = function (v) { return H - 10 - (v - mn) / (mx - mn || 1) * (H - 20); };
    h += '<div class="bt-card"><b>עקומת ביצועים ($)</b><svg viewBox="0 0 ' + Wd + ' ' + H + '" style="width:100%"><line x1="8" x2="' + (Wd - 8) + '" y1="' + Y(0) + '" y2="' + Y(0) + '" stroke="#d1d5db" stroke-dasharray="4"/><polyline fill="none" stroke="' + (net >= 0 ? '#16a34a' : '#dc2626') + '" stroke-width="2.5" points="' + eq.map(function (v, i) { return X(i) + ',' + Y(v); }).join(' ') + '"/></svg></div>';
    var last = dk.filter(function (k) { return k !== '?'; }).pop() || today(), cm = BT.cal || last.slice(0, 7), y = +cm.slice(0, 4), mo = +cm.slice(5, 7);
    var first = new Date(y, mo - 1, 1).getDay(), dim = new Date(y, mo, 0).getDate(), mt = 0, cells = '';
    ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ש'].forEach(function (d) { cells += '<div style="text-align:center;font-size:11px;color:#6b7280">' + d + '</div>'; });
    for (var i = 0; i < first; i++) cells += '<div></div>';
    for (var d = 1; d <= dim; d++) { var key = cm + '-' + ('0' + d).slice(-2), v = days[key]; if (v != null) mt += v; cells += '<div style="border-radius:8px;padding:4px 2px;text-align:center;font-size:11px;min-height:44px;background:' + (v == null ? '#f9fafb' : v > 0 ? '#dcfce7' : v < 0 ? '#fee2e2' : '#f3f4f6') + '"><div style="color:#9ca3af">' + d + '</div>' + (v == null ? '' : '<b class="' + (v >= 0 ? 'bt-pos' : 'bt-neg') + '">' + usd(v) + '</b>') + '</div>'; }
    var pm = new Date(y, mo - 2, 1), nm = new Date(y, mo, 1), fm = function (x) { return x.getFullYear() + '-' + ('0' + (x.getMonth() + 1)).slice(-2); };
    h += '<div class="bt-card"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><button class="bt-btn l" style="margin:0;width:auto;padding:6px 12px" onclick="btx.cal(\'' + fm(pm) + '\')">›</button><b>' + cm + ' · ' + usd(mt) + '</b><button class="bt-btn l" style="margin:0;width:auto;padding:6px 12px" onclick="btx.cal(\'' + fm(nm) + '\')">‹</button></div><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;direction:rtl">' + cells + '</div></div>';
    return h;
  }

  /* ---------- משמעת: חוקים, הפרות ומחירן ב-R ---------- */
  function mins(t) { var m = /^(\d{1,2}):(\d{2})/.exec(t || ''); return m ? +m[1] * 60 + +m[2] : null; }
  function wkKey(d) { if (!d) return '?'; var x = new Date(d + 'T12:00:00'); x.setDate(x.getDate() - x.getDay()); return x.toISOString().slice(0, 10); }
  function discFlags(s, rows) {
    var cs = rows.map(function (t) { return calc(s, t); }), fl = rows.map(function () { return {}; });
    var dMax = num(s.dMax), dCool = num(s.dCool), dLoss = num(s.dLoss), byDay = {};
    rows.forEach(function (t, i) { if (!t.date) return; (byDay[t.date] = byDay[t.date] || []).push(i); });
    Object.keys(byDay).forEach(function (d) {
      var ix = byDay[d].slice().sort(function (a, b) { return (mins(rows[a].time) == null ? 9999 : mins(rows[a].time)) - (mins(rows[b].time) == null ? 9999 : mins(rows[b].time)) || a - b; }), cum = 0, prev = null;
      ix.forEach(function (i, n) {
        if (dMax != null && dMax > 0 && n >= dMax) fl[i].over = 1;
        if (dLoss != null && dLoss > 0 && cum <= -dLoss) fl[i].limit = 1;
        if (dCool != null && dCool > 0 && prev != null && cs[prev].R != null && cs[prev].R <= -0.1) { var a = mins(rows[prev].time), b = mins(rows[i].time); if (a != null && b != null && b - a < dCool) fl[i].cool = 1; }
        if (cs[i].R != null) cum += cs[i].R; prev = i;
      });
    });
    rows.forEach(function (t, i) { if (t.ok === 'לא') fl[i].manual = 1; if (t.err && t.err !== 'ללא') fl[i].emo = 1; fl[i].bad = !!(fl[i].over || fl[i].limit || fl[i].cool || fl[i].manual); });
    return { cs: cs, fl: fl };
  }
  function vDisc(s) {
    if (!need(s.id, 'tr')) return '<div class="bt-card">טוען...</div>';
    var rows = TR[s.id], D = discFlags(s, rows), cs = D.cs, fl = D.fl;
    var inp = function (k, l, ph) { return '<div><label class="bt-lbl" style="margin-top:0">' + l + '</label><input class="bt-in" type="number" min="0" step="any" placeholder="' + ph + '" value="' + (s[k] != null && s[k] !== '' ? s[k] : '') + '" ' + (ro() ? 'disabled ' : '') + 'onchange="btx.dr(\'' + k + '\',this.value)"></div>'; };
    var h = '<div class="bt-hint" style="margin-top:0">חוקים שנקבעים בזמן רוגע, ואז נמדדים מול העסקאות. הכלי מסמן אוטומטית עסקאות שהפרו חוק, ומראה כמה R הן עלו.</div>' +
      '<div class="bt-card"><b>החוקים שלי</b><div class="bt-row" style="margin-top:6px">' + inp('dMax', 'מקס׳ עסקאות ביום', 'למשל 3') + inp('dCool', 'הפסקה אחרי הפסד (דקות)', 'למשל 15') + inp('dLoss', 'הפסד יומי מקס׳ (R)', 'למשל 2') + '</div>' +
      '<label class="bt-lbl">כללי אם-אז לשבוע הזה (כתוב בזמן רוגע)</label><textarea class="bt-in" rows="3" ' + (ro() ? 'disabled ' : '') + 'placeholder="למשל: אם נסגרתי בסטופ, אז אני קם מהמסך 10 דקות." onchange="btx.dr(\'dRules\',this.value)" style="width:100%;box-sizing:border-box">' + esc(s.dRules || '') + '</textarea></div>';
    var idx = rows.map(function (_, i) { return i; }).filter(function (i) { return cs[i].R != null; });
    if (!idx.length) return h + '<div class="bt-card" style="color:#6b7280">אין עדיין עסקאות עם תוצאה.</div>';
    var sum = function (a) { return a.reduce(function (x, y) { return x + y; }, 0); }, avg = function (a) { return a.length ? sum(a) / a.length : null; };
    var bad = idx.filter(function (i) { return fl[i].bad; }), good = idx.filter(function (i) { return !fl[i].bad; });
    var Rb = bad.map(function (i) { return cs[i].R; }), Rg = good.map(function (i) { return cs[i].R; }), all = sum(Rb) + sum(Rg);
    var adh = Math.round(good.length / idx.length * 100), f1 = function (v) { return v == null ? '-' : (v > 0 ? '+' : '') + v.toFixed(2); }, cl = function (v) { return v == null ? '' : v >= 0 ? 'bt-pos' : 'bt-neg'; };
    h += '<div class="bt-kp">' + [['עמידה בחוקים', adh + '%'], ['עסקאות מופרות', bad.length + ' מתוך ' + idx.length], ['R בעסקאות מופרות', '<span class="' + cl(sum(Rb)) + '">' + f1(sum(Rb)) + '</span>'], ['R בעסקאות נקיות', '<span class="' + cl(sum(Rg)) + '">' + f1(sum(Rg)) + '</span>'], ['ממוצע מופרות', '<span class="' + cl(avg(Rb)) + '">' + f1(avg(Rb)) + '</span>'], ['ממוצע נקיות', '<span class="' + cl(avg(Rg)) + '">' + f1(avg(Rg)) + '</span>']].map(function (k) { return '<div class="bt-k"><small>' + k[0] + '</small><b>' + k[1] + '</b></div>'; }).join('') + '</div>';
    h += '<div class="bt-card"><b>מה ההפרות עלו</b><div style="font-size:14px;line-height:1.75;margin-top:6px">' +
      (bad.length ? 'סך ה-R שלך הוא <b class="' + cl(all) + '">' + f1(all) + '</b>. אילו היית עומד בכל החוקים, הוא היה <b class="' + cl(sum(Rg)) + '">' + f1(sum(Rg)) + '</b>. ההפרות ' + (sum(Rb) < 0 ? 'עלו לך <b class="bt-neg">' + Math.abs(sum(Rb)).toFixed(2) + ' R</b>.' : 'הניבו <b class="bt-pos">' + sum(Rb).toFixed(2) + ' R</b>, אבל זו תוצאה של מזל, לא של תהליך שאפשר לסמוך עליו.') : 'אין הפרות מסומנות. כל העסקאות נעשו לפי החוקים.') + '</div></div>';
    var cnt = function (k) { return idx.filter(function (i) { return fl[i][k]; }); }, rowT = function (n, k) { var a = cnt(k); return '<tr><td>' + n + '</td><td>' + a.length + '</td><td>' + (a.length ? f1(avg(a.map(function (i) { return cs[i].R; }))) : '-') + '</td><td>' + (a.length ? f1(sum(a.map(function (i) { return cs[i].R; }))) : '-') + '</td></tr>'; };
    h += '<div class="bt-card"><b>סוג ההפרה</b><table class="bt-seg"><tr><th></th><th>עסקאות</th><th>R ממוצע</th><th>סה"כ R</th></tr>' + rowT('מעבר למספר העסקאות היומי', 'over') + rowT('כניסה לפני סיום ההפסקה אחרי הפסד', 'cool') + rowT('מסחר אחרי הגעה להפסד יומי מקסימלי', 'limit') + rowT('סימנתי "לא עמדתי בכללים"', 'manual') + '</table><div class="bt-hint">שלוש הראשונות מחושבות אוטומטית מהחוקים שהגדרת למעלה (דורשות תאריך ושעה בעסקאות).</div></div>';
    var em = {}; idx.forEach(function (i) { var k = rows[i].err; if (!k || k === 'ללא') return; (em[k] = em[k] || []).push(cs[i].R); });
    h += '<div class="bt-card"><b>לפי רגש וטעות</b><table class="bt-seg"><tr><th></th><th>עסקאות</th><th>R ממוצע</th><th>סה"כ R</th></tr>' + (Object.keys(em).length ? Object.keys(em).map(function (k) { return '<tr><td>' + esc(k) + '</td><td>' + em[k].length + '</td><td>' + f1(avg(em[k])) + '</td><td>' + f1(sum(em[k])) + '</td></tr>'; }).join('') : '<tr><td colspan="4" style="color:#9ca3af">אין עדיין עסקאות עם רגש או טעות מסומנים</td></tr>') + '</table></div>';
    var aL = [], aW = [], seq = idx.slice().sort(function (a, b) { return String(rows[a].date || '').localeCompare(String(rows[b].date || '')) || (mins(rows[a].time) || 0) - (mins(rows[b].time) || 0) || a - b; });
    for (var q = 1; q < seq.length; q++) { var pr = cs[seq[q - 1]].R, cu = cs[seq[q]].R; (pr <= -0.1 ? aL : aW).push(cu); }
    h += '<div class="bt-card"><b>מה קורה אחרי הפסד</b><table class="bt-seg"><tr><th></th><th>עסקאות</th><th>R ממוצע</th></tr><tr><td>העסקה שאחרי הפסד</td><td>' + aL.length + '</td><td>' + f1(avg(aL)) + '</td></tr><tr><td>העסקה שאחרי רווח</td><td>' + aW.length + '</td><td>' + f1(avg(aW)) + '</td></tr></table><div class="bt-hint">אם העסקה שאחרי הפסד גרועה בעקביות, זה סימן לנקמה. הפתרון: הפסקה מוגדרת מראש.</div></div>';
    var wk = {}; rows.forEach(function (t, i) { if (cs[i].R == null) return; var k = wkKey(t.date); (wk[k] = wk[k] || []).push(i); });
    var wks = Object.keys(wk).filter(function (k) { return k !== '?'; }).sort().slice(-8);
    if (wks.length) h += '<div class="bt-card"><b>עמידה בחוקים לפי שבוע</b><table class="bt-seg"><tr><th>שבוע שמתחיל ב-</th><th>עסקאות</th><th>עמידה</th><th>R נקי</th><th>R מופר</th></tr>' + wks.map(function (k) { var a = wk[k], g = a.filter(function (i) { return !fl[i].bad; }), b = a.filter(function (i) { return fl[i].bad; }); return '<tr><td>' + k.slice(8) + '.' + k.slice(5, 7) + '</td><td>' + a.length + '</td><td>' + Math.round(g.length / a.length * 100) + '%</td><td>' + f1(sum(g.map(function (i) { return cs[i].R; }))) + '</td><td>' + f1(sum(b.map(function (i) { return cs[i].R; }))) + '</td></tr>'; }).join('') + '</table></div>';
    return h;
  }
  function vData() {
    var s = curS(); if (!s) return noStrat();
    var t = BT.dtab || 'dash', tabs = [['dash', 'דשבורד R'], ['pro', 'דשבורד $'], ['learn', 'עקומת למידה'], ['disc', 'משמעת'], ['st1', 'שלב 1'], ['cmp', 'השוואה']];
    return '<div style="margin-top:10px"></div>' + roBar() + picker(s) + '<div class="bt-tabs">' + tabs.map(function (x) { return '<div class="' + (t === x[0] ? 'on' : '') + '" onclick="btx.dtab(\'' + x[0] + '\')">' + x[1] + '</div>'; }).join('') + '</div>' +
      (t === 'dash' ? vDash(s) : t === 'pro' ? vPro(s) : t === 'learn' ? vLearn(s) : t === 'disc' ? vDisc(s) : t === 'st1' ? vStage1Body(s) : vCompare());
  }

  /* ---------- אזור מנטור ---------- */
  function vMentor() {
    if (!isAdmin) return '';
    if (!BT.mentor) { loadMentor(); return '<div class="bt-card" style="margin-top:12px">טוען תלמידים...</div>'; }
    var by = {}; BT.mentor.forEach(function (x) { (by[x.ownerId] = by[x.ownerId] || []).push(x); });
    var ids = Object.keys(by);
    return '<div class="bt-h2" style="margin-top:12px">אזור מנטור</div>' + (ids.length ? ids.map(function (o) {
      return '<div class="bt-card"><b style="font-size:17px">' + esc(by[o][0].ownerName) + '</b>' + by[o].map(function (x) { return '<div class="bt-rule" onclick="btx.mopen(\'' + x.id + '\')"><span style="flex:1"><b>' + esc(x.name) + '</b> <small style="color:#6b7280">' + esc(x.asset || '') + ' · ' + (x.tradeCount || 0) + ' עסקאות</small></span><span style="color:#6b7280">‹</span></div>'; }).join('') + '</div>';
    }).join('') : '<div class="bt-card" style="color:#6b7280">עוד אין אסטרטגיות של תלמידים.</div>');
  }
  function loadMentor() {
    Promise.all([db.collection('strategies').get(), db.collection('users').get()]).then(function (r) {
      var names = {}; r[1].docs.forEach(function (d) { var u = d.data(); names[d.id] = u.name || u.email || d.id; });
      BT.mentor = r[0].docs.map(function (d) { var x = d.data(); x.id = d.id; x.ownerName = names[x.ownerId] || x.ownerId; return x; }).filter(function (x) { return x.ownerId !== currentUser.uid; });
      BT.other = BT.mentor; render();
    }).catch(function (e) { BT.err = 'טעינת תלמידים נכשלה: ' + e.message; render(); });
  }

  /* ---------- פעולות ---------- */
  function sheet(html) { var o = document.createElement('div'); o.className = 'bt-ov'; o.id = 'bt-ov'; o.onclick = function (e) { if (e.target === o) o.remove(); }; o.innerHTML = '<div class="bt-sheet">' + html + '</div>'; document.body.appendChild(o); return o; }
  function csvCell(v) { v = v == null ? '' : String(v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }
  var PCOLS = null;
  function pst(e) {
    if (ro()) return;
    var tx = (e.clipboardData || window.clipboardData).getData('text'); if (tx.indexOf('\t') < 0 && tx.indexOf('\n') < 0) return;
    e.preventDefault();
    var el = e.target, s = curS(), cs = cols(s).filter(function (c) { return !c.a; }), start = cs.findIndex(function (c) { return (c.c ? c.c === el.dataset.c : c.k === el.dataset.k); }), i0 = +el.dataset.i;
    if (start < 0) return;
    var data = tx.replace(/\r/g, '').replace(/\n+$/, '').split('\n').map(function (r) { return r.split('\t'); });
    var chain = Promise.resolve();
    data.forEach(function (r, k) {
      chain = chain.then(function () { return TR[s.id][i0 + k] ? null : addTrade(s); }).then(function () {
        var t = TR[s.id][i0 + k], patch = {};
        r.forEach(function (v, j) {
          var c = cs[start + j]; if (!c) return; v = v.trim();
          if (c.c) { if (v === 'כן' || v === 'לא') { t.chk = t.chk || {}; t.chk[c.c] = v === 'כן'; patch.chk = t.chk; } return; }
          if (c.t === 'sel') { var m = c.o.find(function (o) { return String(o) === v; }); if (m == null) return; v = typeof c.o[0] === 'number' ? +v : v; }
          else if (c.t === 'num') { v = v.replace(/,/g, ''); if (v !== '' && isNaN(+v)) return; v = v === '' ? '' : +v; }
          else if (c.t === 'date') { var d = v.match(/^(\d{1,2})[\/.](\d{1,2})[\/.](\d{4})$/); if (d) v = d[3] + '-' + ('0' + d[2]).slice(-2) + '-' + ('0' + d[1]).slice(-2); }
          t[c.k] = v; patch[c.k] = v;
        });
        return trDoc(s, t).set(patch, { merge: true });
      });
    });
    chain.then(function () { syncCount(s); render(); toast(); }).catch(function (er) { alert('ההדבקה נכשלה: ' + er.message); render(); });
  }

  /* ---------- קריאת צילום TradingView (חינם, בדפדפן) ---------- */
  function loadTess() {
    if (window.Tesseract) return Promise.resolve();
    return new Promise(function (ok, no) { var sc = document.createElement('script'); sc.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js'; sc.onload = ok; sc.onerror = function () { no(new Error('טעינת מנוע הקריאה נכשלה')); }; document.head.appendChild(sc); });
  }
  async function readSnap(link) {
    var m = String(link).match(/tradingview\.com\/x\/([A-Za-z0-9]+)/); if (!m) throw new Error('הלינק צריך להיות מהצורה tradingview.com/x/XXXX');
    var id = m[1], urls = ['https://s3.tradingview.com/snapshots/' + id[0].toLowerCase() + '/' + id + '.png', 'https://s3.tradingview.com/' + id[0].toLowerCase() + '/' + id + '.png'], b = null;
    for (var ui = 0; ui < urls.length && !b; ui++) { try { var rs = await fetch(urls[ui]); if (rs.ok) { var bb = await rs.blob(); if (/image/.test(bb.type)) b = bb; } } catch (e) { } }
    if (!b) throw new Error('לא נמצא צילום בלינק הזה');
    await loadTess();
    var bm = await createImageBitmap(b), W = bm.width, H = bm.height;
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H; var cx = cv.getContext('2d', { willReadFrequently: true }); cx.drawImage(bm, 0, 0);
    var w = window.__tw || (window.__tw = await Tesseract.createWorker('eng'));
    async function ocr(sx, sy, sw, sh, k, psm, wl) { var c = document.createElement('canvas'); c.width = sw * k; c.height = sh * k; var x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(bm, sx, sy, sw, sh, 0, 0, c.width, c.height); var dd = x.getImageData(0, 0, c.width, c.height), p = dd.data; for (var i = 0; i < p.length; i += 4) { var g = 0.3 * p[i] + 0.59 * p[i + 1] + 0.11 * p[i + 2]; var v = g > 140 ? 0 : 255; p[i] = p[i + 1] = p[i + 2] = v; } x.putImageData(dd, 0, 0); await w.setParameters({ tessedit_pageseg_mode: psm, tessedit_char_whitelist: wl || '' }); return (await w.recognize(c)).data; }
    var ax = Math.round(W * 0.95), ah = Math.round(H * 0.94);
    var d1 = await ocr(ax, 0, W - ax, ah, 4, '11', '0123456789.,');
    var d = cx.getImageData(0, 0, W, H).data;
    function near(q, r, g, b2, t) { return Math.abs(d[q] - r) < t && Math.abs(d[q + 1] - g) < t && Math.abs(d[q + 2] - b2) < t; }
    var pts = [], lab = { g: null, r: null, y: null };
    d1.words.forEach(function (z) {
      var t = z.text.replace(/,/g, ''), mm = t.match(/^(\d{4,6})\.(\d{2})$/); if (!mm || z.confidence < 80) return;
      var yy = Math.round((z.bbox.y0 + z.bbox.y1) / 2 / 4); pts.push({ y: (z.bbox.y0 + z.bbox.y1) / 2 / 4, p: parseFloat(t) });
      var xx = ax + Math.max(1, Math.floor(z.bbox.x0 / 4) - 3), q = (yy * W + xx) * 4;
      if (near(q, 8, 153, 129, 25)) lab.g = parseFloat(t); else if (near(q, 242, 54, 69, 25)) lab.r = parseFloat(t); else if (near(q, 128, 128, 128, 6)) lab.y = parseFloat(t);
    });
    if (pts.length < 4) throw new Error('לא הצלחתי לקרוא את ציר המחירים. נסה צילום שבו הציר גלוי');
    var n = pts.length, sy = 0, sp = 0, syy = 0, syp = 0; pts.forEach(function (q) { sy += q.y; sp += q.p; syy += q.y * q.y; syp += q.y * q.p; });
    var a = (n * syp - sy * sp) / (n * syy - sy * sy), b0 = (sp - a * sy) / n, P = function (y) { return a * y + b0; };
    var X0 = 1e9, X1 = -1, gy0 = 1e9, gy1 = -1, ry0 = 1e9, ry1 = -1;
    for (var X = Math.round(W * 0.2); X < ax - 5; X++) {
      var gc = 0, rc = 0, a0 = 1e9, a1 = -1, b2 = 1e9, b3 = -1;
      for (var Y = 40; Y < ah; Y += 2) { var i = (Y * W + X) * 4, R = d[i], G = d[i + 1], B = d[i + 2]; if (G - R > 25 && Math.abs(G - B) < 20 && G > 80) { gc++; if (Y < a0) a0 = Y; a1 = Y; } if (R - G > 25 && R > 85 && Math.abs(G - B) < 30) { rc++; if (Y < b2) b2 = Y; b3 = Y; } }
      if (gc > 40 && rc > 20) { if (X < X0) X0 = X; X1 = X; gy0 = Math.min(gy0, a0); gy1 = Math.max(gy1, a1); ry0 = Math.min(ry0, b2); ry1 = Math.max(ry1, b3); }
    }
    if (X1 < 0) throw new Error('לא זיהיתי תיבת עסקה (ירוק/אדום) בצילום');
    var long = gy1 <= ry0 + 6, rt = function (v) { return Math.round(v / 0.25) * 0.25; };
    var gT = long ? P(gy0) : P(gy1), gS = long ? P(ry1) : P(ry0), gE = P((gy1 + ry0) / 2);
    function snap(v, l) { return (l != null && Math.abs(l - v) < 2) ? l : rt(v); }
    var tp = snap(gT, lab.g), sl = snap(gS, lab.r), ent = snap(gE, lab.y);
    var cl = [], cap = X1 + 45, ylo = Math.max(50, Math.min(gy0, ry0) - 40), yhi = Math.max(gy1, ry1) + 25;
    for (var X2 = X0; X2 <= cap; X2++) { var t = -1, bt = -1, run = 0; for (var Y2 = ylo; Y2 < yhi; Y2++) { var i2 = (Y2 * W + X2) * 4; if (d[i2] > 200 && d[i2 + 1] > 200 && d[i2 + 2] > 200) { run++; if (run >= 4) { if (t < 0) t = Y2 - 3; bt = Y2; } } else run = 0; } if (t > 0) cl.push({ hi: P(t), lo: P(bt) }); }
    var tol = 1, hit = null;
    for (var k = 0; k < cl.length; k++) { var c = cl[k]; if (long ? c.hi >= tp - tol : c.lo <= tp + tol) { hit = 'w'; break; } if (long ? c.lo <= sl + tol : c.hi >= sl - tol) { hit = 'l'; break; } }
    var mxv = null, mnv = null;
    if (cl.length) {
      mxv = long ? Math.max.apply(null, cl.map(function (c) { return c.hi; })) : Math.min.apply(null, cl.map(function (c) { return c.lo; }));
      var iM = 0; cl.forEach(function (c, i) { if (long ? c.hi >= mxv - 0.01 : c.lo <= mxv + 0.01) iM = i; });
      var adv = cl.slice(0, iM + 1).map(function (c) { return long ? c.lo : c.hi; }); mnv = long ? Math.min.apply(null, adv) : Math.max.apply(null, adv);
    }
    var d2 = await ocr(0, 0, W, Math.round(H * 0.06), 3, '6', ''), tx = d2.text;
    var dm = tx.match(/([A-Z][a-z]{2}) (\d{1,2}), (\d{4}) (\d{2}):(\d{2})/), date = null, time = null;
    if (dm) { var mo = { Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12 }[dm[1]]; if (mo) { date = dm[3] + '-' + ('0' + mo).slice(-2) + '-' + ('0' + dm[2]).slice(-2); time = dm[4] + ':' + dm[5]; } }
    return { dir: long ? 'לונג' : 'שורט', entry: ent, stop: sl, target: tp, exit: hit === 'w' ? tp : hit === 'l' ? sl : null, maxT: mxv != null ? rt(mxv) : null, minStop: mnv != null ? rt(mnv) : null, date: date, time: time, img: link };
  }
  var STYPES = ['סוף נר', 'סוף תנועה', 'מתחת ל-OB', 'בגוף הנר'];

  Object.assign(window.btx, {
    pick: function (id) { BT.sid = id; render(); },
    stage: function (v) { BT.stage = v; render(); },
    cal: function (m) { BT.cal = m; render(); },
    pv: function (k, v) { var p = {}; p[k] = k === 'pvSym' ? v : +v; persist(curS(), p).then(render); },
    dtab: function (t) { BT.dtab = t; render(); },
    dr: function (k, v) { var p = {}; p[k] = k === 'dRules' ? v : (v === '' ? '' : +v); persist(curS(), p).then(render); },
    addRow: function () { var s = curS(); addTrade(s).then(function () { syncCount(s); render(); var tw = document.getElementById('bt-tw'); if (tw) { tw.scrollTop = tw.scrollHeight; var r = document.querySelectorAll('#bt-tb tbody tr'); var f = r[r.length - 1].querySelector('input'); if (f) f.focus(); } toast(); }).catch(function (e) { alert('הוספה נכשלה: ' + e.message); }); },
    ed: function (el) {
      var s = curS(), t = TR[s.id][el.dataset.i], patch = {};
      if (el.dataset.c) { t.chk = t.chk || {}; t.chk[el.dataset.c] = el.value === 'כן'; patch.chk = t.chk; }
      else { var k = el.dataset.k, v = el.type === 'number' ? (el.value === '' ? '' : +el.value) : (k === 'stage' ? +el.value : el.value); t[k] = v; patch[k] = v; }
      paintAuto(el.dataset.i);
      trDoc(s, t).set(patch, { merge: true }).then(toast).catch(function (e) { alert('השמירה נכשלה: ' + e.message); });
    },
    del: function (i) { var s = curS(), t = TR[s.id][i]; if (!confirm('למחוק את עסקה #' + (i + 1) + '?')) return; trDoc(s, t).delete().then(function () { TR[s.id].splice(i, 1); syncCount(s); render(); toast(); }); },
    quick: function () {
      var q = document.getElementById('bt-q'); if (q.innerHTML) { q.innerHTML = ''; return; }
      var inp = function (id, l) { return '<div><label class="bt-lbl" style="margin-top:0">' + l + '</label><input class="bt-in" id="bt-q-' + id + '" type="number" step="any" inputmode="decimal"></div>'; };
      q.innerHTML = '<div class="bt-card"><b>עסקה מהירה</b>' +
        '<label class="bt-lbl">לינק צילום מ-TradingView (אופציונלי, ממלא לבד)</label><input class="bt-in" id="bt-q-link" placeholder="הדבק כאן לינק: tradingview.com/x/..." style="direction:ltr;width:100%;box-sizing:border-box" onpaste="setTimeout(btx.readLink,50)" onchange="btx.readLink()"><div id="bt-q-msg" class="bt-hint">ההדבקה קוראת את הצילום אוטומטית</div>' +
        '<div class="bt-row"><div><label class="bt-lbl">כיוון</label><select class="bt-in" id="bt-q-dir"><option>לונג</option><option>שורט</option></select></div><div><label class="bt-lbl">ביאס</label><select class="bt-in" id="bt-q-bias">' + BIAS.map(function (b) { return '<option>' + b + '</option>'; }).join('') + '</select></div></div>' +
        '<div class="bt-row" style="margin-top:6px">' + inp('entry', 'כניסה') + inp('stop', 'סטופ') + '</div><div class="bt-row" style="margin-top:6px">' + inp('target', 'יעד') + inp('exit', 'יציאה') + '</div>' +
        '<div class="bt-row" style="margin-top:6px">' + inp('maxT', 'יעד מקסימלי (מחיר)') + inp('minStop', 'סטופ מינימלי (מחיר)') + '</div>' +
        '<label class="bt-lbl">סוג סטופ</label><input class="bt-in" id="bt-q-stype" placeholder="בחר למטה או כתוב סוג חדש" style="width:100%;box-sizing:border-box"><div style="display:flex;gap:6px;flex-wrap:wrap;margin:6px 0">' + STYPES.map(function (x) { return '<span class="bt-chip" style="cursor:pointer" onclick="document.getElementById(\'bt-q-stype\').value=\'' + x + '\'">' + x + '</span>'; }).join('') + '</div>' +
        '<div class="bt-row" style="margin-top:6px"><div><label class="bt-lbl" style="margin-top:0">תאריך</label><input class="bt-in" id="bt-q-date" type="date"></div><div><label class="bt-lbl" style="margin-top:0">שעה</label><input class="bt-in" id="bt-q-time" type="time"></div></div>' +
        '<div class="bt-row" style="margin-top:6px"><div><label class="bt-lbl" style="margin-top:0">עמד בכל הכללים?</label><select class="bt-in" id="bt-q-ok"><option>כן</option><option>לא</option></select></div><div><label class="bt-lbl" style="margin-top:0">רגש / טעות</label><select class="bt-in" id="bt-q-err">' + ERR.map(function (x) { return '<option>' + x + '</option>'; }).join('') + '</select></div></div>' +
        '<div id="bt-q-sum" class="bt-card" style="margin:10px 0 0;font-size:13px;line-height:1.7"></div><button class="bt-btn" onclick="btx.quickAdd()">הוסף עסקה</button></div>';
      q.oninput = q.onchange = btx.qcalc; btx.qcalc();
    },
    qcalc: function () {
      var s = curS(), el = document.getElementById('bt-q-sum'); if (!s || !el) return;
      var g = function (k) { return document.getElementById('bt-q-' + k).value; }, nv = function (k) { return g(k) === '' ? '' : +g(k); };
      var t = { dir: g('dir'), bias: g('bias'), entry: nv('entry'), stop: nv('stop'), target: nv('target'), exit: nv('exit'), maxT: nv('maxT'), minStop: nv('minStop') }, c = calc(s, t), p = pnlOf(s, t);
      el.innerHTML = c.has ? ('R מתוכנן: <b>' + (c.plan == null ? '-' : f2(c.plan)) + '</b> · תוצאה: <b class="' + (c.R > 0 ? 'bt-pos' : c.R < 0 ? 'bt-neg' : '') + '">' + (c.R == null ? '-' : f2(c.R) + 'R') + '</b>' + (p == null ? '' : ' (' + usd(p) + ')') + '<br>יעד מקסימלי: <b>' + (c.maxR == null ? '-' : f2(c.maxR) + 'R') + '</b> · ניצול היעד: <b>' + (c.util == null ? '-' : Math.round(c.util * 100) + '%') + '</b> · סטופ מיותר: <b>' + (c.unn == null ? '-' : Math.round(c.unn * 100) + '%') + '</b>') : 'מלא כניסה וסטופ כדי לראות חישוב חי';
    },
    readLink: function () {
      var l = document.getElementById('bt-q-link').value.trim(), m = document.getElementById('bt-q-msg'); if (!l) return;
      m.textContent = 'קורא את הצילום... (בפעם הראשונה כמה שניות)';
      readSnap(l).then(function (r) {
        var set = function (k, v) { var e = document.getElementById('bt-q-' + k); if (e && v != null) e.value = v; };
        ['dir', 'entry', 'stop', 'target', 'exit', 'maxT', 'minStop', 'date', 'time'].forEach(function (k) { set(k, r[k]); });
        btx.qcalc();
        m.textContent = 'נקרא. בדוק את המספרים, תקן אם צריך, ובחר סוג סטופ.' + (r.exit == null ? ' (לא זוהתה יציאה, מלא ידנית)' : '');
      }).catch(function (e) { m.textContent = 'לא הצלחתי לקרוא: ' + e.message; });
    },
    quickAdd: function () {
      var s = curS(), g = function (k) { return document.getElementById('bt-q-' + k).value; }, nv = function (k) { return g(k) === '' ? '' : +g(k); };
      var o = { dir: g('dir'), bias: g('bias'), entry: nv('entry'), stop: nv('stop'), target: nv('target'), exit: nv('exit'), maxT: nv('maxT'), minStop: nv('minStop'), stype: g('stype'), ok: g('ok'), err: g('err'), img: g('link') };
      if (g('date')) o.date = g('date'); if (g('time')) o.time = g('time');
      addTrade(s, o).then(function () { syncCount(s); render(); toast(); });
    },
    csv: function () {
      var s = curS(), cs = cols(s), rows = TR[s.id] || [];
      var head = ['#'].concat(cs.map(function (c) { return c.h; }));
      var lines = [head.map(csvCell).join(',')].concat(rows.map(function (t, i) {
        var c = calc(s, t);
        return [i + 1].concat(cs.map(function (col) { if (col.a) return col.a === 'plan' ? f2(c.plan) : col.a === 'R' ? f2(c.R) : col.a === 'maxR' ? f2(c.maxR) : c[col.a]; if (col.c) return t.chk && t.chk[col.c] === true ? 'כן' : 'לא'; return t[col.k]; })).map(csvCell).join(',');
      }));
      var blob = new Blob(['﻿' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' }), a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = (s.name || 'backtest') + '.csv'; document.body.appendChild(a); a.click(); a.remove();
    },
    cmt: function (i) {
      var s = curS(), t = TR[s.id][i], o = sheet('<b style="font-size:17px">הערות על עסקה #' + (i + 1) + '</b><div id="bt-cml" style="margin:10px 0">טוען...</div>' + (isAdmin ? '<textarea class="bt-in" id="bt-cmt" rows="3" placeholder="הערת מנטור..."></textarea><button class="bt-btn" onclick="btx.cmtSend(' + i + ')">שלח הערה</button>' : ''));
      var show = function (list) { document.getElementById('bt-cml').innerHTML = list.length ? list.map(function (c) { return '<div class="bt-cm">' + esc(c.text) + '<small>' + esc(c.authorName || '') + ' · ' + (c.createdAt && c.createdAt.seconds ? new Date(c.createdAt.seconds * 1000).toLocaleDateString('he-IL') : 'עכשיו') + '</small></div>'; }).join('') : '<div style="color:#9ca3af">אין הערות עדיין.</div>'; };
      trDoc(s, t).collection('comments').get().then(function (snap) { var l = snap.docs.map(function (d) { return d.data(); }); l.sort(function (a, b) { return ((a.createdAt && a.createdAt.seconds) || 9e12) - ((b.createdAt && b.createdAt.seconds) || 9e12); }); BT._cm = l; show(l); }).catch(function (e) { document.getElementById('bt-cml').textContent = 'שגיאה: ' + e.message; });
    },
    cmtSend: function (i) {
      var s = curS(), t = TR[s.id][i], tx = document.getElementById('bt-cmt').value.trim(); if (!tx) return;
      var c = { authorId: currentUser.uid, authorName: currentUser.displayName || 'מנטור', text: tx, createdAt: firebase.firestore.FieldValue.serverTimestamp() };
      trDoc(s, t).collection('comments').add(c).then(function () { var o = document.getElementById('bt-ov'); if (o) o.remove(); toast(); btx.cmt(i); });
    },
    addAn: function () {
      var s = curS(), L = AN[s.id], p = L[L.length - 1] || {}, a = { date: p.date || today(), q: p.q || 'Q1', bias: 'שורי', reason: '', liquidity: '', target: '', actualDirection: 'שורי', reachedTarget: 'לא', note: '', seq: L.length + 1, createdAt: firebase.firestore.FieldValue.serverTimestamp() };
      db.collection('strategies').doc(s.id).collection('analyses').add(a).then(function (ref) { a.id = ref.id; L.push(a); render(); toast(); });
    },
    edAn: function (el) { var s = curS(), a = AN[s.id][el.dataset.i], k = el.dataset.k; a[k] = el.value; db.collection('strategies').doc(s.id).collection('analyses').doc(a.id).set((function () { var p = {}; p[k] = el.value; return p; })(), { merge: true }).then(toast); render(); },
    delAn: function (i) { var s = curS(), a = AN[s.id][i]; if (!confirm('למחוק ניתוח #' + (i + 1) + '?')) return; db.collection('strategies').doc(s.id).collection('analyses').doc(a.id).delete().then(function () { AN[s.id].splice(i, 1); render(); }); },
    nextStage: function (n) { var s = curS(); if (n > 5) { alert('זה היה השלב האחרון.'); return; } persist(s, { currentStage: n }); alert('עברת לשלב ' + n + '. העסקאות החדשות יירשמו בשלב הזה.'); },
    mentor: function () { BT.view = 'mentor'; BT.ro = false; render(); },
    mopen: function (id) { BT.ro = true; BT.sid = id; BT.view = 'journal'; render(); },
    exitRo: function () { BT.ro = false; BT.sid = BT.list[0] && BT.list[0].id; BT.view = 'list'; render(); }
  });
  /* ============ סוף שלבים 2-4 ============ */

  function openBT() { showCalc('backtest'); BT.view = 'home'; load(); }

  /* ---------- כרטיס ב"כלים פנימיים" — לאדמין בלבד בשלב זה ---------- */
  var tries = 0;
  var timer = setInterval(function () {
    tries++;
    if (tries > 120) { clearInterval(timer); return; }
    if (typeof isAdmin === 'undefined' || !window.currentUser || !isAdmin) return;
    var ref = document.querySelector('.ext-card[onclick*=leveltest]');
    if (!ref) return;
    if (document.getElementById('bt-card')) { clearInterval(timer); return; }
    var c = document.createElement('div');
    c.className = 'ext-card'; c.id = 'bt-card';
    c.innerHTML = '<div class="ext-icon">📓</div><div class="ext-name">יומן בקטסט</div>';
    c.onclick = openBT;
    ref.parentNode.appendChild(c);
    clearInterval(timer);
  }, 1000);
})();

;(function(){try{var s=document.createElement("script");s.src="lesson1.js?t="+Date.now();document.body.appendChild(s)}catch(e){}})();
