/* תוכן לימודי + עובדות הבחינה. כל עובדה נושאת מקור. */

window.EXAM = {
  updated: "דצמבר 2026",
  sections: [
    {n:1, name:"השלמת משפטים", en:"Sentence Completion", q:4, min:4},
    {n:2, name:"השלמת משפטים", en:"Sentence Completion", q:4, min:4},
    {n:3, name:"הבנת הנקרא", en:"Reading Comprehension", q:5, min:15},
    {n:4, name:"ניסוח מחדש", en:"Restatement", q:3, min:6},
    {n:5, name:"ניסוח מחדש", en:"Restatement", q:3, min:6},
    {n:6, name:"השלמת משפטים", en:"Sentence Completion", q:4, min:4}
  ],
  experimental: [
    {name:"Lecture / Conversation + Questions", min:7, note:"3 קטעי שמע: ~30 שנ' (שאלה אחת), ~60 שנ' (שתיים), ~90 שנ' (שתיים)"},
    {name:"Listening Text Continuation", min:4, note:"4 קטעי שמע של ~20 שנ'"},
    {name:"Word Formation", min:3, note:"4 שאלות, דורש הקלדה"},
    {name:"Grammar in Context", min:4, note:"4 שאלות"},
    {name:"Writing Task", min:12, note:"מטלת כתיבה אחת, דורשת הקלדה"}
  ],
  bands: [
    {he:"טרום בסיסי א'", from:50, to:69},
    {he:"טרום בסיסי ב'", from:70, to:84},
    {he:"בסיסי", from:85, to:99},
    {he:"מתקדמים א'", from:100, to:119},
    {he:"מתקדמים ב'", from:120, to:133},
    {he:"פטור", from:134, to:150}
  ],
  facts: [
    {k:"מה זה", v:"מבחן מיון באנגלית של מאל\"ו (המרכז הארצי לבחינות ולהערכה), ממוחשב ואדפטיבי. בודק הבנת הנקרא ואוצר מילים. החליף את אמיר\"ם (שינוי השם ב-1.5.2024), שהחליף את אמי\"ר הידני.",
     src:"https://www.nite.org.il/other-tests/amirnet/?lang=en"},
    {k:"שינוי מהותי — דצמבר 2026", v:"החל ממועד דצמבר 2026 פרק האנגלית הוצא מהבחינה הפסיכומטרית, שהפכה לדו-תחומית (מילולי + כמותי). אמירנ\"ט הוא כעת מבחן האנגלית היחיד, והוא דורש הרשמה נפרדת — אין רישום אוטומטי.",
     src:"https://www.nite.org.il/two-domain-psychometric-test/general-information/?lang=en"},
    {k:"אורך", v:"7 או 8 פרקים, כ-50 דקות בסך הכול, ללא הפסקות מתוזמנות. 6 פרקים מנוקדים = 23 שאלות ב-39 דקות.",
     src:"https://www.nite.org.il/other-tests/amirnet/tips/?lang=en"},
    {k:"אדפטיביות", v:"ברמת הפרק, לא ברמת השאלה. הפרק הראשון בדרגת קושי בינונית; בסוף כל פרק המערכת מעריכה את הרמה ובוחרת את קושי הפרק הבא. הציון מתוקנן לפי קושי הפרקים שקיבלתם.",
     src:"https://www.nite.org.il/other-tests/amirnet/tips/?lang=en"},
    {k:"ניווט", v:"בתוך פרק — אפשר לדלג, לחזור, לשנות תשובות ולסמן שאלות בסיכה. בין פרקים — אי אפשר לחזור לפרק שזמנו נגמר, וזמן שלא נוצל אינו עובר הלאה. אפשר להתקדם מוקדם רק אם כל שאלות הפרק נענו.",
     src:"https://www.nite.org.il/other-tests/amirnet/tips/?lang=en"},
    {k:"ניקוד", v:"סולם 50–150. אין הורדת נקודות על תשובה שגויה, ושאלה שלא נענתה נחשבת שגויה — לכן תמיד לנחש. הפרקים הניסיוניים כמעט ואינם משפיעים: תשובה שגויה בהם אינה מורידה, ותשובה נכונה עשויה להוסיף 1–2 נקודות.",
     src:"https://www.nite.org.il/other-tests/amirnet/tips/?lang=en"},
    {k:"תוקף ואיזכור", v:"הציון תקף לפחות שבע שנים. אפשר להיבחן שוב בהפרש של 35 יום לפחות מההיבחנות הקודמת; אין תקרה מוצהרת למספר הפעמים, והמוסדות לוקחים בדרך כלל את הציון הגבוה.",
     src:"https://www.nite.org.il/other-tests/amirnet/faq/?lang=en"},
    {k:"הרשמה ועלות", v:"הרשמה מקוונת דרך מאל\"ו, ₪315; שינוי מועד ₪142. המבחן נערך במרכזי בחינה של מאל\"ו בפריסה ארצית לאורך כל השנה — אין אפשרות להיבחן מהבית ואין השגחה מרחוק.",
     src:"https://www.nite.org.il/other-tests/amirnet/registration-procedures/?lang=en"},
    {k:"קבלת ציון", v:"הציון מופיע באזור האישי באתר מאל\"ו בתוך כ-10 ימים. הציונים אינם נשלחים במייל.",
     src:"https://www.nite.org.il/other-tests/amirnet/?lang=en"},
    {k:"תרגול רשמי חינם", v:"מאל\"ו מפרסמת סימולציה אינטראקטיבית בממשק האמיתי ושלושה מבחני תרגול עם מפתחות תשובות. מומלץ לעבור על שלושתם כדי להיחשף לכל סוגי השאלות.",
     src:"https://www.nite.org.il/other-tests/amirnet/practice-test/?lang=en"}
  ],
  links: [
    {t:"מאל\"ו — דף אמירנ\"ט הרשמי", u:"https://www.nite.org.il/other-tests/amirnet/?lang=en"},
    {t:"מאל\"ו — הנחיות לנבחן (המקור המדויק ביותר למבנה)", u:"https://www.nite.org.il/other-tests/amirnet/tips/?lang=en"},
    {t:"מאל\"ו — סימולציה אינטראקטיבית בממשק האמיתי", u:"https://amirnet-practice.nite.org.il/amirnet.html"},
    {t:"מאל\"ו — דף מבחני התרגול ומפתחות התשובות", u:"https://www.nite.org.il/other-tests/amirnet/practice-test/?lang=en"},
    {t:"מאל\"ו — מפתח תשובות מבחן תרגול 3 (מרץ 2026)", u:"https://www.nite.org.il/wp-content/uploads/2026/03/amirnet-answer-key-test-3.pdf"},
    {t:"מאל\"ו — מדריך לנבחן בפרק האנגלית (עם הסברים מלאים)", u:"https://www.nite.org.il/wp-content/uploads/2020/07/English-HE_acc.pdf"},
    {t:"מאל\"ו — מדריך אמי\"ר (מכיל חמישה מבחני תרגול מלאים עם מפתחות)", u:"https://www.nite.org.il/files/amir/amir_guide.pdf"},
    {t:"מאל\"ו — שאלות ותשובות על אמירנ\"ט", u:"https://www.nite.org.il/other-tests/amirnet/faq/?lang=en"},
    {t:"מאל\"ו — הפסיכומטרי הדו-תחומי (הוצאת האנגלית מהבחינה)", u:"https://www.nite.org.il/two-domain-psychometric-test/general-information/?lang=en"}
  ],
  caveats: [
    "סולם הפטור 134+ הוא הנפוץ (תל אביב, בן-גוריון, חיפה, הפתוחה), אך כל מוסד קובע את ספיו בעצמו. הטכניון חורג מהתבנית — רף קבלה 104 ואין אצלו מסלולי \"בסיסי\" ו\"טרום בסיסי\". בדקו תמיד באתר המוסד שלכם.",
    "מאל\"ו אינה מפרסמת טבלת המרה מציון גולמי לציון סולם. ההערכה באפליקציה הזו היא הערכה בלבד, לא ניבוי ציון.",
    "אין רשימת מילים רשמית וסגורה של מאל\"ו. רשימת אוצר המילים כאן היא רשימת הכנה שנבנתה ממילים שהופיעו בפועל כאפשרויות תשובה במאגר הרשמי — לא \"המילים שיהיו במבחן\".",
    "מאל\"ו הודיעה שהמבחן ימשיך להשתנות בשלבים החל מ-2027, עם הודעה מראש באתר."
  ]
};

/* מלכודות בניסוח מחדש */
window.TRAPS = {
  T1:{n:"היפוך תפקידים",d:"מי עושה למי התהפך. אותם שמות עצם, תפקידים מוחלפים."},
  T2:{n:"היפוך סיבה ותוצאה",d:"\"A גרם ל-B\" הפך ל-\"B גרם ל-A\"."},
  T3:{n:"מידע שנוסף",d:"סיבה, השוואה, מספר, מניע או דירוג-על שאינם במשפט המקורי."},
  T4:{n:"נכון אך לא שקול",d:"אין בו דבר שקרי, אבל הוא אינו אותה אמירה."},
  T5:{n:"שינוי עוצמה",d:"some→all, many→most, might→is sure to, rarely→never, almost never→never."},
  T6:{n:"ביטול תנאי או היקף",d:"פסוקית מגבילה נמחקה והטענה הפכה כללית."},
  T7:{n:"כיסוי חלקי",d:"נכון עד כמה שהוא הולך, אך משמיט אחד משני רכיבים מצומדים. המסיח המסוכן ביותר."},
  T8:{n:"הזזת זמן",d:"קרה / יקרה / רק הוצע — אי-התאמה בזמן הפועל."},
  T9:{n:"ויתור הפך לסיבה",d:"\"although\" הפך ל-\"because\"."},
  T10:{n:"מילה דומה בצליל או בשורש",d:"alone→loneliness, prior→priority, discouraged→disheartened."},
  T11:{n:"מסיח עשיר במילות מפתח",d:"ממחזר את אוצר המילים של המקור אבל מערבב את המבנה. חפיפת מילים גבוהה היא סימן אזהרה, לא סימן נכונות."},
  T12:{n:"בלבול תנאי הכרחי ומספיק",d:"\"חיוני\" מול \"מספיק\" מול \"החשוב ביותר\"."},
  T13:{n:"עיוות בזנב",d:"פתיחה מדויקת, סיום מעוות. חובה לקרוא את האפשרות עד הסוף."}
};

/* מלכודות בהבנת הנקרא */
window.RC_TRAPS = [
  {n:"נכון אך לא נשאל",d:"הטענה נכונה לפי הקטע, אבל אינה התשובה לשאלה הזו. השכיח מכולם: עובדה ברמת פסקה שמוצעת כרעיון של הקטע כולו."},
  {n:"מהפסקה הלא נכונה",d:"ציטוט נאמן מפסקה שכנה. לפני שבוחרים, ודאו שאתם יכולים להצביע על שורה בתוך הפסקה שנשאלה."},
  {n:"סותר או הופך יחס",c:"בדקו את כיוון החץ: X→Y או Y→X",d:"מי אמר למי, סיבה מול תוצאה, לפני מול אחרי."},
  {n:"קיצוני מדי",d:"all, every, only, never, always, proves, impossible. פרוזה אקדמית מגדרת, וגם התשובות הנכונות מגדרות."},
  {n:"נכון חלקית",d:"אפשרות בשני חלקים שבה רק החלק הראשון נתמך. חצי נכון = שגוי לגמרי."},
  {n:"הד מילולי",d:"אפשרות שמעתיקה את מילות הקטע מילה במילה היא לרוב מלכודת בשאלות פרט; התשובה הנכונה היא בדרך כלל ניסוח מחדש."},
  {n:"המשמעות המילונית הראשונה",d:"בשאלות אוצר מילים בהקשר, המילה הנבדקת היא לרוב מילה נפוצה במשמעות משנית (lean, then, why, the total)."},
  {n:"ידע חיצוני",d:"אפשרות שנכונה בעולם אך אינה נתמכת בטקסט. ההוראה היא \"based on the text\"."}
];

/* מילות קישור לפי יחס לוגי */
window.CONNECTORS = [
  {rel:"ניגוד", he:"שני הצדדים נכונים ומנוגדים", w:["but","however","whereas","while","on the other hand","in contrast","conversely","yet","nevertheless","nonetheless","instead","rather","by contrast","still"], tip:"המילה החסרה חייבת להפוך את הקוטביות מול הפסוקית השנייה."},
  {rel:"ויתור", he:"A למרות B", w:["although","though","even though","despite","in spite of","while","notwithstanding","regardless of","even so","admittedly"], tip:"despite / in spite of / notwithstanding לוקחים שם עצם או -ing; although לוקח פסוקית שלמה. זו נקודה שנבדקת בפני עצמה."},
  {rel:"סיבה", he:"B מסביר את A", w:["because","since","as","due to","owing to","on account of","in view of","given that","thanks to"], tip:"because + פסוקית; because of / due to + שם עצם."},
  {rel:"תוצאה", he:"מה שנובע", w:["therefore","thus","consequently","as a result","hence","accordingly","so","which is why","thereby"], tip:"זו משפחת התשובות בפריט הרשמי על מחירי הנדל\"ן."},
  {rel:"הוספה", he:"עוד מאותו כיוון", w:["and","also","in addition","moreover","furthermore","besides","as well as","not only... but also","and even","what is more","likewise"], tip:"\"and even\" הוא הוספה מוגברת — המילה החסרה מחזקת ולא סותרת."},
  {rel:"המחשה", he:"דוגמה לכלל שנאמר", w:["for example","for instance","such as","namely","including","specifically","; (נקודה-פסיק)",": (נקודתיים)"], tip:"נקודה-פסיק פירושה לרוב שהחלק השני ממחיש את הראשון. זה בדיוק הפריט הרשמי על עצי הזית."},
  {rel:"תנאי", he:"מתי זה מתקיים", w:["if","unless","provided that","as long as","in the event that","otherwise","on condition that"], tip:"unless = if ... not. \"otherwise\" היא מסיח תכוף היכן שנדרשת תוצאה."},
  {rel:"השוואה", he:"דמיון", w:["likewise","similarly","in the same way","just as... so","equally"], tip:"תכוף פחות, אך מופיע."},
  {rel:"זמן ורצף", he:"סדר האירועים", w:["after","before","once","until","subsequently","meanwhile","no sooner... than","previously","ultimately"], tip:"מניע את הפריט הרשמי על pioneered."},
  {rel:"מטרה", he:"לשם מה", w:["in order to","so as to","so that","with a view to"], tip:"\"in order to ___ disapproval\" — הפועל חייב להיות פועל של הבעה."},
  {rel:"הבהרה מחדש", he:"אותו דבר במילים אחרות", w:["in other words","that is","namely","i.e.","— ... — (מקפים)"], tip:"מקפים כפולים מגדירים לעיתים קרובות את המילה החסרה. זה הפריט הרשמי על ה-abacus."}
];

/* בניית מילים */
window.MORPH = {
  prefixes: [
    {p:"a-",m:"לא",ex:"amoral, atypical, atheism"},
    {p:"ab-",m:"הרחק מ-",ex:"abnormal, abstract"},
    {p:"ante-",m:"לפני",ex:"anteroom, antechamber"},
    {p:"anti-",m:"נגד",ex:"antibiotic, antidote"},
    {p:"auto-",m:"עצמי",ex:"autonomy, autodidact"},
    {p:"bene-",m:"טוב",ex:"beneficial, benevolence"},
    {p:"bi-",m:"שניים",ex:"bicycle, bilingual"},
    {p:"co- / com- / con-",m:"יחד, עם",ex:"coexist, compose, context"},
    {p:"counter-",m:"נגד",ex:"counterattack, countermeasure"},
    {p:"de-",m:"להסיר, להפוך",ex:"deform, decompose, demystify"},
    {p:"dis-",m:"היפוך, הסרה",ex:"discover, disarm, disprove"},
    {p:"en-",m:"לגרום ל-",ex:"ensure, enable"},
    {p:"ex-",m:"החוצה",ex:"exhale, exterior"},
    {p:"extra-",m:"מעבר ל-",ex:"extraordinary, extraterrestrial"},
    {p:"fore-",m:"לפני, קדמי",ex:"foresee, forefathers"},
    {p:"hyper-",m:"יתר",ex:"hyperactive, hypersensitive"},
    {p:"hypo-",m:"תת",ex:"hypothermia, hypothesis"},
    {p:"il- / im- / in- / ir-",m:"לא",ex:"illegal, immature, inadequate, irrational"},
    {p:"inter-",m:"בין",ex:"international, interject"},
    {p:"mal-",m:"רע",ex:"malfunction, malpractice"},
    {p:"mis-",m:"בטעות",ex:"mistake, misnomer"},
    {p:"mono-",m:"אחד",ex:"monologue, monocle"},
    {p:"multi-",m:"רבים",ex:"multiply, multilingual"},
    {p:"non-",m:"לא",ex:"nonsense, nonstop"},
    {p:"out-",m:"מעבר ל-",ex:"outlaw, outstanding"},
    {p:"over-",m:"יותר מדי",ex:"overweight, overstated"},
    {p:"post-",m:"אחרי",ex:"postmortem, postscript"},
    {p:"pre-",m:"לפני",ex:"premature, predecessor"},
    {p:"pro-",m:"בעד, קדימה",ex:"proponent, promotion"},
    {p:"re-",m:"שוב",ex:"recycle, review"},
    {p:"semi-",m:"חצי",ex:"semifinal, semicircle"},
    {p:"sub-",m:"מתחת",ex:"subway, subterranean"},
    {p:"super-",m:"מעל",ex:"supernatural, superhuman"},
    {p:"sym- / syn-",m:"יחד",ex:"sympathy, synchronized, synonym"},
    {p:"trans-",m:"מעבר, חוצה",ex:"translation, transform"},
    {p:"un-",m:"לא, היפוך",ex:"undress, unprecedented"},
    {p:"under-",m:"מתחת, בחסר",ex:"underground, undermine"},
    {p:"uni-",m:"אחד",ex:"uniform, unicorn"}
  ],
  suffixes: [
    {s:"-tion / -sion",pos:"שם עצם (תהליך)",ex:"imagination, expression, decision"},
    {s:"-ment",pos:"שם עצם",ex:"development, announcement"},
    {s:"-ness",pos:"שם עצם (תכונה)",ex:"eagerness, weakness"},
    {s:"-ity / -ty",pos:"שם עצם (תכונה)",ex:"purity, safety, necessity"},
    {s:"-ence / -ance",pos:"שם עצם",ex:"appearance, independence"},
    {s:"-ship",pos:"שם עצם (מצב, יחס)",ex:"friendship, authorship"},
    {s:"-ism",pos:"שם עצם (אידאולוגיה)",ex:"alcoholism, nationalism"},
    {s:"-er / -or",pos:"שם עצם (עושה הפעולה)",ex:"writer, actor, governor"},
    {s:"-ist",pos:"שם עצם (אדם)",ex:"terrorist, scientist"},
    {s:"-ee",pos:"שם עצם (מקבל הפעולה)",ex:"employee, nominee"},
    {s:"-ize / -ify / -en",pos:"פועל",ex:"computerize, simplify, strengthen"},
    {s:"-ate",pos:"פועל",ex:"illustrate, communicate"},
    {s:"-able / -ible",pos:"שם תואר (ניתן ל-)",ex:"debatable, sensible, visible"},
    {s:"-ful",pos:"שם תואר (מלא ב-)",ex:"helpful, careful"},
    {s:"-less",pos:"שם תואר (ללא)",ex:"painless, hopeless"},
    {s:"-ous",pos:"שם תואר",ex:"furious, courageous"},
    {s:"-ive",pos:"שם תואר",ex:"active, persuasive"},
    {s:"-al / -ic",pos:"שם תואר",ex:"traditional, dramatic"},
    {s:"-ish",pos:"שם תואר (נוטה ל-)",ex:"childish, reddish"},
    {s:"-ly",pos:"תואר הפועל — אך על שם עצם יוצר שם תואר",ex:"happily, significantly | costly, friendly, monthly"},
    {s:"-ward",pos:"תואר כיוון",ex:"backward, upward"},
    {s:"-wise",pos:"תואר אופן",ex:"clockwise, otherwise"}
  ],
  roots: [
    {r:"spect",m:"להביט",ex:"inspect, spectator, retrospective"},
    {r:"dict",m:"לומר",ex:"dictate, contradict, edict"},
    {r:"port",m:"לשאת",ex:"export, portable, transport"},
    {r:"rupt",m:"לשבור",ex:"erupt, bankrupt, interrupt"},
    {r:"ject",m:"להשליך",ex:"reject, project, interject"},
    {r:"tract",m:"למשוך",ex:"attract, extract, intractable"},
    {r:"cred",m:"להאמין",ex:"credit, incredible, credulous"},
    {r:"chron",m:"זמן",ex:"chronological, synchronize, chronic"},
    {r:"path",m:"רגש, סבל",ex:"sympathy, empathy, pathology"},
    {r:"voc / vok",m:"קול, לקרוא",ex:"vocal, advocate, provoke"},
    {r:"aud",m:"לשמוע",ex:"audience, audio, inaudible"},
    {r:"bene / mal",m:"טוב / רע",ex:"benefit, benevolent / malfunction, malign"},
    {r:"scrib / script",m:"לכתוב",ex:"describe, manuscript, inscription"},
    {r:"vid / vis",m:"לראות",ex:"evident, visible, revise"},
    {r:"duc / duct",m:"להוביל",ex:"conduct, induce, reduction"},
    {r:"fer",m:"לשאת, להביא",ex:"transfer, infer, refer"}
  ],
  method: [
    "מצאו תחילית בתחילת המילה, סופית בסוף, ושורש באמצע.",
    "שאלו איזה חלק דיבר המשפט דורש — הסופית מחסלת אפשרויות שלמות.",
    "שאלו מה הכיוון — האם התחילית הופכת, מגבירה, או מוסיפה זמן או מקום.",
    "כלל עליון: הפירוק נותן השערה, וההקשר מכריע. אל תסמכו על הפירוק לבדו."
  ]
};

/* קולוקציות ופעלים מורכבים */
window.COLLOC = {
  academic: ["conduct research","draw a conclusion","gather evidence","reach an agreement","raise a concern","play a crucial role","take into account","pose a challenge","lead to a result","make a decision","adopt stricter measures","put into effect","cast doubt on","come to a conclusion","meet a requirement","bear in mind"],
  phrasal: [
    {p:"account for",m:"להסביר; להוות חלק מ-"},
    {p:"carry out",m:"לבצע"},
    {p:"rule out",m:"לשלול אפשרות"},
    {p:"point out",m:"להסב תשומת לב"},
    {p:"set up",m:"להקים"},
    {p:"look into",m:"לחקור (ולא \"להסתכל פנימה\")"},
    {p:"bring about",m:"לגרום"},
    {p:"turn out",m:"להתברר"},
    {p:"give rise to",m:"להוליד, לגרום"},
    {p:"come up with",m:"להעלות רעיון"},
    {p:"do away with",m:"לבטל"},
    {p:"put up with",m:"לסבול, להשלים עם"}
  ],
  preps: ["capable of","prone to","immune to","alert to","native to","fond of","weary of","fluent in","succeed in","dependent on","rely on","compensate for","responsible for","account for","revolve around","alternate between","range from... to","as opposed to","in favor of","in spite of","instead of","irrespective of","apart from","aside from"]
};

/* אסטרטגיות לפי סוג שאלה */
window.STRATEGY = {
  sc: {
    title:"השלמת משפטים",
    weight:"12 מתוך 23 השאלות המנוקדות — סוג השאלה הגדול ביותר בבחינה. כ-60 שניות לשאלה.",
    official:"\"you should always read the entire sentence before examining the possible responses. You can try to fill in the missing part with your own word... After selecting the response, read the entire sentence to make sure that it is logical and coherent.\" — מדריך מאל\"ו",
    steps:[
      "קראו את המשפט כולו לפני שאתם מסתכלים באפשרויות. זו ההוראה שחוזרת הכי הרבה פעמים במדריך הרשמי.",
      "סמנו את סימני המבנה: מילות קישור (although, because, while, and, but), פיסוק (נקודה-פסיק = המחשה, נקודתיים = הרחבה, מקפים כפולים = הגדרה), מבנים קורלטיביים (not only... but also, not X but Y) ומילות שלילה.",
      "נחשו מילה משלכם — בעברית או באנגלית. לכל הפחות, החליטו על הכיוון: חיובי או שלילי, אותו כיוון או ניגוד.",
      "חפשו את הנרדפת לניחוש שלכם. בדרך כלל אפשרות אחת קופצת.",
      "פסלו את שלוש האחרות במפורש, בנימוק מילולי לכל אחת. במדריך הרשמי כל הסבר פוסל כל מסיח בשמו.",
      "קראו שוב את המשפט המלא עם הבחירה שלכם: הגיון, זמן, ומילת יחס."
    ],
    traps:[
      "קרבה סמנטית — המילה בתחום הנכון אך ביחס הלא נכון (abundance לעצי זית).",
      "דמיון מורפולוגי — כל האפשרויות באותה תחילית או סופית (encouraged / endured / enriched / enclosed).",
      "תקין דקדוקית, שגוי לוגית — נכנס למשבצת אך שובר את היחס בין הפסוקיות.",
      "הפרת מגבלה סמנטית — המילה חלה על סוג ישות אחר (compassion לעצים).",
      "מילת היחס השגויה — הפועל נכון, המילית לא (corresponds to מול forecasts).",
      "סבירות עולמית — תשובה שנשמעת נכונה במציאות אך אינה נובעת מהמשפט. הבדיקה היא אך ורק הגיון פנימי."
    ]
  },
  rs: {
    title:"ניסוח מחדש",
    weight:"6 מתוך 23 השאלות המנוקדות, בשני פרקים. כ-120 שניות לשאלה.",
    official:"\"read the original sentence carefully, and then read each of the answers, paying close attention to key words and the relationships between them, as well as to verb tenses.\" — מדריך מאל\"ו",
    steps:[
      "שלד. צמצמו את המשפט ל\"מי עשה מה למי\". רוב המלכודות מתות כאן.",
      "יחס לוגי. נקבו בשם מילת הקישור האחת שנושאת את המשפט: ניגוד / סיבה / תנאי / ויתור / הוספה / השוואה / החרגה. כל אפשרות שמשנה אותו — החוצה.",
      "סמני עוצמה. רשמו כל כמת וכל מודל: all/most/many/some/few/only/none, must/may/might/will/can.",
      "זמן. האם זה קרה, קורה, יקרה, או רק הוצע?",
      "ניחוש. נסחו בעצמכם את המשפט במילים פשוטות — לפני שאתם קוראים אפשרויות.",
      "פסילה לפי הבדל אחד. קראו את כל הארבע; לכל אחת מצאו את הפער הקטן ביותר ותנו לו שם (\"הופך סיבה\", \"מוסיף דירוג-על\", \"מוחק תנאי\"). פגם אחד ששמו ידוע מספיק כדי לפסול.",
      "קראו את כל הארבע לפני ההחלטה — הוראה רשמית מפורשת.",
      "אם שתיים שרדו, הציבו אותן זו לצד זו ומצאו את המילה שבה הן נפרדות. התשובה תמיד נמצאת בנקודת הפיצול."
    ],
    traps:[
      "העדיפו נימוק שלילי (\"זו שגויה כי...\") על פני תחושה (\"זו הכי קרובה\"). בשלוש מארבע יש פגם שניתן לאתר.",
      "התשובה הנכונה נראית לעיתים קרובות פחות דומה למקור — היא מנסחת מחדש בכבדות. המסיחים הם אלה שממחזרים את אוצר המילים המקורי. חפיפת מילים היא סימן אזהרה.",
      "אם אפשרות מכניסה שם פרטי, מספר, דירוג-על, סיבה או השוואה שאינם במקור — היא שגויה, נקודה. גם אם היא נכונה בעולם."
    ]
  },
  rc: {
    title:"הבנת הנקרא",
    weight:"5 מתוך 23 השאלות המנוקדות, בפרק אחד של 15 דקות. הפרק הארוך ביותר.",
    official:"\"This part consists of two passages, each followed by several related questions. For each question, choose the most appropriate answer based on the text.\" — מדריך מאל\"ו (הנוסח הנדפס בפסיכומטרי)",
    key:"הממצא המעשי ביותר: השאלות מסודרות לפי סדר הופעת הנושאים בקטע. למעשה הן סיור מודרך חוזר בקטע, והשאלה האחרונה היא כמעט תמיד כותרת או מסקנה כוללת.",
    steps:[
      "קראו את הקטע פעם אחת, כמו שצריך, בקצב (כ-90 שניות). אל תדלגו — בקטע של 300 מילים דילוג כמעט אינו חוסך זמן ועולה בהבנה.",
      "תוך כדי קריאה, תנו לכל פסקה תווית של 2-3 מילים — מה התפקיד שלה, לא מה התוכן שלה (\"נותנת דוגמאות נגד\", \"מסבירה את הסיבה\", \"מסייגת את הטענה\"). ההרגל הזה לבדו עונה מראש על שאלות תפקיד הפסקה, שהן הסוג השכיח ביותר.",
      "אחרי הקריאה נסחו את הרעיון המרכזי במשפט אחד — לפני שאתם קוראים שאלה כלשהי. זה עונה מראש על שאלות מטרה וכותרת.",
      "העיפו מבט בגזעי השאלות כדי לאתר שאלת NOT או שאלת היסק שדורשת תקציב זמן מוגדל.",
      "עבדו על השאלות לפי הסדר — הסדר מחזיר אתכם דרך הקטע."
    ],
    lineref:[
      "לעולם אל תקראו רק את השורה שהופנתה אליה. קראו את המשפט המכיל אותה, ועוד משפט לפניה ומשפט אחריה.",
      "במדריך הרשמי, בשאלה על \"the tiny marks mentioned in line 18\", המידע המכריע נמצא בשורות 17-18 — כלומר לפני ההפניה.",
      "בטווח מצוטט (\"lines 17-19 ('For example ... pouches')\") המילה הראשונה והאחרונה ניתנות בדיוק כדי שתתחמו את הקטע. השתמשו בהן.",
      "במילות קישור (Nonetheless, Then, However) התשובה נמצאת ביחס שבין שני הצדדים — חייבים לקרוא את שניהם."
    ],
    unknown:[
      "אל תעצרו על מילה לא מוכרת. סיימו את המשפט — המשמעות נפתרת לעיתים קרובות בפסוקית הבאה.",
      "קבעו חלק דיבר: שם עצם, פועל או שם תואר? זה לבדו פוסל שתי אפשרויות.",
      "קבעו קוטביות: חיובי או שלילי במשפט הזה? הקוטביות לבדה בוחרת לעיתים קרובות את התשובה.",
      "חפשו מילות סימון: that is, in other words, such as, for example, מקף או סוגריים — הן מגדירות את המילה במקום.",
      "פרקו מורפולוגית: תחילית, שורש, סופית. דוברי עברית יכולים להישען על מילים בינלאומיות (monument, diameter, document).",
      "רק אם המילה היא נושא השאלה — השקיעו בה זמן אמיתי."
    ],
    qtypes:[
      {k:"main-idea",n:"רעיון מרכזי / מטרה / כותרת",tier:"שכיח ביותר",how:"ענו מתוך סיכום של משפט אחד שניסחתם לפני שהסתכלתם באפשרויות. התשובה חייבת לכסות את כל הקטע. בדקו את הפועל: describe / explain / discuss מול prove / criticize — קטעים בבחינה כמעט אף פעם לא \"מוכיחים\" ולא \"מבקרים\"."},
      {k:"purpose-para",n:"תפקיד הפסקה",tier:"סימן ההיכר של הבחינה",how:"קראו מחדש רק את אותה פסקה ושאלו: למה המחבר שם אותה כאן, בקטע הזה? פסלו אפשרויות שהן אמירות מדויקות מפסקה שכנה — זו המלכודת מספר אחת בסוג הזה."},
      {k:"detail",n:"פרט ספציפי / According to",tier:"תכוף",how:"זו שאלת איתור, לא חשיבה. מצאו את המשפט; התשובה הנכונה היא ניסוח מחדש שלו, כמעט אף פעם לא אותן מילים. אפשרות שחוזרת על המילים המדויקות היא לרוב המלכודת."},
      {k:"inference",n:"היסק / מסקנה",tier:"תכוף",how:"התשובה היא צעד קטן אחד מעבר לטקסט, לא קפיצה. בדקו כל אפשרות בשאלה: \"האם אני יכול להצביע על השורות שמחייבות את זה?\" אם צריך ידע חיצוני או שתי הנחות — היא שגויה. העדיפו ניסוח מגודר."},
      {k:"vocab",n:"אוצר מילים בהקשר",tier:"אחת בכל קטע, מובטחת",how:"כסו את המילה, קראו את המשפט, אמרו מילה משלכם, ורק אז התאימו. המילה הנבדקת היא לעיתים קרובות מילה נפוצה במשמעות משנית — המשמעות המילונית הראשונה היא המלכודת."},
      {k:"function",n:"X מוזכר כדי ל-",tier:"ייחודי לבחינה",how:"השאלה היא על תפקיד רטורי, לא על תוכן. התרוממו רמה אחת: האם זו דוגמה, ראיה, ניגוד, חריג, ויתור, או וו פתיחה? הסתכלו במשפט שלפני האזכור — הוא בדרך כלל מנסח את הטענה הכללית שהאזכור ממחיש."},
      {k:"not",n:"שאלות NOT / EXCEPT",tier:"נדירות אך מפסידות נקודות",how:"בבחינה האמיתית המילה NOT אינה מודגשת, ולכן מפספסים אותה. הפכו את המשימה: אמתו את שלוש האפשרויות הנתמכות וסמנו אותן; הנותרת היא התשובה. תקציבו זמן נוסף — זו שאלה של שלושה איתורים."},
      {k:"applied",n:"היסק יישומי / היפותטי",tier:"הקשה ביותר",how:"חלצו את העיקרון מהקטע במילים שלכם, ואז בדקו כל אפשרות מול העיקרון — לא מול ניסוח הקטע."}
    ]
  }
};

/* תוכנית לימוד */
window.PLAN = {
  note:"אין נתונים מחקריים שמאפשרים להבטיח שיפור בציון, ואף מקור רציני אינו מבטיח מספר. מה שכן עולה מכל המקורות בעקביות: 10–20 מילים חדשות ביום, 20–45 דקות ביום, חזרה מרווחת ביום +1, +3 ו-+7, לאורך 3–8 שבועות. ההפרש המינימלי של 35 יום בין היבחנויות מתאים בדיוק למחזור של 4–5 שבועות.",
  weeks:[
    {w:1,title:"בסיס: אוצר מילים והשלמת משפטים",
     days:[
      "יום 1 — קראו את \"מה זה המבחן\" כולו. עברו את השיעור על השלמת משפטים. 20 מילים חדשות מרמה A.",
      "יום 2 — 20 מילים (A). 12 פריטי השלמת משפטים ברמה קלה. קראו את ההסבר של כל פריט, גם של אלה שעניתם נכון.",
      "יום 3 — 20 מילים (A). שיעור מילות קישור. 12 פריטי השלמת משפטים ברמה קלה, מתוכם לפחות 4 מסוג מילות קישור.",
      "יום 4 — 20 מילים (A). שיעור תחיליות וסופיות + תרגול בניית מילים.",
      "יום 5 — 20 מילים (A). 15 פריטי השלמת משפטים ברמה בינונית.",
      "יום 6 — חזרה בלבד על כל המילים של השבוע. ללא מילים חדשות. 10 פריטים מעורבים.",
      "יום 7 — מנוחה."
     ]},
    {w:2,title:"ניסוח מחדש",
     days:[
      "יום 1 — שיעור ניסוח מחדש כולו, כולל טבלת 13 המלכודות. 20 מילים חדשות (B).",
      "יום 2 — 20 מילים (B). 8 פריטי ניסוח מחדש ברמה קלה. לכל מסיח שפסלתם — נקבו בשם המלכודת.",
      "יום 3 — 20 מילים (B). 8 פריטים ברמה קלה-בינונית. תרגלו את השיטה: שלד → יחס → עוצמה → זמן.",
      "יום 4 — 20 מילים (B). שיעור קולוקציות ופעלים מורכבים. 8 פריטי ניסוח מחדש בינוני.",
      "יום 5 — 20 מילים (B). 10 פריטי ניסוח מחדש בינוני. בדקו בדוח ההתקדמות אילו מלכודות תופסות אתכם.",
      "יום 6 — חזרה. תרגול ממוקד רק במלכודת אחת שבה נכשלתם הכי הרבה.",
      "יום 7 — מנוחה."
     ]},
    {w:3,title:"הבנת הנקרא",
     days:[
      "יום 1 — שיעור הבנת הנקרא כולו, כולל טקסונומיית סוגי השאלות. 20 מילים חדשות (C).",
      "יום 2 — קטע אחד ברמה קלה, עם תיוג תפקיד לכל פסקה לפני השאלות. 20 מילים (C).",
      "יום 3 — קטע אחד ברמה קלה-בינונית. התאמנו על הפניות לשורות: תמיד משפט לפני ומשפט אחרי. 20 מילים (C).",
      "יום 4 — קטע בינוני עם שעון: 15 דקות לקטע ו-5 שאלות. 20 מילים (C).",
      "יום 5 — שני קטעים בינוניים ברצף, עם שעון.",
      "יום 6 — קטע ברמה קשה. חזרה על כל המילים שסומנו \"קשה\".",
      "יום 7 — מנוחה."
     ]},
    {w:4,title:"אינטגרציה וסימולציות",
     days:[
      "יום 1 — סימולציה מלאה ראשונה באפליקציה, בתנאי זמן אמיתיים.",
      "יום 2 — ניתוח הסימולציה: איזה סוג שאלה ואיזו מלכודת הפילו אתכם. תרגול ממוקד בסוג החלש ביותר בלבד.",
      "יום 3 — הסימולציה הרשמית של מאל\"ו, בממשק האמיתי. זה היום שבו לומדים את הכלים: סיכה, הסתרת שעון, הסתרת שאלות.",
      "יום 4 — תרגול ממוקד בסוג השני בחולשתו. חזרה על מילים.",
      "יום 5 — סימולציה מלאה שנייה באפליקציה.",
      "יום 6 — חזרה קלה בלבד: מילות קישור, מלכודות, והמילים המסומנות. בלי פריטים חדשים.",
      "יום 7 — מנוחה לפני המבחן."
     ]}
  ],
  examday:[
    "הגיעו מוקדם. מי שמאחר אינו נבחן; מי שמגיע בתוך 15 דקות עשוי להיכנס אם יש מקום.",
    "הפרק הראשון בדרגת קושי בינונית והוא קובע את קושי הפרק הבא. אל תבזבזו אותו — אבל גם אל תיבהלו ממנו.",
    "בתוך פרק: ענו על הכול, סמנו בסיכה מה שלא בטוח, וחזרו עם הזמן שנשאר.",
    "לפני שאתם עוזבים פרק — ודאו שאין שאלה ריקה. אין פגיעה על תשובה שגויה, ושאלה ריקה נחשבת שגויה.",
    "אי אפשר לחזור לפרק שזמנו נגמר. התייחסו לכל פרק כסופי.",
    "זמן שלא ניצלתם אינו עובר לפרק הבא. אם סיימתם מוקדם ובטוחים — בדקו שוב.",
    "אם קיבלתם פרק שנראה קשה במיוחד, זה בדרך כלל סימן טוב: המערכת העלתה לכם את הרמה.",
    "הפרקים הניסיוניים בסוף כמעט ואינם משפיעים על הציון. אל תיתנו להם לשבור אתכם."
  ]
};
