/* IDT · מכינה לקורס חוזים עתידיים: שני מבחנים (מבחן מכינה, מבחן סוף מכינה). לא נוגע במבחן הרמה הקיים. */
(function () {
  if (window.__prepTests) return; window.__prepTests = 1;
  var CATS = { market: 'שוק ההון', terms: 'מושגים', charts: 'גרפים ונרות', fut: 'חוזים עתידיים', orders: 'פקודות ועסקאות', risk: 'סיכון ומינוף', history: 'רקע היסטורי', adv: 'כלים מתקדמים' };
  /* התשובה הנכונה תמיד הראשונה במערך a. הסדר מוטל מחדש בכל ניסיון. השאלות מסודרות מקל לקשה. */
  var T = {
    pre: {
      type: 'prep-pre', name: 'מכינה', title: 'מכינה לקורס חוזים עתידיים · מבחן מכינה',
      intro: 'מבחן קצר של 30 שאלות. לא בודקים אתכם, בודקים מאיפה מתחילים. אם אתם לא בטוחים, תנחשו: זה בסדר. בסוף המכינה יהיה מבחן סיום ונראה כמה התקדמתם.',
      q: [
        {"c": "fut", "q": "מה זה שורט (Short)?", "a": ["עסקה שבה מוכרים קודם (בהלוואה מהברוקר) וקונים בחזרה אחר כך, ומרוויחים מירידת מחיר", "עסקה שבה קונים בזול ומוכרים ביוקר, ומרוויחים מעלייה", "עסקה שנסגרת תוך פחות מדקה", "עסקה בלי סטופ"], "e": "בשורט לווים ומוכרים קודם, ואם המחיר יורד קונים בחזרה בזול ומחזירים. היציאה היא פקודת קנייה."},
        {"c": "fut", "q": "מהו חוזה עתידי?", "a": ["הסכם לקנות או למכור נכס במחיר שנקבע היום, למועד בעתיד", "מניה שמחזיקים עשר שנים", "הלוואה מהברוקר שמחזירים בסוף השנה", "סל של מניות של חברות קטנות"], "e": "בחוזה עתידי סוחרים על שינוי המחיר, בלי להחזיק את הנכס עצמו."},
        {"c": "market", "q": "מה הקשר בין מניית אפל לנאסד\"ק 100?", "a": ["אפל היא אחת המניות הגדולות במדד, ולכן תנועה בה משפיעה על המדד", "אפל היא שם אחר לנאסד\"ק 100", "אין קשר: אפל נסחרת בבורסה אחרת", "נאסד\"ק 100 היא חברה שמחזיקה את אפל"], "e": "השרשרת: חברה (Apple), מניה (AAPL), מדד (Nasdaq 100), חוזה עתידי (NQ)."},
        {"c": "charts", "q": "מה מציג נר יפני?", "a": ["פתיחה, שיא, שפל וסגירה בפרק זמן אחד", "רק את מחיר הסגירה לאורך היום", "את כמות העסקאות ואת הרווח", "את מחיר הקנייה ואת מחיר המכירה"], "e": "כל נר מספר מה קרה בפרק זמן אחד: Open, High, Low, Close."},
        {"c": "orders", "q": "מה ההבדל בין פקודת לימיט לפקודת מרקט?", "a": ["מרקט מבצעת מיד במחיר הזמין, לימיט מקבעת מחיר וממתינה שהמחיר יגיע", "לימיט מבצעת מיד, ומרקט ממתינה למחיר מסוים", "אין הבדל, רק השם שונה", "מרקט היא פקודה לרווח ולימיט היא פקודה להפסד"], "e": "מרקט מתפשרת על המחיר, לימיט מתפשרת על הביצוע."},
        {"c": "orders", "q": "באיזו פקודה משתמשים כדי לעצור או להגביל הפסד?", "a": ["Stop Loss", "Take Profit", "Buy Limit", "Market"], "e": "סטופ לוס סוגר את העסקה אוטומטית בהפסד שהגדרנו מראש."},
        {"c": "risk", "q": "מהו מינוף?", "a": ["שליטה בפוזיציה גדולה בהרבה מהכסף שהפקדנו, מה שמגדיל גם רווח וגם הפסד", "הבטחה של הברוקר שלא נפסיד יותר מההפקדה", "ריבית שמקבלים על הכסף בחשבון", "פיזור ההשקעה בין הרבה נכסים"], "e": "מינוף מגדיל רווח והפסד באותה מידה."},
        {"c": "fut", "q": "באילו ימים ושעות מתקיים המסחר בחוזים עתידיים?", "a": ["כמעט 24 שעות ביממה, בימים שני עד שישי, עם הפסקה יומית של שעה", "רק בין 09:00 ל-17:00, ימים ראשון עד חמישי", "רק בשעות שבהן ניו יורק פתוחה, 16:30 עד 23:00", "24 שעות ביממה, כל ימות השבוע"], "e": "חוזים נסחרים כמעט 24 שעות מיום שני בשעה 01:00 (שעון ישראל) עד שבת 00:00, עם הפסקה יומית בין 00:00 ל-01:00."},
        {"c": "orders", "q": "מהו ברוקר?", "a": ["הגורם שמעביר את הפקודות שלנו לבורסה ומחזיק את החשבון והכסף", "חברה שמנפיקה מניות לציבור", "הרשות שמפקחת על הבורסה", "כלי שמציג גרפים בלבד"], "e": "הברוקר מבצע את הפקודות מול הבורסה. בודקים שהוא מפוקח."},
        {"c": "terms", "q": "מהי נזילות?", "a": ["כמה קל לקנות או למכור נכס בלי להשפיע על המחיר שלו", "כמות הכסף שיש לחברה בבנק", "הרווח השנתי מנכס", "כמה המחיר תנודתי"], "e": "שוק נזיל: הרבה קונים ומוכרים, אפשר להיכנס ולצאת בקלות."},
        {"c": "terms", "q": "מה זה VIX?", "a": ["מדד שמודד את התנודתיות הצפויה בשוק, ומכונה \"מדד הפחד\"", "מדד שכולל את 500 החברות הגדולות", "המחיר של חוזה הנפט", "מדד האינפלציה בארה\"ב"], "e": "ה-VIX עולה בדרך כלל כשיש פחד בשוק ותנודתיות צפויה גבוהה."},
        {"c": "orders", "q": "מה זה לונג (Long)?", "a": ["עסקה שקונים בה ומרוויחים כשהמחיר עולה", "עסקה שמוכרים בה קודם", "עסקה שמחזיקים לפחות שנה", "עסקה שנפתחת רק בפקודת לימיט"], "e": "לונג: קונים בזול, מוכרים ביוקר."},
        {"c": "terms", "q": "מהו מדד (Index)?", "a": ["סל של מניות שמשקף את המצב של חלק מסוים מהשוק", "מניה של חברה גדולה במיוחד", "הלוואה של מדינה", "חוזה שמתחדש כל רבעון"], "e": "לדוגמה: S&P 500, Nasdaq 100, Dow Jones, Russell 2000."},
        {"c": "terms", "q": "מה ההבדל בין שוק שורי לשוק דובי?", "a": ["שורי נמצא במגמת עלייה מתמשכת, דובי במגמת ירידה מתמשכת", "שורי נסחר ביום ודובי בלילה", "שורי הוא שוק של מניות ודובי שוק של חוזים", "שורי הוא שוק נזיל ודובי שוק לא נזיל"], "e": "שורי = עלייה. דובי = ירידה."},
        {"c": "orders", "q": "מה זה Bid, Ask ומרווח (Spread)?", "a": ["Bid הוא המחיר שקונה מוכן לשלם, Ask הוא המחיר שמוכר מוכן לקבל, והמרווח הוא ההפרש ביניהם", "Bid הוא הסטופ, Ask הוא היעד, והמרווח הוא הרווח", "Bid הוא מחיר הפתיחה, Ask הוא מחיר הסגירה, והמרווח הוא גודל הנר", "Bid ו-Ask הם שמות של שתי בורסות"], "e": "קונה במרקט משלם Ask. מוכר במרקט מקבל Bid. ה-Spread הוא עלות מסחר."},
        {"c": "fut", "q": "מה זה טיק, וכמה שווה נקודה בחוזה NQ?", "a": ["טיק הוא התזוזה הקטנה ביותר (רבע נקודה ב-NQ), ונקודה ב-NQ שווה 20$", "טיק הוא עסקה אחת, ונקודה שווה 1$", "טיק הוא נר של דקה, ונקודה שווה 100$", "טיק הוא עמלה, ונקודה שווה 5$"], "e": "ב-NQ טיק = 0.25 נקודה = 5$. נקודה = 20$. ב-MNQ נקודה = 2$."},
        {"c": "orders", "q": "מהי פקודת Take Profit?", "a": ["פקודה שסוגרת את העסקה אוטומטית ברווח, ברמה שקבענו מראש", "פקודה שסוגרת את העסקה אוטומטית בהפסד", "פקודה שפותחת עסקה חדשה", "פקודה שמבטיחה רווח"], "e": "טייק פרופיט היא פקודת לימיט שסוגרת ברווח ביעד."},
        {"c": "risk", "q": "מהו יחס סיכוי-סיכון?", "a": ["היחס בין הרווח הפוטנציאלי להפסד הפוטנציאלי בעסקה", "אחוז העסקאות שהצליחו", "היחס בין ההפקדה לרווח השנתי", "מספר העסקאות ביום"], "e": "סטופ של 20 נקודות מול יעד של 60 נקודות = יחס 1:3."},
        {"c": "charts", "q": "מהי מסגרת זמן (Timeframe)?", "a": ["פרק הזמן שכל נר בגרף מייצג, למשל 5 דקות או שעה", "הזמן שבו העסקה נשארת פתוחה", "שעות המסחר של הבורסה", "ההפרש בין פתיחה לסגירה"], "e": "M5 = כל נר 5 דקות. H1 = כל נר שעה. נר שעה = 12 נרות של 5 דקות."},
        {"c": "orders", "q": "מה זה Prop Firm?", "a": ["חברה שנותנת לסוחר חשבון לסחור בו אחרי שעבר מבחן בתשלום, עם חלוקת רווחים", "בנק שנותן הלוואה לסוחרים", "כלי לניתוח גרפים", "בורסה לחוזים עתידיים"], "e": "רוב הסוחרים מתחילים ב-Prop Firms. לרוב החשבון מדומה."},
        {"c": "history", "q": "מהי בורסה?", "a": ["מקום מוסדר שבו נפגשים קונים ומוכרים של ניירות ערך", "בנק שמלווה כסף לחברות", "חברה שמנפיקה מניות", "רשות ממשלתית שקובעת מחירים"], "e": "בבורסה יש חוקים, שעות מסחר וברוקרים."},
        {"c": "history", "q": "באיזו עיר נוסדה הבורסה המודרנית הראשונה?", "a": ["אמסטרדם", "לונדון", "ניו יורק", "פריז"], "e": "אמסטרדם, בעקבות חברת הודו המזרחית ההולנדית (1602). אחריה לונדון, פריז וניו יורק."},
        {"c": "history", "q": "מתי נוסדה הבורסה בתל אביב?", "a": ["1953", "1948", "1967", "1999"], "e": "ב-1953 התאגדו הבנקים ובתי ההשקעות והקימו את הבורסה לניירות ערך. ב-1999 המסחר עבר למערכת ממוחשבת, \"רצף\"."},
        {"c": "history", "q": "מהי מניה?", "a": ["יחידת בעלות בחברה", "הלוואה שנתנו לחברה", "חוזה לקנות סחורה בעתיד", "סל של הרבה חברות"], "e": "הלוואה לחברה נקראת אג\"ח."},
        {"c": "history", "q": "מה ההבדל בין שוק ראשוני לשוק משני?", "a": ["בראשוני חברה מוכרת מניות לציבור בפעם הראשונה (IPO), במשני סוחרים בין משקיעים במה שכבר הונפק", "בראשוני סוחרים בחוזים ובמשני במניות", "הראשוני פתוח ביום והמשני בלילה", "אין הבדל"], "e": "שוק משני = מסחר בין משקיעים. כאן אנחנו סוחרים."},
        {"c": "adv", "q": "מהו אינדיקטור?", "a": ["כלי שמחשב נתונים מהמחיר או מהנפח ומציג אותם על הגרף", "חדשה כלכלית שמשפיעה על המחיר", "סוג של פקודה", "שם אחר לנר יפני"], "e": "דוגמאות: ממוצע נע, RSI, MACD."},
        {"c": "adv", "q": "מהו מתנד (Oscillator)?", "a": ["אינדיקטור שנע בין רמות קבועות ומראה מומנטום או קיצוניות, כמו RSI", "קו שמראה את המחיר הממוצע", "פקודה שמתבטלת אוטומטית", "נר עם פתילים ארוכים"], "e": "מתנדים כמו RSI ו-Stochastic נעים בטווח קבוע, ומסייעים לזהות קיצוניות."},
        {"c": "adv", "q": "מהו ממוצע נע?", "a": ["קו שמציג את המחיר הממוצע של X הנרות האחרונים", "המחיר הממוצע של כל ההיסטוריה", "ההפרש בין השיא לשפל", "ממוצע הרווח של העסקאות שלנו"], "e": "הקו \"זז\" עם כל נר חדש, ומחליק את תנועת המחיר."},
        {"c": "adv", "q": "מהו נפח מסחר (Volume)?", "a": ["כמות החוזים או המניות שהחליפו ידיים בפרק זמן מסוים", "כמות הכסף שיש בחשבון", "גודל הנר על הגרף", "מספר הפקודות שהוגדרו וטרם בוצעו"], "e": "נפח מראה כמה נסחר, וכמה \"אמיתי\" המהלך."},
        {"c": "adv", "q": "מהן תמיכה והתנגדות?", "a": ["רמות שבהן המחיר עצר בעבר: תמיכה בירידה, התנגדות בעלייה", "שני סוגי פקודות סטופ", "שמות של מדדי בורסה", "קווי הממוצע הנע"], "e": "תמיכה: רמה שבה המחיר עצר כשירד אליה. התנגדות: רמה שבה עצר כשעלה אליה."}
      ]
    },
    post: {
      type: 'prep-post', name: 'סוף מכינה', title: 'מכינה לקורס חוזים עתידיים · סוף מכינה',
      intro: 'מבחן סיום של 30 שאלות. אותם מושגים כמו בפתיחה, מזווית אחרת, ובסוף כבר צריך לחשוב. בסיום תראו את ההתקדמות שלכם מאז מבחן הפתיחה.',
      q: [
        {"c": "fut", "q": "באיזה סוג עסקה מוכרים קודם, וקונים בחזרה בסוף העסקה?", "a": ["שורט (Short)", "לונג (Long)", "סווינג", "פקודת מרקט"], "e": "בשורט מוכרים קודם. מרוויחים אם המחיר יורד, כי קונים בחזרה בזול."},
        {"c": "fut", "q": "איך נקרא הסכם לקנות או למכור נכס במחיר שנקבע היום, למועד בעתיד?", "a": ["חוזה עתידי", "מניה", "אג\"ח", "תעודת סל"], "e": "חוזה עתידי: סוחרים על המחיר העתידי של נכס."},
        {"c": "market", "q": "מניות הטכנולוגיה הגדולות, כמו אפל, עולות בחדות. מה יקרה בדרך כלל לנאסד\"ק 100?", "a": ["הוא יעלה, כי הן משקל גדול במדד", "הוא ירד", "הוא לא יושפע", "הוא ייסגר למסחר"], "e": "כשמניות הענק במדד עולות, המדד עולה, וגם החוזה על המדד."},
        {"c": "charts", "q": "אילו ארבעה מחירים מציג כל נר יפני?", "a": ["פתיחה, שיא, שפל וסגירה", "קנייה, מכירה, סטופ ויעד", "ממוצע, חציון, שיא ושפל", "פתיחה, נפח, תשואה וסגירה"], "e": "Open, High, Low, Close."},
        {"c": "orders", "q": "סוחר רוצה להיכנס לעסקה מיד, במחיר הנוכחי. באיזו פקודה ישתמש?", "a": ["Market", "Limit", "Stop Loss", "Take Profit"], "e": "מרקט: \"עכשיו, במחיר הזמין\". מתפשרים על המחיר."},
        {"c": "orders", "q": "איך נקראת פקודה שסוגרת עסקה אוטומטית כשהמחיר מגיע לרמת ההפסד שהגדרנו?", "a": ["Stop Loss", "Take Profit", "Buy Limit", "Market"], "e": "סטופ לוס מגביל הפסד. בשוק מהיר הוא יכול להחליק."},
        {"c": "risk", "q": "סוחר שולט בפוזיציה של 100,000$ עם 10,000$ מכספו. איך נקרא הדבר הזה?", "a": ["מינוף", "פיזור", "נזילות", "ריבית דריבית"], "e": "מינוף פי 10. הוא מגדיל את הרווח, ובאותה מידה את ההפסד."},
        {"c": "fut", "q": "החוזים העתידיים נסחרים כמעט 24 שעות ביממה. באילו ימים השוק סגור?", "a": ["בסוף השבוע: משישי אחר הצהריים בניו יורק (שבת בלילה בישראל) ועד ראשון בערב בניו יורק", "בימים ראשון ושני", "ביום רביעי בלבד", "הוא לא נסגר אף פעם"], "e": "סגירת השבוע: שבת 00:00 בשעון ישראל. פתיחה: שני 01:00 בשעון ישראל (חורף)."},
        {"c": "orders", "q": "מי הגורם שמבצע עבורנו את פקודות הקנייה והמכירה מול הבורסה?", "a": ["הברוקר", "הרשות לניירות ערך", "חברת הגרפים", "הבנק המרכזי"], "e": "הברוקר מעביר את הפקודות לבורסה ומחזיק את החשבון והכסף."},
        {"c": "terms", "q": "בשוק יש הרבה קונים ומוכרים, ואפשר להיכנס ולצאת בקלות בלי להזיז את המחיר. מה מתאר את השוק הזה?", "a": ["שוק נזיל", "שוק דובי", "שוק ממונף", "שוק ראשוני"], "e": "נזילות היא כמה קל לקנות או למכור בלי להשפיע על המחיר."},
        {"c": "terms", "q": "איך נקרא המדד שמודד את התנודתיות הצפויה בשוק, ומכונה \"מדד הפחד\"?", "a": ["VIX", "S&P 500", "Dow Jones", "Russell 2000"], "e": "ה-VIX נוטה לעלות כשיש פחד בשוק."},
        {"c": "orders", "q": "באיזה סוג עסקה מרוויחים כשהמחיר עולה?", "a": ["לונג (Long)", "שורט (Short)", "כל עסקה שמוגדרת בה יעד", "עסקה עם מרקט בלבד"], "e": "לונג: קונים בזול, מוכרים ביוקר."},
        {"c": "terms", "q": "איך נקרא סל של מניות שמשקף את המצב של חלק מסוים מהשוק?", "a": ["מדד", "מניה", "אג\"ח", "חוזה"], "e": "S&P 500, Nasdaq 100, Dow Jones ו-Russell 2000 הם מדדים."},
        {"c": "terms", "q": "השוק יורד כבר כמה חודשים ברצף. איך נקרא שוק כזה?", "a": ["שוק דובי", "שוק שורי", "שוק ראשוני", "שוק משני"], "e": "דובי = מגמת ירידה מתמשכת."},
        {"c": "orders", "q": "איך נקרא ההפרש בין המחיר הגבוה ביותר שקונה מוכן לשלם לבין המחיר הנמוך ביותר שמוכר מוכן לקבל?", "a": ["Spread", "Slippage", "Margin", "Tick"], "e": "ה-Spread הוא עלות מסחר מובנית בכל כניסה."},
        {"c": "fut", "q": "חוזה NQ זז 10 נקודות לטובתך. כמה הרווחת על חוזה אחד?", "a": ["200$", "20$", "100$", "50$"], "e": "נקודה ב-NQ שווה 20$: 10 × 20 = 200$. (ב-MNQ: 20$.)"},
        {"c": "orders", "q": "איך נקראת פקודה שסוגרת עסקה אוטומטית ברווח, ברמה שהגדרנו מראש?", "a": ["Take Profit", "Stop Loss", "Market", "Buy Stop"], "e": "טייק פרופיט היא פקודת לימיט שסוגרת ביעד."},
        {"c": "risk", "q": "סוחר מסכן 100$ כדי להרוויח 300$. מהו יחס הסיכוי-סיכון?", "a": ["1:3", "3:1", "1:2", "1:1"], "e": "סיכון 100 מול רווח 300 = 1:3. אפילו עם 25% הצלחה אפשר לאזן."},
        {"c": "charts", "q": "בגרף של 5 דקות, מה מייצג כל נר?", "a": ["5 דקות של מסחר", "5 עסקאות", "5 נקודות של תנועה", "5 שעות של מסחר"], "e": "מסגרת זמן: כל נר מייצג פרק זמן אחד. נר שעה = 12 נרות של 5 דקות."},
        {"c": "orders", "q": "איך נקראת חברה שנותנת לסוחר חשבון לסחור בו אחרי שעבר מבחן בתשלום?", "a": ["Prop Firm", "ברוקר CFD", "קרן גידור", "בורסה"], "e": "במבחן משלמים, ואם עוברים מקבלים חשבון עם חלוקת רווחים."},
        {"c": "history", "q": "איך נקרא המקום המוסדר שבו נפגשים קונים ומוכרים של ניירות ערך?", "a": ["בורסה", "בנק", "קרן נאמנות", "חברת ביטוח"], "e": "בבורסה יש חוקים, שעות מסחר וברוקרים."},
        {"c": "history", "q": "איזו חברה הייתה הראשונה שהנפיקה מניות לציבור?", "a": ["חברת הודו המזרחית ההולנדית (1602)", "Apple", "Ford", "בנק אנגליה"], "e": "ב-1602 חילקו את הסיכון של מסע ימי בין הרבה אנשים."},
        {"c": "history", "q": "באיזה עשור התחילה לפעול הבורסה בתל אביב?", "a": ["שנות ה-50", "שנות ה-20", "שנות ה-70", "שנות ה-90"], "e": "ב-1953 הוקמה הבורסה לניירות ערך בתל אביב. ב-1999 עברה למסחר ממוחשב, \"רצף\"."},
        {"c": "history", "q": "מה מקבל אדם שקונה מניה של חברה?", "a": ["חלק קטן מהבעלות בחברה", "הלוואה שהחברה תחזיר לו", "התחייבות לרווח קבוע", "חוזה לקנות סחורה בעתיד"], "e": "מניה היא יחידת בעלות. הלוואה לחברה היא אג\"ח."},
        {"c": "history", "q": "חברה מנפיקה מניות לציבור בפעם הראשונה (IPO). באיזה שוק זה קורה?", "a": ["שוק ראשוני", "שוק משני", "שוק דובי", "שוק שורי"], "e": "שוק ראשוני = ההנפקה. שוק משני = מסחר בין משקיעים."},
        {"c": "adv", "q": "איך נקרא כלי שמחשב נתונים מהמחיר או מהנפח ומציג אותם על הגרף?", "a": ["אינדיקטור", "פקודה", "מרג'ין", "נר"], "e": "דוגמאות: ממוצע נע, RSI, MACD."},
        {"c": "adv", "q": "RSI ו-Stochastic הם דוגמאות ל...?", "a": ["מתנדים (Oscillators)", "ממוצעים נעים", "סוגי פקודות", "מדדים"], "e": "מתנדים נעים בטווח קבוע ומראים מומנטום וקיצוניות."},
        {"c": "adv", "q": "איך נקרא קו שמציג את המחיר הממוצע של X הנרות האחרונים?", "a": ["ממוצע נע", "תמיכה", "נפח", "מתנד"], "e": "הממוצע הנע מחליק את תנועת המחיר."},
        {"c": "adv", "q": "מה מודדים כשסופרים כמה חוזים או מניות החליפו ידיים בפרק זמן מסוים?", "a": ["נפח מסחר (Volume)", "נזילות", "תנודתיות", "מינוף"], "e": "נפח מראה כמה נסחר בפרק זמן או ברמת מחיר."},
        {"c": "adv", "q": "איך נקראת רמה שבה המחיר עצר בעבר כמה פעמים כשירד אליה?", "a": ["תמיכה", "התנגדות", "ממוצע נע", "פער"], "e": "תמיכה: בירידה. התנגדות: בעלייה."}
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
    '.pt-sel{width:100%;padding:12px;border-radius:12px;border:1px solid rgba(212,176,106,.55);background:rgba(255,255,255,.75);font:15px Heebo,sans-serif;margin-top:6px;color:#2b2415}',
    '.pt-tb{width:100%;border-collapse:collapse;font-size:13px}.pt-tb th{font-size:11px;color:#8a6d2f;text-align:right;padding:6px 4px;border-bottom:1px solid rgba(212,176,106,.4)}.pt-tb td{padding:8px 4px;border-bottom:1px solid rgba(212,176,106,.2);color:#2b2415}'
  ].join('');

  /* ───── עיצוב אחיד לכל מסכי "מבחנים": מבחן רמה, מכינה, תרגול פקודות, מבחן סיכום ───── */
  var G1 = 'background:rgba(255,255,255,.5) !important;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid rgba(212,176,106,.4) !important;box-shadow:0 6px 18px rgba(90,70,30,.07) !important';
  var BTN = 'background:linear-gradient(180deg,#0f4a31,#07281c) !important;color:#f3dea0 !important;border:1px solid #d4b06a !important;border-radius:14px;box-shadow:0 6px 14px rgba(7,40,28,.25)';
  var L = 'html.t27 #calc-leveltest', P = 'html.t27 #calc-prep';
  css.textContent += [
    /* מבחן רמה: מהכהה לעיצוב החדש */
    L + '.calc-screen.mc-dark{background:#f7f3ec url(home-bg.jpg?v=1) left top/cover fixed !important;color:#2b2415 !important}',
    L + ' .mc-calc-header{background:transparent !important;border-bottom:1px solid rgba(212,176,106,.35) !important;max-width:760px;width:100%;margin:0 auto;box-sizing:border-box}',
    L + ' .mc-back{background:rgba(255,255,255,.6) !important;color:#0b3a27 !important;border:1px solid rgba(212,176,106,.5) !important;border-radius:12px !important}',
    L + ' .mc-head-title{color:#0b3a27 !important;font-weight:800}',
    L + ' .mc-content{max-width:760px;width:100%;margin:0 auto;box-sizing:border-box}',
    L + ' .lt-intro-title,' + L + ' .lt-question,' + L + ' .lt-score-sub,' + L + ' .lt-attempt-name,' + L + ' .lt-wrong-q{color:#0b3a27 !important}',
    L + ' .lt-intro-body,' + L + ' .lt-cat-tag,' + L + ' .lt-intro-meta,' + L + ' .lt-section-lbl,' + L + ' .lt-attempt-meta,' + L + ' .lt-back-link,' + L + ' .lt-analyzing,' + L + ' .lt-empty,' + L + ' .lt-cat-bar-label,' + L + ' .lt-student-item .arrow{color:#8a6d2f !important}',
    L + ' .lt-progress-label,' + L + ' .lt-score-big,' + L + ' .lt-attempt-score,' + L + ' .lt-wrong-correct,' + L + ' .lt-back-link:hover{color:#0f4a31 !important}',
    L + ' .lt-student-item,' + L + ' .lt-attempt-row,' + L + ' .lt-wrong-card,' + L + ' .lt-score-hero{' + G1 + ';border-radius:16px !important;color:#2b2415 !important}',
    L + ' .lt-student-item:hover,' + L + ' .lt-attempt-row:hover,' + L + ' .lt-answer:hover{border-color:#0f4a31 !important}',
    L + ' .lt-answer{background:rgba(255,255,255,.6) !important;border:1.5px solid rgba(212,176,106,.45) !important;color:#2b2415 !important;border-radius:14px !important}',
    L + ' .lt-answer.selected{background:rgba(15,74,49,.1) !important;border-color:#0f4a31 !important;box-shadow:none !important}',
    L + ' .lt-answer-letter{background:rgba(212,176,106,.25) !important;color:#5b4a22 !important}',
    L + ' .lt-answer.selected .lt-answer-letter{background:linear-gradient(135deg,#0f4a31,#07281c) !important;color:#f3dea0 !important}',
    L + ' .lt-answer-check{color:#0f4a31 !important}',
    L + ' .lt-progress-track,' + L + ' .lt-cat-bar-track{background:rgba(212,176,106,.25) !important;border:0 !important}',
    L + ' .lt-progress-fill,' + L + ' .lt-cat-bar-fill.ok{background:linear-gradient(90deg,#0f4a31,#d4b06a) !important}',
    L + ' .lt-cat-bar-fill.weak{background:linear-gradient(90deg,#b45309,#d4b06a) !important}',
    L + ' .lt-weak-note{background:rgba(180,83,9,.1) !important;border:1px solid rgba(180,83,9,.35) !important;color:#9a3412 !important}',
    L + ' .lt-wrong-ans{color:#9a3412 !important}',
    L + ' .lt-track-pill{background:rgba(15,74,49,.1) !important;border-color:#0f4a31 !important;color:#0b3a27 !important}',
    L + ' .lt-spinner{border-color:rgba(212,176,106,.3) !important;border-top-color:#0f4a31 !important}',
    L + ' .mc-btn{' + BTN + ' !important}',
    L + ' .mc-input-row input,' + L + ' .mc-input-row select{background:rgba(255,255,255,.7) !important;border:1px solid rgba(212,176,106,.5) !important;color:#2b2415 !important;border-radius:12px !important}',
    /* מכינה: מסך הבית, פרקים, שאלות */
    P + ' .pp-shell{background:transparent !important;width:100%;max-width:760px;margin:0 auto;box-sizing:border-box}',
    P + ' .pp-header{background:rgba(247,243,236,.85) !important;backdrop-filter:blur(10px);border-bottom:1px solid rgba(212,176,106,.35) !important}',
    P + ' .pp-back{background:rgba(255,255,255,.6) !important;border:1px solid rgba(212,176,106,.5) !important;border-radius:12px !important;color:#0b3a27}',
    P + ' .pp-header-label,' + P + ' .pp-kicker,' + P + ' .ofx-plabel{color:#0f4a31 !important;letter-spacing:.8px}',
    P + ' .pp-header-sub,' + P + ' .pp-body,' + P + ' .pp-hint,' + P + ' .pp-chapter-num,' + P + ' .ofx-p,' + P + ' .ofx-sub,' + P + ' .ofx-tag,' + P + ' .ofx-lbl,' + P + ' .ofx-legend,' + P + ' .ofx-back{color:#6b5a2e !important}',
    P + ' .pp-title,' + P + ' .pp-question,' + P + ' .pp-chapter-title,' + P + ' .ofx-h,' + P + ' .ofx-cap,' + P + ' .ofx-rl{color:#0b3a27 !important}',
    P + ' .pp-chapter-card,' + P + ' .ofx-card,' + P + ' .ofx-wrong,' + P + ' .pp-info-card,' + P + ' .pp-split-panel,' + P + ' .pp-seq-card,' + P + ' .ofx-ol{' + G1 + ';border-radius:18px !important}',
    P + ' .pp-chapter-card:hover{border-color:#0f4a31 !important}',
    P + ' .pp-choice{background:rgba(255,255,255,.6) !important;border:1.5px solid rgba(212,176,106,.45) !important;border-radius:14px !important;color:#2b2415}',
    P + ' .pp-choice.selected,' + P + ' .pp-choice.correct,' + P + ' .pp-reveal-box,' + P + ' .ofx-ok{background:rgba(15,74,49,.1) !important;border-color:#0f4a31 !important;color:#0b3a27 !important}',
    P + ' .pp-choice.incorrect,' + P + ' .ofx-bad{background:rgba(180,83,9,.1) !important;border-color:rgba(180,83,9,.4) !important;color:#9a3412 !important}',
    P + ' .pp-choice-letter{background:rgba(212,176,106,.25) !important;color:#5b4a22 !important}',
    P + ' .pp-choice.selected .pp-choice-letter,' + P + ' .pp-choice.correct .pp-choice-letter{background:linear-gradient(135deg,#0f4a31,#07281c) !important;color:#f3dea0 !important}',
    P + ' .pp-bottomnav{background:rgba(255,255,255,.55) !important;backdrop-filter:blur(10px);border:1px solid rgba(212,176,106,.35) !important;border-radius:999px;bottom:14px;width:calc(100% - 24px);max-width:520px}',
    P + ' .pp-nav-next,' + P + ' .ofx-btn{' + BTN + ' !important}',
    P + ' .pp-nav-back{background:rgba(255,255,255,.6) !important;color:#0b3a27 !important;border:1px solid rgba(212,176,106,.5) !important;border-radius:14px}',
    P + ' .ofx-prog,' + P + ' .ofx-bar{background:rgba(212,176,106,.25) !important}',
    P + ' .ofx-prog i,' + P + ' .ofx-bar.after i{background:linear-gradient(90deg,#0f4a31,#d4b06a) !important}',
    P + ' .ofx-big,' + P + ' .ofx-stars{color:#0f4a31 !important}',
    P + ' .ofx-note{background:rgba(212,176,106,.2) !important;color:#5b4a22 !important}',
    P + ' .ofx-chart,' + P + ' .ofx-lad,' + P + ' .ofx-goal,' + P + ' .ofx-tape,' + P + ' .ofx-cur{border:1px solid rgba(212,176,106,.5) !important;border-radius:14px !important}',
    P + ' .pp-chip.green{background:rgba(15,74,49,.12) !important;color:#0b3a27 !important}'
  ].join('\n');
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
  /* רשימת המבחנים בתפריט. כדי להוסיף מבחן חדש בהמשך: מוסיפים פריט כאן (ומבחן ב-T). */
  var SEL = null; /* התלמיד שנבחר (מנהל) - נבחר פעם אחת בעמוד הראשי */
  function item(t, fn) { return '<div class="pt-card" style="cursor:pointer;padding:22px 24px" onclick="' + fn + '"><div style="font-size:19px;font-weight:800;color:#0b3a27">' + E(t) + '</div></div>'; }
  function needStu() {
    if (!window.isAdmin || SEL) return false;
    var s = document.querySelector('#pt-body .pt-sel'); if (s) { s.style.borderColor = '#b4452f'; s.focus(); }
    return true;
  }
  function pickSel(id) { var s2 = studs().filter(function (x) { return x.id === id; })[0]; SEL = id ? { id: id, name: s2 ? (s2.name || s2.email) : '' } : null; var s = document.querySelector('#pt-body .pt-sel'); if (s) s.style.borderColor = ''; }
  function hub() {
    V = 'hub'; show();
    var h = head('מבחנים');
    if (window.isAdmin) {
      h += '<div class="pt-card"><p class="pt-p" style="font-weight:800;margin-bottom:8px">תלמיד</p>' + stuSelect('prepTests.pickSel(this.value)') + '</div>';
    }
    h += item('מבחן שוק ההון', 'prepTests.level()') + item('מכינה', 'prepTests.prep()') + item('תרגול פקודות', 'prepTests.course()');
    if (window.isAdmin) h += '<button class="pt-btn l" onclick="prepTests.admin()">תוצאות</button>';
    body().innerHTML = h;
    if (SEL) { var s = document.querySelector('#pt-body .pt-sel'); if (s) s.value = SEL.id; }
  }
  function prep() {
    if (needStu()) return;
    V = 'sub';
    body().innerHTML = head('מכינה') + item('מבחן פתיחה', "prepTests.open('pre')") + item('מבחן סיום', "prepTests.open('post')");
  }
  function course() {
    if (needStu()) return;
    var m = window.isAdmin ? SEL : me();
    level2(m.id, m.name, true);
  }
  function level2(id, name, practice) {
    var el = $('calc-ptest'); if (el) el.classList.remove('active');
    var ap = $('app-screen'); if (ap) ap.style.display = '';
    try { window.ppEnter(id, name); if (practice) setTimeout(function () { try { window.ppOpenChapter('ch-practice'); } catch (e) { } }, 500); } catch (e) { alert('לא ניתן לפתוח את המכינה: ' + e.message); }
  }
  function studs() {
    return (window.allStudents || []).filter(function (x) { return !x.archived; }).slice().sort(function (a, b) { return String(a.name || a.email || '').localeCompare(String(b.name || b.email || ''), 'he'); });
  }
  function stuSelect(onch) {
    var h = '<select class="pt-sel" onchange="' + onch + '"><option value="">בחרו תלמיד…</option>';
    studs().forEach(function (x) { h += '<option value="' + E(x.id) + '">' + E(x.name || x.email || x.id) + '</option>'; });
    return h + '</select>';
  }
  function level() {
    if (needStu()) return;
    var el = $('calc-ptest'); if (el) el.classList.remove('active');
    var ap = $('app-screen'); if (ap) ap.style.display = '';
    try {
      window.__ptDirect = true;
      window.showCalc('leveltest');
      if (window.isAdmin && SEL) { window.initLevelTest(); window.ltStartForStudent(SEL.id); window.ltBeginQuiz(); }
      else { window.initLevelTest(); window.ltBeginQuiz(); }
      window.__ptDirect = false;
    } catch (e) { window.__ptDirect = false; }
  }
  function head(t, top) { return '<div class="pt-head"><button class="pt-back" onclick="prepTests.back()">›</button><div class="pt-ht">' + E(t) + '</div></div>'; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function me() {
    var u = window.currentUser || {}; var s = (window.allStudents || []).filter(function (x) { return x.id === u.uid; })[0];
    return { id: u.uid, name: (s && s.name) || u.displayName || u.email || 'תלמיד' };
  }

  function who() { return (S && S.sid) ? { id: S.sid, name: S.sname } : me(); }
  function setStu(id) { var s2 = studs().filter(function (x) { return x.id === id; })[0]; S.sid = id || null; S.sname = s2 ? (s2.name || s2.email) : null; var b = $('pt-start'); if (b) b.disabled = !id; }
  function open(which) {
    var t = T[which]; if (!t) return; V = 'sub';
    S = { w: which, i: 0, ans: [], order: t.q.map(function (q) { return shuffle(q.a.map(function (_, k) { return k; })); }) };
    if (window.isAdmin && SEL) { S.sid = SEL.id; S.sname = SEL.name; }
    show(); begin();
  }
  function close() {
    var el = $('calc-ptest'); if (el) el.classList.remove('active');
    var ap = $('app-screen'); if (ap) ap.style.display = '';
    window.scrollTo(0, 0);
    try { window.showPage('extensions'); } catch (e) { }
  }
  function intro() {
    var t = T[S.w], adm = !!window.isAdmin;
    body().innerHTML = head(t.title) + '<div class="pt-card"><h1 class="pt-h1">' + E(t.name) + '</h1><p class="pt-p">' + E(t.intro) + '</p>' +
      (adm ? '<p class="pt-p" style="margin-top:12px;font-weight:800">עבור איזה תלמיד המבחן?</p>' + stuSelect('prepTests.setStu(this.value)') : '') +
      '<button class="pt-btn" id="pt-start"' + (adm ? ' disabled' : '') + ' onclick="prepTests.begin()">מתחילים</button><div class="pt-meta">30 שאלות · בערך 15 דקות · אפשר לחזור אחורה בין השאלות</div></div>' +
      (adm ? '<button class="pt-btn l" onclick="prepTests.admin()">תוצאות התלמידים (מנהל)</button>' : '');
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
    var r = compute(), m = who(), t = T[S.w];
    body().innerHTML = head(t.name) + '<div class="pt-card"><div class="pt-score"><div class="pt-sub">מנתחים את התשובות…</div></div></div>';
    var cs = {}; Object.keys(r.cats).forEach(function (k) { cs[k] = Math.round(r.cats[k].r / r.cats[k].n * 100); });
    var rec = { studentId: m.id, studentName: m.name, quizType: t.type, date: new Date().toISOString().split('T')[0], overallScore: Math.round(r.correct / r.total * 100), correct: r.correct, total: r.total, categoryScores: cs, answers: S.ans.map(function (a, i) { return a === 0 ? 1 : 0; }), wrong: r.wrong.map(function (i) { var q = t.q[i]; return { n: i + 1, q: q.q, chosen: q.a[S.ans[i]], correct: q.a[0], c: q.c }; }), testName: t.name, createdAt: firebase.firestore.FieldValue.serverTimestamp(), mentorId: (window.currentUser && currentUser.uid) || m.id };
    var done = function () { results(r); };
    try { db.collection('quizAttempts').add(rec).then(done).catch(function (e) { alert('שגיאה בשמירת התוצאה: ' + e.message); done(); }); } catch (e) { done(); }
  }
  function results(r) {
    var t = T[S.w], m = who(), pct = Math.round(r.correct / r.total * 100);
    var tier = pct >= 85 ? 'מצוין' : pct >= 65 ? 'טוב, יש בסיס' : pct >= 40 ? 'בדרך' : 'מתחילים מהבסיס, וזה בסדר גמור';
    var h = head(t.name) + '<div class="pt-card pt-score"><div class="pt-big">' + r.correct + '<small> / ' + r.total + '</small></div><div class="pt-sub">' + tier + ' · ' + pct + '%</div><div id="pt-delta"></div></div>';
    h += '<div class="pt-card"><h2 class="pt-h1" style="font-size:18px">לפי נושא</h2>';
    Object.keys(r.cats).forEach(function (k) { var c = r.cats[k], p = Math.round(c.r / c.n * 100); h += '<div class="pt-cb"><div class="pt-cl"><span>' + E(CATS[k]) + '</span><span>' + c.r + '/' + c.n + '</span></div><div class="pt-ct"><div class="pt-cf' + (p < 60 ? ' w' : '') + '" style="width:' + p + '%"></div></div></div>'; });
    h += '</div>';
    if (S.w === 'post' || window.isAdmin) {
      h += '<div class="pt-card"><h2 class="pt-h1" style="font-size:18px">' + (window.isAdmin ? 'איפה טעה' : 'מה כדאי לחזור עליו') + '</h2>';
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
          var d = r.correct - (pre.correct != null ? pre.correct : 0);
          el.innerHTML = '<div class="pt-delta">במבחן הפתיחה: ' + (pre.correct != null ? pre.correct : 0) + '/' + (pre.total || 30) + ' · ' + (d > 0 ? 'שיפור של ' + d + ' שאלות' : d === 0 ? 'ללא שינוי' : 'ירידה של ' + (-d) + ' שאלות') + '</div>';
        });
      } catch (e) { }
    }
  }
  var ROWS = [];
  function admin() {
    V = 'sub'; var el = body(); el.innerHTML = head('תוצאות התלמידים') + '<div class="pt-card" id="pt-adm">טוען…</div>';
    var rows = [], left = 2;
    ['prep-pre', 'prep-post'].forEach(function (ty) {
      db.collection('quizAttempts').where('quizType', '==', ty).get().then(function (snap) {
        snap.forEach(function (d) { var x = d.data(); x._ty = ty; rows.push(x); });
      }).catch(function () { }).then(function () {
        if (--left) return;
        rows.sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });
        ROWS = rows;
        var h = '<table class="pt-tb"><tr><th>תלמיד</th><th>מבחן</th><th>ציון</th><th>תאריך</th></tr>';
        rows.forEach(function (x, i) { h += '<tr style="cursor:pointer" onclick="prepTests.detail(' + i + ')"><td>' + E(x.studentName) + '</td><td>' + (x._ty === 'prep-pre' ? 'מכינה' : 'סוף מכינה') + '</td><td>' + (x.correct != null ? x.correct + '/' + (x.total || 30) : x.overallScore + '%') + '</td><td>' + E(x.date) + '</td></tr>'; });
        h += '</table><p class="pt-p" style="margin-top:10px;font-size:12px">לחיצה על שורה מציגה אילו שאלות נענו לא נכון.</p>';
        if (!rows.length) h = '<p class="pt-p">עדיין אין תוצאות.</p>';
        var a2 = $('pt-adm'); if (a2) a2.innerHTML = h;
      });
    });
  }
  function detail(i) {
    var x = ROWS[i]; if (!x) return;
    var h = head(x.studentName + ' · ' + (x._ty === 'prep-pre' ? 'מכינה' : 'סוף מכינה')) + '<div class="pt-card pt-score"><div class="pt-big">' + (x.correct != null ? x.correct : '?') + '<small> / ' + (x.total || 30) + '</small></div><div class="pt-sub">' + E(x.date) + '</div></div>';
    h += '<div class="pt-card"><h2 class="pt-h1" style="font-size:18px">שאלות שנענו לא נכון</h2>';
    var w = x.wrong;
    if (!w) h += '<p class="pt-p">לניסיון הזה לא נשמר פירוט.</p>';
    else if (!w.length) h += '<p class="pt-p">אין טעויות.</p>';
    else w.forEach(function (q) { h += '<div class="pt-wr"><b>' + q.n + '. ' + E(q.q) + '</b><div class="x">ענה: ' + E(q.chosen) + '</div><div class="v">נכון: ' + E(q.correct) + '</div></div>'; });
    h += '</div>';
    V = 'sub'; body().innerHTML = h; $('calc-ptest').scrollTop = 0;
  }
  /* אין יותר מסך בית ישן של מבחן הרמה: כל דרך אליו מובילה לעמוד "מבחנים" */
  var _ltHome = window.ltRenderHome, _ltBack = window.ltBackNav;
  window.ltRenderHome = function () { if (window.__ptDirect) return _ltHome && _ltHome(); setTimeout(hub, 0); };
  window.ltBackNav = function () {
    if (window.LT && LT.screen === 'quiz' && LT.index > 0) return _ltBack();
    if (window.LT && LT.history && LT.history.length && LT.history[LT.history.length - 1] !== 'home') return _ltBack();
    hub();
  };
  var _ppBack = window.ppBackNav;
  window.ppBackNav = function () {
    var r = _ppBack.apply(this, arguments);
    setTimeout(function () { var a = document.querySelector('#calc-leveltest.active'); if (a && !document.querySelector('#calc-prep.active')) hub(); }, 50);
    return r;
  };
  try { var ls = document.createElement('script'); ls.src = 'prep-course.js?t=' + Date.now(); document.body.appendChild(ls); } catch (e) { }
  window.prepTests = { detail: detail, setStu: setStu, course: course, pickSel: pickSel, prep: prep, hub: hub, back: back, level: level, open: open, close: close, begin: begin, pick: pick, prev: prev, next: next, admin: admin, T: T };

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
