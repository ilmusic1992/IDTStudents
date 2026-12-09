/* IDT 2027 — עיצוב חדש לעמוד הבית של התלמיד (תצוגה מקדימה למנהל בלבד) */
(function () {
  'use strict';
  if (window.__home27) return; window.__home27 = true;
  var C = function () { return window.lesson1 && window.lesson1.C; };

  var css = document.createElement('style');
  css.textContent = [
    '.h27-ov{position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:9998;display:flex;justify-content:center;overflow:auto}',
    '.h27{background:#faf7f2;width:100%;max-width:430px;min-height:100%;direction:rtl;font-family:Heebo,sans-serif;padding:16px 18px 30px;box-sizing:border-box;position:relative}',
    '.h27-bar{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px}',
    '.h27-bar select{border:1.5px solid #d1d5db;border-radius:8px;padding:5px;font:600 12px Heebo}',
    '.h27-x{background:#111;color:#fff;border:0;border-radius:8px;padding:6px 12px;font:700 12px Heebo;cursor:pointer}',
    '.h27 h1{font-size:28px;font-weight:900;margin:14px 0 2px;color:#111}',
    '.h27 .sub{font-size:17px;color:#6b7280;margin-bottom:16px}',
    '.h27-hero{position:relative;display:flex;border-radius:22px;overflow:hidden;background:linear-gradient(135deg,#eaf4ea,#f4f9f1);box-shadow:0 6px 20px rgba(0,0,0,.08);min-height:230px}',
    '.h27-hero .img{flex:0 0 42%;background:url(home-hero.jpg) center/cover no-repeat}',
    '.h27-hero .tx{flex:1;padding:16px 16px 16px 14px;display:flex;flex-direction:column;justify-content:center;border-radius:60px 0 0 60px / 120px 0 0 120px;background:linear-gradient(135deg,#eaf4ea,#f4f9f1);margin-right:-18px;position:relative}',
    '.h27-hero small{font-size:14px;color:#374151}.h27-hero .tt{font-size:25px;font-weight:900;margin:6px 0 2px;line-height:1.2;color:#111}',
    '.h27-hero .ln{font-size:14px;color:#4b5563}',
    '.h27-pg{height:7px;border-radius:4px;background:#c8d9c8;margin:12px 0;overflow:hidden;direction:rtl}.h27-pg i{display:block;height:100%;background:#14532d;border-radius:4px}',
    '.h27-go{background:#14532d;color:#fff;border:0;border-radius:12px;padding:12px;font:800 15px Heebo;cursor:pointer;box-shadow:0 4px 10px rgba(20,83,45,.3)}',
    '.h27 h2{font-size:21px;font-weight:900;margin:22px 0 10px}',
    '.h27-tl{display:grid;grid-template-columns:1fr 1fr;gap:12px}',
    '.h27-t{border-radius:18px;padding:16px 10px;text-align:center;cursor:pointer;box-shadow:0 3px 12px rgba(0,0,0,.06)}',
    '.h27-t .e{font-size:42px}.h27-t b{display:block;font-size:17px;margin-top:6px}.h27-t span{font-size:13px;color:#6b7280}',
    '.h27-task{margin-top:14px;background:#fff;border:2px solid #16a34a;border-radius:16px;padding:12px 14px}.h27-task b{color:#15803d;font-size:13px}.h27-task div{font-weight:800;font-size:16px;margin-top:4px}',
    '.h27-row{margin-top:14px;background:#fff;border-radius:16px;padding:14px 16px;display:flex;align-items:center;gap:12px;box-shadow:0 3px 12px rgba(0,0,0,.05);cursor:pointer}',
    '.h27-ic{width:42px;height:42px;border-radius:12px;background:#ecfdf5;display:flex;align-items:center;justify-content:center;font-size:22px;flex:none}',
    '.h27-rt{flex:1;text-align:right}.h27-rt b{font-size:17px}.h27-rt div{color:#6b7280;font-size:14px}.h27-ch{font-size:24px;color:#6b7280}',
    '.h27{padding-bottom:90px}',
    '.h27-nav{position:sticky;bottom:-30px;margin:26px -18px -30px;background:#fff;border-top:1px solid #e5e7eb;display:flex;padding:8px 6px 10px}',
    '.h27-nav div{flex:1;text-align:center;font-size:13px;font-weight:700;color:#4b5563;cursor:pointer;padding:6px 0;border-radius:14px}.h27-nav div span{display:block;font-size:22px}.h27-nav div.on{color:#15803d;background:#ecfdf5}',
    '.h27-pvb{display:block;width:100%;margin:10px 0;background:#f0fdf4;border:1.5px dashed #16a34a;color:#15803d;border-radius:12px;padding:10px;font:700 13px Heebo;cursor:pointer}'
  ].join('');
  document.head.appendChild(css);

  function nextTopic(s) {
    var c = C(), t = c.trk(s), E = c;
    if (t === 'course') { for (var i = 0; i < c.ANCHORS.length; i++) if (!(s.anchors && s.anchors['a' + i])) return c.ANCHORS[i]; return c.ANCHORS[7]; }
    if (t === 'pkg' && s.pkgType === 'focus') { var tp = (s.topics || []).filter(function (x) { return (s.topicsDone || []).indexOf(x) < 0; }); return tp[0] || 'סיכום והמשך'; }
    var st = c.stageOf(s); return 'שלב ' + st + ' – ' + c.STAGES[st];
  }
  function openPage(p) { var o = document.getElementById('h27-ov'); if (o) o.remove(); showPage(p); }

  function paint(s, tasks, count, nx) {
    var c = C(), ov = document.getElementById('h27-ov'); if (!ov) return;
    var total = parseInt(s.totalLessons) || 0, pct = total ? Math.min(100, Math.round(count / total * 100)) : 0;
    var first = (s.name || s.email || '').split(' ')[0];
    var opts = (window.allStudents || []).filter(function (x) { return !x.archived; }).map(function (x) { return '<option value="' + x.id + '"' + (x.id === s.id ? ' selected' : '') + '>' + c.E(window.adminName ? adminName(x) : x.name) + '</option>'; }).join('');
    var h = '<div class="h27"><div class="h27-bar"><button class="h27-x" onclick="document.getElementById(\'h27-ov\').remove()">סגור תצוגה</button><select onchange="home27.open(this.value)">' + opts + '</select></div>' +
      '<h1>טוב שחזרת, ' + c.E(first) + ' 👋</h1><div class="sub">ממשיכים מאיפה שעצרת</div>' +
      '<div class="h27-hero"><div class="tx"><small>השיעור שלך</small><div class="tt">' + c.E(nextTopic(s)) + '</div>' + (total ? '<div class="ln">שיעור ' + Math.min(count + 1, total) + ' מתוך ' + total + '</div><div class="h27-pg"><i style="width:' + pct + '%"></i></div>' : '<div class="h27-pg"><i style="width:0"></i></div>') + '<button class="h27-go" onclick="home27.go(\'lessons\')">המשך לשיעור</button></div><div class="img"></div></div>';
    if (tasks) h += '<div class="h27-task"><b>🎯 המשימה שלי השבוע</b><div>' + c.E(tasks.task) + '</div></div>';
    h += '<h2>מה בא לך לתרגל?</h2><div class="h27-tl"><div class="h27-t" style="background:linear-gradient(135deg,#f5ecd7,#fbf6ea)" onclick="home27.milon()"><div class="e">📖</div><b>מילון המושגים</b><span>כל המושגים במקום אחד</span></div><div class="h27-t" style="background:linear-gradient(135deg,#e6f3e6,#f2faf2)" onclick="home27.bt()"><div class="e">📈</div><b>בקטסט</b><span>תרגול על הגרף</span></div></div>' +
      nextRow(nx) +
      '<div class="h27-row" onclick="home27.go(\'lessons\')"><div class="h27-ic">📚</div><div class="h27-rt"><b>השיעורים שלי</b><div>סיכומים ומשימות</div></div><span class="h27-ch">‹</span></div>' +
      '<div class="h27-nav">' + [['home', 'בית', '🏠'], ['lessons', 'שיעורים', '📖'], ['trading', 'מסחר', '📈'], ['extensions', 'כלים', '🧰']].map(function (n) { return '<div class="' + (n[0] === 'home' ? 'on' : '') + '" onclick="home27.go(\'' + n[0] + '\')"><span>' + n[2] + '</span>' + n[1] + '</div>'; }).join('') + '</div></div>';
    ov.innerHTML = h;
  }
  var DAYS = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];
  function nextRow(nx) {
    var bk = document.getElementById('booking-btn-home'), url = bk && bk.href && bk.getAttribute('href');
    if (nx && nx.date) {
      var d = new Date(nx.date + 'T12:00:00'), dd = d.getDate() + '/' + (d.getMonth() + 1);
      return '<div class="h27-row" onclick="home27.go(\'lessons\')"><div class="h27-ic">📅</div><div class="h27-rt"><b>השיעור הבא שלי</b><div>יום ' + DAYS[d.getDay()] + ' · ' + dd + (nx.time ? ' · ' + nx.time : '') + '</div></div><span class="h27-ch">‹</span></div>';
    }
    return '<div class="h27-row" onclick="' + (url ? 'window.open(\'' + url + '\',\'_blank\')' : '') + '"><div class="h27-ic">📅</div><div class="h27-rt"><b>השיעור הבא שלי</b><div>עוד לא נקבע · לחץ לקביעת שיעור</div></div><span class="h27-ch">‹</span></div>';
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
