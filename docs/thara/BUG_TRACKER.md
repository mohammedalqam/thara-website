# BUG_TRACKER.md | THARA

2026-12-14. لا P0 تشغيلية داخل لوحة R02 غير المتصلة. البنود المستقبلية تبقى مفتوحة عند بوابتها ولا تُعد مبرراً لربط المحرك الآن. لا «Fixed» دون دليل إصلاح داخل نطاقه.

| ID | الشدة/البوابة | إعادة الإنتاج/الدليل | المعالجة والحالة |
|---|---|---|---|
| R00-01 | P0 قبل تكامل R08 | خدمة/قاعدة موجودتان لكن الربط بواجهة THARA غير مثبت | محفوظتان؛ TECH يسمح بالدراسة فقط. Open |
| R00-02 | P0 قبل نموذج BK-05/08 | DAILY في المحرك ليالٍ بتوقيت وصول/مغادرة؛ timestamp ليس إثبات تأجير نهاري | مطابقة المجال والسياسة قبل schema تشغيلية. Open |
| R00-03 | P0 أمن/R08 | مفتاح idempotency عام بلا scope مستقل مثبت | لا إعادة استخدام تشغيلية حتى فحص session/capability. Open |
| R00-04 | P1 قبل merge/release | main بلا protection/rulesets في R00 | لا تعديل إعدادات مفوض؛ الفرع مستقل و PR draft فقط. Open |
| R00-05 | P1/R02 | npm audit على base: ws8.22.0، GHSA-37g9-w4hg-h9qr | Fixed-preview: lock8.23.2، audit0، check/build و 11 اختباراً قديماً Pass |
| R00-06 | P0 قبل قبول الفن/الأصول | ثلاثة سجلات قديمة وصور مشتركة IMG_4614/4622 | أربعة أسماء معتمدة، facts/engineId/slug null، لا صور R02. مطابقة العقارات والحقوق Open في بوابتها |
| R00-07 | P0 قبل إعادة الاستخدام | المستودع المستقل 2877baea وقاعدة مثبتة | الحفظ مقبول؛ الدمج ليس مقبولاً. Open |
| R00-08 | P0/R08 | تعليمات محرك قديمة تجعل ثلاث فلل قابلة للحجز | منفصل في R02 نوعياً: A فقط booking؛ لا تعديل محرك. Open تشغيلياً |
| R00-09 | P0/R08/R18 | كسر تعادل التسعير بمعرف بدلاً من رفض القواعد المتساوية | يمنع اعتماد التشغيل قبل الإصلاح/اختبار النشر. Open |
| R00-10 | P0 أمن/R08/R23 | replay يعيد lookup token بمفتاح/hash دون صلاحية منفصلة مثبتة | يحتاج اختبار عميلين وعزل replay؛ لا اتصال هنا. Open |
| R00-11 | P1 عند التدقيق الحي | بعض GET قد ينهي holds ويكتب rate counters | لا استدعاء API للمحرك في R02. قاعدة حذر مستمرة |
| R00-12 | P1/TECH إنتاج | وثائق أكتوبر تختلف عن فروع Neon وظهور Vercel الحالي | لا تعميم غياب مشروع من نطاق بحث واحد. Open قبل استضافة/ربط |
| R00-13 | P0/R08/R09 | create القديم بلا quoteId/policyVersion مقبولة | عقد القراءة المقترح يحمل النسخ؛ create محجوب لحين السياسة والمراجعة. Open |
| S00-01 | P1 إحالة | Dashboard A20 يوحي باستعادة 01 رغم وجودها | حسم مرجعي:01 موجودة؛ لا تعديل Excel الحاكم هنا. موثق |
| S00-02 | P1 إحالة | R01 يحيل سلم 6/8/9 إلى 06 | الصحيح 14§02؛ حسم مرجعي موثق، الأصل محفوظ |
| S00-03 | P1 نطاق سابق | حد لوحتين hi-fi مقابل ثلاثة بدائل | قرارات R01 ورسائل الصقل ثم DEC-ART-01 حاكمة؛ لا دور لها لتوسيع R02 |
| S00-04 | P1 تسمية | G0–G5 تختلف بين 10 و 11 | يجب ذكر الوثيقة و R-ID، لا استعمال G منفردة. قاعدة مستمرة |
| S00-05 | P1 إصدار | عناوين v0.1 وعبارات غياب قديمة داخل النص | تصحيحات v1.0 وقرارات المالك الأحدث حاكمة؛ لا اعتماد PDF/HTML قديم |
| S00-06 | P1 قبول بصري | H06 اتجاه RTL، H07 أبعاد، S01/S04 أوقات متعارضة سابقاً | تبقى القيم المصححة واختبارات قبولها عند R04/R07/R09/R11. Open |
| S00-07 | P1 فن | الأطلس تخطيط هندسي لا صورة نهائية أو token authority |03 يحكم tokens و DEC-ART-01 يحكم الاختيار؛ أصول المشاهد وقبولها لاحقاً |
| R02-01 | P1 تركيز | في Chromium، Tab من آخر عنصر في native dialog يمر إلى chrome/body | Fixed: wrap صريح فوق native inert؛10 دورات قائمة + حوار + Firefox Pass |
| R02-02 | P2 معاينة | طلب favicon افتراضي 404 في تشغيل LH الاستطلاعي | Fixed: favicon فارغ معلن؛ لا شعار جديد؛ أعيد LH بعد الإصلاح |
| R02-03 | P1 تغطية أجهزة | لا iOS Safari/Android فعليين أو VoiceOver/TalkBack هنا | Blocked/Not run، لا ادعاء نجاح؛ يلزم قبل القبول النهائي R20/R22/R24 |
| R02-04 | P1 تغطية محرك | WebKit لا يبدأ: libgtk4/graphene/harfbuzz-icu/manette/hyphen/GLES ناقصة | محاولة تنزيل المتصفح ثم أدوات الحزم المحلية لم تحل اعتماديات المضيف؛ Blocked، لا تعديل نظام أو طلب موارد |
| R02-05 | P2 خط |9 فروق raster في Amiri مع الترقيم اللاتيني بعد subset | قياسات النص والعربية متطابقة 87/87؛ الفروق محفوظة بالتقرير، Latin UI منفصل. مراقبة عند R21 |
| R02-06 | P2 حركة خروج | close native فوري؛ دخول 240ms | بديل الإغلاق الفوري يحفظ focus دون انتظار؛ صقل الخروج 180ms عند R03 إن اعتمد، لا ادعاء تنفيذه |
| R02-07 | P2 أمان إنتاج | CSP preview يسمح inline المطلوب لـ Next، form-action none | لا بيانات/خدمات؛ nonce/سياسة الإنتاج ضمن R23 عند تفويض التكامل. Open مستقبلية |

لا صف هنا يعتمد الفن أو يثبت سلامة الحجز. B01–B20 والتزامن والاستعادة والأمان التشغيلي لم تنفذ في R02، ولا تستخدم mocks لإغلاقها.
| R02-08 | P1 أداء الهاتف/قبل اعتماد الأداء النهائي | Lighthouse mobile ثلاث مرات:94/94/81؛ TBT median292ms، worst803ms | ميزانيات النقل و LCP/CLS ناجحة؛ تذبذب CPU/hydration يحتاج تقصي وصقل قبل قبول الأداء النهائي. ليس قياس INP أو جهاز فعلي؛ لم يُخفَ التشغيل الأبطأ |

| R03-01 | P1 أداء | TBT مختبريالهاتف | تحسينSuspense وclosed Dialog خفضmedian233→145ms؛ التغطيةالميدانيةتبقىمفتوحة |
| R03-02 | P1 دورةحياة | ScrollTrigger:366→385مستمعاًخلال20دورة | استبعدالplugin؛Core+nativeSticky:357ثابتة،مواردالمشاهد0. Fixed فيالمختبر |

## تدقيق R04 — 2026-12-14

| ID | الشدة/البوابة | الدليل والإصلاح | الحالة |
|---|---|---|---|
| R04-01 | P1 إتاحة التحكم | طبقة ظل فوق زر الفيديو في المسودة؛ فُصل z-index الوسائط عن التحكم، والـcomposition لا يلتقط خلفية النقر | Fixed-preview؛ اختبارات تشغيل/touch/axe تعاد على Build النهائي |
| R04-02 | P1 بدء الفيديو | settle ألغت جدولة الموارد الحرجة؛ قُصر settle على animations دون RAF بدء التحميل | Fixed-preview؛ تشغيل فعلي وerror/reduced/SaveData |
| R04-03 | P1 تكبير النص | min-inline12.5rem تجاوز320 عند200%؛ صار min(12.5rem,100%) | Fixed-preview؛ reflow مع فشل الفيديو/الخط |
| R04-04 | P1 نية المستخدم | الإيقاف كان يبقى في BFCache لا عند remount؛ أضيف تفضيل جلسة seen/userPaused، مع fallback ذاكرة عند رفض التخزين | Fixed-preview؛ اختبار client route return/reload، لا بيانات شخصية أو analytics |
| R04-05 | P1 أداء البداية | تشغيل LH أولي للهاتف TBT432ms مقابل123/107؛ مهمة بدء framework طويلة، قبل إثبات أثر الفيلم | يحتفظ التقرير بالـoutlier؛ قياس CPU/trace إضافي. لا إغلاق شامل للأداء أو INP ميداني |
| R04-06 | P0 قبل الفن النهائي | لم يُستلم الفيلم الأصلي أو إقرار الحقوق/هويةA؛ المالك سيرسله لاحقاً | Blocked-final، معاينة مؤقتة مأذونة مستمرة |

فجوات R02-03/04 للأجهزة وWebKit وقارئات الشاشة لا تزال مفتوحة. لا مشكلة تشغيلية في محرك الحجز أُغلقت باختبارات واجهة H01.

## صقل R03/R04 — 2026-12-14

| ID | البند | المعالجة والدليل |
|---|---|---|
| REF-01 | تشغيل يحتاج نقرة بعد مراجعة سابقة | أزيل أثر حفظ الإيقاف عبر reload. اختبار الزيارة الجديدة والتكرار الفعلي مع بقاء pause عبر scroll/BFCache/SPA |
| REF-02 | واجهة مشغل وعناصر سفلية وتعتيم زائد | تصميم جديد للمراجعة؛ لا يُغلق الحكم الفني دون المالك. تحكم28 بصري/44 لمس، وحقل قراءة محلي، وصور ومقارنة فعلية |
| REF-03 | انهيار range في S02 عند pause | فصل أهلية الهندسة عن التشغيل؛ اختبار ارتفاع ثابت، ومواضع native الثلاثة |
| REF-04 | اكتمال S03 خارج المشهد أو فشل التحميل | إلغاء التحضير المتجاوز، decode قبل commit، المحافظة على السابقة، وفشل صورة فعلي عبر HTTP abort؛ لا حركة خارج المشهد |
| REF-05 | overflow عند900px/200% | header container query، وfooter مرن وحدود صريحة. اختبارات10 عروض عند200%، بالإضافة إلى المقاسات المرجعية |
| R02-04 update | WebKit المحلي كان Blocked | جُهزت مكتباته في sysroot خاص، وشُغل WebKit27.2 فعلياً. لا يُعمم ذلك إلى Safari/iOS أو الأجهزة الفعلية |
| REF-06 | أداء بدء الهاتف | نتائج التشغيلات النهائية والأوزان محفوظة منفصلة عن العينات القديمة. لا حذف للـoutlier السابق ولا ادعاء p75 ميداني |

قضايا أمان الحجز والتكامل من R00 تبقى عند R08/R23؛ لم يُعدل المحرك أو مخزونه. الأصل المرخص والاعتماد الفني ما زالا بوابتين مفتوحتين.

### نتيجة تدقيق الأداء والتغطية في جولة الصقل

- REF-06 / R02-08 / R04-05: **P1 Open** لثبات بدء الهاتف. الجولة الأولى97/94/97 ثم الإعادة99/100/99، وكل الملفات محفوظة؛ لا ينسب اختلاف النتائج إلى إصلاح لم يثبت. فحصCPU×4 الأول للفيديو سجل5 مهام طويلة مقابل0للـposter، ثم تجربة mask/background مرتين لكل منهما لم تسجل مهام في نافذة القياس؛ لم يثبت mask سبباً ولذلك لم تُغير الجودة بناءً على هذه الفرضية. لا ادعاء خلو جميع التشغيلات منlongtasks.
- R02-04: **Fixed-local / Retest Pass** لـWebKit27.2 Linux مع نفس سيناريوهات4مقاسات وS02/S03؛ تجهيز user-owned sysroot خارجGit. R02-03 للأجهزة وقارئات الشاشة يبقى **Not run**، لا Safari فعلياً.
- R04-04 superseded by REF-01: أزيل تفضيلsessionStorage القديم؛ حفظ النية داخل الزيارة فقط، وأعيدت اختباراتreload/SPA/BFCache/loop.
- REF-01/03/04/05: **Pass-preview** على Build الحالي؛ REF-02 **Await owner visual review**؛ R04-06 **Blocked-final-film**. لا P0 تشغيل جديدة في نطاق المعاينة؛ مخاطر الحجز الأصلية غير مختبرة هنا.

## R05 — 2026-12-14

| ID | الشدة والدليل | المعالجة |
|---|---|---|
| R05-01 | P1 history: #place→/design-system→Back يعيد URL ويبقي DOM نظام التصميم؛ أعيد3مرات | NextLink لروابط fragment داخل /opening، مع SSR وprefetch=false؛ اختبارات مخصصة للقصة والرأس والحجز |
| R05-02 | P2 أداة QA: لم ينتظر الاختبار callback تقليل الحركة؛ غياب spacer لا يثبت الإلغاء | انتظار data-pin=static وeligible=false ثم animations0؛ لا تغيير كود S02 |
| R05-03 | P1 no-JS: الرأس الأبيض الثابت فوق القسم الكلسي | absolute في noscript؛ المحتوى والأفعال أصلية، واختبار المقاسات الأربعة |
| R05-04 | P2 إخراج: أنبوب في تفصيل المظلّة وشرح معاينة طويل | قص أصلي أضيق دون رتوش، وشرح موجز؛ الحكم الفني باللقطات الحالية |

R03/R04 أصبحتا Accepted-preview برسالة المالك الأحدث. الفيديو الحقيقي وثبات الهاتف والأجهزة وقارئات الشاشة الفعلية تبقى مفتوحة. إذن صور H03 وموقعها ثبتا بالرد الجديد؛ لا تُغلق قضايا الحجز من R00 باختبارات R05.

إعادة الاختبار النهائية: R05-01/02/03 Pass في53اختباراً والمصفوفة المحلية. R05-04 للمراجعة الفنية. ثبات الهاتف P1 Open: LH99/92/100؛ لا مشكلة حجز أو أجهزة فعلية أُغلقت هنا. أدوات QA تعتمد الأحداث الفعلية وقراءة الصورة عند المرور بها، لا مؤقتات ثابتة أو تخطي lazy.

## R05-REFINEMENT — 2026-12-14

| ID | الشدة وإعادة الإنتاج | المعالجة والدليل | الحالة |
|---|---|---|---|
| R05-RF-01 | P1: رفض المالك فن H02/H03 | تكوين جديد و8PNG و4MP4 | Await-owner-art |
| R05-RF-02 | P2 في المسودة: فراغ صفوف التابلت | تجميع العنوان والمتن؛20 حالة هندسة و14R05 | Fixed-local / Retest Pass |
| R05-RF-03 | P2 في المسودة: تجاوز التعليق عند200% وحد الإطار، وكلمة منفردة | reflow وحد داخلي وتعليق متوازن؛14R05 النهائية | Fixed-local / Retest Pass |
| R05-RF-04 | P1 قديمة: تفاوت بدء الهاتف | كل17LH محفوظة مع baseline؛ آخرM94/D100 وأقدمnewM64/D33؛ السبب غير مثبت | Open |
| R05-RF-05 | P2 أدوات: مسجل لا يجدFFmpeg ومسبار يعتمد attribute جديدة | استخدام cache قائم ومحدد مشترك؛ إعادة التسجيل والتتبع دون اعتماد جديد | Resolved-harness |

الأجهزة وAT وfieldCWV لم تختبر، والفيلم الأصلي لم يصل. لا P0 جديدة مرصودة في نطاق المعاينة، ولا إغلاق لأي P0 حجز قديمة. أول trace تداخل مع CLI فحُفظ وأضيف تحكم هاتف معزول؛ سجل مهمتين55/131ms، ولا يصح إخفاؤهما أو ادعاء انعدام المهام الطويلة.

## R06 وتدقيق P1 — 2026-12-15

| ID | Severity/evidence | Resolution/status |
|---|---|---|
| R05-RF-01 update | Prior R05 art review | Accepted by owner at6a345d5; final photo replacement remains |
| P1-PERF-history | Historical D33/TBT16620.5ms without corresponding raw startup trace | Audited/Monitor; not Fixed.20 normal baseline runs100; CPU controls show sensitivity, not the historical cause. All87LHR retained |
| R06-01 | P1 sticky range using padding did not constrain actual frame | Fixed-lab:reserved ::after; actual0/.45/1 and reverse/resize geometry tested |
| R06-02 | P1 overflow at600px/200% from fixed gap | Fixed-lab:responsive grid-gap;22 geometry cases pass |
| R06-03 | P2 cancelled effects remained in Scope counter pending cancel event | Fixed-lab:synchronous clear after actual cancel, native effects independently asserted;71 suite pass |
| R06-04 | P1 H01 waited for below-fold500 font/window.load | Fixed-lab atcf33; controlled held-font before/after proof and regression test; visuals unchanged |
| R06-05 | P2 one mediaReady10s timeout in browser matrix | Monitor/unresolved:5 probes and final15 profiles+22geometry passed; no cause claimed |
| R06-06 | P1 one CPU4 desktop motion task77ms/frame83.3ms | Monitor:3 follow-ups during separate image processing and1 isolated follow-up had0longtasks; no reproducible code cause established; all traces retained |
| R06-07 | P0 before final acceptance:unverified A photos/facts | Authorized labelled fixtures now; Blocked-final-assets for A identity/VL/rights |

R02-03 physical devices/AT and fieldCWV remain open; local WebKit is not Safari. R00/BK P0 issues remain at their R08/R23 gates. No engine/data access or operational booking test here. R06 art awaits owner review; R07 is not authorized.

## R06-REFINEMENT — 2026-12-15

| ID | البند والدليل | الحالة |
|---|---|---|
| R06-RF-01 | المالك رفض الفن النهائي لـH04/H05 | تكوين جديد ومقارنات أصلية؛Await owner art |
| R06-RF-02 | تجاوز3px للحمّامات عند320/200% | Fixed-lab:أعمدة مرنة وكلمات كاملة؛22هندسة وsuite نهائية |
| R06-RF-03 | أول static export فشل علىrobots | Fixed-lab:force-static،ثم بناء ومتصفح ملفات فعليان |
| R06-RF-04 | قراءة هندسة تمرير في حالات S02 الساكنة | Fixed-lab للعيب المحدد:1قبل/0بعد،مستمع مشروط وتنظيف محلي |
| R06-RF-05 | توقفات مختبرية في native tasks/dispatch أثناء الحركة | كل النسخ والضوابط والتتبعات محفوظة؛المراقبة مستمرة،لا نسبة شاملة إلى البيئة أو S02 بلا برهان |
| V1-SCOPE | مخاطر محرك R00 | خارج v1 بموجب قرار المالك،وليست Fixed؛المحرك والقاعدة محفوظان |

الفيديو والصور والحقائق والحقوق النهائية،الأجهزة وAT وfieldCWV مفتوحة. لاR07،ولا اعتماد فني من نجاحbuild أوsuite.

## R07 — 2026-12-15

| ID | الخطورة وإعادة الإنتاج | الإصلاح والدليل | الحالة |
|---|---|---|---|
| R07-A11Y-01 |P1: رقم ظاهر لا يتضمنه aria-label بصيغته نفسها | توحيد الأرقام العربية؛ axe شامل وعبر أربع شاشات | Fixed-lab |
| R07-RTL-02 |P1: تضايق عمود النص عند1200/200% وفونت احتياطي390 | توزيع بحاوية تستجيب لكبر النص وwrap؛22 هندسة و8 حجب خطوط | Fixed-lab |
| R07-HISTORY-03 |P1: SPA Back يعيد الصورة الأولى | معرف الصورة المعتمدة محفوظ للوثيقة؛ Back يحفظ وreload يبدأ جديداً | Fixed-lab |
| R07-MEM-04 |P1: تراكم كائنات تحضير الصور المتجاوبة | heap وnative controls ثم connected picture؛628عنصراً/445مستمعاً ثابتة بعد300/30 واختبارانحدارCDP | Fixed-lab |
| R07-QA-05 | منهجية: مقابضwaitForSelector تحتفظ بحوارات مفصولة | استُبدلت بـLocator.waitFor وتحررت المقابض؛ مسارDevTools موثق | أداة القياس مصححة |
| R07-FINAL-06 |P0 عند الإطلاق: هوية وحقوق صورA | صور حقيقية4–8 وموافقةcrop/alt/الحقوق في البوابة النهائية | Open-final |
| P1-PERF-FOLLOWUP |P1 نهائي: أجهزة وfield وCPU4 | كل12LHR و5مرجعحركة محفوظة؛16.6sالتاريخي غير محسوم | Open-final |
| R07-ROUTE-A |P1 ربط صفحات: approvedSlug=null | لاURL مخترع؛ الربط عند بناء صفحة الفيلا | مؤجل لمرحلة الصفحة |

## R17 — 2026-12-18
| ID | Issue | Result |
|---|---|---|
| R16.close-privacy-back | Previous 14/15; SPA return missed O08 DOM | Fixed-lab, native privacy link; test 70/90 passes on a9d0dfe5371ed9bacd08e572cdddbea8886e44c1. |
| R17-CI-fixtures | First combined 87/90; omitted inherited A gallery derivatives | Fixed CI-only using existing gallery-fixtures script; 90/90. No R14 change. |
| R16-H11-INTEGRATION | PR33 direct WA bypasses /owners | OPEN – transferred to R19 per owner; no PR33 change. |
| R17-shared-nav | Header/footer wraps, P02 first action below 320×640 fold | R19 shared shell review, no overflow/loss. |
| R17-content-final | P01/P02 approvals, P05/P06 policy, assets, rights, actual hosting | OPEN final; not a preview blocker. |


## 2026-12-20 — R19 final delivery (technical qualification accepted; final administrative/visual review pending)
| ID | Result |
|---|---|
| R16-H11-INTEGRATION | Fixed in integration only; same-tab /owners, #partner, safe intercepted WhatsApp PASS |
| R17-shared-nav | Fixed shared chrome 320 wrap and P02 CTA; 48 route/viewport cases no overflow |
| R16.close-privacy-back | Regression PASS |
| R19-CI-50335807173 | Fixed strict selector: image and CTA tested independently; 20 traversals/engine |
| R19-CI-legacy | Fixed portable evidence directory and visible hero reload test without weakening offscreen policy |
| R19-QA-comparison | Fixed hidden responsive image capture; full successful run 50541390946 |
| R19-N01-visual | Deferred DEC-R19-01; native fallback passed; final asset IDs/crops R21 |
| R17-content-final | OPEN owner/legal/content gate; no fabricated facts |
| R07-FINAL-06 / P1-PERF-FOLLOWUP | OPEN R21 assets/rights and device/field/release QA |


## R20 — 2026-12-20 — Qualified LAB Preview delivered for review (not owner-approved)
- Candidate d6515646de52d39f9aaac61a7e170be38dcedbc9; branch codex/r20-mobile-qualification; Draft PR37; source fdfa830a5ecfecdd184a0e121d9f07b5d2f8f721. Run [50555472888 attempt 2](https://github.com/mohammedalqam/thara-website/actions/runs/50555472888/attempts/2) SUCCESS; job 155997736186, encrypted artifact 17337453909. Same runtime as attempt 1: no changes between attempts.
- 377/377 geometry/RTL/status strict checks; 104 normal phone profiles with no small text/touch warning; 52 skip first-tab checks, 180 menu cycles, 18/18 groups, 13/13 journeys, 210/210 previous E2E, 8/8 fallback, 4/4 unit, 144/144 lab performance samples and 16/16 static HTTP. Build/typecheck/lint 0 errors (2 inherited warnings), static export PASS. 581 anchors, 0 missing; 256/256 media exact hashes. LCP max 1716ms, CLS max .04498, long-task max 116ms in lab. Prior candidate failures and transient attempt 1 CDP error retained.
- R20-DELIVERY, R20-ACCEPTANCE-MATRIX (M01–12/B18/19), R20-DEFECT-LOG, R20-PAGE-AUDIT, R20-HANDOFF-TO-R21. 91 paired viewports at 320/360/390/430/768/1440/1920, full 320/390, motion/reduced/raw logs; local private export from identical runtime attempt 1. Physical iOS/Android, VoiceOver/TalkBack, system keyboard/pinch/address bar NOT RUN; field metrics and final content remain open. M06/B19 N/A under DEC-V1-STATIC-01. R19 accepted under DEC-R19-CLOSE-01, not self-approved R20.
- STOP for manager review. No R21/R22, merge, DNS/public deploy, costs/new service or original branch modifications.

R20-01/02/03 and no-JS reflow resolved; exploratory navigation regressions and CDP retry closed by actual PASS. R20-04 reported unfocused skip not reproduced, no speculative fix. Physical device/AT/field gates OPEN. See R20-DEFECT-LOG, not old PASS inferred.
