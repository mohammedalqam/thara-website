# ASSET_TRACKER.md | THARA

Documents/15 Excel هو سجل مواد المالك الحاكم؛ لا تُغيَّر هويات slot أو حقوق الأصول من هذا السجل. إضافات R02 أدناه معرفات تقنية، لا بدائل عن Excel.

| asset ID | الحقوق | المسار | الحالة | البديل/الاستبدال | الدليل |
|---|---|---|---|---|---|
| R02-FONT-DISPLAY | Amiri OFL1.1 | apps/web/public/fonts/amiri-regular.woff2 | محلي ومفحوص | إعادة اختبار إن توسعت التغطية | FONTS.md/source hash |
| R02-FONT-UI-400 | IBM OFL1.1، اسم المعدل THARA UI Preview | apps/web/public/fonts/thara-ui-regular.woff2 | محلي ومفحوص | لا وزن اصطناعي | الرخصة و 87 مقارنة |
| R02-FONT-UI-500 | الحقوق نفسها | apps/web/public/fonts/thara-ui-medium.woff2 | محلي ومفحوص | لا 600/700 بلا ملفات واختبار | FONTS.md |
| BR/logo | أصل الشعار النهائي ونسخه غير مثبتة | المصدر التاريخي assets/logo.jpeg لم ينقل | اسم ثرا نص مؤقت موسوم في preview | الأصل المعتمد قبل اعتماد الفن النهائي | لا شعار جديد |
| V-A…D / صور | إذن تطوير مؤقت من المالك، حقوق إطلاق ومطابقة غير مثبتة | أصول المستودع محفوظة دون تعديل | غير مستخدمة في لوحة R02 | مطابقة الصور الحقيقية والحقوق عند بوابات المشاهد/R21 | لا مواصفات أو صور مختلقة |
| H01 film/poster | فيلم المميزة الحقيقي غير مسلّم | لا مسار جديد | غير لازم لـ R02 | أصل أفقي وعمودي وحقوق قبل اعتماد R04 النهائي | لا إعادة توليد تفاصيل عقار |
| R02 evidence | لقطات واجهة وخطوط مرخصة، بلا PII | docs/thara/evidence | للتدقيق فقط، ليست صور عقارات | لا نشر داخل public | INDEX.md |

بقية slots ومواد BK/OW لم تتغير في R02؛ لا تحديثات تجارية مفترضة أو طلب جميع صور الإطلاق الآن.

## تحديث R03 — 2026-12-14

R03: العينات الهندسية CSS أصلية للمختبر وليست صور عقارات أو حقائق. الخطوط وExcel15 وحقائق الفلل وBK/OW لم تتغير؛ لا أصل عقار جديد.

## H01 / R04 — 2026-12-14

الأصل الفيلمي الحقيقي غير مستلم؛ أكد المالك أنه سيرسله. final rights/A identity: Blocked، ولا يُعاد تصنيف صور المستودع كصور نهائية لـA. صور IMG_4600.webp وIMG_4602.webp مستخدمة بإذن المواد المؤقتة فقط، دون تعديل التفاصيل. مشتقات poster/fixed-photo2D loop بنسختين في Cloud ignored public/preview-media؛ ليست في Git. مسارات المصدر/bounds/hashes والتوقيت والوزن: evidence/r04/media-manifest.json، والمعرض الخاص يحتفظ بالـcontact sheets. لا صوت أو AI أو مرفق مولد. تستبدل الأفلام والـposters بعد استلام الأصل وتأكيد الحقوق ثم يعاد التدقيق قبل القبول النهائي.

## تحديث الصقل — 2026-12-14

قصH01 تغير في نسختي الكمبيوتر والهاتف، مع focal points مستقلة. أضيفت ثلاث صور مؤقتة لمختبر S03 من IMG_4600/4602/4596، دون ربطها بالفللA–D. مصادر وبصمات المشتقات في evidence/refinement/media-manifest.json. المشتقات ignored داخل Cloud فقط، ولا تُدفع إلى Git. لا أصل فيديو حقيقي مستلم؛ الموعد والحقوق والهوية ما زالت تنتظر المالك. لا تغيير لتفاصيل العقارات أو توليد صور.

## ASSET-R05-JERICHO — 2026-12-14

أكد المالك صراحة أن IMG_6884.webp وIMG_6885.webp التقطتا في أريحا ومسموح استخدامهما. الأولى في H03-place-detail والثانية H03-place-wide؛ لا إسناد إلى A/B/C/D أو عنوان خاص. الحالة temporary-preview: إذن المصدر وموقعه مثبتان، واختيار الصورة والقص النهائي قيد مراجعة الفن.

المشتقات الخاصة تحت public/preview-media مستثناة من Git. crop/hash/ratio/bytes في evidence/r05/place-media-manifest.json، وإعادة الإنتاج بسكربت prepare-place-media.py. H02-texture اختياري حُذف لتصفية التكوين؛ لا مادة مفقودة تمنع معاينة المشهدين. فيلم H01 الحقيقي وحقوقه لم يصلا.

## R05-REFINEMENT — 2026-12-14

IMG_6885 محفوظ بحجم1512×2016. مركز القص الواسع(.50,.44) بنسبة16:10 والهاتف(.50,.45) بنسبة4:5؛ مشتقات1440/960/780/576، أكبرها71376B و47324B. تفصيل IMG_6884 كما في R05 بنسبة3:4، بمقاسي480/320 ووزني33322/18688B وبصمات مطابقة. إقرار المالك يؤكد أريحا والاستخدام، ولا يحدد A/B/C/D.

قص وإعادة تحجيم فقط، دون EXIF في المشتقات الست، مع manifest وguard موثقين. الصور ضمن13 fixture خاصة خارج Git؛ Excel15 لم يتغير والقبول الفني لم يكتمل. R05-REFINEMENT-PHOTO-BRIEF.md يحدد صورة واسعة3200×2000 وهاتف1600×2000 وتفصيل1200×1600 من المكان نفسه وحقوقها؛ ليست شرطاً لعرض المعاينة الحالية. الفيلم الأصلي لم يرد.

## R06 — 2026-12-15

W02 and VL remain preview fixtures under the latest owner permission. H04 uses IMG_4602.JPG with EXIF transpose and independent wide/phone crops; H05 uses IMG_4622.webp and IMG_6860.webp. No image identity as A is asserted; visible captions say another property. Eight WebP derivatives are crop/resize only, with no generated or retouched details and no derivative EXIF. prepare-featured-media.py, private manifest, hashes and measured bytes are preserved. There are21 private ignored runtime fixtures; no property media is pushed to Git. Excel15 remains unchanged. True A photos/film/rights and confirmed VL facts are required before final acceptance; the shooting brief is in R06-REVIEW§8, not a blocker for the authorized current preview.

## R06-REFINEMENT — 2026-12-15

لا صورة أو مشتق عقار جديد. الصور نفسها استعملت لإثبات الفرق بالتكوين؛21fixture خاصة خارج Git،مع بصمات المصادر والحقوق السابقة محفوظة. الصور والحقائق التجريبية في H04/H05 مأذونة وموسومة،ولا تدخل سجلات حقيقة الفيلا أو نص واتساب. اللوحات ومقارنات قبل/بعد لقطات متصفح فعلية؛المساحة الرمادية خارج اللقطة الأقصر. أصل الفيلم ومواد الإطلاق وحقوقها وحقائقVL للقبول النهائي؛لا مانع جديد لمراجعة الصقل الحالي. Excel15 وأصل الحزمة لم يتغيرا.

## R07 — 2026-12-15

| صورة المعاينة | الأصل | الوظيفة التحريرية | الحقوق والهوية |
|---|---|---|---|
| threshold |IMG_4597.webp| عتبة وخارجي مختلف عن H04 | إذن معاينة مؤقتة؛ لا توثق A |
| passage |IMG_4621.webp| عبور ودرج | إذن معاينة مؤقتة؛ لا توثق A |
| gathering |IMG_4623.webp| معيشة ولقاء | إذن معاينة مؤقتة؛ لا توثق A |
| rest |IMG_4614.webp| غرفة وسكون | إذن معاينة مؤقتة؛ لا توثق A |
| detail |IMG_6883.webp| تفصيل معماري | إذن معاينة مؤقتة؛ لا توثق A |

30 مشتقاً جديداً بقص وتصغير فقط وإزالةEXIF، و21 ملفاً سابقاً محفوظاً؛ الحزمة الخاصة الكاملة51 ملفاً. المصدر وSHA والأبعاد والقص والفوكل والبايتات في gallery-media-manifest.json. حدود250/150/20KB اجتازت؛ الموسع بنسبة الأصل وعند الطلب. المشتقات الجديدة خارجGit.

في بوابة القبول النهائي:4–8 صور حقيقية منA مع حقوق ويب وalt وترتيب مكاني معتمد؛ خارجية أفقية تختلف عنH04، معيشة وغرفة ومرفق أو تفصيل مثبت، ولقطة عبور اختيارية. لا تصبح صور المعاينة سجلات حقيقية للفيلا، ولا تُطلب كل مواد الإطلاق شرطاً لهذه المراجعة.
