/* IDT · מכינה לקורס חוזים עתידיים: שני מבחנים (מבחן מכינה, מבחן סוף מכינה). לא נוגע במבחן הרמה הקיים. */
(function () {
  if (window.__prepTests) return; window.__prepTests = 1;
  var CATS = { market: 'שוק ההון', terms: 'מושגים', charts: 'גרפים ונרות', fut: 'חוזים עתידיים', orders: 'פקודות ועסקאות', risk: 'סיכון ומינוף' };
  /* התשובה הנכונה תמיד הראשונה במערך a. הסדר מוטל מחדש בכל ניסיון. השאלות מסודרות מקל לקשה. */
  var T = {
    pre: {
      type: 'prep-pre', name: 'מבחן מכינה', title: 'מכינה לקורס חוזים עתידיים · מבחן מכינה',
      intro: 'מבחן קצר של 20 שאלות. לא בודקים אתכם, בודקים מאיפה מתחילים. אם אתם לא בטוחים, תנחשו: זה בסדר. בסוף המכינה יהיה מבחן סיום ונראה כמה התקדמתם.',
      q: [
        { c: 'market', q: 'מהו שוק ההון?', a: ['זירה שבה קונים ומוכרים נפגשים כדי לסחור בנכסים פיננסיים', 'בנק שמלווה כסף לחברות', 'חנות שמוכרת מוצרי השקעה במחיר קבוע', 'רשות ממשלתית שקובעת את מחירי המניות'], e: 'שוק ההון הוא זירה שבה נפגשים קונים ומוכרים. המחיר נקבע ביניהם.' },
        { c: 'terms', q: 'מהי מניה?', a: ['יחידת בעלות בחברה', 'הלוואה שנתנו לחברה', 'חוזה לקנות סחורה בעתיד', 'סל של הרבה חברות'], e: 'מניה היא חלק קטן מהבעלות בחברה. הלוואה לחברה היא אג"ח.' },
        { c: 'terms', q: 'שוק שורי הוא שוק שנמצא ב...', a: ['מגמת עלייה מתמשכת', 'מגמת ירידה מתמשכת', 'תנועה צידית בלי כיוון', 'סגירה לקראת סוף השבוע'], e: 'שורי = עלייה מתמשכת. דובי = ירידה מתמשכת.' },
        { c: 'charts', q: 'אילו ארבעה מחירים מראה נר יפני אחד?', a: ['פתיחה, שיא, שפל וסגירה', 'קנייה, מכירה, סטופ ויעד', 'ממוצע, חציון, שיא ושפל', 'פתיחה, נפח, תשואה וסגירה'], e: 'נר יפני מציג Open, High, Low, Close בפרק זמן אחד.' },
        { c: 'charts', q: 'נר עולה הוא נר שנסגר...', a: ['מעל מחיר הפתיחה שלו', 'מתחת למחיר הפתיחה שלו', 'בדיוק על השיא שלו', 'באותו מחיר שבו נסגר הנר הקודם'], e: 'נר עולה נסגר מעל הפתיחה. נר יורד נסגר מתחת לפתיחה.' },
        { c: 'fut', q: 'מהו חוזה עתידי?', a: ['הסכם לקנות או למכור נכס במחיר שנקבע היום, למועד עתידי', 'מניה שנקנית ומוחזקת עשר שנים', 'הלוואה מהברוקר שמחזירים בסוף השנה', 'תעודת סל על חברות קטנות'], e: 'בחוזה עתידי סוחרים על השינוי במחיר, בלי להחזיק את הנכס עצמו.' },
        { c: 'fut', q: 'מהו הסימול של חוזה המיני על מדד נאסד"ק 100?', a: ['NQ', 'ES', 'MES', 'YM'], e: 'NQ הוא המיני נאסד"ק, MNQ המיקרו. ES הוא מיני S&P 500.' },
        { c: 'orders', q: 'מהו ה-Bid?', a: ['המחיר הגבוה ביותר שקונה מוכן לשלם כרגע', 'המחיר הנמוך ביותר שמוכר מוכן לקבל כרגע', 'מחיר הפתיחה של היום', 'ההפרש בין מחיר הקנייה למחיר המכירה'], e: 'Bid = קונים. Ask = מוכרים. ההפרש ביניהם הוא ה-Spread.' },
        { c: 'orders', q: 'בעסקת לונג (Long) מרוויחים כאשר המחיר...', a: ['עולה', 'יורד', 'נשאר במקום', 'נע מהר'], e: 'לונג: קונים בזול, מוכרים ביוקר. מרוויחים מעלייה.' },
        { c: 'fut', q: 'מהו טיק (Tick)?', a: ['התזוזה הקטנה ביותר האפשרית במחיר', 'נקודה שלמה במדד', 'נר של דקה אחת', 'עסקה אחת בחוזה אחד'], e: 'טיק הוא התזוזה המינימלית. ב-NQ הוא רבע נקודה (0.25).' },
        { c: 'charts', q: 'כמה נרות של 5 דקות יש בנר שעה אחד?', a: ['12', '6', '10', '60'], e: '60 דקות חלקי 5 = 12 נרות.' },
        { c: 'orders', q: 'מה עושה פקודת Stop Loss?', a: ['סוגרת את העסקה אוטומטית בהפסד שהגדרנו מראש', 'סוגרת את העסקה אוטומטית ברווח שהגדרנו', 'מבטיחה שלא יהיה הפסד בעסקה', 'פותחת עסקה חדשה בכיוון ההפוך'], e: 'סטופ מגביל הפסד. יעד (Take Profit) סוגר ברווח. סטופ לא מבטיח מחיר בשוק מהיר.' },
        { c: 'market', q: 'מה ההבדל בין השוק הראשוני לשוק המשני?', a: ['בראשוני חברה מוכרת מניות לציבור בפעם הראשונה (IPO), במשני סוחרים בין משקיעים', 'בראשוני סוחרים בחוזים ובמשני במניות', 'הראשוני פתוח ביום והמשני בלילה', 'אין הבדל, אלה שני שמות לאותו דבר'], e: 'שוק משני = מסחר בין משקיעים במה שכבר הונפק. כאן אנחנו סוחרים.' },
        { c: 'orders', q: 'קונים חוזה במרקט (Market). באיזה מחיר מתבצעת הקנייה בדרך כלל?', a: ['ב-Ask, המחיר שהמוכרים מוכנים לקבל', 'ב-Bid, המחיר שהקונים מוכנים לשלם', 'במחיר הפתיחה של היום', 'במחיר שקבענו מראש'], e: 'קונה במרקט משלם Ask. מוכר במרקט מקבל Bid.' },
        { c: 'fut', q: 'מה פירוש NQH2027?', a: ['חוזה עתידי על נאסד"ק, מרץ 2027', 'חוזה עתידי על S&P 500, יוני 2027', 'מניית NQ שהונפקה ב-2027', 'חוזה על נאסד"ק שנסגר ב-H1 של 2027'], e: 'H = מרץ, M = יוני, U = ספטמבר, Z = דצמבר.' },
        { c: 'risk', q: 'מהו מינוף?', a: ['שליטה בפוזיציה גדולה בהרבה מהכסף שהפקדנו, מה שמגדיל גם את הרווח וגם את ההפסד', 'הבטחה של הברוקר שלא נפסיד יותר מהפקדה', 'ריבית שמקבלים על כסף שמחזיקים בחשבון', 'פיזור ההשקעה בין הרבה נכסים'], e: 'מינוף מגדיל רווח והפסד באותה מידה. החוזים העתידיים ממונפים מעצם טבעם.' },
        { c: 'orders', q: 'לפי כלל הברזל של התאמת פקודות, עסקה נפגשת תמיד בין...', a: ['פקודת מרקט לפקודת לימיט', 'שתי פקודות מרקט', 'שתי פקודות לימיט', 'פקודת סטופ לפקודת יעד'], e: 'אף פעם לא מרקט מול מרקט, ואף פעם לא לימיט מול לימיט.' },
        { c: 'fut', q: 'המחיר ב-NQ זז 10 נקודות לטובתכם בחוזה אחד (מיני). כמה זה בדולרים?', a: ['200$', '20$', '100$', '50$'], e: 'נקודה ב-NQ שווה 20$. 10 × 20 = 200$. (ב-MNQ, 10 × 2 = 20$.)' },
        { c: 'risk', q: 'עשר עסקאות ביחס סיכוי-סיכון 1:2: שש הפסידו 50$ כל אחת וארבע הרוויחו 100$ כל אחת. מה התוצאה הכוללת?', a: ['רווח של 100$', 'הפסד של 100$', 'רווח של 400$', 'איזון, בלי רווח ובלי הפסד'], e: 'הפסד: 6 × 50 = 300$. רווח: 4 × 100 = 400$. סך הכול +100$, אפילו עם 40% הצלחה.' },
        { c: 'orders', q: 'פתחתם שורט ב-MNQ (חוזה אחד) ב-20,000. יציאה ב-19,985 בפקודת קנייה. מה התוצאה?', a: ['רווח של 30$', 'הפסד של 30$', 'רווח של 300$', 'רווח של 15$'], e: 'שורט מרוויח מירידה. 15 נקודות × 2$ (MNQ) = 30$ רווח. היציאה משורט היא תמיד פקודת קנייה.' }
      ]
    },
    post: {
      type: 'prep-post', name: 'מבחן סוף מכינה', title: 'מכינה לקורס חוזים עתידיים · מבחן סוף מכינה',
      intro: 'מבחן סיום של 20 שאלות. אותם מושגים כמו בפתיחה, מזווית אחרת, ובסוף כבר צריך לחשוב. בסיום תראו את ההתקדמות שלכם מאז מבחן הפתיחה.',
      q: [
        { c: 'market', q: 'מי נחשב ל"כסף הגדול" (Smart Money) בשוק?', a: ['בנקים, קרנות גידור, קרנות פנסיה ועושי שוק', 'סוחרים פרטיים עם חשבון קטן', 'ברוקרים שמעבירים את הפקודות', 'החברות שמנפיקות את המניות'], e: 'הכסף הגדול קונה ומוכר בכמויות שמזיזות מחיר. המטרה שלנו: לזהות לאן הוא הולך ולהצטרף.' },
        { c: 'terms', q: 'מהו מדד (Index)?', a: ['קבוצה של הרבה מניות שמחושבות יחד', 'מניה אחת של חברה גדולה במיוחד', 'הלוואה של מדינה לציבור', 'חוזה שמסתיים כל רבעון'], e: 'מדד מרכז הרבה מניות. חוזה עתידי על מדד מאפשר לסחור בו כמכלול.' },
        { c: 'fut', q: 'מהי השרשרת הנכונה, מהכללי אל הסחיר שלנו?', a: ['חברה, מניה, מדד, חוזה עתידי', 'מניה, חברה, חוזה עתידי, מדד', 'מדד, חברה, מניה, חוזה עתידי', 'חוזה עתידי, מדד, מניה, חברה'], e: 'לדוגמה: Apple, AAPL, Nasdaq 100, NQ.' },
        { c: 'fut', q: 'איזה מדד כולל את 100 החברות הגדולות (שאינן פיננסיות) בנאסד"ק ונחשב לתנודתי יותר, עם הרבה טכנולוגיה?', a: ['Nasdaq 100', 'S&P 500', 'Dow Jones', 'Russell 2000'], e: 'S&P 500 רחב ומאוזן, דאו ג\'ונס 30 חברות ותיקות, ראסל 2000 חברות קטנות.' },
        { c: 'charts', q: 'נר שהגוף שלו קצר והפתיל העליון שלו ארוך נסגר באזור הפתיחה. מה הפתיל העליון מייצג?', a: ['המחיר עלה עד השיא, ואז חזר למטה', 'המחיר ירד עד השפל, ואז חזר למעלה', 'כמות העסקאות שבוצעו בנר', 'ההפרש בין ה-Bid ל-Ask'], e: 'הפתילים מראים עד איפה הגיע המחיר (שיא ושפל). הגוף הוא בין הפתיחה לסגירה.' },
        { c: 'fut', q: 'בשעון ישראל בחורף, מתי ההפסקה היומית בחוזים?', a: ['00:00–01:00, כל לילה', '16:30–17:30', '10:00–11:00', 'אין הפסקה, החוזים נסחרים 24 שעות'], e: 'המסחר בחוזים נעצר שעה ביום, ופתיחת ניו יורק היא ב-16:30 שעון ישראל (חורף).' },
        { c: 'fut', q: 'מהו שווי הטיק (רבע נקודה) ב-MES, המיקרו S&P 500?', a: ['1.25$', '12.50$', '0.50$', '5$'], e: 'ES: טיק 12.50$. MES הוא עשירית ממנו: 1.25$.' },
        { c: 'orders', q: 'מהו ה-Spread?', a: ['ההפרש בין ה-Ask ל-Bid, עלות שמשלמים בכל כניסה', 'ההפרש בין מחיר הפתיחה למחיר הסגירה', 'ההפרש בין הסטופ ליעד', 'העמלה החודשית של הפלטפורמה'], e: 'ה-Spread הוא עלות מסחר מובנית: קונים ב-Ask, מוכרים ב-Bid.' },
        { c: 'terms', q: 'מהו ה-Slippage?', a: ['הפער בין המחיר שראינו על הגרף לבין המחיר שקיבלנו בפועל', 'ירידה חדה במחיר אחרי חדשות', 'ההפסד המקסימלי שהגדרנו בסטופ', 'הזמן שלוקח לפקודה להגיע לברוקר'], e: 'בפקודת מרקט, אם המוכר הקרוב רחוק יותר, מתבצעים במחיר גרוע יותר. זה Slippage.' },
        { c: 'orders', q: 'המחיר עומד על 100$. קונים במרקט, והמוכר הקרוב ביותר הוא רק ב-105$. מה קורה?', a: ['קונים ב-105$ והמחיר בגרף עולה ל-105$', 'קונים ב-100$ והגרף לא זז', 'הפקודה מתבטלת עד שיהיה מוכר ב-100$', 'קונים ב-102.5$, באמצע'], e: 'מרקט לא מתפשר על הביצוע, ומתפשר על המחיר. מי שממלא אותנו ב-105$ מזיז את הגרף.' },
        { c: 'orders', q: 'מה ההבדל בין ברוקר אמיתי ל-CFD?', a: ['ב-CFD העסקה היא מול ספק ה-CFD ולא מול הבורסה, ולכן הסיכון גבוה', 'ב-CFD הפקודה מגיעה ישירות לבורסה', 'ב-CFD אי אפשר להפסיד יותר מההפקדה', 'אין הבדל, זה רק שם אחר לחוזה עתידי'], e: 'בחוזים אמיתיים הפקודה מגיעה לבורסה. ב-CFD סוחרים מול הספק על שינוי המחיר.' },
        { c: 'risk', q: 'איזו אמירה על מרג\'ין נכונה?', a: ['מרג\'ין תוך-יומי נמוך בהרבה ממרג\'ין ללילה, והוא משתנה בין ברוקרים', 'מרג\'ין הוא הרווח הצפוי מהעסקה', 'מרג\'ין זהה אצל כל הברוקרים וכל השעות', 'מרג\'ין הוא העמלה שמשלמים על כל עסקה'], e: 'מרג\'ין הוא הביטחונות שהברוקר דורש להחזקת חוזה.' },
        { c: 'fut', q: 'איזו אות מייצגת חוזה של חודש דצמבר?', a: ['Z', 'H', 'M', 'U'], e: 'H מרץ, M יוני, U ספטמבר, Z דצמבר.' },
        { c: 'orders', q: 'המחיר הנוכחי 21,000. אתם רוצים לקנות רק אם המחיר ירד ל-20,980, ולא לשלם יותר. איזו פקודה מתאימה?', a: ['Buy Limit', 'Buy Market', 'Buy Stop', 'Sell Limit'], e: 'Buy Limit ממתינה לקנות מתחת למחיר הנוכחי. Buy Stop מופעלת כשהמחיר עולה אל הרמה.' },
        { c: 'orders', q: 'אתם בעסקת שורט ורוצים לצאת ברווח. איזו פקודה סוגרת אותה?', a: ['פקודת קנייה (Buy)', 'פקודת מכירה (Sell)', 'פקודת סטופ בלבד', 'אי אפשר לסגור שורט, רק לחכות לפקיעה'], e: 'יציאה מעסקה היא תמיד הפקודה ההפוכה לכניסה.' },
        { c: 'charts', q: 'איזה כלי שייך בעיקר לניתוח טכני ולא לפונדמנטלי?', a: ['תמיכה והתנגדות על הגרף', 'דוח רווחים רבעוני של חברה', 'מצב התעשייה שבה החברה פועלת', 'שווי החברה ביחס להכנסותיה'], e: 'ניתוח טכני חוקר מחירים, נפח ותנועות עבר. פונדמנטלי בוחן את הבסיס הכלכלי.' },
        { c: 'orders', q: 'מתי הסטופ שלכם עלול להחליק (Slippage)?', a: ['שוק מהיר, כי הסטופ הופך למרקט ברגע שהמחיר נוגע בו', 'כשהוא מוגדר כפקודת לימיט', 'רק בשעות הפסקה היומית', 'סטופ לא יכול להחליק אף פעם'], e: 'סטופ הוא "כובע": מתחתיו הוא מרקט. בשוק מהיר הביצוע יכול להיות רחוק מהמחיר שהגדרנו.' },
        { c: 'risk', q: 'סטופ של 20 נקודות ויעד של 60 נקודות. מהו היחס, ואיזה אחוז הצלחה מאזן את העסקאות (לפני עמלות)?', a: ['1:3, ו-25% הצלחה', '1:3, ו-50% הצלחה', '3:1, ו-75% הצלחה', '1:2, ו-33% הצלחה'], e: 'סיכוי-סיכון 1:3. כל הצלחה אחת מכסה שלושה הפסדים, ולכן 1 מתוך 4 (25%) מספיק לאיזון.' },
        { c: 'risk', q: 'פוזיציה של 100,000$ נפתחה עם 10,000$ בחשבון. הפוזיציה יורדת 5%. מה קורה לחשבון?', a: ['הפסד של 5,000$, חצי מההון בחשבון', 'הפסד של 500$, חמישה אחוזים מהחשבון', 'הפסד של 5,000$, חמישה אחוזים מהחשבון', 'אין הפסד, כי המינוף מגן על ההון'], e: '5% מ-100,000$ הם 5,000$, שזה 50% מ-10,000$. מינוף מגדיל את ההפסד באותה מידה שהוא מגדיל את הרווח.' },
        { c: 'risk', q: 'קונים 2 חוזי MNQ ב-21,000. סטופ 20 נקודות מתחת ויעד ביחס 1:2. כמה הסיכון בדולרים, ואיפה היעד?', a: ['סיכון 80$, יעד 21,040', 'סיכון 40$, יעד 21,020', 'סיכון 800$, יעד 21,040', 'סיכון 80$, יעד 21,020'], e: '20 נקודות × 2$ × 2 חוזים = 80$. יחס 1:2 = 40 נקודות, כלומר יעד ב-21,040 (רווח 160$).' }
      ]
    }
  };

  function $(id) { return document.getElementById(id); }
  function E(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var LET = ['א', 'ב', 'ג', 'ד'];
  var S = null;

  var css = document.createElement('style');
  css.textContent = [
    '#calc-ptest{overflow-y:auto}',
    '.pt-wrap{width:100%;max-width:640px;margin:0 auto;padding:18px 16px 60px;box-sizing:border-box}',
    '.pt-head{display:flex;align-items:center;gap:10px;margin-bottom:14px}',
    '.pt-back{background:none;border:0;font-size:30px;color:#8a6d2f;cursor:pointer;padding:0 6px;font-family:inherit;line-height:1}',
    '.pt-ht{font-size:15px;font-weight:800;color:#0b3a27;flex:1}',
    '.pt-card{background:rgba(255,255,255,.5);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid rgba(212,176,106,.4);border-radius:22px;padding:22px;box-shadow:0 6px 18px rgba(90,70,30,.07);margin-bottom:14px}',
    '.pt-h1{font-size:24px;font-weight:900;color:#0b3a27;line-height:1.35;margin:0 0 10px}',
    '.pt-p{font-size:14.5px;color:#5b4a22;line-height:1.75;margin:0 0 6px}',
    '.pt-meta{font-size:12px;color:#8a6d2f;margin-top:10px;text-align:center}',
    '.pt-btn{display:block;width:100%;padding:14px;border-radius:14px;border:1px solid #d4b06a;background:linear-gradient(180deg,#0f4a31,#07281c);color:#f3dea0;font:800 16px Heebo,sans-serif;cursor:pointer;margin-top:14px;box-shadow:0 6px 14px rgba(7,40,28,.25)}',
    '.pt-btn.l{background:rgba(255,255,255,.55);color:#0b3a27;box-shadow:none}',
    '.pt-btn:disabled{opacity:.45;cursor:default}',
    '.pt-prog{display:flex;justify-content:space-between;font-size:12px;font-weight:800;color:#8a6d2f;margin-bottom:7px;letter-spacing:.4px}',
    '.pt-track{height:7px;background:rgba(212,176,106,.25);border-radius:99px;overflow:hidden;margin-bottom:20px}',
    '.pt-fill{height:100%;background:linear-gradient(90deg,#0f4a31,#d4b06a);border-radius:99px;transition:width .35s ease}',
    '.pt-cat{display:inline-block;font-size:11px;font-weight:800;color:#8a6d2f;letter-spacing:.6px;margin-bottom:8px}',
    '.pt-q{font-size:19px;font-weight:800;color:#0b3a27;line-height:1.55;margin-bottom:18px}',
    '.pt-ans{display:flex;align-items:center;gap:11px;padding:14px;border-radius:14px;border:1.5px solid rgba(212,176,106,.45);background:rgba(255,255,255,.6);margin-bottom:10px;cursor:pointer;font-size:15px;color:#2b2415;line-height:1.45;transition:border-color .15s,background .15s,transform .15s}',
    '.pt-ans:hover{border-color:#0f4a31}',
    '.pt-ans.sel{border-color:#0f4a31;background:rgba(15,74,49,.1);transform:translateX(-2px)}',
    '.pt-ans i{flex:none;width:28px;height:28px;border-radius:50%;background:rgba(212,176,106,.25);display:flex;align-items:center;justify-content:center;font-style:normal;font-weight:800;font-size:13px;color:#5b4a22}',
    '.pt-ans.sel i{background:linear-gradient(135deg,#0f4a31,#07281c);color:#f3dea0}',
    '.pt-row{display:flex;gap:10px}.pt-row .pt-btn{margin-top:6px}',
    '.pt-score{text-align:center}.pt-big{font-size:56px;font-weight:900;color:#0b3a27;line-height:1.1}.pt-big small{font-size:22px;color:#8a6d2f;font-weight:700}',
    '.pt-sub{font-size:14.5px;color:#5b4a22;font-weight:700;margin-top:6px}',
    '.pt-delta{display:inline-block;margin-top:10px;padding:6px 16px;border-radius:99px;font-weight:800;font-size:14px;background:rgba(15,74,49,.12);color:#0b3a27;border:1px solid #d4b06a}',
    '.pt-cb{margin-bottom:12px}.pt-cl{display:flex;justify-content:space-between;font-size:13px;color:#5b4a22;font-weight:700;margin-bottom:5px}',
    '.pt-ct{height:8px;background:rgba(212,176,106,.25);border-radius:99px;overflow:hidden}.pt-cf{height:100%;border-radius:99px;background:linear-gradient(90deg,#0f4a31,#2f8f5b)}.pt-cf.w{background:linear-gradient(90deg,#b45309,#d4b06a)}',
    '.pt-wr{padding:12px 0;border-top:1px solid rgba(212,176,106,.3);font-size:13.5px;line-height:1.6}',
    '.pt-wr b{display:block;color:#0b3a27;margin-bottom:4px}.pt-wr .x{color:#9a3412}.pt-wr .v{color:#0f5132;font-weight:700}.pt-wr .e{color:#6b5a2e;font-size:12.5px;margin-top:3px}',
    '.pt-tb{width:100%;border-collapse:collapse;font-size:13px}.pt-tb th{font-size:11px;color:#8a6d2f;text-align:right;padding:6px 4px;border-bottom:1px solid rgba(212,176,106,.4)}.pt-tb td{padding:8px 4px;border-bottom:1px solid rgba(212,176,106,.2);color:#2b2415}'
  ].join('');
  document.head.appendChild(css);

  function ensureScreen() {
    var el = $('calc-ptest'); if (el) return el;
    el = document.createElement('div'); el.id = 'calc-ptest'; el.className = 'calc-screen';
    el.innerHTML = '<div class="pt-wrap" id="pt-body"></div>';
    document.body.appendChild(el); return el;
  }
  function body() { return $('pt-body'); }
  var V = 'hub';
  function back() { if (V === 'hub') close(); else hub(); }
  function show() {
    var el = ensureScreen();
    [].forEach.call(document.querySelectorAll('.calc-screen.active'), function (x) { x.classList.remove('active'); });
    var ap = $('app-screen'); if (ap) ap.style.display = 'none';
    el.classList.add('active'); el.scrollTop = 0; window.scrollTo(0, 0); return el;
  }
  function hub() {
    V = 'hub'; show();
    var items = [
      ['מבחן מכינה', 'מבחן פתיחה · 20 שאלות. בודק מאיפה מתחילים.', "prepTests.open('pre')"],
      ['מבחן סוף מכינה', 'מבחן סיום · 20 שאלות. מראה כמה התקדמתם מאז הפתיחה.', "prepTests.open('post')"]
    ];
    if (window.isAdmin) items.unshift(['מבחן רמה | מכינה לקורס חוזים', 'המבחן הקיים (ללא שינוי).', 'prepTests.level()']);
    var h = head('מבחנים', 1) + '<div class="pt-card"><h1 class="pt-h1">מכינה לקורס חוזים עתידיים</h1><p class="pt-p">בחרו מבחן.</p></div>';
    items.forEach(function (x) { h += '<div class="pt-card" style="cursor:pointer" onclick="' + x[2] + '"><div style="font-size:17px;font-weight:800;color:#0b3a27">' + E(x[0]) + '</div><p class="pt-p" style="margin-top:4px">' + E(x[1]) + '</p></div>'; });
    if (window.isAdmin) h += '<button class="pt-btn l" onclick="prepTests.admin()">תוצאות התלמידים (מנהל)</button>';
    body().innerHTML = h;
  }
  function level() {
    var el = $('calc-ptest'); if (el) el.classList.remove('active');
    var ap = $('app-screen'); if (ap) ap.style.display = '';
    try { window.showCalc('leveltest'); } catch (e) { }
  }
  function head(t, top) { return '<div class="pt-head"><button class="pt-back" onclick="prepTests.back()">›</button><div class="pt-ht">' + E(t) + '</div></div>'; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function me() {
    var u = window.currentUser || {}; var s = (window.allStudents || []).filter(function (x) { return x.id === u.uid; })[0];
    return { id: u.uid, name: (s && s.name) || u.displayName || u.email || 'תלמיד' };
  }

  function open(which) {
    var t = T[which]; if (!t) return; V = 'sub';
    S = { w: which, i: 0, ans: [], order: t.q.map(function (q) { return shuffle(q.a.map(function (_, k) { return k; })); }) };
    show(); intro();
  }
  function close() {
    var el = $('calc-ptest'); if (el) el.classList.remove('active');
    var ap = $('app-screen'); if (ap) ap.style.display = '';
    window.scrollTo(0, 0);
    try { window.showPage('extensions'); } catch (e) { }
  }
  function intro() {
    var t = T[S.w];
    body().innerHTML = head(t.title) + '<div class="pt-card"><h1 class="pt-h1">' + E(t.name) + '</h1><p class="pt-p">' + E(t.intro) + '</p><button class="pt-btn" onclick="prepTests.begin()">מתחילים</button><div class="pt-meta">20 שאלות · בערך 10 דקות · אפשר לחזור אחורה בין השאלות</div></div>' +
      (window.isAdmin ? '<button class="pt-btn l" onclick="prepTests.admin()">תוצאות התלמידים (מנהל)</button>' : '');
  }
  function begin() { S.i = 0; S.ans = []; question(); }
  function question() {
    var t = T[S.w], q = t.q[S.i], o = S.order[S.i], n = t.q.length;
    var h = head(t.name) + '<div class="pt-card pt-slide"><div class="pt-prog"><span>שאלה ' + (S.i + 1) + ' מתוך ' + n + '</span><span>' + Math.round(S.i / n * 100) + '%</span></div><div class="pt-track"><div class="pt-fill" style="width:' + (S.i / n * 100) + '%"></div></div>' +
      '<div class="pt-cat">' + E(CATS[q.c]) + '</div><div class="pt-q">' + E(q.q) + '</div>';
    o.forEach(function (k, p) { h += '<div class="pt-ans' + (S.ans[S.i] === k ? ' sel' : '') + '" onclick="prepTests.pick(' + k + ')"><i>' + LET[p] + '</i><span>' + E(q.a[k]) + '</span></div>'; });
    h += '<div class="pt-row">' + (S.i > 0 ? '<button class="pt-btn l" onclick="prepTests.prev()">הקודמת</button>' : '') +
      '<button class="pt-btn" id="pt-next" onclick="prepTests.next()"' + (S.ans[S.i] == null ? ' disabled' : '') + '>' + (S.i === n - 1 ? 'סיום ושליחה' : 'הבאה') + '</button></div></div>';
    body().innerHTML = h; $('calc-ptest').scrollTop = 0;
  }
  function pick(k) { S.ans[S.i] = k; question(); }
  function prev() { if (S.i > 0) { S.i--; question(); } }
  function next() {
    if (S.ans[S.i] == null) return;
    if (S.i < T[S.w].q.length - 1) { S.i++; question(); } else finish();
  }
  function compute() {
    var t = T[S.w], cats = {}, correct = 0, wrong = [];
    t.q.forEach(function (q, i) {
      var c = cats[q.c] || (cats[q.c] = { r: 0, n: 0 }); c.n++;
      if (S.ans[i] === 0) { c.r++; correct++; } else wrong.push(i);
    });
    return { correct: correct, total: t.q.length, cats: cats, wrong: wrong };
  }
  function finish() {
    var r = compute(), m = me(), t = T[S.w];
    body().innerHTML = head(t.name) + '<div class="pt-card"><div class="pt-score"><div class="pt-sub">מנתחים את התשובות…</div></div></div>';
    var cs = {}; Object.keys(r.cats).forEach(function (k) { cs[k] = Math.round(r.cats[k].r / r.cats[k].n * 100); });
    var rec = { studentId: m.id, studentName: m.name, quizType: t.type, date: new Date().toISOString().split('T')[0], overallScore: Math.round(r.correct / r.total * 100), correct: r.correct, total: r.total, categoryScores: cs, answers: S.ans.map(function (a, i) { return a === 0 ? 1 : 0; }), createdAt: firebase.firestore.FieldValue.serverTimestamp(), mentorId: m.id };
    var done = function () { results(r); };
    try { db.collection('quizAttempts').add(rec).then(done).catch(function (e) { alert('שגיאה בשמירת התוצאה: ' + e.message); done(); }); } catch (e) { done(); }
  }
  function results(r) {
    var t = T[S.w], m = me(), pct = Math.round(r.correct / r.total * 100);
    var tier = pct >= 85 ? 'מצוין' : pct >= 65 ? 'טוב, יש בסיס' : pct >= 40 ? 'בדרך' : 'מתחילים מהבסיס, וזה בסדר גמור';
    var h = head(t.name) + '<div class="pt-card pt-score"><div class="pt-big">' + r.correct + '<small> / ' + r.total + '</small></div><div class="pt-sub">' + tier + ' · ' + pct + '%</div><div id="pt-delta"></div></div>';
    h += '<div class="pt-card"><h2 class="pt-h1" style="font-size:18px">לפי נושא</h2>';
    Object.keys(r.cats).forEach(function (k) { var c = r.cats[k], p = Math.round(c.r / c.n * 100); h += '<div class="pt-cb"><div class="pt-cl"><span>' + E(CATS[k]) + '</span><span>' + c.r + '/' + c.n + '</span></div><div class="pt-ct"><div class="pt-cf' + (p < 60 ? ' w' : '') + '" style="width:' + p + '%"></div></div></div>'; });
    h += '</div>';
    if (S.w === 'post') {
      h += '<div class="pt-card"><h2 class="pt-h1" style="font-size:18px">מה כדאי לחזור עליו</h2>';
      if (!r.wrong.length) h += '<p class="pt-p">אין טעויות. כל הכבוד.</p>';
      r.wrong.forEach(function (i) {
        var q = t.q[i]; h += '<div class="pt-wr"><b>' + (i + 1) + '. ' + E(q.q) + '</b><div class="x">ענית: ' + E(q.a[S.ans[i]]) + '</div><div class="v">נכון: ' + E(q.a[0]) + '</div><div class="e">' + E(q.e) + '</div></div>';
      });
      h += '</div>';
    } else {
      h += '<div class="pt-card"><p class="pt-p">התשובות הנכונות יוצגו במבחן הסיום, אחרי שתלמדו את החומר, כדי שתוכלו לראות כמה התקדמתם.</p></div>';
    }
    h += '<button class="pt-btn" onclick="prepTests.hub()">חזרה למבחנים</button>';
    body().innerHTML = h; $('calc-ptest').scrollTop = 0;
    if (S.w === 'post') {
      try {
        db.collection('quizAttempts').where('studentId', '==', m.id).get().then(function (snap) {
          var pre = null; snap.forEach(function (d) { var x = d.data(); if (x.quizType === 'prep-pre' && (!pre || String(x.date) >= String(pre.date))) pre = x; });
          var el = $('pt-delta'); if (!el || !pre) return;
          var d = r.correct - (pre.correct != null ? pre.correct : Math.round(pre.overallScore / 5));
          el.innerHTML = '<div class="pt-delta">במבחן הפתיחה: ' + (pre.correct != null ? pre.correct : Math.round(pre.overallScore / 5)) + '/20 · ' + (d > 0 ? 'שיפור של ' + d + ' שאלות' : d === 0 ? 'ללא שינוי' : 'ירידה של ' + (-d) + ' שאלות') + '</div>';
        });
      } catch (e) { }
    }
  }
  function admin() {
    V = 'sub'; var el = body(); el.innerHTML = head('תוצאות התלמידים · מכינה') + '<div class="pt-card" id="pt-adm">טוען…</div>';
    var rows = [], left = 2;
    ['prep-pre', 'prep-post'].forEach(function (ty) {
      db.collection('quizAttempts').where('quizType', '==', ty).get().then(function (snap) {
        snap.forEach(function (d) { var x = d.data(); x._ty = ty; rows.push(x); });
      }).catch(function () { }).then(function () {
        if (--left) return;
        rows.sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });
        var h = '<table class="pt-tb"><tr><th>תלמיד</th><th>מבחן</th><th>ציון</th><th>תאריך</th></tr>';
        rows.forEach(function (x) { h += '<tr><td>' + E(x.studentName) + '</td><td>' + (x._ty === 'prep-pre' ? 'מכינה' : 'סוף מכינה') + '</td><td>' + (x.correct != null ? x.correct + '/' + (x.total || 20) : x.overallScore + '%') + '</td><td>' + E(x.date) + '</td></tr>'; });
        h += '</table>'; if (!rows.length) h = '<p class="pt-p">עדיין אין תוצאות.</p>';
        var a = $('pt-adm'); if (a) a.innerHTML = h;
      });
    });
  }
  window.prepTests = { hub: hub, back: back, level: level, open: open, close: close, begin: begin, pick: pick, prev: prev, next: next, admin: admin, T: T };

  /* כרטיסים בעמוד הכלים: משכפלים את כרטיס "מבחן רמה" בלי לגעת בו */
  function addCards() {
    if (!(window.isAdmin || window.PREP_TESTS_ALL)) return;
    var p = $('page-extensions'); if (!p) return;
    var grid = p.querySelector('.ext-grid'); if (!grid || grid.querySelector('[data-prep]')) return;
    var tpl = [].filter.call(grid.querySelectorAll('.ext-card'), function (c) { return /leveltest/.test(c.getAttribute('onclick') || ''); })[0]; if (!tpl) return;
    var c = tpl.cloneNode(true); c.setAttribute('data-prep', 'hub'); c.removeAttribute('data-t27');
    c.setAttribute('onclick', 'prepTests.hub()');
    var nm = c.querySelector('.ext-name'); if (nm) nm.textContent = 'מבחנים';
    var ic = c.querySelector('.ext-icon'); if (ic) { ic.classList.remove('t27i'); ic.innerHTML = ''; }
    tpl.parentNode.insertBefore(c, tpl.nextSibling);
    tpl.style.setProperty('display', 'none', 'important'); /* מבחן הרמה נשאר בקוד ללא שינוי ונפתח מתוך "מבחנים" */
  }
  setInterval(addCards, 1200);
})();
