# DESIGN_DECISIONS.md | THARA

سجل تراكمي؛ النسخة القديمة محفوظة في archive/DECISION-LOG.v1.0.md. لا تتغير حالة تاريخية بأثر رجعي.

| ID | الاختيار/البديل | صاحب القرار والمصدر | الحالة/الأثر والدليل |
|---|---|---|---|
| DEC-ART الأصلي | بين الضوء والظل مرشح | الحزمة v1.0 | تاريخي؛ لاحقه DEC-ART-01 |
| DEC-ART-01 | اتجاه الضوء والظل؛ افتتاحية 01 فيديو شامل مرشحة، هندسة 02 لبقية المشاهد؛ تحسين الملاك والموبايل | المالك، رسائل R01 النهائية ثم قبول المذكرة 2026-12-14 | اعتماد مبدئي، لا تثبيت لتكوينات المشاهد |
| DEC-FONT-02 | Amiri 400 + IBM Plex Sans Arabic 400/500 بدلاً من Noto المرشح القديم؛ لا 29LT | المالك في DEC-ART-01 ورسالة R02 | مطبق للاختبار؛ FONTS.md ولقطات loaded/fallback |
| DEC-S03-01 | أربعة توقيعات محفوظة؛ مؤشر الأسماء المختزل مسحوب | المالك، DEC-ART-01 | لم يُنفذ S03 في R02؛ صفوف العقود ليست تصميم H08 |
| DEC-UI-02 | حواف مستقيمة وفراغات معماريّة، زوايا 0/2/4، لا بطاقات SaaS | 03 v1.0 و R02 | معاينة للمراجعة، لا تقييم فني ذاتي نهائي |
| DEC-LAYER | 0/10/20/40/50/60/80/top-layer/90 | 03 v1.0 | tokens مطبقة؛ الحوار native modal، لا z-index عشوائي |
| DEC-H06، DEC-GRID، S01/S04 | التصحيحات الحاكمة باقية | الدستور v1.0 | قبولها البصري عند R04/R07/R09/R11؛ لا مشاهد R02 |
| DEC-ASSET-02 | الأصول الحالية مؤقتة؛ لا إعادة توليد عمارة أو اختلاق حقائق | المالك | لا صور عقارات مستعملة في لوحة R02؛ الحقوق والمطابقة لاحقاً |

المصادر المرجعية وبصماتها في SOURCE_REGISTER.json؛ لا تعتمد نسخة PDF/HTML تخطيطية قديمة. الألوان الفعلية من tokens.css، حتى نصوص قيم لوحة الألوان و theme metadata تقرأه.

2026-12-14 — قبول المالك R02 تأسيسياً مع إبقاء فجوات الأداء والتغطية؛ تفويض R03→R04 للمراجعة البصرية بعد الافتتاحية. اتجاه DEC-ART-01 والخطوط والفيديو الشامل المرشح حاكمة على هامش8% التخطيطي القديم؛ لا تثبيت للتكوين النهائي ولا نقل لهندسة02 إلى الافتتاحية. S03 يبقى استكشافاً لا مؤشراً مختزلاً.

2026-12-14 — DEC-H01-04 (تنفيذ للمراجعة، لا اعتماد فن): افتتاحية تغطيها الوسائط100%؛ القص8%→0 يخص الفيديو أول مرة فقط، بينما poster والنص والحجز ظاهرة. طبقة قراءة مستقلة محسوبة، Amiri من النص الحقيقي، وقص9:16 للهاتف. لم تُنفذ مشاهد أخرى. المالك أكد أن الفيلم الأصلي متوفر وسيُرسل لاحقاً؛ البديل موسوم، ولم يعتمد حق نشر نهائي أو هوية صورة A. الاسم الطباعي في الرأس مؤقت وليس إعادة اعتماد شعار.

## DEC-REFINE-03-04 — 2026-12-14

المصدر: رفض المالك R03/R04 بصورتهما السابقة، وطلب استكمالهما في12 بنداً دون R05. اتجاه «بين الضوء والظل» وAmiri/IBM والفيديو الشامل مستمران. التكوين الحالي مرشح مراجعة: صورة واضحة، حماية قراءة محلية، قائمة موسعة، تحكم بصري صغير، وحذف العناصر السفلية. لا اعتماد فني نيابة عن المالك. نقل وسم الأصول المؤقتة إلى معلومات المعاينة أسفل الافتتاحية ووصفها المتاح، بدلاً من طبقة مشغل مرئية فوق الصورة، استجابة لطلب إزالة النصوص المصاحبة للتحكم.

## DEC-R05-01 — 2026-12-14

المالك قبل R03/R04 المحدثتين عند `e694318` مع إبقاء الفيديو الحقيقي والأداء والأجهزة للقبول النهائي، وفوّض R05 فقط. H02 يتبع تصحيح 04/08 v1.0: تعريف ثرا المباشر أولاً، ثم العبارة الإبداعية بخط Amiri. H03 شبكة غير متناظرة وصورتان محليتان؛ الهاتف اسم المكان، صورة4:5، النص، ثم تفصيل3:4. لا تكرار للـHero أو H12، ولا تنفيذ H04. الرابط الاختياري يتجه إلى #place الفعلي بدلاً من قصة H12 غير المبنية. الحكم الفني للمالك.

الصقل الداخلي: إعادة قص تفصيل المظلّة من الأصل لإبعاد الأنبوب عن مركز الاهتمام، دون رتوش أو تغيير للعقار؛ واختصار منطقة شرح المعاينة مع إبقاء التصريح بالمواد المؤقتة ووجهات الحجز غير التشغيلية. تكوين H01 المعتمد محفوظ.

تفصيل فني معروض للمراجعة: مسافةH02 بعدH01 تساوي64px عند320 و80px عند390 من سلم المسافات، بدلاً من64–72الاسترشادية؛ هدفها فاصل هادئ بعد الفيلم، لا ارتفاع مفروض أو إخفاء للمحتوى. اعتماد R05 يشمل مراجعة هذا التفصيل.

## DEC-R05-RF-01 — 2026-12-14 — مقترح للمراجعة

المالك: صاحب المشروع. الحالة: **لم يعتمد الفن بعد**. التفويض صقل اتجاه «بين الضوء والظل» دون تغيير H01. استبدل العنوان الصغير والفراغ المنفصل بعنوان متدرج بسطرين ومتن بمحاذاته في H02. في H03 أصبح العنوان فوق صورة أوسع مع تفصيل أصغر مقابلها وترتيب هاتف مستقل. لا هوية أو رموز عامة جديدة. المرجع: الوثيقة04 H02/H03 v1.0 و07 §06 وطلب المالك الأحدث. الأدلة في Page الجديدة المحددة في PRIVATE_VISUALS.md؛ المعرض السابق محفوظ للمقارنة. الصور الحالية صحيحة المصدر لكنها لا تظهر محيط أريحا؛ أُعد brief لثلاث لقطات بديلة دون توليد أو نسب مرافق.

## قبول R05 — 2026-12-15

اعتمد المالك الإخراج المحدث عند6a345d57da04acb44f252290157c2a5a8c78482c كأساس لاستكمال الموقع، مع استبدال الصور المؤقتة للقبول النهائي. لا يعيد هذا القرار فتح H01/H02/H03 فنياً.

## DEC-R06-01 — 2026-12-15 — proposed for owner review

H04 uses the architectural shadow stage, an image aperture and a fixed frame edge; title and actions remain outside the clip. H05 changes to stone, typographic facts and a smaller detail. Mobile has a separate full4:5 composition without pinning. References:04H04/H05,06S02,07 and DEC-ART-01. Other-villa photos and fictional facts are explicitly authorized and visibly labelled only for this private preview. They do not describe A or update real records. Evidence is in the private R06 review Page. R05 art at6a remains accepted; R06 art awaits the owner.

## R06-REFINEMENT — 2026-12-15

DEC-R06-RF-01 مقترح فني للمراجعة: H04 يعبر من الحجر إلى الظل ويمنح الصورة سياقاً معمارياً وكتابة ونهاية كاملة،بدلاً من إطار داكن منفرد. H05 يجمع التفصيل والصورة وصفوف المواصفات. الهاتف تركيب مستقل دون pin. الصور نفسها في قبل/بعد؛لا إعادة توليد أو اختراع تفاصيل. المراجع04/06/07/14 وDEC-ART-01. لا اعتماد للفن نيابة عن المالك،ولا إعادة تصميم H01–H03.

## R07 — 2026-12-15

DEC-R07-FOLIO-01: دفتر صور على أرضية الظل، صورة3:2 في ثمانية أعمدة وعنوان Amiri وعداد في أربعة أعمدة. الهاتف صورة4:5 وعنوان بسطرين وتحكم أسفل الصورة. تكبير النص يغيّر توزيع الشبكة دون تصغير الحروف. اللوحات بأربع مقاسات والستوريبورد والتسجيلات هي دليل المراجعة؛ اعتماد R07 الفني ينتظر المالك.

DEC-H06: طُبق التصحيح الأصلي للمعاينة: next inset(0 0 0 100%)→0، previous inset(0 100% 0 0)→0،420ms بعدdecode و0 عندreduced. الصورة السابقة تبقى حتى الجاهزية والاكتمال. مطلوب حسم المالك الفني لاتجاهي الكشف والقص؛ H06 مستقل عن S03 ولا يُعد توقيعاً خامساً.


## R09 — 2026-12-16

اعتمد المالك R07 عند e9727758196d5baf4c7067d2e361ce63a73c7506، وأجّل R08 وفوّض R09 للاستفسار فقط وفق DEC-V1-STATIC-01. نُفذت الرسالة والاختيارات الأصلية والنسخ والتعافي دون API أو DB أو Backend. H01–H06 والأصول والخطوط محفوظة. لا حركة تمرير جديدة؛علامة الاختيار180ms وفورية عند تقليل الحركة.

كود التشغيل d85b6581180650490a74a8ec1435bba87b4fa5fe في codex/r09-inquiry. التفاصيل المرتبطة بهذا السجل ومراجعها ونتائجها في R09-REVIEW.md وevidence/r09. الوظائف وميزانيات الملفات Pass-lab؛ الفن ينتظر المالك، وثبات أداء البدء P1 مفتوح. حالات التقويم والـquote وDB غير منطبقة في v1. لاR10 أو دمج أو نشر.


## إكمال الرئيسية — R10 إلى R12

أذن المالك بإكمال الصفحة الرئيسية وفق البرومبتات، مع فحوص ضرورية محدودة والتوقف بعدها. هذا تفويض R10 وR11.1–4 وR12، ويتقدم على التوقفات المرحلية القديمة؛ لا يمثل اعتماداً فنياً تلقائياً لـR09 أو الرئيسية. الفرع codex/home-complete؛الأساس التقني 44e30c13dd4cde74232505c18b4e0e162a7760ba؛كود التشغيل 4ab2203e86abf615cc3b6285b50dbc73805d70ee. آخر اعتماد بصري صريح R07 عند e9727758196d5baf4c7067d2e361ce63a73c7506.

الرئيسية مكتملة للمعاينة بمواد مؤقتة، من H01 حتى H14 والتذييل؛H10 وH12 محذوفتان شرطياً لتكرار المعلومات وغياب الأدلة والقصة، دون إعادة ترقيم. لم تُبنَ صفحات المجموعة أو الفلل أو الملاك أو الدعم. لا دمج أو نشر أو استضافة/DB/محرك أو تكلفة جديدة. التوقف لمراجعة الرئيسية فقط. P1 ثبات الأداء والأجهزة/AT والمواد النهائية مفتوحة.

التفصيل والأدلة في HOME-COMPLETE-REVIEW.md وevidence/home. S03 150ms hover/420ms decode-ready/180ms state،S04 عند25% من الصورة850/420/0. H10/H12 محذوفتان شرطياً دون إعادة ترقيم. أُصلح تجاوز320/200% في سطرH04 وإطارH11؛التفاصيل في سجل الفحص المحدود. لا مراجعة أداء موسعة جديدة.


## R12 FINAL — 2026-12-16

DEC-R12-FINAL: مكتب مراسلات أخف،فهرس نشط وعدّاد وصورة حقيقية التبديل،تكوينH09 متدرج،H11أقوى طباعياً وتجارياً،وخاتمة متصلة بالتذييل. الأصول نفسها في قبل/بعد؛H01–H06 دون تعديل.

Base b8984b3598d230b70dfa91b65b51115abddc2d64؛runtime 43be051595f9f946a7ebfdcad3f491b78aca6918؛codex/r12-final-refinement. لا انتقال أو دمج أو نشر.


## R19 manager decisions — 2026-12-18
DEC-R19-02: H10 proof omitted conditionally (no approved proof); DEC-R19-03: H12 story omitted conditionally (not provided). Preserve original specifications, reconsider R21. R19 does not redesign accepted scenes; shared chrome preserves the home opening variant and editorial footer. P05/P06 remain marked drafts.


## R20 — 2026-12-20 — Qualified LAB Preview delivered for review (not owner-approved)
- Candidate d6515646de52d39f9aaac61a7e170be38dcedbc9; branch codex/r20-mobile-qualification; Draft PR37; source fdfa830a5ecfecdd184a0e121d9f07b5d2f8f721. Run [50555472888 attempt 2](https://github.com/mohammedalqam/thara-website/actions/runs/50555472888/attempts/2) SUCCESS; job 155997736186, encrypted artifact 17337453909. Same runtime as attempt 1: no changes between attempts.
- 377/377 geometry/RTL/status strict checks; 104 normal phone profiles with no small text/touch warning; 52 skip first-tab checks, 180 menu cycles, 18/18 groups, 13/13 journeys, 210/210 previous E2E, 8/8 fallback, 4/4 unit, 144/144 lab performance samples and 16/16 static HTTP. Build/typecheck/lint 0 errors (2 inherited warnings), static export PASS. 581 anchors, 0 missing; 256/256 media exact hashes. LCP max 1716ms, CLS max .04498, long-task max 116ms in lab. Prior candidate failures and transient attempt 1 CDP error retained.
- R20-DELIVERY, R20-ACCEPTANCE-MATRIX (M01–12/B18/19), R20-DEFECT-LOG, R20-PAGE-AUDIT, R20-HANDOFF-TO-R21. 91 paired viewports at 320/360/390/430/768/1440/1920, full 320/390, motion/reduced/raw logs; local private export from identical runtime attempt 1. Physical iOS/Android, VoiceOver/TalkBack, system keyboard/pinch/address bar NOT RUN; field metrics and final content remain open. M06/B19 N/A under DEC-V1-STATIC-01. R19 accepted under DEC-R19-CLOSE-01, not self-approved R20.
- STOP for manager review. No R21/R22, merge, DNS/public deploy, costs/new service or original branch modifications.

DEC-R19-CLOSE-01 manager: R19 integrated Qualified Preview administratively accepted, independent interaction to R20. R20 engineering only: preserve R19 link/state contract, responsive type/hit tokens, H05 relative grid, nonstreamed header, no-JS wrapping. No new aesthetic/owner decision and no R21 authority.
