/* IDT — יומן בקטסט (שלב 1: בית, אסטרטגיות, הגדרות) — נטען משורה אחת ב-index.html */
(function () {
  'use strict';
  if (window.__btLoaded) return; window.__btLoaded = true;

  var VERSION = 'bt-3';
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
  function strat() { return BT.list.find(function (s) { return s.id === BT.sid; }); }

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
    var on = BT.view === 'settings' || BT.view === 'new' ? 'list' : BT.view;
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
    else h = ({ home: vHome, list: vList, settings: vSettings, new: vNew, journal: vSoon, data: vSoon })[BT.view]();
    $('bt-c').innerHTML = h; nav();
    scr.scrollTop = 0; $('bt-c').scrollTop = 0;
  }

  function vHome() {
    var last = BT.list[0];
    var hero = '<img class="bt-hero" src="backtest-hero.jpg?' + VERSION + '" onerror="this.outerHTML=\'<div class=&quot;bt-herofb&quot;>כוח נבנה בחזרות</div>\'">';
    var cont = last ? '<div class="bt-card bt-cont" onclick="btx.open(\'' + last.id + '\')"><div style="display:flex;justify-content:space-between;align-items:center"><div><div style="font-weight:800;font-size:18px">ממשיכים מאיפה שעצרת</div><div style="color:#6b7280;margin-top:2px">' + esc(last.name) + ' · עסקאות שתועדו</div></div><span style="font-size:26px;color:#6b7280">‹</span></div><div class="bt-num" style="margin-top:12px">' + (last.tradeCount || 0) + ' / 100</div><div class="bt-bar"><i style="width:' + Math.min(100, last.tradeCount || 0) + '%"></i></div></div>' : '';
    var st = ['מגדירים אסטרטגיה', 'מתעדים 100 עסקאות', 'קוראים את המספרים', 'משפרים את השיטה'];
    return hero + cont + '<button class="bt-btn" onclick="btx.newS()">+ אסטרטגיה חדשה</button><button class="bt-btn l" onclick="btx.newS(\'sb\')">התחלה מתבנית IDT</button>' +
      '<div class="bt-h2">מהשיטה לנתונים</div><div class="bt-grid">' + st.map(function (s, i) { return '<div class="bt-step"><i>' + (i + 1) + '</i><b>' + s + '</b></div>'; }).join('') + '</div>';
  }

  function vList() {
    var h = '<div class="bt-h2" style="margin-top:12px">האסטרטגיות שלי</div>';
    if (!BT.list.length) h += '<div class="bt-card" style="color:#6b7280">עוד אין אסטרטגיות. פתח את הראשונה.</div>';
    BT.list.forEach(function (s) {
      h += '<div class="bt-card" style="cursor:pointer" onclick="btx.open(\'' + s.id + '\')"><div style="display:flex;justify-content:space-between"><b style="font-size:17px">' + esc(s.name) + '</b><span class="bt-chip">' + esc(s.asset || '') + '</span></div><div style="color:#6b7280;margin-top:4px">' + esc(s.software || '') + ' · ' + (s.checklist || []).length + ' רכיבי סטאפ</div><div class="bt-bar"><i style="width:' + Math.min(100, s.tradeCount || 0) + '%"></i></div><div class="bt-num" style="font-size:12px;color:#6b7280;font-weight:500;margin-top:4px">' + (s.tradeCount || 0) + ' / 100</div></div>';
    });
    return h + '<button class="bt-btn" onclick="btx.newS()">+ אסטרטגיה חדשה</button><button class="bt-btn l" onclick="btx.newS(\'sb\')">התחלה מתבנית IDT</button>';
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
    go: function (v) { BT.view = v; render(); },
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
    addComp: function () { var s = strat(), c = (s.checklist || []).concat([{ id: 'c' + Date.now(), name: 'רכיב חדש' }]); persist(s, { checklist: c }); render(); },
    delComp: function (i) { var s = strat(); if (!confirm('למחוק את הרכיב "' + s.checklist[i].name + '"?')) return; var c = s.checklist.slice(); c.splice(i, 1); persist(s, { checklist: c }); render(); }
  };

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
