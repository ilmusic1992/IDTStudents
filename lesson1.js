/* IDT 2027 — שיעור איפוס, סיכום+משימה, מסלול/שלבים, לוח מנטור, סיור, מעבר מסלול, אופן לימוד
   קובץ הרחבה נפרד. להסרה: למחוק את שורת הטעינה בסוף backtest.js */
(function () {
  'use strict';
  if (window.__lesson1) return; window.__lesson1 = true;

  var STAGES = ['אבחון', 'יסודות', 'מבנה', 'אזורים', 'זמן', 'מודל מסחר', 'ניהול סיכונים', 'בקטסט', 'פורוורד', 'חשבון חי'];
  var GATES = ['שאלון אבחון הושלם', 'מבחן יסודות עבר / קורא גרף ומבין מה זז', 'מסמן מבנה נכון ב-20 גרפים', 'מזהה אזורים רלוונטיים ברגל של הסוויפ ב-20 דוגמאות', 'יודע מתי לחפש ומתי לא (חלונות זמן)', 'מזהה את הסטאפ לפי צ\'קליסט ב-30 דוגמאות', 'תוכנית סיכון כתובה (מחשבון יעד)', '50–100 עסקאות מתועדות בבקטסט', '50–100 עסקאות בסימולציה עם יומן', 'עקביות לאורך חודש בחשבון קטן'];
  var ANCHORS = ['איפוס', 'מבנה', 'אזורים', 'זמן', 'מודל', 'ניהול סיכונים', 'בקטסט', 'סיכום והמשך'];
  var TOPICS = ['מבנה', 'נזילות', 'אזורים (FVG, OB)', 'זמן וסשנים', 'מודל מסחר', 'ניהול סיכונים', 'מנטלי', 'בקטסט', 'Prop Firms', 'אחר'];
  var WHAT_FULL = ['כל שיעור הוא עד 45 דקות: בדיקת שיעורי בית, אחר כך חומר חדש, ובסוף מה עושים עד השיעור הבא.', 'בסוף כל שיעור כותבים ביחד סיכום באתר וקובעים משימה מדידה.', 'השיעור הבא נפתח מבדיקת המשימה.'];
  var WHAT_PREP = ['המכינה קצרה וממוקדת בבסיס. בסוף כל מפגש כותבים ביחד סיכום קצר.', 'קובעים משימה אחת עד המפגש הבא, והמפגש הבא נפתח מבדיקתה.'];
  var TOUR = [
    ['🔑', 'איך מתחברים', 'כניסה עם המייל שלך לעמוד האישי באתר.', 'כך כל השיעורים, המשימות והכלים שלך נמצאים במקום אחד, מכל מכשיר.'],
    ['📝', 'סיכומי שיעורים ומשימות', 'אחרי כל שיעור נכתב כאן סיכום ומשימה מדידה.', 'אתה תמיד יודע מה למדנו ומה לעשות עד השיעור הבא.'],
    ['🧪', 'בקטסט', 'יומן שבו מתעדים עסקאות על נתוני עבר לפי הכללים שלך.', 'מוכיחים לעצמך שהשיטה עובדת לפני שמסכנים כסף.'],
    ['📓', 'יומן מסחר', 'תיעוד של כל עסקה: כניסה, יציאה, ורגש.', 'רואים מה עובד, מה לא, ואיפה לשפר.'],
    ['📖', 'מילון', 'הסבר קצר לכל מושג בשוק ההון והמסחר.', 'לא מבין מושג באמצע שיעור או מסחר? בודקים בשנייה.'],
    ['🎯', 'מחשבון יעד', 'מחשבון שמתרגם יעד רווח לגודל פוזיציה וסיכון.', 'בונים תוכנית סיכון כתובה במקום לנחש.'],
    ['💬', 'יצירת קשר', 'דרך מהירה לפנות אליי מתוך האתר.', 'שאלה בין שיעורים? אתה לא מחכה לשבוע הבא.']
  ];
  var ALIGN_EXP = [
    ['1. לנהל יומן מסחר', 'כל עסקה היא הזדמנות ללמוד. אני מצפה שתתעד את המסחר שלך בצורה מסודרת, כדי שנוכל להבין מה עובד, מה לא עובד ואיפה צריך להשתפר.'],
    ['2. לקבוע שיעור על בסיס שבועי', 'ההתקדמות דורשת רציפות. אני מצפה שניפגש לפחות פעם בשבוע, ושאתה תהיה אחראי לקבוע את השיעור ולהגיע אליו מוכן.'],
    ['3. להיות חלק מהקהילה הקטנה והפרטית שלי', 'הקהילה הפרטית שלי בבויילר היא חלק משמעותי מהתהליך שלנו. יהיו שם תכנים, לייבים, והפתעות, והכי חשוב אנשים שנמצאים באותה דרך. אני מצפה שתהיה מחובר, תיקח חלק ותראה נוכחות.', 'noprep'],
    ['4. (לפי מסלול)', null, 'noprep'],
    ['5. להיות סוחר — לא מהמר', 'אני לא מחפש שתעשה "מכה". אני רוצה שתלמד לעבוד נכון: לעמוד ביעדים, לבצע משימות, לכבד את הכללים, לנהל סיכון, ללמוד מהטעויות, ולהיות עקבי גם כשלא הולך. המטרה שלי היא לא שתדע לעשות טרייד טוב. המטרה שלי היא שתדע להיות סוחר.']
  ];
  var EXP4_COACH = ['להיות נוכח בקהילה בבויילר', 'החדר מסחר בבויילר הוא אחד הדברים שמבדילים את הקהילה הזו מאחרות. ככל שתהיה יותר נוכח, תשאל, תשתף ותראה את העבודה שלך, תהיה חשוף לסוחרים ברמות הכי גבוהות וגם אני אוכל להכיר אותך טוב יותר ולתת לך מעטפת מדויקת יותר. אל תחכה רק לשיעור שלנו כדי לעבוד על עצמך.'];
  var EXP4_COURSE = ['להיות נוכח בלייב השבועי ובקהילה', 'הלייב השבועי הוא המקום שבו רואים את החומר עובד בזמן אמת על הגרף. ככל שתהיה יותר נוכח, תשאל ותשתף בקבוצה, כך תתקדם מהר יותר ואני אוכל להכיר אותך טוב יותר ולתת לך מעטפת מדויקת יותר. אל תחכה רק לשיעור שלנו כדי לעבוד על עצמך.'];
  var BRING = 'אני מביא איתי את הידע, הניסיון, הליווי והכלים שאני יכול לתת לך. אבל את העבודה אי אפשר לעשות במקומך. אני יכול להראות לך את הדרך. את הצעדים — אתה צריך לעשות. אם שנינו נעשה את החלק שלנו, יש לנו אפשרות לבנות כאן תהליך משמעותי באמת.';
  var INTRO = 'לפני שמתחילים את הדרך שלנו יחד, חשוב לי להבין מי אתה, מאיפה אתה מגיע ולאן אתה רוצה להגיע. המטרה שלי היא לא רק ללמד אותך מסחר, אלא לעזור לך לבנות דרך עבודה נכונה ולהפוך לסוחר עצמאי, עקבי וממושמע.';
  var MODES = ['', 'פרונטלי', 'זום', 'משולב'];

  function E(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function stu(id) { return (window.allStudents || []).find(function (x) { return x.id === id; }); }
  function today() { return new Date().toISOString().slice(0, 10); }
  function trk(s) { var t = (s && s.studentType) || ''; if (/מכינה/.test(t)) return 'prep'; if (/קורס/.test(t)) return 'course'; if (/ליווי/.test(t)) return 'coach'; if (/חבילה/.test(t)) return 'pkg'; return ''; }
  function r1(s) { return (s && s.r1) || {}; }
  function setPath(s, path, val) {
    var p = path.split('.'), o = s, i;
    for (i = 0; i < p.length - 1; i++) { o[p[i]] = o[p[i]] || {}; o = o[p[i]]; }
    o[p[p.length - 1]] = val;
    var up = {}; up[path] = val;
    return db.collection('users').doc(s.id).update(up).catch(function (e) { alert('שגיאה בשמירה: ' + e.message); });
  }
  function stageOf(s) { var n = parseInt(s.stage); return isNaN(n) ? 0 : n; }
  function gateText(s, n) { return (s.gateText && s.gateText['g' + n]) || GATES[n]; }

  var css = document.createElement('style');
  css.textContent = [
    '.r1-tabs{display:flex;gap:4px;margin:4px 0 14px;border-bottom:1px solid #e5e7eb}',
    '.r1-tab{padding:9px 13px;font:700 14px Heebo,sans-serif;color:#6b7280;cursor:pointer;border-bottom:3px solid transparent;margin-bottom:-1px}',
    '.r1-tab.on{color:var(--green,#16a34a);border-bottom-color:var(--green,#16a34a)}',
    '.r1-panel{display:none}',
    '#student-modal .modal.r1-on > :not(.modal-header):not(.r1-tabs):not(.r1-panel){display:none !important}',
    '#student-modal .modal.r1-on .r1-panel{display:block}',
    '.r1-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}',
    '.r1-chip{background:#f0fdf4;color:#15803d;padding:3px 10px;border-radius:99px;font-weight:700;font-size:12px;display:inline-block}',
    '.r1-chip.warn{background:#fef3c7;color:#92400e}.r1-chip.gray{background:#f3f4f6;color:#4b5563}',
    '.r1-part{border:1px solid #e5e7eb;border-radius:12px;margin-bottom:10px;background:#fff;overflow:hidden}',
    '.r1-ph{display:flex;align-items:center;gap:10px;padding:12px 14px;cursor:pointer}',
    '.r1-num{width:30px;height:30px;border-radius:50%;background:#dcfce7;color:#15803d;font-weight:800;display:flex;align-items:center;justify-content:center;flex:none}',
    '.r1-num.ok{background:#16a34a;color:#fff}',
    '.r1-title{font-weight:800;font-size:16px;flex:1}',
    '.r1-body{padding:0 14px 14px;line-height:1.65;font-size:15px}',
    '.r1-body ul{margin:0;padding-inline-start:20px}.r1-body li{margin-bottom:6px}',
    '.r1-soon{color:#9ca3af;font-size:14px}',
    '.r1-lbl{display:block;font-weight:700;font-size:13px;margin:10px 0 4px;color:#374151}',
    '.r1-in{width:100%;box-sizing:border-box;padding:9px 11px;border:1.5px solid #d1d5db;border-radius:8px;font:14px Heebo,sans-serif;outline:none;background:#fff}',
    '.r1-ro{background:#f9fafb;color:#374151}',
    '.r1-btn{background:#16a34a;color:#fff;border:0;border-radius:10px;padding:10px 16px;font:700 14px Heebo,sans-serif;cursor:pointer;margin:6px 6px 0 0}',
    '.r1-btn.sec{background:#f3f4f6;color:#111}.r1-btn.red{background:#fee2e2;color:#991b1b}.r1-btn:disabled{opacity:.4}',
    '.r1-box{background:#f9fafb;border-radius:10px;padding:10px 12px;margin:8px 0;font-size:14px;line-height:1.6}',
    '.r1-det summary{cursor:pointer;font-weight:700;padding:4px 0}',
    '.r1-tl{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:6px 0}',
    '.r1-stg{display:flex;gap:3px;margin:8px 0}.r1-stg i{flex:1;height:8px;border-radius:4px;background:#e5e7eb}.r1-stg i.d{background:#16a34a}.r1-stg i.c{background:#86efac}',
    '.r1-chk{display:flex;align-items:center;gap:8px;padding:5px 0;font-size:14px}.r1-chk input{width:17px;height:17px;accent-color:#16a34a}',
    '.r1-tour{text-align:center;padding:10px 4px}.r1-tour .ic{font-size:44px}.r1-tour h3{margin:6px 0;font-size:19px}',
    '.r1-ov{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px}',
    '.r1-ov>div{background:#fff;border-radius:16px;max-width:400px;width:100%;padding:18px;max-height:90vh;overflow:auto;direction:rtl;font-family:Heebo,sans-serif}',
    '.r1-task{background:linear-gradient(135deg,#ecfdf5,#f0fdf4);border:2px solid #16a34a;border-radius:14px;padding:14px;margin-top:10px}',
    '.r1-task b.t{color:#15803d;font-size:13px}.r1-task .x{font-size:17px;font-weight:800;margin-top:4px;line-height:1.5}',
    '.r1-brd{margin:12px 0}.r1-row{display:flex;align-items:center;gap:8px;padding:9px 10px;border-bottom:1px solid #f1f5f9;cursor:pointer;font-size:13px}',
    '.r1-row b{flex:1;font-size:14px}.r1-row span{white-space:nowrap}',
    '.r1-f{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.r1-f button{border:1.5px solid #d1d5db;background:#fff;border-radius:99px;padding:5px 11px;font:600 12px Heebo,sans-serif;cursor:pointer}.r1-f button.on{background:#16a34a;color:#fff;border-color:#16a34a}',
    '.r1-seg{display:flex;gap:6px;margin:6px 0}.r1-seg button{flex:1;border:1.5px solid #d1d5db;background:#fff;border-radius:8px;padding:8px 4px;font:700 13px Heebo,sans-serif;cursor:pointer}.r1-seg button.on{background:#16a34a;color:#fff;border-color:#16a34a}'
  ].join('');
  document.head.appendChild(css);

  var open = { what: true }, cur = 'details', tourI = 0, FIL = { reset: 0, task: 0, quota: 0, stage: '', y26: 0 };

  /* ───────── נתוני שיעורים (לוח מנטור) ───────── */
  var LS = {};
  function startLessonsListener() {
    if (startLessonsListener.on) return; startLessonsListener.on = true;
    db.collection('lessons').onSnapshot(function (snap) {
      var m = {};
      snap.forEach(function (d) { var l = d.data(); if (!l.studentId || !l.task) return; (m[l.studentId] = m[l.studentId] || []).push({ date: l.date || '', status: l.taskStatus || '', task: l.task }); });
      Object.keys(m).forEach(function (k) { m[k].sort(function (a, b) { return a.date.localeCompare(b.date); }); });
      LS = m; board();
    });
  }
  function taskStats(id) {
    var t = LS[id] || [], rated = t.filter(function (x) { return x.status; });
    var sc = 0; rated.forEach(function (x) { sc += x.status === 'done' ? 1 : x.status === 'part' ? .5 : 0; });
    return { last: t.length ? t[t.length - 1] : null, lastRated: rated.length ? rated[rated.length - 1] : null, pct: rated.length ? Math.round(sc / rated.length * 100) : null };
  }

  /* ───────── מיקום במסלול ───────── */
  function placementHtml(s) {
    var t = trk(s), st = stageOf(s), max = t === 'prep' ? 1 : 9, h = '';
    h += '<div class="r1-stg">' + STAGES.map(function (x, i) { return '<i class="' + (i < st ? 'd' : i === st ? 'c' : '') + '"></i>'; }).join('') + '</div>';
    if (t === 'pkg' && s.pkgType === 'focus') {
      h += '<div class="r1-seg"><button onclick="lesson1.pkg(\'track\')">מסלול</button><button class="on">ממוקד</button></div>';
      h += '<label class="r1-lbl">נושאים לחבילה (צ\'קליסט)</label>';
      TOPICS.forEach(function (x, i) {
        var on = (s.topics || []).indexOf(x) > -1, dn = (s.topicsDone || []).indexOf(x) > -1;
        h += '<div class="r1-chk"><input type="checkbox" ' + (on ? 'checked' : '') + ' onchange="lesson1.topic(' + i + ',this.checked)"><span style="flex:1">' + E(x) + '</span>' + (on ? '<label style="font-size:12px"><input type="checkbox" ' + (dn ? 'checked' : '') + ' onchange="lesson1.topicDone(' + i + ',this.checked)"> הושלם</label>' : '') + '</div>';
      });
      return h;
    }
    if (t === 'pkg') h += '<div class="r1-seg"><button class="on">מסלול</button><button onclick="lesson1.pkg(\'focus\')">ממוקד</button></div>';
    h += '<div style="font-weight:800;font-size:16px">שלב נוכחי: ' + st + ' – ' + E(STAGES[st]) + '</div>';
    h += '<label class="r1-lbl">שנה שלב ידנית</label><select class="r1-in" onchange="lesson1.stage(this.value)">';
    for (var i = 0; i <= max; i++) h += '<option value="' + i + '"' + (i === st ? ' selected' : '') + '>' + i + ' – ' + E(STAGES[i]) + '</option>';
    h += '</select>';
    if (t === 'prep') h += '<div class="r1-soon" style="margin-top:6px">במכינה: שלבים 0–1 בלבד</div>';
    if (t === 'coach' || t === 'pkg') {
      h += '<label class="r1-lbl">שלב יעד לסוף הליווי</label><select class="r1-in" onchange="lesson1.target(this.value)"><option value="">—</option>';
      for (var j = 0; j <= 9; j++) h += '<option value="' + j + '"' + (String(s.targetStage) === String(j) ? ' selected' : '') + '>' + j + ' – ' + E(STAGES[j]) + '</option>';
      h += '</select>';
    }
    if (t === 'course') {
      h += '<label class="r1-lbl">8 עוגנים לשיעורים האישיים (צ\'קליסט, לא רצף)</label>';
      ANCHORS.forEach(function (x, i) { var on = s.anchors && s.anchors['a' + i]; h += '<div class="r1-chk"><input type="checkbox" ' + (on ? 'checked' : '') + ' onchange="lesson1.anchor(' + i + ',this.checked)">' + E(x) + (i === 0 ? ' <span class="r1-soon">(תמיד ראשון)</span>' : i === 7 ? ' <span class="r1-soon">(תמיד אחרון)</span>' : '') + '</div>'; });
    }
    return h;
  }
  function gateHtml(s) {
    var st = stageOf(s), t = trk(s), max = t === 'prep' ? 1 : 9, h = '<div class="r1-box"><b>תנאי מעבר משלב ' + st + ':</b><br>' + E(gateText(s, st)) + '</div>';
    h += '<label class="r1-lbl">עריכת תנאי המעבר (לתלמיד הזה)</label><textarea class="r1-in" rows="2" onchange="lesson1.gate(this.value)">' + E(gateText(s, st)) + '</textarea>';
    if (st < max) h += '<button class="r1-btn" onclick="lesson1.pass()">✓ עבר שלב ' + st + ' → ' + (st + 1) + '</button>';
    var hist = s.stageHist || [];
    if (hist.length) h += '<label class="r1-lbl">היסטוריית שלבים</label><div class="r1-box">' + hist.map(function (x) { return 'שלב ' + x.s + ' (' + E(STAGES[x.s]) + ') הושלם ב-' + E(x.date); }).join('<br>') + '</div>';
    return h;
  }
  function timelineHtml(s) {
    var ph = s.pathHist && s.pathHist.length ? s.pathHist : (s.studentType ? [{ type: s.studentType, date: s.startDate || '' }] : []);
    if (!ph.length) return '<div class="r1-soon">אין מסלול מוגדר</div>';
    return '<div class="r1-tl">' + ph.map(function (x, i) { return (i ? '<span>←</span>' : '') + '<span class="r1-chip' + (i === ph.length - 1 ? '' : ' gray') + '">' + E(x.type) + (x.date ? ' · ' + E(x.date.slice(0, 7)) : '') + '</span>'; }).join('') + '</div>';
  }
  function lessonOf(s) {
    var st = (window.lessonStats || {})[s.id] || { count: 0 }, total = parseInt(s.totalLessons) || 0, used = window.usedLessons ? usedLessons(s, st) : st.count;
    return total ? Math.max(1, used) + '/' + total : 'שיעור ' + Math.max(1, used);
  }
  function quotaHtml(s) {
    var st = (window.lessonStats || {})[s.id] || { count: 0 }, total = parseInt(s.totalLessons) || 0, used = window.usedLessons ? usedLessons(s, st) : st.count;
    var pct = total ? Math.min(100, Math.round(used / total * 100)) : 0, h = '<b>נוצלו ' + used + (total ? ' מתוך ' + total : '') + ' שיעורים</b>';
    if (total) h += '<div class="s-progress" style="margin-top:6px"><div class="s-progress-fill" style="width:' + pct + '%"></div></div>';
    var ph = String(s.phone || '').replace(/\D/g, '');
    if (ph) {
      if (ph[0] === '0') ph = '972' + ph.slice(1);
      var left = Math.max(0, total - used);
      h += '<a class="r1-btn sec" style="display:inline-block;text-decoration:none" target="_blank" href="https://wa.me/' + ph + '?text=' + encodeURIComponent('היי ' + (s.name || '') + ', ראיתי שעוד לא קבענו שיעור' + (total ? ' ונשארו לך ' + left + ' שיעורים בחבילה' : '') + '. מתי נוח לך השבוע?') + '">💬 תזכורת בוואטסאפ</a>';
    }
    return h;
  }

  /* ───────── שאלון יישור ───────── */
  function alignHtml(s) {
    var a = r1(s).align || {}, t = trk(s), prep = t === 'prep', h = '';
    h += '<details class="r1-det"><summary>תיאום ציפיות</summary><div class="r1-box">' + E(INTRO) + '</div></details>';
    h += '<div class="r1-lbl" style="font-size:15px">קצת עליו</div>';
    [['שם מלא', s.name], ['גיל', s.age], ['מקצוע / עיסוק', s.occupation], ['אימייל', s.email]].forEach(function (x, i) { h += '<label class="r1-lbl">' + (i + 1) + '. ' + x[0] + ' (מהכרטיס)</label><input class="r1-in r1-ro" readonly value="' + E(x[1] || '') + '">'; });
    h += '<label class="r1-lbl">5. מה הניסיון הקודם שלך במסחר?</label><textarea class="r1-in" rows="2" onchange="lesson1.al(\'k5\',this.value)">' + E(a.k5) + '</textarea>';
    h += '<label class="r1-lbl">' + (prep ? '6. מה אתה מצפה מהקורס?' : '6. מה אתה מצפה לקבל מהתהליך איתי?') + '</label><textarea class="r1-in" rows="2" onchange="lesson1.al(\'k6\',this.value)">' + E(a.k6) + '</textarea>';
    if (!prep) h += '<label class="r1-lbl">7. איפה אתה רוצה להיות כסוחר בעוד 3–6 חודשים?</label><textarea class="r1-in" rows="2" onchange="lesson1.al(\'k7\',this.value)">' + E(a.k7) + '</textarea>';
    h += '<label class="r1-lbl">חומרים שהתלמיד כבר מכיר (למנטור)</label><textarea class="r1-in" rows="2" onchange="lesson1.al(\'known\',this.value)">' + E(a.known) + '</textarea>';
    h += '<div class="r1-lbl" style="font-size:15px;margin-top:14px">מה אני מצפה ממך? (לקריאה)</div>';
    ALIGN_EXP.forEach(function (x) {
      if (prep && x[2] === 'noprep') return;
      var ttl = x[0], body = x[1];
      if (x[0] === '4. (לפי מסלול)') { var e4 = t === 'course' ? EXP4_COURSE : EXP4_COACH; ttl = '4. ' + e4[0]; body = e4[1]; }
      h += '<details class="r1-det"><summary>' + E(ttl) + '</summary><div class="r1-box">' + E(body) + '</div></details>';
    });
    h += '<details class="r1-det"><summary>מה אני מביא לתהליך</summary><div class="r1-box">' + E(BRING) + '</div></details>';
    h += '<div class="r1-chk" style="margin-top:10px"><input type="checkbox" ' + (a.ack ? 'checked' : '') + ' onchange="lesson1.ack(this.checked)"><b>קראתי ואני מתחייב</b></div>' + (a.ack ? '<div class="r1-soon">נשמר בתאריך ' + E(a.ackDate) + '</div>' : '');
    return h;
  }

  function tourHtml(inline) {
    var c = TOUR[tourI], o = inline ? 'null' : 'true';
    return '<div class="r1-tour"><div class="ic">' + c[0] + '</div><h3>' + E(c[1]) + '</h3><p style="margin:6px 0"><b>מה זה:</b> ' + E(c[2]) + '</p><p style="margin:6px 0"><b>איך זה עוזר לך:</b> ' + E(c[3]) + '</p><div class="r1-soon">' + (tourI + 1) + ' / ' + TOUR.length + '</div>' +
      '<div><button class="r1-btn sec" ' + (tourI ? '' : 'disabled') + ' onclick="lesson1.tour(' + o + ',-1)">הקודם</button><button class="r1-btn" ' + (tourI < TOUR.length - 1 ? '' : 'disabled') + ' onclick="lesson1.tour(' + o + ',1)">הבא</button></div></div>';
  }

  /* ───────── פאנל התלמיד (מנטור) ───────── */
  var PARTS = [['what', 1, 'מה משתנה'], ['align', 2, 'שאלון אבחון'], ['track', 3, 'מיקום במסלול'], ['tour', 4, 'סיור באתר'], ['task', 5, 'סיכום ומשימה ראשונה']];
  function r1Html(s) {
    var prep = trk(s) === 'prep', d = r1(s), h = '<div class="r1-head"><b style="font-size:18px">שיעור 1 – היכרות אישית</b><span class="r1-chip">' + lessonOf(s) + '</span></div>';
    h += d.done ? '<span class="r1-chip">✓ הושלם ב-' + E(d.doneAt) + '</span>' : '<span class="r1-chip warn">סטטוס: לא הושלם</span>';
    PARTS.forEach(function (p) {
      var on = !!open[p[0]], ok = p[0] === 'align' && d.align && d.align.ack;
      h += '<div class="r1-part" style="margin-top:10px"><div class="r1-ph" onclick="lesson1.toggle(\'' + p[0] + '\')"><span class="r1-num' + (ok ? ' ok' : '') + '">' + (ok ? '✓' : p[1]) + '</span><span class="r1-title">' + p[2] + '</span><span style="color:#6b7280">' + (on ? '▾' : '‹') + '</span></div>';
      if (on) {
        h += '<div class="r1-body">';
        if (p[0] === 'what') h += '<ul>' + (prep ? WHAT_PREP : WHAT_FULL).map(function (x) { return '<li>' + E(x) + '</li>'; }).join('') + '</ul>';
        else if (p[0] === 'align') h += alignHtml(s);
        else if (p[0] === 'track') h += placementHtml(s);
        else if (p[0] === 'tour') h += tourHtml(true);
        else h += '<p>כותבים ביחד סיכום ומשימה ראשונה בטופס הסיכום הקבוע.</p><button class="r1-btn" onclick="lesson1.newSummary()">✍️ פתח טופס סיכום לשיעור היכרות</button>';
        h += '</div>';
      }
      h += '</div>';
    });
    h += d.done ? '<button class="r1-btn sec" onclick="lesson1.finish(false)">בטל סימון הושלם</button>' : '<button class="r1-btn" style="width:100%;margin-top:14px" onclick="lesson1.finish(true)">✓ סיום שיעור היכרות</button>';
    var prev = s.r1prev || [];
    if (prev.length) {
      h += '<div class="r1-lbl" style="margin-top:16px">פתיחות קודמות (לקריאה בלבד)</div>';
      prev.forEach(function (p) { var pd = p.r1 || {}; h += '<div class="r1-box"><b>פתיחה – ' + E(p.type) + '</b> · עד ' + E(p.date) + '<br>' + (pd.done ? 'הושלם ב-' + E(pd.doneAt) : 'לא הושלם') + (pd.align && pd.align.ack ? ' · אבחון נחתם ' + E(pd.align.ackDate) : '') + (pd.align && pd.align.known ? '<br>מכיר: ' + E(pd.align.known) : '') + '</div>'; });
    }
    return h;
  }
  function pathHtml(s) {
    var h = '<div class="r1-head"><b style="font-size:18px">מסלול והתקדמות</b><span class="r1-chip">' + lessonOf(s) + '</span></div>';
    function part(t, body) { return '<div class="r1-part"><div class="r1-body" style="padding-top:12px"><b>' + t + '</b>' + body + '</div></div>'; }
    h += part('ציר מסלולים', timelineHtml(s) + '<div class="r1-soon">שינוי "סוג תלמיד" בלשונית פרטים פותח אוטומטית פתיחה חדשה; השלב ממשיך מאיפה שהיה.</div>');
    h += part('ניצול מכסת שיעורים', '<div style="margin-top:6px">' + quotaHtml(s) + '</div>');
    h += part('מיקום ושלב', placementHtml(s));
    h += part('שער מעבר', gateHtml(s));
    h += part('אופן לימוד', '<div class="r1-seg">' + MODES.slice(1).map(function (m) { return '<button class="' + (s.studyMode === m ? 'on' : '') + '" onclick="lesson1.mode(\'' + m + '\')">' + m + '</button>'; }).join('') + '</div>');
    return h;
  }

  function modalEl() { return document.querySelector('#student-modal .modal'); }
  function render() {
    var m = modalEl(); if (!m) return;
    var s = stu(window.editingStudentId), p = document.getElementById('r1-panel');
    if (p && s) p.innerHTML = cur === 'path' ? pathHtml(s) : r1Html(s);
  }
  function ensure(modal) {
    var tabs = modal.querySelector('.r1-tabs');
    if (!tabs) {
      tabs = document.createElement('div'); tabs.className = 'r1-tabs';
      tabs.innerHTML = '<div class="r1-tab on" data-t="details" onclick="lesson1.tab(\'details\')">פרטים</div><div class="r1-tab" data-t="r1" onclick="lesson1.tab(\'r1\')">שיעור 1</div><div class="r1-tab" data-t="path" onclick="lesson1.tab(\'path\')">מסלול</div>';
      var header = modal.querySelector('.modal-header');
      header.parentNode.insertBefore(tabs, header.nextSibling);
      var panel = document.createElement('div'); panel.className = 'r1-panel'; panel.id = 'r1-panel';
      tabs.parentNode.insertBefore(panel, tabs.nextSibling);
    }
    return tabs;
  }

  /* ───────── עמוד הבית של התלמיד ───────── */
  function studentHome() {
    var sh = document.getElementById('student-home'); if (!sh || window.isAdmin || !window.currentUser) return;
    if (document.getElementById('l1-s')) return;
    var box = document.createElement('div'); box.id = 'l1-s'; sh.insertBefore(box, sh.firstChild);
    db.collection('users').doc(currentUser.uid).get().then(function (doc) {
      var u = doc.exists ? doc.data() : {}; u.id = currentUser.uid; box._u = u; paintStudent(box);
    });
    db.collection('lessons').where('studentId', '==', currentUser.uid).onSnapshot(function (snap) {
      var arr = []; snap.forEach(function (d) { var l = d.data(); if (l.task) arr.push(l); });
      arr.sort(function (a, b) { return (b.date || '').localeCompare(a.date || ''); }); box._t = arr[0] || null; paintStudent(box);
    });
  }
  function paintStudent(box) {
    var u = box._u || {}, t = box._t, h = '';
    if (t) h += '<div class="r1-task"><b class="t">🎯 המשימה שלי השבוע</b><div class="x">' + E(t.task) + '</div>' + (t.date ? '<div class="r1-soon">מהשיעור ב-' + E(t.date) + '</div>' : '') + '</div>';
    if (u.stage != null) {
      var st = stageOf(u); h += '<div class="card" style="margin-top:10px"><div style="font-weight:700;font-size:14px">השלב שלי: ' + st + ' – ' + E(STAGES[st]) + '</div><div class="r1-stg">' + STAGES.map(function (x, i) { return '<i class="' + (i < st ? 'd' : i === st ? 'c' : '') + '"></i>'; }).join('') + '</div><div style="font-size:13px;color:#4b5563">מה צריך כדי לעבור: ' + E(gateText(u, st)) + '</div></div>';
    }
    if (u.pathHist && u.pathHist.length > 1) h += '<div class="card" style="margin-top:10px"><b style="font-size:14px">המסלול שלי</b>' + timelineHtml(u) + '</div>';
    h += '<button class="r1-btn sec" style="width:100%;margin:10px 0 0" onclick="lesson1.tour(true,0)">🧭 סיור בכלים באתר</button>';
    box.innerHTML = h;
  }

  /* ───────── טופס סיכום שיעור (הרחבה) ───────── */
  function lessonForm() {
    if (document.getElementById('l1-box')) return true;
    var topic = document.getElementById('m-topic'); if (!topic) return false;
    var g = topic.closest('.input-group') || topic.parentNode, b = document.createElement('div'); b.id = 'l1-box';
    b.innerHTML = '<div class="r1-box"><b>מבנה השיעור:</b> בדיקת שיעורי בית 5–10 דק\' · חומר חדש ~25 דק\' · סיכום משותף + מה עושים עד השיעור הבא ~10 דק\' · <b>סה"כ עד 45 דק\'</b></div>' +
      '<div id="l1-prev"></div>' +
      '<label class="r1-lbl">מה למדנו</label><textarea class="r1-in" id="l1-learned" rows="2"></textarea>' +
      '<label class="r1-lbl">מה לא היה ברור / צריך חיזוק</label><textarea class="r1-in" id="l1-unclear" rows="2"></textarea>' +
      '<label class="r1-lbl">משימה עד השיעור הבא (מדידה, למשל: סמן 20 Swing Points ב-NQ 5 דק\')</label><textarea class="r1-in" id="l1-task" rows="2"></textarea>' +
      '<label class="r1-lbl">נושא / עוגן / שלב שכוסה</label><select class="r1-in" id="l1-anchor"></select>';
    g.parentNode.insertBefore(b, g.nextSibling);
    var sel = document.getElementById('m-student'); if (sel) sel.addEventListener('change', lessonStudentChanged);
    return true;
  }
  function anchorOpts(s) {
    var t = trk(s), o = ['<option value="">—</option>'];
    if (t === 'course') ANCHORS.forEach(function (x, i) { o.push('<option value="' + E(x) + '">' + (s.anchors && s.anchors['a' + i] ? '✓ ' : '') + E(x) + '</option>'); });
    else if (t === 'pkg' && s.pkgType === 'focus') (s.topics || []).forEach(function (x) { o.push('<option value="' + E(x) + '">' + E(x) + '</option>'); });
    else { var max = t === 'prep' ? 1 : 9; for (var i = 0; i <= max; i++) o.push('<option value="' + E('שלב ' + i + ' – ' + STAGES[i]) + '">שלב ' + i + ' – ' + E(STAGES[i]) + '</option>'); }
    return o.join('');
  }
  var prevLesson = null;
  function lessonStudentChanged() {
    var sid = document.getElementById('m-student').value, s = stu(sid), prev = document.getElementById('l1-prev'), an = document.getElementById('l1-anchor'); prevLesson = null;
    if (an) { var keep = an.dataset.keep || ''; an.innerHTML = anchorOpts(s || {}); if (keep) an.value = keep; }
    if (!prev) return; prev.innerHTML = '';
    if (!sid) return;
    db.collection('lessons').where('studentId', '==', sid).get().then(function (snap) {
      var arr = []; snap.forEach(function (d) { var l = d.data(); l._id = d.id; if (l.task && d.id !== window.editingLessonId) arr.push(l); });
      arr.sort(function (a, b) { return (b.date || '').localeCompare(a.date || ''); });
      prevLesson = arr[0] || null; paintPrev();
    });
  }
  function paintPrev() {
    var prev = document.getElementById('l1-prev'); if (!prev) return;
    if (!prevLesson) { prev.innerHTML = ''; return; }
    var st = prevLesson.taskStatus || '';
    function b(k, lbl) { return '<button type="button" class="r1-btn ' + (st === k ? '' : 'sec') + '" onclick="lesson1.prevStatus(\'' + k + '\')">' + lbl + '</button>'; }
    prev.innerHTML = '<div class="r1-box" style="border:1.5px solid #16a34a"><b>בדיקת המשימה מהשיעור הקודם' + (prevLesson.date ? ' (' + E(prevLesson.date) + ')' : '') + ':</b><div style="margin:4px 0">' + E(prevLesson.task) + '</div>' + b('done', 'בוצעה ✓') + b('part', 'חלקית ◐') + b('no', 'לא בוצעה ✗') + '</div>';
  }
  function saveLessonExt() {
    var v = function (id) { return (document.getElementById(id) || {}).value || ''; };
    var sid = v('m-student'), date = v('m-date'), topic = v('m-topic');
    if (!sid || !date || !topic) { alert('נא למלא סטודנט, תאריך ונושא'); return; }
    var student = stu(sid), task = v('l1-task').trim(), data = {
      studentId: sid, studentName: student ? (student.name || student.email) : '', date: date, topic: topic,
      notes: v('m-notes'), summaryFull: v('m-summary'), homework: v('m-homework'), link: v('m-link').trim(), mentorId: currentUser.uid,
      learned: v('l1-learned').trim(), unclear: v('l1-unclear').trim(), task: task, anchor: v('l1-anchor')
    };
    if (task && !data.homework) data.homework = task;
    var p = window.editingLessonId ? db.collection('lessons').doc(window.editingLessonId).set(data, { merge: true })
      : db.collection('lessons').add(Object.assign({ createdAt: firebase.firestore.FieldValue.serverTimestamp() }, data));
    p.then(function () {
      if (data.anchor && student && trk(student) === 'course') { var i = ANCHORS.indexOf(data.anchor); if (i > -1) setPath(student, 'anchors.a' + i, true); }
      closeModal(); window.editingLessonId = null;
    }).catch(function (e) { alert('שגיאה: ' + e.message); });
  }
  function hookLesson() {
    if (hookLesson.d) return; if (!lessonForm()) return; hookLesson.d = true;
    var _om = window.openModal; window.openModal = function () {
      var r = _om.apply(this, arguments); lessonForm();
      ['l1-learned', 'l1-unclear', 'l1-task'].forEach(function (i) { document.getElementById(i).value = ''; });
      document.getElementById('l1-anchor').dataset.keep = ''; lessonStudentChanged(); return r;
    };
    var _oe = window.openEditLesson; window.openEditLesson = function (id) {
      var r = _oe.apply(this, arguments);
      db.collection('lessons').doc(id).get().then(function (d) {
        if (!d.exists) return; var l = d.data(); lessonForm();
        document.getElementById('l1-learned').value = l.learned || ''; document.getElementById('l1-unclear').value = l.unclear || ''; document.getElementById('l1-task').value = l.task || '';
        document.getElementById('l1-anchor').dataset.keep = l.anchor || ''; lessonStudentChanged();
      });
      return r;
    };
    window.saveLesson = saveLessonExt;
  }

  /* ───────── לוח מנטור ───────── */
  function board() {
    var host = document.getElementById('l1-board'); if (!host || !window.isAdmin) return;
    var list = (window.allStudents || []).filter(function (s) { return !s.archived && (FIL.y26 ? !!s.legacy2026 : !s.legacy2026); });
    var rows = list.map(function (s) {
      var ts = taskStats(s.id), st = (window.lessonStats || {})[s.id] || { count: 0 }, total = parseInt(s.totalLessons) || 0, used = window.usedLessons ? usedLessons(s, st) : st.count;
      return { s: s, done: !!r1(s).done, stage: stageOf(s), ts: ts, used: used, total: total, q: total ? used / total : 1 };
    }).filter(function (r) {
      if (FIL.reset && r.done) return false;
      if (FIL.task && !(r.ts.lastRated && r.ts.lastRated.status !== 'done')) return false;
      if (FIL.quota && !(r.total && r.q < 0.34)) return false;
      if (FIL.stage !== '' && String(r.stage) !== String(FIL.stage)) return false;
      return true;
    });
    var ic = { done: '✓', part: '◐', no: '✗' };
    var h = '<div class="card"><div style="font-weight:800;font-size:15px">📊 לוח מנטור</div><div class="r1-f">' +
      '<button class="' + (FIL.y26 ? 'on' : '') + '" onclick="lesson1.fil(\'y26\')">תלמידי 2026</button>' +
      '<button class="' + (FIL.reset ? 'on' : '') + '" onclick="lesson1.fil(\'reset\')">לא עברו איפוס</button>' +
      '<button class="' + (FIL.task ? 'on' : '') + '" onclick="lesson1.fil(\'task\')">לא ביצעו משימה</button>' +
      '<button class="' + (FIL.quota ? 'on' : '') + '" onclick="lesson1.fil(\'quota\')">ניצול נמוך</button>' +
      '<select onchange="lesson1.filStage(this.value)" style="border:1.5px solid #d1d5db;border-radius:99px;padding:4px 8px;font:600 12px Heebo"><option value="">כל השלבים</option>' + STAGES.map(function (x, i) { return '<option value="' + i + '"' + (String(FIL.stage) === String(i) ? ' selected' : '') + '>שלב ' + i + '</option>'; }).join('') + '</select></div>';
    if (!rows.length) h += '<div class="r1-soon">' + (FIL.y26 ? 'אין תלמידי 2026 בסינון הזה' : 'עוד אין תלמידים ל-2027. תלמידי 2026 נמצאים תחת הכפתור "תלמידי 2026"') + '</div>';
    rows.forEach(function (r) {
      var lt = r.ts.lastRated ? ic[r.ts.lastRated.status] : (r.ts.last ? '…' : '–');
      h += '<div class="r1-row" onclick="openStudentModal(\'' + r.s.id + '\')"><b>' + E(window.adminName ? adminName(r.s) : (r.s.name || r.s.email)) + '</b>' +
        '<span title="איפוס">' + (r.done ? '✅' : '⬜') + '</span><span title="שלב">ש׳' + r.stage + '</span><span title="מכסה">' + r.used + (r.total ? '/' + r.total : '') + '</span><span title="משימה אחרונה">' + lt + '</span><span title="ביצוע">' + (r.ts.pct == null ? '–' : r.ts.pct + '%') + '</span><span title="קהילה">' + (r.s.waCommunity ? '💬' : '·') + '</span></div>';
    });
    h += '<div class="r1-soon" style="margin-top:6px">עמודות: איפוס · שלב · מכסה · משימה אחרונה · אחוז ביצוע · קהילה</div></div>';
    host.innerHTML = h;
  }
  function injectBoard() {
    if (!window.isAdmin) return;
    var al = document.getElementById('admin-alerts'); if (!al || document.getElementById('l1-board')) return;
    var d = document.createElement('div'); d.className = 'r1-brd'; d.id = 'l1-board'; al.parentNode.insertBefore(d, al.nextSibling);
    startLessonsListener(); board();
    var _r = window.renderStudentsList; window.renderStudentsList = function () { var x = _r.apply(this, arguments); board(); return x; };
  }

  /* ───────── API ───────── */
  window.lesson1 = {
    tab: function (t) {
      var m = modalEl(); if (!m) return; cur = t;
      m.classList.toggle('r1-on', t !== 'details');
      [].forEach.call(m.querySelectorAll('.r1-tab'), function (e) { e.classList.toggle('on', e.dataset.t === t); });
      if (t !== 'details') render();
    },
    toggle: function (id) { open[id] = !open[id]; render(); },
    al: function (k, v) { var s = stu(window.editingStudentId); if (s) setPath(s, 'r1.align.' + k, v); },
    ack: function (on) { var s = stu(window.editingStudentId); if (!s) return; setPath(s, 'r1.align.ack', on); setPath(s, 'r1.align.ackDate', on ? today() : ''); render(); },
    stage: function (v) { var s = stu(window.editingStudentId); if (s) { setPath(s, 'stage', parseInt(v)); render(); } },
    target: function (v) { var s = stu(window.editingStudentId); if (s) setPath(s, 'targetStage', v === '' ? null : parseInt(v)); },
    gate: function (v) { var s = stu(window.editingStudentId); if (s) setPath(s, 'gateText.g' + stageOf(s), v); },
    pass: function () {
      var s = stu(window.editingStudentId); if (!s) return; var st = stageOf(s);
      if (!confirm('לסמן שהתלמיד עבר את שלב ' + st + ' (' + STAGES[st] + ')?')) return;
      var hist = (s.stageHist || []).concat([{ s: st, date: today() }]); s.stageHist = hist; s.stage = st + 1;
      db.collection('users').doc(s.id).update({ stageHist: hist, stage: st + 1 }).catch(function (e) { alert(e.message); }); render();
    },
    anchor: function (i, on) { var s = stu(window.editingStudentId); if (s) setPath(s, 'anchors.a' + i, !!on); },
    pkg: function (t) { var s = stu(window.editingStudentId); if (s) { setPath(s, 'pkgType', t); render(); } },
    topic: function (i, on) { var s = stu(window.editingStudentId); if (!s) return; var a = (s.topics || []).filter(function (x) { return x !== TOPICS[i]; }); if (on) a.push(TOPICS[i]); setPath(s, 'topics', a); render(); },
    topicDone: function (i, on) { var s = stu(window.editingStudentId); if (!s) return; var a = (s.topicsDone || []).filter(function (x) { return x !== TOPICS[i]; }); if (on) a.push(TOPICS[i]); setPath(s, 'topicsDone', a); },
    mode: function (m) { var s = stu(window.editingStudentId); if (s) { setPath(s, 'studyMode', s.studyMode === m ? '' : m); render(); } },
    finish: function (on) {
      var s = stu(window.editingStudentId); if (!s) return;
      if (on && !(r1(s).align && r1(s).align.ack) && !confirm('שאלון האבחון עדיין לא נחתם. לסמן בכל זאת כהושלם?')) return;
      setPath(s, 'r1.done', !!on); setPath(s, 'r1.doneAt', on ? today() : ''); render();
    },
    newSummary: function () {
      var s = stu(window.editingStudentId); if (!s) return; closeStudentModal(); openModal();
      document.getElementById('m-student').value = s.id; document.getElementById('m-topic').value = 'שיעור 1 – היכרות אישית';
      document.getElementById('m-student').dispatchEvent(new Event('change'));
    },
    prevStatus: function (k) {
      if (!prevLesson) return; prevLesson.taskStatus = k; paintPrev();
      db.collection('lessons').doc(prevLesson._id).update({ taskStatus: k }).catch(function (e) { alert(e.message); });
    },
    tour: function (overlay, d) {
      if (d === 0 && overlay) tourI = 0; else if (d) tourI = Math.max(0, Math.min(TOUR.length - 1, tourI + d));
      if (overlay) {
        var ov = document.getElementById('l1-ov');
        if (!ov) { ov = document.createElement('div'); ov.id = 'l1-ov'; ov.className = 'r1-ov'; document.body.appendChild(ov); }
        ov.innerHTML = '<div>' + tourHtml(false) + '<button class="r1-btn sec" style="width:100%" onclick="document.getElementById(\'l1-ov\').remove()">סגור</button></div>';
      } else render();
    },
    fil: function (k) { FIL[k] = FIL[k] ? 0 : 1; board(); },
    filStage: function (v) { FIL.stage = v; board(); }
  };

  /* ───────── חיווט ───────── */
  var _open = window.openStudentModal;
  window.openStudentModal = function () {
    var r = _open.apply(this, arguments);
    try { var m = modalEl(); var t = ensure(m); t.style.display = ''; window.lesson1.tab('details'); } catch (e) { console.warn('lesson1', e); }
    return r;
  };
  var _new = window.openNewStudentModal;
  if (_new) window.openNewStudentModal = function () {
    var r = _new.apply(this, arguments);
    try { var m = modalEl(); var t = m.querySelector('.r1-tabs'); if (t) t.style.display = 'none'; m.classList.remove('r1-on'); } catch (e) {}
    return r;
  };
  var _save = window.saveStudent;
  window.saveStudent = function () {
    var s = stu(window.editingStudentId), nt = (document.getElementById('e-type') || {}).value;
    try {
      if (s && s.studentType && nt && nt !== s.studentType) {
        var prev = (s.r1prev || []).concat([{ type: s.studentType, date: today(), r1: s.r1 || {} }]);
        var ph = (s.pathHist && s.pathHist.length) ? s.pathHist : [{ type: s.studentType, date: s.startDate || '' }];
        ph = ph.concat([{ type: nt, date: today() }]);
        db.collection('users').doc(s.id).update({ r1prev: prev, r1: {}, pathHist: ph });
        s.r1prev = prev; s.r1 = {}; s.pathHist = ph;
      }
    } catch (e) { console.warn('lesson1 path', e); }
    return _save.apply(this, arguments);
  };

  window.lesson1.C = { STAGES: STAGES, ANCHORS: ANCHORS, TOPICS: TOPICS, trk: trk, stageOf: stageOf, E: E, stu: stu };
  try { var hs = document.createElement('script'); hs.src = 'home27.js?t=' + Date.now(); document.body.appendChild(hs); } catch (e) {}

  var tries = 0, timer = setInterval(function () {
    tries++;
    try {
      if (window.isAdmin) { hookLesson(); injectBoard(); }
      else if (window.currentUser) studentHome();
    } catch (e) { console.warn('lesson1 init', e); }
    if (tries > 120) clearInterval(timer);
  }, 1000);
})();
