# HANDOFF_CONTEXT.md | THARA

R07 — 2026-12-15. اعتمد المالك R06-REFINEMENT عند c8c78a8c9e8229086977e3de950055a42380f86a وفوّض R07.base وR07.A فقط. نُفذت المرحلة واختُبرت وتنتظر مراجعته الفنية. لا مرحلة تالية مفوضة.

- الفرع codex/r07-gallery؛ كود التشغيل4c7521f12b2bc81dc193b4aa4c27cdbad2fa1e29؛ PR25 مسودة مقابل codex/r06-refinement. SHA سجلات التسليم في الإيصال وPR. بقي main عند7b690b8 دون دمج أو نشر.
- DEC-V1-STATIC-01 مستمر: تسويق ثابت وWhatsApp للفلل الأربع. لاengine أوDB أوadmin أوpayment أو استضافة إلزامية. المحرك القديم وقاعدته محفوظان؛ لا تستأنف برومبتbackend قديم تلقائياً.
- H01–H05 والأصول السابقة والخطوط والألوان محفوظة ببصماتها. H06 شبكة8/4 وإطار3:2؛ الهاتف4:5 وتحكم أسفل الصورة. خمس صور مؤقتة وعداد مطابق و44px ومصغرات96×72. لاautoplay أوpin أوhijack.
- كشفnext يقص اليسار100%→0 وprevious يقص اليمين100%→0،420ms بعدdecode و0 عندreduced/paused. آخر نية تفوز وتبقى الصورة القديمة حتى الجاهزية. الحوار240/180 معFocus وBack. تُحفظ معرفات الاختيار للوثيقة فقط؛ لا تخزين زائر.
- يستخدم محضّر الصور picture مخفياً متصلاً بالوثيقة ويمسح المصادر ويزيله على كل المسارات. عولج احتفاظChromium بصورoff-DOM عبرMQL، معnative controls وheap وانحدارCDP. أبقت متابعة300 اختيار/30 حوار بعدwarmup عدد628 عنصراً و445 مستمعاً؛ بعد المغادرة4/0. أُصلح احتفاظ مقابض أداة القياس أيضاً، وكل النتائج محفوظة.
-98e2e و4unit و18 حالة محركات و22هندسة و8حجبخطوط و5تصدير ثابت نجحت مختبرياً. كل12LHR محفوظة، وست عيناتR07 درجتها100/maxTBT70ms. ملاحظاتCPU4 والأجهزة وAT وfieldCWV مفتوحة. سبب16.6s التاريخي غير محسوم؛ لا تنسبه إلى عيبR07 الجديد. pinch الآلي لم يظهر فيheadless حتى على الصفحة الضابطة؛ تغييرvisualViewport إلى2 يعمل، ولا ادعاء لاختبار أجهزة فعلية.
- الصور الأصلية الحالية مختلطة ومأذونة للمعاينة،30 مشتقاً جديداً و21 سابقاً في الحزمة الخاصة. سجل الفلل الحقيقي بقيnull وapprovedSlugnull. لا URL لصفحةA مختلق؛ ربطها ينتظر مرحلتها. صورA وحقوقها وترتيبها والفيديو والحقائق النهائية مطلوبة في بوابتها.
- المعاينة المصادقة/opening?review=r07 والصفحة الخاصة «ثرا R07 معرض الصور» تضمان PNG وMP4 وstoryboard وحزم الأدلة والسجلات. الروابط وSHA التسليم في الإيصال الخاص؛ لا URL خاص جديد فيGit. Cloud مرتبط بعمر البيئة.
- R07-REVIEW.md وR07-FILES.md وevidence/r07 تشرح النطاق والقيم والاختبارات والقيود والتراجع. البديل فوري عند غيابWAAPI وشبكةHTML عند فشلJS. يمكن إعادة المعاينة إلىc8 دونmain أوDB. القرار التالي للمالك: قبولR07 أو طلب صقلها فقط.

## Developer 02 — current branch override (2026-12-16)

On the independent branch `codex/developer-02-r13-r17-qualification` only: R13–R17 internal-page refinement is authorized by the latest owner instruction. PR34 is draft against PR31. Current progress is SOURCE ONLY, not qualified. The preceding R07 status is historical. See `DEVELOPER-02-QUALIFICATION.md` for the current source changes, runtime blockers and next action. Next: authenticate development runtime, prepare authorized private media, and qualify R13–R17 on actual browser viewports before any acceptance. No R18/R19, homepage integration, main merge or public release.


## 2026-12-20 — R19 final delivery (technical qualification accepted; final administrative/visual review pending) — current integration branch override
Run 50541390946 SUCCESS on runtime `e2297630863dc1b3d23a4926986b9bf3cda0061c` ([Actions](https://github.com/mohammedalqam/thara-website/actions/runs/50541390946), job 155949810512). 210/210 Chromium E2E (7 R19), 4/4 unit, 8/8 dedicated Chromium/WebKit checks (4 each, 20 repeated traversals per engine), build/typecheck/lint (0 errors, 2 inherited warnings), static export; 16/16 HTTP (12×200, 4×404), 48 route/viewport cases with zero overflow. Final export independently audited: 581 anchors, 518 route/fragment, 24 media, 39 WhatsApp destinations not contacted, zero missing. 13/13 PR35 WebP derivatives byte/hash identical; 40 comparison composition records, 56 original comparison captures, 96 unified screenshots, three named navigation WebM recordings. Manager explicitly accepted technical qualification and independently checked documentation-only checkpoint 9e06f85c0a4aa85bf8772f272a01a58b74934613; visual/administrative acceptance remains requested.
R19-HANDOFF-TO-R20.md is ready; only administrative/visual review allowed. No main merge, public deployment, DNS/hosting changes, production content approval, additional service/cost, R20 or R21 execution. Draft PR36 remains review-only.
