# IMPLEMENTATION_TRACKER.md | THARA

| ID | الرسالة/التفويض | التبعية | نتيجة التنفيذ | اعتماد المالك | المتبقي/الدليل |
|---|---|---|---|---|---|
| R00 | M01؛ قراءة فقط | S00 | تقرير أساس تقني مقبول | مقبول سابقاً | المشكلات التشغيلية في BUG_TRACKER |
| R01 / refinement | M02 ورسائل الصقل | R00 | اتجاه وخطوط وقرارات مبدئية | DEC-ART-01 مقبول مبدئياً | التكوينات النهائية والأصول في بواباتها |
| R02.1 | M03؛ رسالة R02 الصريحة | R00/R01/TECH | فرع مستقل من 7b690b8e7577، Next/TS و lock مستقل | مقبول تأسيسياً برسالة المالك اللاحقة | PR مسودة، لا merge |
| R02.2 | M03 | 03، DEC-ART-01 | tokens/خطوط/RTL/شبكة/مكونات وحالات | مقبول تأسيسياً برسالة المالك اللاحقة | الصور والاختبارات في R02-REVIEW |
| R02.3 | M03 | 10، TECH | عقود أسماء ومسارات وحدود مستقبلية فقط | مقبول تأسيسياً برسالة المالك اللاحقة | لا adapter أو DB؛ R08 يحتاج BK |
| R02.4 | M03 | 07/14 | أدلة بناء واختبارات ومقاسات وتكبير وحركة | مقبول تأسيسياً برسالة المالك اللاحقة | الأجهزة الفعلية/قارئات الشاشة موضحة كغير منفذة |
| R02.5 | M03 + بروتوكول الاستمرارية | إذن الكتابة | تحديث السجلات وأرشفة الأصل والبصمات | مقبول تأسيسياً برسالة المالك اللاحقة | إيصال تسليم SHA النهائي |
| R03 | M04 والتفويض المتتابع | R02 مقبول | بوابة تقنية Pass، SHA71bd311 | للمراجعة؛ لا اعتماد فن نهائي | R03-REVIEW وPR19 |

كود التطبيق المفحوص: cc9fef9c48203ddaa594300be24653cf33a99b80. نجاح الاختبار لا يساوي قبول المرحلة أو الفن. لا مهمة لاحقة بدأت بالتبعية وحدها.

## تحديث R03 — 2026-12-14

R02 مقبولة تأسيسياً بالـSHA380d35a، وفجواتها محفوظة. R03 اجتازت بوابتها التقنية قبل R04 بإذن الانتقال المتتابع؛ لا قبول فن نهائي. R04 مفوضة بشرط معاييرها، وR05 غير مفوضة.

## تحديث R04 — 2026-12-14

| ID | التفويض والتبعية | نتيجة التنفيذ | اعتماد المالك | المتبقي |
|---|---|---|---|---|
| R04.A | تفويضR03→R04، بعد بوابةR03 | contact sheets/crop/hash/rights/weights خارج التطبيق ثم checkpoint | مواد مؤقتة مأذونة؛ لا اعتماد الفيلم | أصل الفيلم والحقوق وهويةA للقبول النهائي |
| R04.B | R04.A المؤقت +04/06/07/08/09 | H01 فقط وcontrols/policy/fallback وpreview خاص | قيد المراجعة البصرية | الأرقام فيverification-summary، الأجهزة والفيلم النهائي مفتوحة |
| R04.delivery | 11 وبروتوكول الاستمرارية | SHA/diff/صور/MP4/نتائج وسجلات/rollback | ينتظر مراجعة المالك | لا R05 تلقائي |

## استكمال R03/R04 بعد رفض النسخة — 2026-12-14

| ID | التفويض والتبعية | التنفيذ والدليل | اعتماد المالك | المتبقي |
|---|---|---|---|---|
| R03.refine | رسالة الصقل الحالية، R02 مقبولة | native S02، decode/abort S03، تنظيف وسياسة pause، صور فعلية للمختبر؛ 44 اختباراً تشمل المراحل القائمة | قيد المراجعة، السابقة مرفوضة | تذبذب البداية والأجهزة/AT الفعلية |
| R04.refine | الرسالة الحالية، دون R05 | H01 أوضح وقائمة وtypography وقصان وتحكم أدنى؛ دليل في R03-R04-REFINEMENT-REVIEW | قيد المراجعة | أصل الفيلم وحقوقه والفن النهائي |
| R03R04.delivery | 11 وبروتوكول الاستمرارية | صور2x1440/768/390/320 وMP4 ونتائج/SHA/diff وسجلات خاصة | ينتظر المالك | لا مرحلة لاحقة بدأت |

الإشارات أعلاه لا تمحو تقارير الماضي؛ المرجع الحالي هو دليل refinement، لا كلمة Pass القديمة أو وصف PR السابق.

## بوابة R05 — 2026-12-14

| ID | التفويض والتبعية | التنفيذ | اعتماد المالك | الدليل والمتبقي |
|---|---|---|---|---|
| R03/R04.updated | قبول المالك الأحدث عندe694318 | افتتاحية وبنية حركة مصقولتان | Accepted-preview | الفيلم والأداء والأجهزة للنهائي |
| R05.H02 | M08 والرسالة الصريحة؛ R04 مقبولة | تعريف ثم بيان متصل وخط420؛ لاH12 | قيد المراجعة | R05-REVIEW وصور السياق |
| R05.H03 | H02 بالترتيب، وصور محلية مأذونة |16:10/4:5 وتفصيل3:4 وalt وحركة8/18px | قيد المراجعة | الفن والقص والأجهزة النهائية |
| R05.delivery |11§03 والتفويض | فرع مستقل منe694318، اختبارات وسجلات ومعاينة محمية | ينتظر المالك | لاR06 تلقائياً |

## R05-REFINEMENT — 2026-12-14

| ID | التفويض والتبعية | الحالة والدليل | المتبقي |
|---|---|---|---|
| R05-RF-01 | طلب الصقل بعد قبول التقنية؛ M08 | H02/H03 منفذتان للمراجعة؛ runtime883b20e، 8PNG و4MP4 | قبول فني؛ لا Done نهائي |
| R05-RF-02 | H01 المقبولة e694318 | مصادر وأصول وتبعيات مطابقة، 4PNG ثابتة متطابقة | الفيلم والأداء والأجهزة |
| R05-RF-03 | الوثيقة14 §03–06/15 | 58e2e ثم14 إعادة R05 و4unit؛ ميزانيات Pass؛ جميع17LH محفوظة | P1 ثبات البدء؛ أجهزة وAT وfield غير منفذة |
| R05-RF-04 | بروتوكول الاستمرارية | السجلات والأدلة وdiff وتصدير خاص؛ الدستور ثابت | مراجعة R05 فقط؛ R06 غير مفوضة |

## R06 — 2026-12-15

| ID | Authorization/dependency | Implementation evidence | Acceptance/open gate |
|---|---|---|---|
| P1.gate | Accepted R05 at6a; conditional R06 | 20 normal LH +2 diagnostic controls; lab gate before code | Historical cause unresolved; monitor/devices/field open |
| R06.base | M09 and explicit full R06; preview fixtures allowed | H04/H05 server composition;fac8dbc;5 base checks | Await owner art; final assets open |
| R06-A | Explicit authorization for all R06 subtasks | S02 paused WAAPI/native sticky;6971;fallback/resize/deep-link/Tab | Pass-lab; no self-approval of art |
| R06.perf-fix | Reproduced below-fold font dependency | cf33 first-screen readiness;71 suite tests | Fixed-lab for this defect only |
| R06.delivery | 11§03, continuity protocol and resume instruction | Four sizes/4MP4/87LHR/records/diff/draft PR23 | Await owner; no R07/merge/publish |

## R06-REFINEMENT — 2026-12-15

| ID | التفويض/التبعية | التنفيذ | الاعتماد/المتبقي |
|---|---|---|---|
| R06.TECH | قبول المالك لنتائج R06 | قاعدة3d محفوظة | تقني مقبول؛الفن غير معتمد |
| R06.RF.H04 | صقل R06 فقط | تركيب حجر/ظل وكتابة عربية ونهاية ثابتة،S02 محفوظ | Await owner art |
| R06.RF.H05 | صقل R06 فقط | صور/تفصيل متصل ومواصفات Amiri وتدفق مستقل للهاتف | Await owner art؛حقائق نهائية لاحقاً |
| R06.RF.PERF | الحفاظ على الأداء والإتاحة | إصلاح قراءة الهندسة غير اللازمة واختبار0reads؛كل القياسات محفوظة | Pass-lab ضمن الحالات؛المراقبة والأجهزة/field مفتوحة |
| DEC-V1-STATIC-01 | قرار المالك الصريح | inquiry للأربع،واتساب،static export فعلي | قرار معتمد؛ليس إذن نشر أو مرحلة جديدة |
| R06.RF.delivery | بروتوكول الاستمرارية | branch/PR24/صور أصلية/قبل وبعد/تسجيلات/اختبارات/diff/سجلات | توقف للمراجعة؛لاR07 |

## R07 — 2026-12-15

| ID | التفويض والتبعية | التنفيذ والدليل | الحالة |
|---|---|---|---|
| R06.RF.accept | قبول المالك عند c8c78a8 | أساس H01–H05 المعتمد | Accepted-preview؛ مواد نهائية لاحقاً |
| R07.base / M11 | قبول R06 وتفويض R07 بجزأيها | التكوين والمصادر والتحكم وHTML وRTL وأربع مقاسات | Pass-lab؛ الفن ينتظر المالك |
| R07.A / M12 | التفويض الأحدث يشمل المهمتين |20 نية وdecode وفشل وdialog وBack وswipe وذاكرة | Pass-lab ضمن98 اختباراً |
| R07.perf | ميزانيات المصادر والموارد والحركة | كل12 LHR، و5 مرجع حركة، وقياسات الذاكرة والتحميل | Pass-lab؛ CPU4 والأجهزة والميدان مفتوحة |
| R07.delivery |11§03 والاستمرارية | الفرع وPR25 واللوحات والتسجيلات والسجلات | توقف للمراجعة؛ لا مرحلة لاحقة |
| R07.A-page-link |05 V10 ومسار معتمد | approvedSlug ما زال null؛ الموسع وروابط الصور والاستفسار تعمل | ربط الصفحة مؤجل إلى مرحلتها |

## R17 final — 2026-12-18
| ID | Result | Remaining gate |
|---|---|---|
| P01 | Qualified preview; preserved, actual P01 prior 15/15, final 20/20 R17 | Owner story/image/duplication |
| P02 | Qualified preview; three WhatsApp lanes, recovery, draft links | Confirm channel/hours |
| P03 | Excluded standalone | Contextual FAQ only |
| P04/P07 | N/A DEC-V1-STATIC-01 | Not fixed/implemented; future separate authorization |
| P05/P06 | Qualified structural drafts; anchored/keyboard/print | Legal approved content/version/date before public release |
| P08 | True 404, recovery and private static host pass | Final host check |
| R17 delivery | a9d0dfe5371ed9bacd08e572cdddbea8886e44c1; 90/90 + 4/4; private 40 captures + 2 videos + 2 print PDFs | Await owner review; R19 handoff only |


## 2026-12-20 — R19 final delivery (technical qualification accepted; final administrative/visual review pending)
| ID | Result |
|---|---|
| R19.merge | Real two-parent source integration PR36, original branches intact |
| R19.nav | Shared navigation, H11/H08, privacy Back, 404, mobile, keyboard PASS |
| R19.regression | 50541390946 SUCCESS (210 E2E, 4 unit, 8 cross-engine, 16 HTTP) |
| R19.visual | 96 unified and 56 comparison captures, three videos; manager visual review pending |
| R19.N01 | Native fallback PASS; final transition deferred R21 per DEC-R19-01 |
| R19.H10/H12 | Conditional omission accepted DEC-R19-02/03, preserved specs |
| R19.delivery | Technical acceptance recorded; private exact-candidate deliverables; R20 handoff ready, not authorized |


## R20 — 2026-12-20 — Qualified LAB Preview delivered for review (not owner-approved)
- Candidate d6515646de52d39f9aaac61a7e170be38dcedbc9; branch codex/r20-mobile-qualification; Draft PR37; source fdfa830a5ecfecdd184a0e121d9f07b5d2f8f721. Run [50555472888 attempt 2](https://github.com/mohammedalqam/thara-website/actions/runs/50555472888/attempts/2) SUCCESS; job 155997736186, encrypted artifact 17337453909. Same runtime as attempt 1: no changes between attempts.
- 377/377 geometry/RTL/status strict checks; 104 normal phone profiles with no small text/touch warning; 52 skip first-tab checks, 180 menu cycles, 18/18 groups, 13/13 journeys, 210/210 previous E2E, 8/8 fallback, 4/4 unit, 144/144 lab performance samples and 16/16 static HTTP. Build/typecheck/lint 0 errors (2 inherited warnings), static export PASS. 581 anchors, 0 missing; 256/256 media exact hashes. LCP max 1716ms, CLS max .04498, long-task max 116ms in lab. Prior candidate failures and transient attempt 1 CDP error retained.
- R20-DELIVERY, R20-ACCEPTANCE-MATRIX (M01–12/B18/19), R20-DEFECT-LOG, R20-PAGE-AUDIT, R20-HANDOFF-TO-R21. 91 paired viewports at 320/360/390/430/768/1440/1920, full 320/390, motion/reduced/raw logs; local private export from identical runtime attempt 1. Physical iOS/Android, VoiceOver/TalkBack, system keyboard/pinch/address bar NOT RUN; field metrics and final content remain open. M06/B19 N/A under DEC-V1-STATIC-01. R19 accepted under DEC-R19-CLOSE-01, not self-approved R20.
- STOP for manager review. No R21/R22, merge, DNS/public deploy, costs/new service or original branch modifications.
