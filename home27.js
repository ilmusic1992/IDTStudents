/* IDT 2027 — עיצוב חדש לעמוד הבית של התלמיד (תצוגה מקדימה למנהל בלבד) */
(function () {
  'use strict';
  if (window.__home27) return; window.__home27 = true;
  var C = function () { return window.lesson1 && window.lesson1.C; };
  var G = '#1f5d3a';

  function svg(p, s, sw) { return '<svg width="' + (s || 30) + '" height="' + (s || 30) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (sw || 1.8) + '" stroke-linecap="round" stroke-linejoin="round">' + p + '</svg>'; }
  var IC = {
    home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
    book: '<path d="M2 5c3-1 7-1 10 1 3-2 7-2 10-1v14c-3-1-7-1-10 1-3-2-7-2-10-1z"/><path d="M12 6v14"/>',
    chart: '<path d="M3 17l5-5 4 3 8-9"/><path d="M15 6h5v5"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/>',
    chev: '<path d="M15 5l-7 7 7 7"/>',
    notes: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M9 8h6M9 12h6M9 16h4"/>'
  };
  var CANDLES = '<svg width="74" height="74" viewBox="0 0 80 80" fill="none" stroke="' + G + '" stroke-width="3" stroke-linecap="round"><rect x="10" y="34" width="12" height="20" rx="3"/><path d="M16 26v8M16 54v8"/><rect x="34" y="24" width="12" height="22" rx="3"/><path d="M40 14v10M40 46v8"/><rect x="58" y="10" width="12" height="20" rx="3"/><path d="M64 4v6M64 30v8"/><path d="M8 66c20 2 44-10 66-30" stroke="#c9a55a" stroke-width="2.5"/></svg>';
  var BOOKM = '<svg width="74" height="74" viewBox="0 0 80 80" fill="none" stroke="' + G + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M6 14c10-4 24-3 34 4 10-7 24-8 34-4v46c-10-4-24-3-34 4-10-7-24-8-34-4z"/><path d="M40 18v46"/><path d="M52 40v22l6-5 6 5V36" fill="#d9b66a" stroke="#c9a55a"/></svg>';

  var css = document.createElement('style');
  css.textContent = [
    '.h27-ov{position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:9998;display:flex;justify-content:center;align-items:flex-start;overflow:auto}',
    '.h27{background:radial-gradient(circle at 0 0,#fff4d6 0,rgba(255,244,214,0) 45%),#faf6ef;width:100%;max-width:430px;min-height:100vh;direction:rtl;font-family:Heebo,sans-serif;padding:0 20px 100px;box-sizing:border-box;position:relative;color:#111}',
    '.h27-adm{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 0}',
    '.h27-adm select{border:1.5px solid #d1d5db;border-radius:8px;padding:5px;font:600 12px Heebo;max-width:55%}',
    '.h27-x{background:#111;color:#fff;border:0;border-radius:8px;padding:6px 12px;font:700 12px Heebo;cursor:pointer}',
    '.h27-top{display:flex;justify-content:space-between;align-items:center;padding:14px 0 12px;border-bottom:1px solid #e5e1d8}',
    '.h27-logo{display:flex;flex-direction:column;align-items:flex-end;line-height:1}',
    '.h27-logo b{font-size:36px;font-weight:900;letter-spacing:-1px;display:flex;align-items:center;gap:5px;direction:ltr}.h27-logo b:before{content:"";width:7px;height:30px;background:#22c55e;border-radius:2px}',
    '.h27-logo small{font-size:11px;color:#374151;margin-top:3px;font-weight:600}',
    '.h27-av{width:46px;height:46px;border-radius:50%;background:linear-gradient(135deg,#1f7a3f,#14532d);color:#fff;font-weight:800;font-size:20px;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 8px rgba(20,83,45,.35)}',
    '.h27 h1{font-size:36px;font-weight:900;margin:26px 0 4px;line-height:1.15;display:flex;align-items:center;gap:10px}',
    '.h27 .sub{font-size:21px;color:#6b6b6b;margin-bottom:22px}',
    '.h27-hero{position:relative;display:flex;border-radius:28px;overflow:hidden;background:#e7f1e5;box-shadow:0 10px 28px rgba(60,80,50,.15),0 0 0 1px rgba(255,255,255,.6) inset;min-height:250px}',
    '.h27-hero .tx{flex:1 1 56%;padding:20px 20px 20px 16px;display:flex;flex-direction:column;justify-content:center;background:linear-gradient(135deg,#e9f3e7,#f6faf3);border-radius:0 0 0 0;position:relative;z-index:2;clip-path:none}',
    '.h27-hero .img{flex:0 0 46%;background:url(home-hero.jpg?v=2) 40% 55%/cover no-repeat;position:relative}',
    '.h27-hero .img:after{content:"";position:absolute;inset:0 0 0 auto;width:60px;background:linear-gradient(90deg,rgba(233,243,231,0),#e9f3e7)}',
    '.h27-hero small{font-size:20px;color:#2b2b2b}.h27-hero .tt{font-size:34px;font-weight:900;margin:8px 0 6px;line-height:1.1}',
    '.h27-hero .ln{font-size:19px;color:#374151}',
    '.h27-pg{height:8px;border-radius:5px;background:#bfd0bf;margin:14px 0 16px;overflow:hidden}.h27-pg i{display:block;height:100%;background:#14532d;border-radius:5px;margin-right:0}',
    '.h27-go{background:linear-gradient(180deg,#1f6b44,#14532d);color:#fff;border:0;border-radius:14px;padding:15px;font:800 21px Heebo;cursor:pointer;box-shadow:0 6px 14px rgba(20,83,45,.35)}',
    '.h27 h2{font-size:28px;font-weight:900;margin:30px 0 14px}',
    '.h27-tl{display:grid;grid-template-columns:1fr 1fr;gap:16px}',
    '.h27-t{border-radius:24px;padding:22px 12px 20px;text-align:center;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.07);min-height:150px;display:flex;flex-direction:column;align-items:center;justify-content:center;border:1px solid rgba(255,255,255,.7)}',
    '.h27-t b{display:block;font-size:23px;font-weight:900;margin-top:10px}.h27-t span{font-size:16px;color:#6b6b6b;margin-top:2px}',
    '.h27-task{margin-top:16px;background:#fff;border:2px solid #16a34a;border-radius:20px;padding:14px 16px}.h27-task b{color:#15803d;font-size:15px}.h27-task div{font-weight:800;font-size:19px;margin-top:4px}',
    '.h27-row{margin-top:18px;background:#fff;border-radius:24px;padding:22px 20px;display:flex;align-items:center;gap:16px;box-shadow:0 6px 18px rgba(0,0,0,.07);cursor:pointer}',
    '.h27-ic{color:' + G + ';flex:none;display:flex}',
    '.h27-rt{flex:1;text-align:right}.h27-rt b{font-size:24px;font-weight:900;display:block}.h27-rt div{color:#6b6b6b;font-size:20px;margin-top:2px}.h27-ch{color:#374151;display:flex}',
    '.h27-nav{position:sticky;bottom:0;margin:30px -20px 0;background:rgba(255,255,255,.96);border-top:1px solid #e5e7eb;display:flex;padding:10px 10px 14px;box-shadow:0 -6px 18px rgba(0,0,0,.05)}',
    '.h27-nav div{flex:1;text-align:center;font-size:16px;font-weight:700;color:#374151;cursor:pointer;padding:8px 0;border-radius:22px;display:flex;flex-direction:column;align-items:center;gap:3px}.h27-nav div.on{color:#15803d;background:#e5f3e8}',
    '.h27-g{display:grid;grid-template-areas:"hero" "task" "tiles" "rows"}',
    '.h27-hero{grid-area:hero}.h27-task{grid-area:task}.h27-tiles{grid-area:tiles}.h27-rows{grid-area:rows}',
    /* ───── גרסת מחשב ───── */
    '.h27.web{max-width:1180px;padding:0 56px 60px;background:radial-gradient(circle at 100% 0,#fff4d6 0,rgba(255,244,214,0) 40%),radial-gradient(circle at 0 100%,#e9f3e7 0,rgba(233,243,231,0) 40%),#faf6ef}',
    '.h27.web .h27-adm{padding:10px 0}',
    '.h27.web .h27-top{padding:22px 0 18px;position:relative}.h27.web .h27-logo b{font-size:44px}.h27.web .h27-logo b:before{height:36px}.h27.web .h27-av{width:52px;height:52px}',
    '.h27.web .h27-nav{position:absolute;top:66px;bottom:auto;height:auto;left:50%;transform:translateX(-50%);margin:0;padding:6px;background:#fff;border:1px solid #e5e7eb;border-radius:999px;box-shadow:0 4px 14px rgba(0,0,0,.06);gap:4px;width:auto}',
    '.h27.web .h27-nav div{flex-direction:row;padding:10px 22px;gap:8px;font-size:16px}.h27.web .h27-nav svg{width:22px;height:22px}',
    '.h27.web h1{font-size:50px;margin:44px 0 6px}.h27.web .sub{font-size:24px;margin-bottom:34px}',
    '.h27.web .h27-g{grid-template-columns:1.7fr 1fr;grid-template-areas:"hero task" "hero rows" "tiles rows";gap:28px;align-items:start}',
    '.h27.web .h27-hero{min-height:380px;align-self:stretch;border-radius:34px}.h27.web .h27-hero .tx{padding:36px 40px 36px 28px}',
    '.h27.web .h27-hero small{font-size:24px}.h27.web .h27-hero .tt{font-size:54px;margin:12px 0 10px}.h27.web .h27-hero .ln{font-size:23px}',
    '.h27.web .h27-hero .img{flex:0 0 48%}.h27.web .h27-go{font-size:23px;padding:18px;align-self:flex-start;min-width:260px}',
    '.h27.web .h27-task{margin-top:0}.h27.web .h27-rows .h27-row:first-child{margin-top:0}',
    '.h27.web h2{font-size:30px;margin:0 0 16px}.h27.web .h27-tl{gap:24px}.h27.web .h27-t{min-height:190px}.h27.web .h27-t b{font-size:26px}.h27.web .h27-t span{font-size:18px}',
    '.h27.web .h27-row{transition:transform .15s}.h27.web .h27-row:hover,.h27.web .h27-t:hover{transform:translateY(-3px)}',
    '.h27-pvb{display:block;width:100%;margin:10px 0;background:#f0fdf4;border:1.5px dashed #16a34a;color:#15803d;border-radius:12px;padding:10px;font:700 13px Heebo;cursor:pointer}'
  ].join('');
  document.head.appendChild(css);

  function nextTopic(s) {
    var c = C(), t = c.trk(s);
    if (t === 'course') { for (var i = 0; i < c.ANCHORS.length; i++) if (!(s.anchors && s.anchors['a' + i])) return c.ANCHORS[i]; return c.ANCHORS[7]; }
    if (t === 'pkg' && s.pkgType === 'focus') { var tp = (s.topics || []).filter(function (x) { return (s.topicsDone || []).indexOf(x) < 0; }); return tp[0] || 'סיכום והמשך'; }
    var st = c.stageOf(s); return c.STAGES[st];
  }
  function openPage(p) { var o = document.getElementById('h27-ov'); if (o) o.remove(); showPage(p); }
  var DAYS = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];
  function row(ic, t, sub, click) {
    return '<div class="h27-row" onclick="' + click + '"><div class="h27-ic">' + svg(ic, 46, 1.6) + '</div><div class="h27-rt"><b>' + t + '</b><div>' + sub + '</div></div><span class="h27-ch">' + svg(IC.chev, 26, 2) + '</span></div>';
  }
  function nextRow(nx) {
    var bk = document.getElementById('booking-btn-home'), url = bk && bk.getAttribute('href');
    if (nx && nx.date) {
      var d = new Date(nx.date + 'T12:00:00');
      return row(IC.cal, 'השיעור הבא שלי', 'יום ' + DAYS[d.getDay()] + (nx.time ? ' · ' + nx.time : ' · ' + d.getDate() + '/' + (d.getMonth() + 1)), "home27.go('lessons')");
    }
    return row(IC.cal, 'השיעור הבא שלי', 'עוד לא נקבע · לקביעת שיעור', url ? "window.open('" + url + "','_blank')" : '');
  }

  function paint(s, tasks, count, nx) {
    var c = C(), ov = document.getElementById('h27-ov'); if (!ov) return;
    var total = parseInt(s.totalLessons) || 0, pct = total ? Math.min(100, Math.round(count / total * 100)) : 0;
    var nm = s.name || s.email || '', first = nm.split(' ')[0];
    var opts = (window.allStudents || []).filter(function (x) { return !x.archived; }).map(function (x) { return '<option value="' + x.id + '"' + (x.id === s.id ? ' selected' : '') + '>' + c.E(window.adminName ? adminName(x) : x.name) + '</option>'; }).join('');
    var web = home27.web != null ? home27.web : window.innerWidth >= 900;
    var h = '<div class="h27' + (web ? ' web' : '') + '"><div class="h27-adm"><button class="h27-x" onclick="document.getElementById(\'h27-ov\').remove()">סגור תצוגה</button><span><button class="h27-x" style="background:' + (web ? '#9ca3af' : '#111') + '" onclick="home27.view(false)">📱 טלפון</button> <button class="h27-x" style="background:' + (web ? '#111' : '#9ca3af') + '" onclick="home27.view(true)">🖥 מחשב</button></span><select onchange="home27.open(this.value)">' + opts + '</select></div>' +
      '<div class="h27-top"><div class="h27-logo"><b>IDT</b><small>איתמר דיי טריידינג</small></div><div class="h27-av">' + c.E(nm.charAt(0).toUpperCase()) + '</div></div>' +
      '<h1>טוב שחזרת, ' + c.E(first) + ' <span style="font-size:30px">👋</span></h1><div class="sub">ממשיכים מאיפה שעצרת</div>' +
      '<div class="h27-g"><div class="h27-hero"><div class="tx"><small>השיעור שלך</small><div class="tt">' + c.E(nextTopic(s)) + '</div>' + (total ? '<div class="ln">שיעור ' + Math.min(count + 1, total) + ' מתוך ' + total + '</div>' : '') + '<div class="h27-pg"><i style="width:' + pct + '%"></i></div><button class="h27-go" onclick="home27.go(\'lessons\')">המשך לשיעור</button></div><div class="img"></div></div>';
    if (tasks) h += '<div class="h27-task"><b>🎯 המשימה שלי השבוע</b><div>' + c.E(tasks.task) + '</div></div>';
    h += '<div class="h27-tiles"><h2>מה בא לך לתרגל?</h2><div class="h27-tl">' +
      '<div class="h27-t" style="background:linear-gradient(135deg,#e3efe2,#f3f8f1)" onclick="home27.bt()">' + CANDLES + '<b>בקטסט</b><span>תרגול על הגרף</span></div>' +
      '<div class="h27-t" style="background:linear-gradient(135deg,#f4ead3,#fbf6ea)" onclick="home27.milon()">' + BOOKM + '<b>מילון המושגים</b><span>כל המושגים במקום אחד</span></div></div></div>' +
      '<div class="h27-rows">' + nextRow(nx) + row(IC.notes, 'השיעורים שלי', 'סיכומים ומשימות', "home27.go('lessons')") + '</div></div>' +
      '<div class="h27-nav">' + [['home', 'בית'], ['book', 'שיעורים'], ['chart', 'מסחר'], ['grid', 'כלים']].map(function (n, i) { var pg = ['home', 'lessons', 'trading', 'extensions'][i]; return '<div class="' + (i === 0 ? 'on' : '') + '" onclick="home27.go(\'' + pg + '\')">' + svg(IC[n[0]], 30, 1.8) + n[1] + '</div>'; }).join('') + '</div></div>';
    ov.innerHTML = h;
  }
  window.home27 = {
    preview: function () {
      var l = (window.allStudents || []).filter(function (x) { return !x.archived; })[0]; if (!l) return;
      var ov = document.getElementById('h27-ov'); if (!ov) { ov = document.createElement('div'); ov.id = 'h27-ov'; ov.className = 'h27-ov'; document.body.appendChild(ov); }
      this.open(l.id);
    },
    open: function (id) {
      var s = C().stu(id); if (!s) return;
      db.collection('lessons').where('studentId', '==', id).get().then(function (snap) {
        var arr = [], fut = [], td = new Date().toISOString().slice(0, 10);
        snap.forEach(function (d) { var l = d.data(); if (l.task && (l.date || '') <= td) arr.push(l); if ((l.date || '') >= td) fut.push(l); });
        arr.sort(function (a, b) { return (b.date || '').localeCompare(a.date || ''); }); fut.sort(function (a, b) { return (a.date || '').localeCompare(b.date || ''); });
        var st = (window.lessonStats || {})[id] || { count: snap.size };
        paint(s, arr[0], window.usedLessons ? usedLessons(s, st) : snap.size, fut[0]);
      });
    },
    web: null,
    view: function (w) { this.web = w; var s = document.querySelector('.h27-adm select'); if (s) this.open(s.value); },
    go: function (p) { openPage(p); },
    milon: function () { window.open('milon/', '_blank'); },
    bt: function () { var o = document.getElementById('h27-ov'); if (o) o.remove(); var cards = [].slice.call(document.querySelectorAll('.ext-card,.ext-item,[class*=ext]')).filter(function (e) { return /יומן בקטסט/.test(e.innerText || ''); }); if (cards[0]) cards[0].click(); else alert('הבקטסט עדיין לא פתוח לתלמידים'); }
  };

  var tries = 0, tm = setInterval(function () {
    tries++;
    if (window.isAdmin && document.getElementById('l1-board') && !document.getElementById('h27-btn')) {
      var b = document.createElement('button'); b.id = 'h27-btn'; b.className = 'h27-pvb'; b.textContent = '👁 תצוגה מקדימה: עמוד בית חדש לתלמיד'; b.onclick = function () { window.home27.preview(); };
      var bd = document.getElementById('l1-board'); bd.parentNode.insertBefore(b, bd); clearInterval(tm);
    }
    if (tries > 120) clearInterval(tm);
  }, 1000);
})();
