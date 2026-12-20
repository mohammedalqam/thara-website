# CHANGELOG.md | THARA

سجل تراكمي يبدأ بأول إذن كتابة R02. التقارير السابقة كانت خارج المستودع؛ لا نختلق التزامات لها.

## 2026-12-14 / R02 / M03

- base:7b690b8e7577d980b74d9dd6e1636449949f81b7. أعيد التحقق من remote main قبل الكتابة والدفع دون اختلاف.
- 1a59f92016845c8ce66457eed096006041d043dc: تأسيس apps/web، tokens/RTL/الخطوط والمكونات والعقود/المسارات والاختبارات؛ patch transitive ws إلى 8.23.2 في root lock؛ .gitattributes يحفظ الرخصة حرفياً، و README يوضح العزل.
- cc9fef9c48203ddaa594300be24653cf33a99b80: تنسيق المصادر، Prettier مثبت، وأدوات lint حديثة متوافقة مثبتة. لا تغيير منطقي في المكونات. أعيد build/lint/type/unit/format و 23 اختبارمتصفح على الناتج النهائي.
- التزام تسليم الأدلة التالي: سجلات البروتوكول 11 ملفاً، تقرير وفهرس وبيانات خام وبصمات، وأرشيف النص الحاكم؛ لا تعديل runtime بعد SHA أعلاه. الصور والتسجيلات في ملفات خاصة، خارج Git و public.
- النتائج:4unit +23Chromium +11legacy Pass،87 مقارنة خطوط ناجحة لقياسات/عربية،Firefox Pass،WebKit/الأجهزة/قارئاتالشاشة Blocked. audit0. النقل 340887 بايت؛ Lighthouse موبايل 94/94/81 مع P1TBT مفتوحة، كمبيوتر 100/100/100. لا اعتماد أداء نهائي أو WCAG شامل أو حجز.
- السبب: تنفيذ R02 المفوضة فقط؛ لا homepage scenes أو backend/DB أونشرأو DNS. السجلات تحفظ جميع تناقضات S00/R00 والقرارات الأحدث دون محو التاريخ.
- التراجع: أغلق PR المسودة وأوقف Cloud preview؛ main يبقى baseline، لا reset أو force push أوإجراءبيانات. لا R03 دون قبول وتفويض جديد.

## تحديث R03 — 2026-12-14

R03 من380d35a: تحسين التهيئة قبل الحركة، مختبر خاص وسياسة موارد واختبارات وتنظيف. استُبعد ScrollTrigger بعد قياس النمو، واستُخدم Core مع sticky أصلي وهندسة مخبأة. بوابة تقنية ناجحة إلى R04 المأذونة فقط؛ لا main/إنتاج/محرك/DB.

## 2026-12-14 — R04

Base: 71bd311df23d16697c8484a016ab71ef4c3f57f3؛ الفرع codex/r04-cinematic. SHA الكود والتسليم في الإيصال وPR. أضيفت افتتاحية H01 مع فيديو أصلي المتصفح وWAAPI، ورأس وقائمة، وصورة ونص وروابط فورية، وسياسة رؤية 50/25 وحفظ نية المستخدم والبدائل المخفضة. مشتقات صورتين أصليتين وسكربت إعادة إنتاج خاص بالمعاينة؛ لا صور مولدة أو 3D أو حقائق عقار مخترعة.

عُزز guard المعاينة، ونُفذت اختبارات 39+4 وFirefox وRTL والأداء، مع حفظ التشغيل الأبطأ والتتبع المثقل. سُلمت الصور والتسجيلات في معرض خاص وحُدثت السجلات. لا backend أو DB أو نشر. التراجع إلى poster أو عمل R03 المحفوظ دون main. مراجع القرار: DEC-ART-01 وDEC-AUTH-R03R04 وADR-H01-04 وADR-H01-PREF.

نقطة الكود المختبر: e425a6635f8c0430288a6c28bf8c07a41ba7bb6a. التغييرات اللاحقة تضبط السجلات وأداة تسجيل الأدلة؛ اختبارات الواجهة والمعاينة على الكود نفسه.

تدقيق مدة الملفات كشف ثلاثة تسجيلات أقل قليلاً من3s. زيد هامش التسجيل إلى4500ms قبل إخراج3.3s، وأضيف ffprobe assertion؛ أعيد تصدير الملفات التسعة ونجحت المدد الفعلية. لا تغيير لكود الواجهة أو إعادة نسب اختبارات لم تُنفذ؛ lint/format وأداة الأدلة أعيدت.

## 2026-12-14 — صقل R03/R04 بطلب المالك

رفض المالك التسليم السابق وأعاد تفويض استكمال المرحلتين فقط. الفرق من checkpoint6f47247، على codex/r04-cinematic، والـSHA النهائي في الإيصال وPR20. أعيد تصميم رأس H01 وقائمته وتكوين العنوان وCTA والقص والتعتيم والتحكم، مع autoplay muted loop وذاكرة زيارة بدلاً من sessionStorage. أضيف hero-media.ts لاستبدال الفيلم دون إعادة بناء. حُذفت GSAP، ونُقلت S02 إلى native WAAPI مع هندسة ثابتة عند pause، وصارت S03 تنتظر decode وتعالج الإلغاء والفشل وخروج المشهد. مختبر الأربع يستخدم أصولاً أصلية مؤقتة غير منسوبة.

44 e2e و4 وحدات وbuild/lint/type/format وaudit0؛ Chromium/Firefox/WebKit المحلي ومقاسات/RTL/200% وتباين فعلي وBFCache وتنظيف20عودة وأوزان وتسجيلات. احتفظت نتائج الهاتف بالجولة البطيئة وإعادة القياس؛ لا إغلاق شامل للأداء أو الأجهزة. المصدر والأدلة والملاحظات متسقة في السجلات الحالية. PROJECT_CONSTITUTION.md ثابت وغير معدل؛ الأصل الحاكم وتاريخ القرارات محفوظان. لا main/إنتاج/DB/DNS/محرك أو R05. التراجع: poster أو إيقاف المعاينة وتشغيل checkpoint/R02 المحفوظة دون عكس بيانات.

نقطة المصدر المختبر لهذه الجولة: `795d026666188ab050a8952c87dd2a32467e1519`؛ يضيف checkpoint التسليم التالي السجلات وفهرس الملفات فقط، دون تغيير runtime. SHA التسليم في الإيصال الخاص وPR20.

## 2026-12-14 — R05

الأساس المقبول `e694318561f054cf8f47efd36935ec287503a4c1`؛ الفرع `codex/r05-place`. أضيف H02/H03 ومحتوى عربي وcrop manifest ومشتقات خاصة وسكربت تحضير، وWAAPI/IO خفيفة. عولج سجل fragment/SPA باستخدام NextLink المتدرج، والرأس دون JS؛ اختصر شرح المعاينة مع حفظ وجهات الحجز غير العاملة. لا إعادة بناء لـHero أو H04 أو R06 أو backend.

SHA والأدلة والنتائج النهائية في إيصال التسليم والتقرير. التراجع إلى فرع R04 المقبول، أو إزالة StoryMotion مع بقاء المحتوى؛ لا تغيير main/DB/DNS. PROJECT_CONSTITUTION.md ثابت وغير متأثر، وأصل الحزمة وتاريخ القرارات محفوظان.

المصدر المختبر `848914ebbba03c24e63d9869ed35582efc863e70`؛53e2e+4unit و3محركات و44منطقة تباين، وتنظيف20عودة وBFCacheفعلي، وأربع تسجيلاتMP4. الزيادة768B فيJS و2887B فيshell؛ الأداء الحقلي والأجهزة والفيلم النهائي مفتوحة. تليها سجلات وأدلة فقط.

## 2026-12-14 — R05-REFINEMENT

base dae362bd141927cef1803c247756824980956cdb؛ runtime C1ff8ce09 ثم C2 883b20ee1e726664b3621a23a77b3969a2f38467. ثمانية ملفات تطبيق واختبارات: تكوين H02/H03، قص مشتقات محلية، عمق أصلي اختياري، alt دقيق، تعليق متوازن، خمس حالات جديدة وتحديث الاختبارات القديمة. لا تغيير H01 أو التبعيات أو الرموز العامة.

58e2e ثم14 إعادة نهائية و4unit؛ ميزانيات الموارد Pass وثبات البدء P1 Open. السجلات والأدلة والفهرس في التزام التسليم فقط، وSHA النهائي في الإيصال لتجنب self-hash. التراجع إلى worktree الأساس بأصولها الخاصة أو تعطيل العمق مع SSR؛ لا reset مشترك أو force-push أو main أو DB. الفن للمراجعة؛ لا R06.

## 2026-12-15 — R06 + R06-A / resume and delivery

Base6a345d57da04acb44f252290157c2a5a8c78482c;runtimecf33f70e226d27f8377f6226553a0816f56adb08. Added featured reveal, labelled fixture facts,8 private derivatives, bounded native sticky/WAAPI S02 and independent mobile rules. Fixed below-fold-font video startup dependency, Scope cancellation count, sticky reservation and200% overflow. Resume verified Git object connectivity and preserved existing commits; code pushed first, draft PR23 targets the accepted R05 branch.71e2e/4unit, matrix, visual evidence and all performance samples are documented in R06-REVIEW. Final delivery commit is documentation/evidence only; exact SHA in private receipt. Rollback by feature flag or accepted baseline. No main/hosting/publish/DNS/database/engine changes. Art awaits owner; no R07.

## R06-REFINEMENT — 2026-12-15

Base 3d2dd62f105482507b4f541c3e2fa1ea7150482f؛runtime 1e1758820ec3da50bd22d6110d0ff9d3c1ae259c. صقل H04/H05 ونسخة الهاتف،وتثبيت DEC-V1-STATIC-01 بالتصدير الفعلي ومسار واتساب. عولج تجاوز التكبير وrobots وقراءة هندسة الهاتف/reduced،مع حفظ جميع المحاولات. المصدر السابق ووسائط العقارات والخطوط والتبعيات محفوظة.73suite/4unit و15حالة محركات و22هندسة؛الأداء كاملاً في التقرير دون انتقاء. التزام التسليم اللاحق للسجلات والأدلة فقط. لاmain/نشر/DNS/محرك/DB/استضافة أوR07.

## 2026-12-15 — R07

اعتمد المالك R06-REFINEMENT عندc8 وفوّض R07.base/A. فرع codex/r07-gallery من c8c78a8، وكود4c7521f أضاف H06 ومصادره والتحكم وكشف420ms والبديلHTML وحوار240/180 وحفظBack، وصحح إعادة تدفق الخط وملكية صورdecode. بقيت H01–H05 والاعتمادات والأصول القديمة والدومين محفوظة.

التسليم:98e2e و4unit و18 حالة محركات و22geometry و8حجبخطوط و5تصدير ثابت، وكل12LHR والمرجع الحركي واللوحات والتسجيلات والـdiff والسجلات. PR25 مسودة والفن ينتظر المالك؛ لا تفويض لاحق أو دمج أو نشر. التراجع إلى c8 يخص المعاينة ويترك قرار v1 والبيانات محفوظين.

## R17 — 2026-12-18
R17 (M32) private preview qualification complete; ready for owner review, not owner-accepted or production-ready. Runtime a9d0dfe5371ed9bacd08e572cdddbea8886e44c1, run 50328111508 SUCCESS: 90/90 Chromium (12 R13, 13 R14, 30 R15, 15 R16, 20 R17), 4/4 unit, build/typecheck/lint 0 errors/2 inherited warnings, static export and fixture-host HTTP404 pass. Four-width visuals and draft prints reviewed. Actual policy/content approval, final assets/rights, physical devices/AT, full performance and final host remain open. H11/PR33 integration explicitly carried to R19 only; R19 not started. No main merge or public deployment.
Source refinements P02/P05/P06/P08 and one native privacy link fix; P01 remains unchanged. No R13–15 page source changes.


## 2026-12-20 — R19 final delivery (technical qualification accepted; final administrative/visual review pending)
Run 50541390946 SUCCESS on runtime `e2297630863dc1b3d23a4926986b9bf3cda0061c` ([Actions](https://github.com/mohammedalqam/thara-website/actions/runs/50541390946), job 155949810512). 210/210 Chromium E2E (7 R19), 4/4 unit, 8/8 dedicated Chromium/WebKit checks (4 each, 20 repeated traversals per engine), build/typecheck/lint (0 errors, 2 inherited warnings), static export; 16/16 HTTP (12×200, 4×404), 48 route/viewport cases with zero overflow. Final export independently audited: 581 anchors, 518 route/fragment, 24 media, 39 WhatsApp destinations not contacted, zero missing. 13/13 PR35 WebP derivatives byte/hash identical; 40 comparison composition records, 56 original comparison captures, 96 unified screenshots, three named navigation WebM recordings. Manager explicitly accepted technical qualification and independently checked documentation-only checkpoint 9e06f85c0a4aa85bf8772f272a01a58b74934613; visual/administrative acceptance remains requested.
No main merge, public deployment, DNS/hosting changes, production content approval, additional service/cost, R20 or R21 execution. Draft PR36 remains review-only.


## R20 — 2026-12-20 — Qualified LAB Preview delivered for review (not owner-approved)
- Candidate d6515646de52d39f9aaac61a7e170be38dcedbc9; branch codex/r20-mobile-qualification; Draft PR37; source fdfa830a5ecfecdd184a0e121d9f07b5d2f8f721. Run [50555472888 attempt 2](https://github.com/mohammedalqam/thara-website/actions/runs/50555472888/attempts/2) SUCCESS; job 155997736186, encrypted artifact 17337453909. Same runtime as attempt 1: no changes between attempts.
- 377/377 geometry/RTL/status strict checks; 104 normal phone profiles with no small text/touch warning; 52 skip first-tab checks, 180 menu cycles, 18/18 groups, 13/13 journeys, 210/210 previous E2E, 8/8 fallback, 4/4 unit, 144/144 lab performance samples and 16/16 static HTTP. Build/typecheck/lint 0 errors (2 inherited warnings), static export PASS. 581 anchors, 0 missing; 256/256 media exact hashes. LCP max 1716ms, CLS max .04498, long-task max 116ms in lab. Prior candidate failures and transient attempt 1 CDP error retained.
- R20-DELIVERY, R20-ACCEPTANCE-MATRIX (M01–12/B18/19), R20-DEFECT-LOG, R20-PAGE-AUDIT, R20-HANDOFF-TO-R21. 91 paired viewports at 320/360/390/430/768/1440/1920, full 320/390, motion/reduced/raw logs; local private export from identical runtime attempt 1. Physical iOS/Android, VoiceOver/TalkBack, system keyboard/pinch/address bar NOT RUN; field metrics and final content remain open. M06/B19 N/A under DEC-V1-STATIC-01. R19 accepted under DEC-R19-CLOSE-01, not self-approved R20.
- STOP for manager review. No R21/R22, merge, DNS/public deploy, costs/new service or original branch modifications.
