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
    notes: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M9 8h6M9 12h6M9 16h4"/>',
    journal: '<path d="M5 4h12a2 2 0 012 2v14H7a2 2 0 01-2-2z"/><path d="M5 18a2 2 0 012-2h12"/><path d="M9 8h6M9 11h4"/>'
  };
  var CANDLES = '<svg width="74" height="74" viewBox="0 0 80 80" fill="none" stroke="' + G + '" stroke-width="3" stroke-linecap="round"><rect x="10" y="34" width="12" height="20" rx="3"/><path d="M16 26v8M16 54v8"/><rect x="34" y="24" width="12" height="22" rx="3"/><path d="M40 14v10M40 46v8"/><rect x="58" y="10" width="12" height="20" rx="3"/><path d="M64 4v6M64 30v8"/><path d="M8 66c20 2 44-10 66-30" stroke="#c9a55a" stroke-width="2.5"/></svg>';
  var BOOKM = '<svg width="74" height="74" viewBox="0 0 80 80" fill="none" stroke="' + G + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M6 14c10-4 24-3 34 4 10-7 24-8 34-4v46c-10-4-24-3-34 4-10-7-24-8-34-4z"/><path d="M40 18v46"/><path d="M52 40v22l6-5 6 5V36" fill="#d9b66a" stroke="#c9a55a"/></svg>';

  var CALC = '<svg width="74" height="74" viewBox="0 0 80 80" fill="none" stroke="' + G + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="16" y="8" width="48" height="64" rx="8"/><rect x="24" y="16" width="32" height="14" rx="3"/><path d="M26 42h.01M40 42h.01M54 42h.01M26 52h.01M40 52h.01M54 52h.01M26 62h.01M40 62h.01M54 62h.01" stroke-width="5"/></svg>';
  var css = document.createElement('style');
  css.textContent = [
    '.h27-ov{position:fixed;inset:0;background:#f7f3ec url(home-bg.jpg?v=1) left top/cover no-repeat;z-index:9998;display:flex;justify-content:center;align-items:flex-start;overflow:auto}',
    '.h27{background:transparent;width:100%;max-width:430px;min-height:100vh;direction:rtl;font-family:Heebo,sans-serif;padding:0 20px 100px;box-sizing:border-box;position:relative;color:#111}',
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
    '.h27.web{max-width:1180px;padding:0 56px 60px}',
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

  var css2 = document.createElement('style');
  css2.textContent = [
    /* לוגו */
    '.h27-logo{align-items:center}.h27-logo b:before{display:none}.h27-logo b{letter-spacing:-1px;gap:0}.h27-logo b i{color:#22c55e;font-style:normal}',
    '.h27-logo small{font-size:11px;letter-spacing:2.4px;direction:ltr;text-transform:uppercase;color:#4b5563;margin-top:4px}',
    /* ממורכז */
    '.h27 h1{justify-content:center;text-align:center}.h27 .sub{text-align:center}.h27 h2{text-align:center}',
    /* תמונה: חיתוך נקי עם עיקול */
    '.h27-hero{display:block;min-height:clamp(250px,34vh,330px)}',
    '.h27-hero .img{position:absolute;top:0;bottom:0;left:0;width:60%;flex:none}.h27-hero .img:after{display:none}',
    '.h27-hero .tx{position:relative;width:55%;box-sizing:border-box;min-height:inherit;border-radius:120px 0 0 120px/50% 0 0 50%;box-shadow:-16px 0 30px rgba(40,70,40,.16);padding:22px 22px 22px 48px;background:linear-gradient(135deg,#e9f3e7,#f6faf3)}',
    /* מסך מלא במחשב, בלי גלילה */
    '.h27.web{display:flex;flex-direction:column;padding:0 56px 22px;min-height:100vh}',
    '.h27.web .h27-adm{position:absolute;top:6px;left:56px;right:56px;padding:0;z-index:6}',
    '.h27.web .h27-top{padding:46px 0 4px;border:0}.h27.web .h27-nav{top:50px}',
    '.h27.web h1{font-size:clamp(32px,5.2vh,46px);margin:6px 0 2px}.h27.web .sub{font-size:clamp(17px,2.6vh,22px);margin-bottom:clamp(10px,2.4vh,22px)}',
    '.h27.web .h27-g{flex:1;align-content:center;max-width:1060px;margin:0 auto;width:100%}',
    '.h27.web .h27-hero{min-height:clamp(260px,38vh,360px)}.h27.web .h27-hero .tt{font-size:clamp(32px,6vh,50px)}.h27.web .h27-hero .tx{padding:28px 30px 28px 70px}',
    '.h27.web .h27-go{font-size:clamp(18px,2.6vh,22px);padding:clamp(12px,2vh,17px);min-width:0;width:100%}',
    '.h27.web h2{font-size:clamp(20px,3vh,26px);margin:0 0 10px}.h27.web .h27-tl{gap:16px}.h27.web .h27-t{min-height:clamp(110px,18vh,160px);padding:12px}.h27.web .h27-t svg:not(.x){width:clamp(46px,7vh,66px);height:auto}',
    '.h27.web .h27-row{padding:clamp(12px,2vh,18px) 18px;margin-top:14px}.h27.web .h27-rt b{font-size:clamp(18px,2.6vh,22px)}.h27.web .h27-rt div{font-size:clamp(14px,2.2vh,18px)}',
    '.h27-t:nth-child(3){grid-column:1/-1}.h27.web .h27-t:nth-child(3){grid-column:auto}',
    '.h27.web .h27-hero{min-height:clamp(220px,30vh,300px)}',
    '.h27.web .h27-g{grid-template-columns:repeat(3,1fr);grid-template-areas:none;gap:16px;max-width:1000px;align-items:stretch}',
    '.h27.web .h27-hero,.h27.web .h27-task,.h27.web .h27-tiles h2{grid-area:auto;grid-column:1/-1}',
    '.h27.web .h27-tiles,.h27.web .h27-tl,.h27.web .h27-rows{display:contents}',
    '.h27.web .h27-row{margin-top:0;gap:12px;padding:14px 16px}.h27.web .h27-rt b{font-size:clamp(17px,2.4vh,21px)}.h27.web .h27-rt div{font-size:clamp(13px,2vh,16px)}',
    '.h27.web .h27-row:nth-child(3){animation-delay:.82s}.h27.web .h27-t:nth-child(3){animation-delay:.66s}',
    '.h27.web .h27-t,.h27.web .h27-row{animation:h27up .7s .5s cubic-bezier(.2,.8,.3,1) backwards}.h27.web .h27-t:nth-child(2){animation-delay:.58s}.h27.web .h27-row:nth-child(1){animation-delay:.66s}.h27.web .h27-row:nth-child(2){animation-delay:.74s}',
    /* הנפשה בסגנון פלאש */
    '@keyframes h27up{0%{opacity:0;transform:translateY(28px) scale(.95)}60%{opacity:1;transform:translateY(-5px) scale(1.01)}100%{opacity:1;transform:none}}',
    '@keyframes h27fill{from{width:0}}@keyframes h27wave{0%,60%,100%{transform:rotate(0)}10%,30%{transform:rotate(18deg)}20%,40%{transform:rotate(-10deg)}}',
    '@keyframes h27shine{0%{left:-60%}55%,100%{left:140%}}@keyframes h27float{50%{transform:translateY(-6px)}}',
    '.h27-top{animation:h27up .6s cubic-bezier(.2,.8,.3,1) backwards}.h27 h1{animation:h27up .7s .08s cubic-bezier(.2,.8,.3,1) backwards}.h27 .sub{animation:h27up .7s .16s cubic-bezier(.2,.8,.3,1) backwards}',
    '.h27-hero{animation:h27up .8s .24s cubic-bezier(.2,.8,.3,1) backwards}.h27-task{animation:h27up .7s .34s backwards}.h27-tiles{animation:h27up .7s .42s cubic-bezier(.2,.8,.3,1) backwards}.h27-rows{animation:h27up .7s .52s cubic-bezier(.2,.8,.3,1) backwards}',
    '.h27-nav div{transition:background .25s,color .25s,transform .25s cubic-bezier(.3,1.6,.5,1)}.h27-nav div:hover{transform:translateY(-2px)}',
    '.h27-pg i{animation:h27fill 1.3s .7s cubic-bezier(.2,.8,.3,1) backwards}',
    '.h27 h1 span{display:inline-block;transform-origin:70% 70%;animation:h27wave 2.4s 1.2s infinite}',
    '.h27-go{position:relative;overflow:hidden;transition:transform .2s}.h27-go:hover{transform:translateY(-2px)}.h27-go:active{transform:scale(.97)}',
    '.h27-go:after{content:"";position:absolute;top:0;bottom:0;left:-60%;width:40%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.5),transparent);transform:skewX(-20deg);animation:h27shine 3.6s 1.6s infinite}',
    '.h27-t svg{animation:h27float 3.4s ease-in-out infinite}.h27-t:nth-child(2) svg{animation-delay:.7s}',
    '.h27-t,.h27-row{transition:transform .28s cubic-bezier(.3,1.5,.5,1),box-shadow .28s}.h27-t:hover,.h27-row:hover{transform:translateY(-5px);box-shadow:0 14px 28px rgba(0,0,0,.13)}.h27-t:active,.h27-row:active{transform:scale(.97)}',
    /* ───── ערכת עיצוב לכל האתר (t27) ───── */
    '@keyframes t27in{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}@keyframes t27pop{from{opacity:0;transform:scale(.92) translateY(14px)}to{opacity:1;transform:none}}',
    'html.t27{background:#f7f3ec url(home-bg.jpg?v=1) left top/cover fixed}html.t27 body{background:transparent}',
    '.t27 .app-header{background:transparent;border:0;box-shadow:none}.t27 .header-title{font-weight:900}',
    '.t27 .greeting-banner{background:transparent;color:#111;text-align:center;box-shadow:none;border-radius:0}.t27 .greeting-banner *{color:#111}.t27 .greeting-sub,.t27 .greeting-date{color:#6b6b6b !important}.t27 .greeting-name{font-size:34px;font-weight:900}',
    '.t27 .card,.t27 .stat-card,.t27 .student-card,.t27 .trading-card,.t27 .lesson-card{border:0;border-radius:22px;box-shadow:0 6px 18px rgba(0,0,0,.07);background:#fff}',
    '.t27 .bottom-nav{background:rgba(255,255,255,.96);border-top:0;border-radius:26px 26px 0 0;box-shadow:0 -6px 20px rgba(0,0,0,.07)}',
    '.t27 .page.active{animation:t27in .5s cubic-bezier(.2,.8,.3,1)}',
    '.t27 .card,.t27 .stat-card,.t27 .student-card,.t27 .lesson-card,.t27 .trading-card{animation:t27in .55s cubic-bezier(.2,.8,.3,1) backwards}',
    '.t27 .student-card:nth-child(2),.t27 .stat-card:nth-child(2),.t27 .lesson-card:nth-child(2){animation-delay:.06s}.t27 .student-card:nth-child(3),.t27 .lesson-card:nth-child(3){animation-delay:.12s}.t27 .student-card:nth-child(4),.t27 .lesson-card:nth-child(4){animation-delay:.18s}.t27 .student-card:nth-child(n+5),.t27 .lesson-card:nth-child(n+5){animation-delay:.24s}',
    '.t27 .student-card,.t27 .lesson-card,.t27 .stat-card{transition:transform .25s cubic-bezier(.3,1.5,.5,1),box-shadow .25s}.t27 .student-card:hover,.t27 .lesson-card:hover{transform:translateY(-3px);box-shadow:0 12px 26px rgba(0,0,0,.12)}',
    '.t27 .modal{animation:t27pop .38s cubic-bezier(.2,1.4,.4,1)}.t27 .nav-item{transition:transform .25s cubic-bezier(.3,1.6,.5,1)}.t27 .nav-item:active{transform:scale(.9)}',
    '@media (min-width:900px){',
    'body.t27{max-width:1180px;margin:0 auto}',
    '.t27 .bottom-nav{top:12px;bottom:auto;left:50%;right:auto;transform:translateX(-50%);width:auto;max-width:680px;border-radius:999px;box-shadow:0 8px 24px rgba(0,0,0,.1);padding:6px}',
    '.t27 .nav-item{flex-direction:row;gap:8px;padding:10px 24px}',
    '.t27 .app-header{padding-top:78px}',
    '.t27 #students-home-list{display:grid;grid-template-columns:1fr 1fr;gap:12px}',
    '}',
    '.h27.web .h27-hero{min-height:clamp(200px,26vh,260px)}.h27.web .h27-t{min-height:clamp(100px,14.5vh,135px)}.h27.web .h27-t svg:not(.x){width:clamp(40px,6vh,56px)}.h27.web .h27-g{gap:12px}.h27.web .h27-row{padding:10px 16px}.h27.web .sub{margin-bottom:clamp(8px,1.6vh,16px)}.h27.web{padding-bottom:12px}',
    '@media (prefers-reduced-motion:reduce){.h27 *,.t27 *{animation:none !important;transition:none !important}}'
  ].join('');
  document.head.appendChild(css2);

  window.T27_ALL = true;
  css2.textContent += 'body.t27s #student-home,body.t27s .greeting-banner{display:none !important}.h27.live{min-height:0;padding:0 0 24px;background:none}.h27.live.web{padding:0 56px 12px}.h27-live .h27.live h1{margin-top:14px}';
  /* ───── הסרת רקעים לבנים + עמוד כלים יוקרתי ───── */
  var gold = 'rgba(170,135,60,';
  var TI = {
    'מנטלי': '<path d="M12 21s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 11c0 5.5-7 10-7 10z"/>',
    'ספריית': '<circle cx="12" cy="12" r="9"/><path d="M10 8.5l6 3.5-6 3.5z"/>',
    'אינדיקטורים': '<path d="M3 17l5-5 4 3 8-9"/><path d="M15 6h5v5"/>',
    'מבוא': IC.book,
    'יעד': '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
    'טבלת': '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16"/>',
    'נקודות': '<path d="M4 17L17 4l3 3L7 20z"/><path d="M8 13l2 2M11 10l2 2M14 7l2 2"/>',
    'חלופית': '<path d="M7 7h11l-3-3M17 17H6l3 3"/>',
    'עקביות': '<path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 014-4h12M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 01-4 4H4"/>',
    'שרידות': '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
    'תיאום': '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9zM9 14l2 2 4-4"/>',
    'מבחן': '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/>',
    'בקטסט': IC.journal
  };
  var EMO = /^[\s]*(?:[←-⯿️‍]|[\uD83C-\uD83E][\uDC00-\uDFFF])+\s*/;
  function decorateTools() {
    var p = document.getElementById('page-extensions'); if (!p) return;
    [].forEach.call(p.querySelectorAll('.ext-card'), function (c) {
      if (c.dataset.t27) return;
      var ic = c.querySelector('.ext-icon'), nm = (c.querySelector('.ext-name') || c).innerText || ''; if (!ic) return;
      var path = '<circle cx="12" cy="12" r="8"/><path d="M12 8v8M8 12h8"/>';
      Object.keys(TI).some(function (k) { if (nm.indexOf(k) > -1) { path = TI[k]; return true; } });
      ic.innerHTML = svg(path, 26, 1.5); ic.classList.add('t27i'); c.dataset.t27 = '1';
    });
    [].forEach.call(p.querySelectorAll('.link-btn'), function (a) {
      if (a.dataset.t27) return; a.dataset.t27 = '1';
      if (!a.children.length) a.textContent = a.textContent.replace(EMO, '').trim();
    });
  }
  var T = '.t27 #page-extensions ';
  css2.textContent += [
    '.t27 .screen,.t27 #app-screen,.t27 .page,.t27 .page-content,.t27 .app-header{background:transparent !important}',
    '.t27 .card,.t27 .stat-card,.t27 .student-card,.t27 .trading-card,.t27 .lesson-card{background:rgba(255,255,255,.5) !important;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.75) !important;box-shadow:0 8px 24px rgba(90,70,30,.06) !important}',
    '.t27 .bottom-nav{background:rgba(250,246,239,.8) !important;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}',
    '.h27-row{background:rgba(255,255,255,.55);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.8)}',
    T + '.page-content{max-width:1000px;margin:0 auto}',
    T + '.section-title{display:flex;align-items:center;gap:14px;font-size:12px;font-weight:600;letter-spacing:.28em;color:#8a6d2f;margin:34px 0 18px;text-transform:uppercase}',
    T + '.section-title:before{content:"";flex:1;height:1px;background:linear-gradient(270deg,' + gold + '.5),transparent)}',
    T + '.section-title:after{content:"";flex:1;height:1px;background:linear-gradient(90deg,' + gold + '.5),transparent)}',
    T + '.ext-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:14px}',
    T + '.ext-card{position:relative;display:flex !important;flex-direction:column;align-items:center;gap:14px;padding:26px 12px 22px;border-radius:22px;background:rgba(255,255,255,.42) !important;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border:1px solid ' + gold + '.22) !important;box-shadow:0 10px 30px rgba(90,70,30,.07);cursor:pointer;transition:transform .35s cubic-bezier(.2,.8,.3,1),box-shadow .35s,border-color .35s;animation:t27in .6s cubic-bezier(.2,.8,.3,1) backwards}',
    T + '.ext-card:hover{transform:translateY(-6px);box-shadow:0 18px 40px rgba(90,70,30,.14);border-color:' + gold + '.6) !important}',
    T + '.ext-card:active{transform:scale(.97)}',
    T + '.ext-icon.t27i{width:58px;height:58px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:0;color:#1f5d3a;background:radial-gradient(circle at 30% 25%,#fff,#f3ead6);border:1px solid ' + gold + '.45);box-shadow:inset 0 1px 0 #fff,0 4px 12px rgba(90,70,30,.1);transition:transform .35s}',
    T + '.ext-card:hover .ext-icon.t27i{transform:scale(1.08) rotate(-4deg)}',
    T + '.ext-name{font-size:15px;font-weight:600;color:#26302a;letter-spacing:.2px;text-align:center;line-height:1.35}',
    T + '.ext-card[style*="22, 163, 74"],' + T + '.ext-card[style*="--green"]{border-color:' + gold + '.75) !important;box-shadow:0 0 0 1px ' + gold + '.2),0 10px 30px rgba(90,70,30,.1)}',
    T + '.ext-card[style*="22, 163, 74"]:after,' + T + '.ext-card[style*="--green"]:after{content:"";position:absolute;top:12px;left:12px;width:7px;height:7px;border-radius:50%;background:#b8923a;box-shadow:0 0 0 3px ' + gold + '.2)}',
    T + '.link-btn{display:inline-flex !important;width:auto !important;align-items:center;margin:0 0 10px 10px;padding:11px 22px;border-radius:999px;background:rgba(255,255,255,.45) !important;border:1px solid ' + gold + '.25) !important;color:#26302a !important;font-weight:600;font-size:14px;box-shadow:none !important;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);transition:all .3s}',
    T + '.link-btn:hover{border-color:' + gold + '.7) !important;transform:translateY(-2px);box-shadow:0 8px 20px rgba(90,70,30,.1) !important}',
    '@media (min-width:900px){' + T + '.ext-grid{grid-template-columns:repeat(4,1fr);gap:18px}}',
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map(function (i) { return T + '.ext-card:nth-child(' + i + '){animation-delay:' + (i * 0.04).toFixed(2) + 's}'; }).join('')
  ].join('');
  /* ───── סבב 2: אייקוני מדליון יוקרתיים, פריסת כלים, לוגו, קישור חדש ───── */
  var GL = {
    book: '<path d="M4 7c4-1.5 8-1 12 1.5 4-2.5 8-3 12-1.5v17c-4-1.5-8-1-12 1.5-4-2.5-8-3-12-1.5z"/><path d="M16 8.5V26"/><path d="M20 8v8l2.5-2 2.5 2V7.2" fill="url(#t27gold)" stroke="none"/>',
    candles: '<rect x="6.5" y="12" width="4" height="9" rx="1"/><path d="M8.5 8v4M8.5 21v3"/><rect x="14" y="8" width="4" height="12" rx="1"/><path d="M16 4.5V8M16 20v4"/><rect x="21.5" y="5" width="4" height="10" rx="1"/><path d="M23.5 2.5V5M23.5 15v3"/><path d="M3.5 25c7 2.5 14-4 25-11"/>',
    video: '<rect x="4.5" y="10.5" width="18" height="14" rx="3"/><path d="M9 7.5h15.5A3 3 0 0127.5 10.5V20"/><path d="M12.5 14.5l6 3.5-6 3.5z" fill="url(#t27gold)" stroke="none"/>',
    head: '<path d="M10.5 28v-4.5C7 22 5 18.5 5 14.5 5 8.5 9.8 4 16 4s11 4.2 11 9.6c0 3.2-1.4 5.5-3.2 7V28z"/><path d="M20.5 9l-2.6 6.2-6.3 2.6 2.6-6.2z"/><circle cx="16.2" cy="13.4" r="1" fill="url(#t27gold)" stroke="none"/>',
    fork: '<circle cx="6.5" cy="16" r="2.4"/><path d="M8.9 16C15 16 14 8 21 8h5.5M23.5 5.3L26.5 8l-3 2.7"/><path d="M8.9 16C15 16 14 24 21 24h5.5M23.5 21.3L26.5 24l-3 2.7"/>',
    ruler: '<rect x="2.5" y="11" width="27" height="10" rx="2" transform="rotate(-35 16 16)"/><g transform="rotate(-35 16 16)"><path d="M7 11v4M11.5 11v3M16 11v4.5M20.5 11v3M25 11v4"/></g>',
    squares: '<rect x="1.5" y="3.5" width="7" height="12" rx="2" fill="url(#t27gold)" stroke="none"/><rect x="1.5" y="19.5" width="7" height="9" rx="2" fill="url(#t27gold)" stroke="none"/><path d="M0.5 17.5h9.5"/><text x="11" y="23" font-family="Arial,Heebo,sans-serif" font-size="14.5" font-weight="800" fill="url(#t27gold)" stroke="none" textLength="20" lengthAdjust="spacingAndGlyphs">1:2</text>',
    calc: '<rect x="5.5" y="3" width="21" height="26" rx="3.5"/><rect x="9" y="6.8" width="14" height="5.2" rx="1.2" fill="url(#t27gold)" stroke="none"/><g fill="url(#t27gold)" stroke="none"><rect x="9" y="15.5" width="3.6" height="3.2" rx=".8"/><rect x="14.2" y="15.5" width="3.6" height="3.2" rx=".8"/><rect x="19.4" y="15.5" width="3.6" height="3.2" rx=".8"/><rect x="9" y="20.5" width="3.6" height="3.2" rx=".8"/><rect x="14.2" y="20.5" width="3.6" height="3.2" rx=".8"/><rect x="19.4" y="20.5" width="3.6" height="3.2" rx=".8"/></g>',
    calendar: '<rect x="4.5" y="7" width="23" height="20" rx="4.5"/><path d="M10.5 4v5M21.5 4v5"/><circle cx="16" cy="18.5" r="4.5"/><circle cx="16" cy="18.5" r="1.9" fill="url(#t27gold)" stroke="none"/>',
    list: '<rect x="5" y="4" width="22" height="24" rx="4.5"/><circle cx="10.5" cy="10" r="1.7"/><circle cx="10.5" cy="16" r="1.7" fill="url(#t27gold)" stroke="none"/><circle cx="10.5" cy="22" r="1.7"/><path d="M15 10h8M15 16h8M15 22h8"/>',
    clip: '<rect x="6" y="7" width="20" height="21" rx="3.5"/><path d="M12 7V5.6A1.6 1.6 0 0113.6 4h4.8A1.6 1.6 0 0120 5.6V7"/><path d="M10.2 14.2l1.8 1.8 3.2-3.4M10.2 21.2l1.8 1.8 3.2-3.4"/><path d="M18.5 14.5h4.5M18.5 21.5h4.5"/>',
    shield: '<path d="M16 1.5l12.5 4.4v10c0 7.4-5.4 12.6-12.5 15C8.9 28.5 3.5 23.3 3.5 15.9v-10z" stroke-width="2.1"/><path d="M16 5.2l9 3.2v7.4c0 5.4-3.8 9.3-9 11.2-5.2-1.9-9-5.8-9-11.2V8.4z" opacity=".5" stroke-width=".9"/><path d="M10.5 16l4 4 7-8" stroke-width="2.4"/>',
    bars: '<rect x="4.5" y="21" width="5" height="6" rx="1.2" fill="url(#t27gold)" stroke="none"/><rect x="13.5" y="16" width="5" height="11" rx="1.2" fill="url(#t27gold)" stroke="none"/><rect x="22.5" y="10" width="5" height="17" rx="1.2" fill="url(#t27gold)" stroke="none"/><path d="M3 28.5h26"/><path d="M4 14.5l8-5 5 3.5 10-8M21.5 5h5.5v5.5"/>',
    jr: '<path d="M2.5 8c4-1.6 8-1.2 12 1.4v16.2c-4-1.8-8-1.4-12-.2z"/><path d="M29.5 8c-4-1.6-8-1.2-12 1.4v16.2c4-1.8 8-1.4 12-.2z"/><path d="M24.5 17.5a3.6 3.6 0 11-1.2-2.6"/><path d="M23.4 12.6v2.7h2.7"/>'
  };
  var GK = { 'מבוא': 'book', 'אינדיקטורים': 'candles', 'ספריית': 'video', 'מנטלי': 'head', 'חלופית': 'fork', 'נקודות': 'ruler', 'טבלת': 'squares', 'יעד': 'calc', 'תיאום': 'list', 'מבחן': 'clip', 'מבחנים': 'clip', 'שרידות': 'shield', 'עקביות': 'bars', 'בקטסט': 'jr' };
  function medal(k) {
    return '<svg width="64" height="64" viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="30.4" fill="url(#t27bg)"/><circle cx="32" cy="32" r="30.4" stroke="url(#t27gold)" stroke-width="1.7"/><circle cx="32" cy="32" r="27.4" stroke="url(#t27gold)" stroke-width=".6" opacity=".55"/>' +
      '<g transform="translate(16 16)" stroke="url(#t27gold)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">' + (GL[k] || GL.book) + '</g>' +
      '<ellipse cx="22" cy="13" rx="15" ry="7" transform="rotate(-24 22 13)" fill="url(#t27gloss)"/></svg>';
  }
  function ensureDefs() {
    if (document.getElementById('t27defs')) return;
    var d = document.createElement('div'); d.id = 't27defs'; d.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
    d.innerHTML = '<svg width="0" height="0"><defs><radialGradient id="t27bg" cx=".35" cy=".25" r=".95"><stop offset="0" stop-color="#17643f"/><stop offset=".55" stop-color="#0b3a27"/><stop offset="1" stop-color="#04201a"/></radialGradient><linearGradient id="t27gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbeec2"/><stop offset=".5" stop-color="#d4b06a"/><stop offset="1" stop-color="#f3dea0"/></linearGradient><linearGradient id="t27gloss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".30"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs></svg>';
    document.body.appendChild(d);
  }
  var EXT_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/></svg>';
  function decorateTools2() {
    var p = document.getElementById('page-extensions'); if (!p) return;
    ensureDefs();
    [].forEach.call(p.querySelectorAll('.ext-card'), function (c) {
      if (c.dataset.t27 === '2') return;
      var ic = c.querySelector('.ext-icon'), nm = (c.querySelector('.ext-name') || c).innerText || ''; if (!ic) return;
      var k = 'book'; Object.keys(GK).some(function (x) { if (nm.indexOf(x) > -1) { k = GK[x]; return true; } });
      ic.innerHTML = medal(k); ic.classList.add('t27i'); c.dataset.t27 = '2';
    });
    var pc = p.querySelector('.page-content');
    if (pc && !pc.querySelector('.t27-tools') && pc.querySelector('.ext-grid')) {
      var kids = [].slice.call(pc.children), secs = [], cur = null;
      kids.forEach(function (e) { if (e.classList.contains('section-title')) { cur = [e]; secs.push(cur); } else if (cur) cur.push(e); });
      if (secs.length >= 3) {
        var wrap = document.createElement('div'); wrap.className = 't27-tools';
        var cols = ['t27-main', 't27-contact', 't27-ext'].map(function (cl) { var d = document.createElement('div'); d.className = cl; return d; });
        secs.forEach(function (s, i) { var col = i === 0 ? cols[0] : i === 1 ? cols[1] : cols[2]; s.forEach(function (e) { col.appendChild(e); }); });
        wrap.appendChild(cols[1]); wrap.appendChild(cols[0]); wrap.appendChild(cols[2]);
        pc.insertBefore(wrap, pc.firstChild);
      }
    }
    var ct = p.querySelector('.t27-contact');
    if (ct && !ct.querySelector('.t27-help')) {
      var tpl = ct.querySelector('a.link-btn'), ttl = p.querySelector('.link-section-title');
      if (tpl && ttl) {
        var groups = [['אתרי עזר', [['Perplexity Finance', 'https://www.perplexity.ai/finance/'], ['Finviz', 'https://finviz.com/'], ['GuruFocus', 'https://www.gurufocus.com/stock'], ['CME FedWatch', 'https://www.cmegroup.com/markets/interest-rates/cme-fedwatch-tool']]],
          ['תוכנות', [['TradingView', 'https://www.tradingview.com/pricing/?share_your_love=ilmusic1992'], ['ATAS', 'https://atas.net/'], ['NinjaTrader', 'https://ninjatrader.com/']]]];
        var box = document.createElement('div'); box.className = 't27-help';
        groups.forEach(function (g) {
          var t = ttl.cloneNode(true); t.textContent = g[0]; box.appendChild(t);
          g[1].forEach(function (l) {
            var a = tpl.cloneNode(true); a.href = l[1]; a.target = '_blank'; a.rel = 'noopener'; a.removeAttribute('onclick');
            while (a.firstChild) a.removeChild(a.firstChild);
            a.appendChild(document.createTextNode(l[0] + ' ')); a.insertAdjacentHTML('beforeend', EXT_ICON); box.appendChild(a);
          });
        });
        ct.appendChild(box);
      }
    }
    if (!p.querySelector('a[href*="tracktrade"]')) {
      var tz = [].filter.call(p.querySelectorAll('a.link-btn'), function (a) { return /tradezella/i.test(a.href); })[0];
      if (tz) { var n = tz.cloneNode(true); n.href = 'https://www.tracktrade.org/he'; n.dataset.t27 = '1'; n.childNodes[0].nodeValue = 'TrackTrade '; tz.parentNode.insertBefore(n, tz.nextSibling); }
    }
    sideIcons(p);
  }
  /* אייקון קטן אחיד (קו זהב) לכל קישור בצדדים */
  var SI = {
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    chat: '<path d="M21 12a8 8 0 01-11.5 7.2L4 20l1-4.4A8 8 0 1121 12z"/>',
    users: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.2c3 .2 5 2.2 5 5.8"/>',
    play: '<rect x="3" y="5" width="18" height="14" rx="4"/><path d="M10 9.5v5l4.5-2.5z"/>',
    cam: '<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.6"/><circle cx="17" cy="7" r=".6"/>',
    book: '<path d="M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3z"/><path d="M5 17a3 3 0 013-3h11"/>',
    scale: '<path d="M12 4v16M6 20h12M5 8h14"/><path d="M5 8l-3 6a3 3 0 006 0zM19 8l-3 6a3 3 0 006 0z"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8a3 3 0 016 0"/>',
    search: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',
    grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
    bars: '<path d="M5 20V10M12 20V4M19 20v-7"/>',
    pct: '<path d="M19 5L5 19"/><circle cx="7" cy="7" r="2.2"/><circle cx="17" cy="17" r="2.2"/>',
    candles: '<path d="M7 4v16M17 4v16"/><rect x="5" y="8" width="4" height="7"/><rect x="15" y="6" width="4" height="9"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
    monitor: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>'
  };
  var SIM = [[/^tel:/, 'phone'], [/^mailto:/, 'mail'], [/chat\.whatsapp/, 'users'], [/wa\.me/, 'chat'], [/youtube/, 'play'], [/instagram/, 'cam'], [/tradereport|tradezella|tracktrade/, 'book'], [/stockshunter|antar|propfirm/, 'scale'], [/investing|forexfactory/, 'cal'], [/shopify/, 'bag'], [/perplexity/, 'search'], [/finviz/, 'grid'], [/gurufocus/, 'bars'], [/cmegroup/, 'pct'], [/tradingview/, 'candles'], [/atas\.net/, 'layers'], [/ninjatrader/, 'monitor']];
  function sideIcons(p) {
    [].forEach.call(p.querySelectorAll('.t27-contact a.link-btn,.t27-ext a.link-btn'), function (a) {
      if (a.dataset.ico) return;
      var h = a.getAttribute('href') || '', k = null;
      SIM.some(function (m) { if (m[0].test(h)) { k = m[1]; return true; } });
      if (!k) return;
      a.dataset.ico = '1';
      var f = a.firstChild; if (f && f.nodeType === 3) f.nodeValue = f.nodeValue.replace(/^[^֐-׿A-Za-z0-9]+/, '');
      a.insertAdjacentHTML('afterbegin', '<svg class="t27-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + SI[k] + '</svg>');
    });
  }
  css2.textContent += [
    'html.t27 .link-btn svg:not(.t27-ico){display:none !important}',
    T + '.link-btn svg.t27-ico{width:15px;height:15px;margin:0 0 0 8px;color:#a8873f;flex:none;vertical-align:middle}',
    /* לוגו שקוף וגדול */
    '.t27 .app-header>img{mix-blend-mode:multiply;height:46px !important;width:auto !important;max-width:none !important;background:transparent !important;object-fit:contain}',
    '@media (min-width:900px){.t27 .app-header>img{height:62px !important}}',
    /* תמונת הכרטיס */
    '.h27-hero .img{background:url(home-hero-new.jpg?v=1) 36% 50%/cover no-repeat !important}',
    /* מדליונים */
    T + '.ext-icon.t27i{width:64px !important;height:64px !important;border:0 !important;background:none !important;box-shadow:none !important;border-radius:0 !important;filter:drop-shadow(0 8px 10px rgba(4,32,26,.35));transition:transform .4s cubic-bezier(.2,1.4,.4,1),filter .4s}',
    T + '.ext-card:hover .ext-icon.t27i{transform:translateY(-2px) scale(1.1) rotate(-5deg);filter:drop-shadow(0 12px 14px rgba(4,32,26,.45)) drop-shadow(0 0 8px rgba(212,176,106,.55))}',
    /* פריסת עמוד כלים */
    T + '.t27-tools{display:block}',
    T + '.t27-contact .link-btn,' + T + '.t27-ext .link-btn{display:flex !important;width:100% !important;justify-content:center;margin:0 0 8px 0;padding:9px 14px;font-size:13px;box-sizing:border-box}',
    T + '.link-section-title{font-size:11px;letter-spacing:.2em;color:#8a6d2f;font-weight:600;margin:12px 0 8px !important;text-align:center;text-transform:uppercase}',
    '@media (min-width:900px){',
    T + '.page-content{max-width:1240px;padding-top:0 !important}',
    T + '.t27-tools{display:grid;grid-template-columns:230px 1fr 230px;gap:28px;align-items:start}',
    T + '.t27-main .ext-grid{grid-template-columns:repeat(4,1fr);gap:12px}',
    T + '.ext-card{padding:14px 8px 12px;gap:8px}',
    T + '.ext-icon.t27i{width:56px !important;height:56px !important}',
    T + '.ext-name{font-size:14px}',
    T + '.section-title{margin:6px 0 12px;letter-spacing:.2em}',
    T + '.t27-contact,' + T + '.t27-ext{max-height:calc(100vh - 130px);overflow:hidden}',
    T + '.t27-help .link-btn{padding:6px 12px !important;margin-bottom:6px !important;font-size:12.5px !important}' + T + '.t27-help .link-btn svg{width:13px;height:13px}',
    '}'
  ].join('');
  function applyTheme() { var on = window.isAdmin || window.T27_ALL; document.documentElement.classList.toggle('t27', !!on); document.body.classList.toggle('t27', !!on); if (on) { decorateTools(); decorateTools2(); } }
  (function () {
    var st = document.createElement('style'); st.id = 't27-calc';
    var G = 'background:rgba(255,255,255,.42) !important;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid rgba(212,176,106,.35) !important;box-shadow:0 6px 18px rgba(90,70,30,.07) !important';
    st.textContent = [
      'html.t27 .calc-screen:not(.mc-dark){background:#f7f3ec url(home-bg.jpg?v=1) left top/cover fixed !important}',
      'html.t27 .calc-screen:not(.mc-dark) .calc-header,html.t27 .calc-screen:not(.mc-dark) .back-btn{background:transparent !important;box-shadow:none !important}',
      'html.t27 .calc-screen:not(.mc-dark) .card,html.t27 .calc-screen:not(.mc-dark) .trading-card,html.t27 .calc-screen:not(.mc-dark) .admin-alert,html.t27 .calc-screen:not(.mc-dark) .result-big,html.t27 .calc-screen:not(.mc-dark) .result-sm,html.t27 .calc-screen:not(.mc-dark) .ext-card,html.t27 .calc-screen:not(.mc-dark) .tx-empty{' + G + ';border-radius:18px}',
      'html.t27 .calc-screen:not(.mc-dark) input,html.t27 .calc-screen:not(.mc-dark) select,html.t27 .calc-screen:not(.mc-dark) textarea{background:rgba(255,255,255,.7) !important;border:1px solid rgba(212,176,106,.45) !important;border-radius:12px}',
      '@media (min-width:900px){html.t27 .calc-screen:not(.mc-dark)>*{max-width:900px;margin-left:auto;margin-right:auto}}',
      /* בקטסט */
      'html.t27 #calc-backtest{background:#f7f3ec url(home-bg.jpg?v=1) left top/cover fixed !important}',
      'html.t27 .bt-card,html.t27 .bt-step,html.t27 .bt-sw div{' + G + '}',
      'html.t27 .bt-cont{background:rgba(220,245,230,.55) !important}',
      'html.t27 .bt-sw div.on{background:rgba(220,245,230,.7) !important;border-color:#16a34a !important}',
      'html.t27 .bt-in,html.t27 .bt-btn.l{background:rgba(255,255,255,.7) !important}',
      'html.t27 .bt-nav{background:rgba(255,255,255,.55) !important;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid rgba(212,176,106,.35);border-radius:999px;bottom:14px;width:calc(100% - 24px)}',
      'html.t27 .app-header{background:rgba(247,243,236,.82) !important;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}',
      'html.t27 .bt-logo{color:#0b3a27;letter-spacing:.5px}html.t27 .bt-hi{color:#5b4a22;font-weight:600}',
      'html.t27 .bt-head{border-bottom:1px solid rgba(212,176,106,.35)}',
      'html.t27 .bt-btn{background:linear-gradient(180deg,#0f4a31,#07281c) !important;color:#f3dea0 !important;border:1px solid #d4b06a !important;border-radius:14px;box-shadow:0 6px 14px rgba(7,40,28,.25)}',
      'html.t27 .bt-btn.l{background:rgba(255,255,255,.55) !important;color:#0b3a27 !important;box-shadow:none}',
      'html.t27 .bt-hero{border-radius:22px;border:1px solid rgba(212,176,106,.5);box-shadow:0 8px 22px rgba(7,40,28,.18)}',
      'html.t27 .bt-h2,html.t27 .bt-sec h3{color:#0b3a27}',
      'html.t27 .bt-step i,html.t27 .bt-sec i{background:linear-gradient(135deg,#0f4a31,#07281c) !important;color:#f3dea0 !important;border:1px solid #d4b06a}',
      'html.t27 .bt-bar{background:rgba(212,176,106,.25)}html.t27 .bt-bar i{background:linear-gradient(90deg,#0f4a31,#d4b06a)}',
      'html.t27 .bt-chip{background:rgba(212,176,106,.2) !important;color:#5b4a22 !important}',
      'html.t27 .bt-nav div.on{color:#0b3a27}',
      '@media (min-width:900px){',
      'html.t27 #calc-backtest .bt-head,html.t27 #calc-backtest .bt-c{max-width:1040px;margin-left:auto;margin-right:auto}',
      'html.t27 .bt-hero{height:230px;object-fit:cover;object-position:60% 40%;border-radius:26px}',
      'html.t27 .bt-grid{grid-template-columns:repeat(4,1fr)}',
      'html.t27 .bt-nav{width:auto;min-width:460px;max-width:none;padding:6px 22px}',
      '}'
    ].join('');
    document.head.appendChild(st);
  })();
  function clearLogo() {
    try {
      [].forEach.call(document.querySelectorAll('img[src^="data:image"]'), clearOne);
    } catch (e) {}
  }
  function clearOne(i) {
    try {
      if (i.getAttribute('data-clr') || !i.complete || !i.naturalWidth || i.naturalWidth > 900) return;
      i.setAttribute('data-clr', '1');
      var c = document.createElement('canvas'); c.width = i.naturalWidth; c.height = i.naturalHeight;
      var x = c.getContext('2d'); x.drawImage(i, 0, 0);
      var d = x.getImageData(0, 0, c.width, c.height), p = d.data;
      for (var k = 0; k < p.length; k += 4) { var m = Math.min(p[k], p[k + 1], p[k + 2]); if (m > 235) p[k + 3] = 0; else if (m > 190) p[k + 3] = Math.round(p[k + 3] * (235 - m) / 45); }
      x.putImageData(d, 0, 0); i.src = c.toDataURL('image/png'); i.style.mixBlendMode = 'normal';
    } catch (e) {}
  }
  setInterval(function () { if (window.isAdmin || window.T27_ALL) clearLogo(); }, 1500);
  setInterval(applyTheme, 1500); applyTheme();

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

  function paint(s, tasks, count, nx, host) {
    var live = !!host, c = C(), ov = host || document.getElementById('h27-ov'); if (!ov) return;
    var total = parseInt(s.totalLessons) || 0, pct = total ? Math.min(100, Math.round(count / total * 100)) : 0;
    var nm = s.name || s.email || '', first = nm.split(' ')[0];
    var opts = (window.allStudents || []).filter(function (x) { return !x.archived; }).map(function (x) { return '<option value="' + x.id + '"' + (x.id === s.id ? ' selected' : '') + '>' + c.E(window.adminName ? adminName(x) : x.name) + '</option>'; }).join('');
    var web = (!live && home27.web != null) ? home27.web : window.innerWidth >= 900;
    var h = '<div class="h27' + (web ? ' web' : '') + (live ? ' live' : '') + '">' + (live ? '' : '<div class="h27-adm"><button class="h27-x" onclick="document.getElementById(\'h27-ov\').remove()">סגור תצוגה</button><span><button class="h27-x" style="background:' + (web ? '#9ca3af' : '#111') + '" onclick="home27.view(false)">📱 טלפון</button> <button class="h27-x" style="background:' + (web ? '#111' : '#9ca3af') + '" onclick="home27.view(true)">🖥 מחשב</button></span><select onchange="home27.open(this.value)">' + opts + '</select></div>' +
      '<div class="h27-top"><div class="h27-logo"><b><i>I</i>DT</b><small>Itamar Day Trading</small></div><div class="h27-av">' + c.E(nm.charAt(0).toUpperCase()) + '</div></div>') +
      '<h1>טוב שחזרת, ' + c.E(first) + ' <span style="font-size:30px">👋</span></h1><div class="sub">ממשיכים מאיפה שעצרת</div>' +
      '<div class="h27-g"><div class="h27-hero"><div class="tx"><small>השיעור שלך</small><div class="tt">' + c.E(nextTopic(s)) + '</div>' + (total ? '<div class="ln">שיעור ' + Math.min(count + 1, total) + ' מתוך ' + total + '</div>' : '') + '<div class="h27-pg"><i style="width:' + pct + '%"></i></div><button class="h27-go" onclick="home27.go(\'lessons\')">המשך לשיעור</button></div><div class="img"></div></div>';
    if (tasks) h += '<div class="h27-task"><b>🎯 המשימה שלי השבוע</b><div>' + c.E(tasks.task) + '</div></div>';
    h += '<div class="h27-tiles"><h2>מה בא לך לתרגל?</h2><div class="h27-tl">' +
      '<div class="h27-t" style="background:linear-gradient(135deg,#e3efe2,#f3f8f1)" onclick="home27.bt()">' + CANDLES + '<b>בקטסט</b><span>' + (live ? 'בקרוב' : 'תרגול על הגרף') + '</span></div>' +
      '<div class="h27-t" style="background:linear-gradient(135deg,#f4ead3,#fbf6ea)" onclick="home27.milon()">' + BOOKM + '<b>מילון המושגים</b><span>כל המושגים במקום אחד</span></div>' +
      '<div class="h27-t" style="background:linear-gradient(135deg,#e8eefb,#f4f7fd)" onclick="home27.calc()">' + CALC + '<b>מחשבון יעד</b><span>תוכנית סיכון ברורה</span></div></div></div>' +
      '<div class="h27-rows">' + nextRow(nx) + row(IC.notes, 'השיעורים שלי', 'סיכומים ומשימות', "home27.go('lessons')") + row(IC.journal, 'יומן מסחר', 'תיעוד עסקאות', "home27.go('trading')") + '</div></div>' +
      (live ? '' : '<div class="h27-nav">' + [['home', 'בית'], ['book', 'שיעורים'], ['chart', 'מסחר'], ['grid', 'כלים']].map(function (n, i) { var pg = ['home', 'lessons', 'trading', 'extensions'][i]; return '<div class="' + (i === 0 ? 'on' : '') + '" onclick="home27.go(\'' + pg + '\')">' + svg(IC[n[0]], 30, 1.8) + n[1] + '</div>'; }).join('') + '</div>') + '</div>';
    ov.innerHTML = h;
  }

  /* ───── הפעלה לתלמידים: עמוד הבית החדש בתוך האתר ───── */
  var LV = {};
  function liveStudent() {
    if (window.isAdmin || !window.currentUser || !window.lesson1 || !window.lesson1.C) return;
    var sh = document.getElementById('student-home'); if (!sh || document.getElementById('h27-live')) return;
    var host = document.createElement('div'); host.id = 'h27-live'; sh.parentNode.insertBefore(host, sh);
    document.body.classList.add('t27s');
    var uid = currentUser.uid;
    db.collection('users').doc(uid).get().then(function (d) { LV.s = Object.assign({ id: uid }, d.exists ? d.data() : {}); repaint(); });
    db.collection('lessons').where('studentId', '==', uid).onSnapshot(function (snap) {
      var arr = [], fut = [], td = new Date().toISOString().slice(0, 10);
      snap.forEach(function (x) { var l = x.data(); if (l.task && (l.date || '') <= td) arr.push(l); if ((l.date || '') >= td) fut.push(l); });
      arr.sort(function (a, b) { return (b.date || '').localeCompare(a.date || ''); }); fut.sort(function (a, b) { return (a.date || '').localeCompare(b.date || ''); });
      LV.t = arr[0]; LV.n = fut[0]; LV.c = snap.size; repaint();
    });
    window.addEventListener('resize', function () { clearTimeout(LV.tm); LV.tm = setTimeout(repaint, 150); });
  }
  function repaint() { var h = document.getElementById('h27-live'); if (h && LV.s) paint(LV.s, LV.t, LV.c + (parseInt(LV.s.lessonsOffset) || 0), LV.n, h); }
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
    calc: function () { var o = document.getElementById('h27-ov'); if (o) o.remove(); var cards = [].slice.call(document.querySelectorAll('.ext-card,.ext-item,[class*=ext]')).filter(function (e) { return /מחשבון יעד/.test(e.innerText || ''); }); if (cards[0]) cards[0].click(); else { showPage('extensions'); } },
    milon: function () { window.open('milon/', '_blank'); },
    bt: function () { if (!window.isAdmin) return; var o = document.getElementById('h27-ov'); if (o) o.remove(); var cards = [].slice.call(document.querySelectorAll('.ext-card,.ext-item,[class*=ext]')).filter(function (e) { return /יומן בקטסט/.test(e.innerText || ''); }); if (cards[0]) cards[0].click(); else alert('הבקטסט עדיין לא פתוח לתלמידים'); }
  };

  var tries = 0, tm = setInterval(function () {
    tries++;
    try { liveStudent(); } catch (e) { console.warn('home27 live', e); }
    if (window.isAdmin && document.getElementById('l1-board') && !document.getElementById('h27-btn')) {
      var b = document.createElement('button'); b.id = 'h27-btn'; b.className = 'h27-pvb'; b.textContent = '👁 תצוגה מקדימה: עמוד בית חדש לתלמיד'; b.onclick = function () { window.home27.preview(); };
      var bd = document.getElementById('l1-board'); bd.parentNode.insertBefore(b, bd); clearInterval(tm);
    }
    if (tries > 900) clearInterval(tm);
  }, 1000);
})();
;(function(){try{var s=document.createElement("script");s.src="prep-tests.js?t="+Date.now();document.body.appendChild(s)}catch(e){}})();
