/* IDT 2027 — לשונית "שיעור 1 – איפוס" בעמוד התלמיד (שלב 1 מתוך 12) */
(function () {
  'use strict';
  if (window.__lesson1) return; window.__lesson1 = true;

  var PARTS = [
    { id: 'what', n: 1, t: 'מה משתנה' },
    { id: 'align', n: 2, t: 'שאלון יישור', soon: 'שלב 2 בבנייה' },
    { id: 'track', n: 3, t: 'מיקום במסלול', soon: 'שלב 4 בבנייה' },
    { id: 'tour', n: 4, t: 'סיור באתר', soon: 'שלב 5 בבנייה' },
    { id: 'task', n: 5, t: 'סיכום ומשימה ראשונה', soon: 'שלב 3 בבנייה' }
  ];
  var WHAT_FULL = [
    'כל שיעור הוא עד 45 דקות: בדיקת שיעורי בית, אחר כך חומר חדש, ובסוף מה עושים עד השיעור הבא.',
    'בסוף כל שיעור כותבים ביחד סיכום באתר וקובעים משימה מדידה.',
    'השיעור הבא נפתח מבדיקת המשימה.'
  ];
  var WHAT_PREP = [
    'המכינה קצרה וממוקדת בבסיס. בסוף כל מפגש כותבים ביחד סיכום קצר.',
    'קובעים משימה אחת עד המפגש הבא, והמפגש הבא נפתח מבדיקתה.'
  ];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function stu(id) { return (window.allStudents || []).find(function (x) { return x.id === id; }); }

  var css = document.createElement('style');
  css.textContent = [
    '.r1-tabs{display:flex;gap:6px;margin:4px 0 14px;border-bottom:1px solid #e5e7eb}',
    '.r1-tab{padding:9px 16px;font:700 14px Heebo,sans-serif;color:#6b7280;cursor:pointer;border-bottom:3px solid transparent;margin-bottom:-1px}',
    '.r1-tab.on{color:var(--green,#16a34a);border-bottom-color:var(--green,#16a34a)}',
    '.r1-panel{display:none}',
    '#student-modal .modal.r1-on > :not(.modal-header):not(.r1-tabs):not(.r1-panel){display:none !important}',
    '#student-modal .modal.r1-on .r1-panel{display:block}',
    '.r1-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}',
    '.r1-chip{background:#f0fdf4;color:#15803d;padding:3px 10px;border-radius:99px;font-weight:700;font-size:12px}',
    '.r1-chip.warn{background:#fef3c7;color:#92400e}',
    '.r1-part{border:1px solid #e5e7eb;border-radius:12px;margin-bottom:10px;background:#fff;overflow:hidden}',
    '.r1-ph{display:flex;align-items:center;gap:10px;padding:12px 14px;cursor:pointer}',
    '.r1-num{width:30px;height:30px;border-radius:50%;background:#dcfce7;color:#15803d;font-weight:800;display:flex;align-items:center;justify-content:center;flex:none}',
    '.r1-title{font-weight:800;font-size:16px;flex:1}',
    '.r1-body{padding:0 14px 14px;line-height:1.65;font-size:15px}',
    '.r1-body ul{margin:0;padding-inline-start:20px}.r1-body li{margin-bottom:6px}',
    '.r1-soon{color:#9ca3af;font-size:14px}'
  ].join('');
  document.head.appendChild(css);

  var open = { what: true };

  function panelHtml(s) {
    var prep = s.studentType === 'מכינה';
    var h = '<div class="r1-head"><b style="font-size:18px">שיעור 1 – איפוס</b><span class="r1-chip">' + esc(s.studentType || 'ללא מסלול') + '</span></div>';
    h += '<div class="r1-chip warn" style="display:inline-block;margin-bottom:10px">סטטוס: לא הושלם</div>';
    PARTS.forEach(function (p) {
      var on = !!open[p.id];
      h += '<div class="r1-part"><div class="r1-ph" onclick="lesson1.toggle(\'' + p.id + '\')"><span class="r1-num">' + p.n + '</span><span class="r1-title">' + p.t + '</span><span style="color:#6b7280">' + (on ? '▾' : '‹') + '</span></div>';
      if (on) {
        h += '<div class="r1-body">';
        if (p.id === 'what') h += '<ul>' + (prep ? WHAT_PREP : WHAT_FULL).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' + (prep ? '<div class="r1-soon" style="margin-top:8px">גרסה מקוצרת למכינה (טיוטה לעריכה)</div>' : '');
        else h += '<div class="r1-soon">' + p.soon + '</div>';
        h += '</div>';
      }
      h += '</div>';
    });
    return h;
  }

  function ensure(modal) {
    var tabs = modal.querySelector('.r1-tabs');
    if (!tabs) {
      tabs = document.createElement('div'); tabs.className = 'r1-tabs';
      tabs.innerHTML = '<div class="r1-tab on" data-t="details" onclick="lesson1.tab(\'details\')">פרטים</div><div class="r1-tab" data-t="r1" onclick="lesson1.tab(\'r1\')">שיעור 1</div>';
      var header = modal.querySelector('.modal-header');
      header.parentNode.insertBefore(tabs, header.nextSibling);
      var panel = document.createElement('div'); panel.className = 'r1-panel'; panel.id = 'r1-panel';
      tabs.parentNode.insertBefore(panel, tabs.nextSibling);
    }
    return tabs;
  }
  function modalEl() { return document.querySelector('#student-modal .modal'); }
  function render() {
    var m = modalEl(); if (!m) return;
    var id = window.editingStudentId, s = stu(id), p = document.getElementById('r1-panel');
    if (p && s) p.innerHTML = panelHtml(s);
  }

  window.lesson1 = {
    tab: function (t) {
      var m = modalEl(); if (!m) return;
      m.classList.toggle('r1-on', t === 'r1');
      [].forEach.call(m.querySelectorAll('.r1-tab'), function (e) { e.classList.toggle('on', e.dataset.t === t); });
      if (t === 'r1') render();
    },
    toggle: function (id) { open[id] = !open[id]; render(); }
  };

  var _open = window.openStudentModal;
  window.openStudentModal = function (id) {
    var r = _open.apply(this, arguments);
    try { var m = modalEl(); ensure(m).style.display = ''; window.lesson1.tab('details'); } catch (e) { console.warn('lesson1', e); }
    return r;
  };
  var _new = window.openNewStudentModal;
  if (_new) window.openNewStudentModal = function () {
    var r = _new.apply(this, arguments);
    try { var m = modalEl(); var t = m.querySelector('.r1-tabs'); if (t) t.style.display = 'none'; m.classList.remove('r1-on'); } catch (e) {}
    return r;
  };
})();
