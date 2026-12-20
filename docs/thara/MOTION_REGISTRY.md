# MOTION_REGISTRY.md | THARA

06 §03 + تصحيحات v1.0 حاكمة؛ الأوقات في tokens.css، مع إلغاء فوري عند reduced motion. لا GSAP أو scroll engine في R02.

| S/H ID | العنصر/trigger | القيم الفعلية في R02 | mobile/reduced | الدليل/الملف | الحالة |
|---|---|---|---|---|---|
| UI-01 | زر hover/focus/press | لون/سهم 180ms، ضغط 1px/100ms؛ focus لا يتأخر | لمس فعل صريح؛ 0ms وإزاحة 0 reduced | globals.css، تسجيلات R02 | منفذ؛ للمراجعة |
| UI-02 | فتح menu/dialog | تحريك 12px/240ms، نص بلا fade | نفس الوظيفة؛ instant reduced | Dialog، اختبارات trap/Escape/restore | منفذ؛ للمراجعة |
| UI-03 | إغلاق menu/dialog | إغلاق native فوري لاستعادة focus؛ ليس تسلسل انتظار | فوري | الحوار وسجل keyboard | بديل إغلاق فوري؛ صقل exit في R03 إن اعتمد، بلا تأخير التركيز |
| UI-04 | accordion | الحالة فورية، علامة 180ms | 0 reduced | accordion.tsx | منفذ |
| S01 | عتبة الضوء | لم ينفذ | 850 واسع/420 أقل 900/0 reduced تبقى للمشهد | 06/D ستور؛ R04 | مؤجل، غير مفوض |
| S02 | الظل يفتح المكان | لم ينفذ | pin فقط≥1200×700 وبشروط الأهلية؛ هاتف ثابت | 06؛ R03/R06 | مؤجل |
| S03 | فهرس استكشاف الصور | لم ينفذ، لا مؤشر أسماء بديل | اختيار صريح، بديل هاتف واضح | DEC-ART-01؛ R03/R10 | مؤجل |
| S04 | آخر الضوء | لم ينفذ | 850/420/0 عند بوابته | 06؛ R11.4 | مؤجل |
| H06 | المعرض | لم ينفذ | DEC-H06 موحد، latest-intent، reduced0 | R07 | مؤجل |

لا تسجيل تمرير H01–H14 أو p95 frame للتوقيعات لأنها خارج R02. تسجيلات المكونات آلية على Chromium، لا تصوير جهاز فعلي ولا إثبات 60fps.

## تحديث R03 — 2026-12-14

R03: نُفّذ مختبر S01/S04 بقص8% و850/420/0، وS02 بCore timeline موقوفة وCSSsticky طبيعي وقص58/28/0، وS03 بطبقتين وpending/committed و20اختياراً مع صفوف هاتف. كل المورد محلي داخل MotionScope، والسياسة تتعامل مع reduced/paused/hidden/modal/BFCache. لا تنفيذ لمشاهد H04/H08/H14 النهائية.

## H01 / R04 — 2026-12-14

S01 صار موصولاً بفيديو H01 وحده: أول إطار صالح، inset(0 0 0 8%)→0،850ms≥900/420ms<900/0reduced؛ النص والأزرار ثابتة. لا إعادة كشف بعد مغادرة المشهد/رفض autoplay/عودة. auto عند≥50%، pause<25% أو hidden/modal/pagehide/manual؛ SaveData/2G/reduced: poster، play صريح اختياري. لا GSAP في هذا المسار ولا RAF دائم؛ التنظيف يشمل media source وvideo-frame callback وidle وscope. S02/S03/S04 تبقى مختبرات R03، وليست مشاهد نهائية. الدليل R04-REVIEW واختبارات opening.spec.ts والأدلة العددية/private recordings.

## نسخة الصقل R03/R04 — 2026-12-14

S01: الفيديو فقط8%→0 وscale1.025→1،850/420/0؛ النص والفعل فوريان. S02: native WAAPI paused timeline وCSS sticky،58/28/0 مع scale1.06/1.035/1،دون GSAP؛ حجز الهندسة لا ينهار عند pause. S03: صورتان وتحضير decode/AbortSignal/latest intent/commit/release،420ms،وصفوف مستقلة للهاتف؛ لا مؤشر أسماء بديل. S04: حافة سفلية8% عند25% رؤية،850/420/0. كل المكونات تحترم reduced/hidden/modal/persisted lifecycle، وتُنظف عند التنقل. صور المختبر مؤقتة وغير منسوبة، وليست مشاهد رئيسية منفذة. القبول الفني للمراجع، والدليل في تقرير الصقل والأدلة الخاصة.

## R05 / H02–H03 — 2026-12-14

| المشهد | Trigger والقيم | الهاتف / Reduced | المورد والحد |
|---|---|---|---|
| H02 | وصول30% ورؤية الخط؛ scaleX0→1 من اليمين420ms enter |420ms أو ثابت؛ Reduced0 | WAAPI/IO مرة، لا إعادة عند الصعود؛ العنوان والمتن ثابتان |
| H03 | رؤية20% من التفصيل بعد decode؛ Y18→0px/420ms |Y8→0/420؛ Reduced0 | الصورة الواسعة والنص ثابتان؛ إلغاء عند الخروج/تغير السياسة/التنقل |

التمرير السريع لا يخفي المحتوى، وSSR/no-JS يعرضان النهاية. التوقيعات S01–S04 محفوظة؛ لا S02 إنتاجي في H04 أو أي R06. التسجيلات الحالية للتمرير والعودة وreduced؛ النتائج الفعلية في R05-REVIEW.

## R05-REFINEMENT — 2026-12-14

H02: خط عند30%، مدة420ms. H03: التفصيل عند20% بعد decode، إزاحة18px للكمبيوتر و8px للهاتف لمدة420ms مرة واحدة. الجديد: عمق الصورة الواسعة ±12px عبر native ScrollTimeline داخل إطار ثابت، بعرض1100 أو أكثر ومؤشر دقيق، مع شروط الخط والتكبير والدعم والسياسة والرؤية. لا opacity أو مستمع تمرير JS أو RAF تطبيقي. الهاتف وreduced/unsupported/no-JS ثابتة؛ إلغاء عند الحوار أو الإيقاف أو الإخفاء أو الخروج أو التنقل.

الدليل: خمس حالات جديدة، وثلاثة محركات، وتسجيلات عادية ومخفضة. p95 الكمبيوتر نحو16.7ms دون مهام طويلة في عينة العمق؛ الهاتف المعزول16.8ms مع مهمتين55/131ms. لا ضمان60fps. S01–S04 ومختبراتها دون تغيير؛ لا R06. الفن ينتظر المالك.

## R06-A / S02 — 2026-12-15

Actual H04: left clip58/28/0% and scale1.06/1.035/1 atp0/.45/1; start below header+16px;75vh added range capped by90vh. Native sticky with reserved ::after only for eligible≥1200×700, fine pointer, zoom1, font≤20px, supported APIs, pre-arrival assets and motion permission. Language/actions remain outside the mask. Two paused WAAPI effects share one clock; native scroll coalesces RAF near the stage, with no permanent loop. Phone is full4:5; eligible tablet420ms once; reduced/no-JS/failure stay static. Resize/reduced remove the range while preserving the visible frame; pause preserves geometry; actual BFCache restoresp=.45. Tests,4MP4 and5s traces are preserved. Final p95≈16.7–16.8ms; one77ms task is retained as a monitor item. Outside stage+600px:0RAF/0effects. S01 art is preserved, S03/S04 studies remain intact; H06 is not built.

## R06-REFINEMENT — 2026-12-15

S02 قيمه وهندسته الأصلية محفوظة:58/28/0% و1.06/1.035/1،75vh/startheader+16،والأهلية≥1200×700. المستوى الحجري/الظل خلف الإطار يتحرك مع الصفحة الأصلية؛لا محرك أوRAF أوeffect جديد. مستمع التمرير لا يركب على الهاتف/reduced أو خارج هامش المشهد. الهاتف4:5 كامل،والـfallback يبقى ساكناً ومقروءاً. S01/S03/S04 دون تغيير؛H06 غير مبنية. كلtraces والمهام الطويلة وp95 في التقرير،ولا ضمان60fps أو اختبار جهاز فعلي.

## R07 / H06 — 2026-12-15

اختيار مقصود فقط: next inset(0 0 0 100%)→0، previous inset(0 100% 0 0)→0؛420ms enter بعدdecode وscale1/opacity1. الصورة القديمة تحت الجديدة حتى الاكتمال، وآخر نية تفوز بلاqueue. reduced/paused/unsupported يبدل فوراً. لا autoplay أو pin أو wheel hijack.

الحوار240/180 معFocus وBack؛ swipe40px ونسبة1.5 معpan-y pinch-zoom وأزرار بديلة. مرجع المؤشر النهائي يرى الصورة كاملة، ويقيس نقطة الزر مرة واحدة قبل التسجيل؛ جميع traces والمهام وp95 في R07-REVIEW. الحالات التشخيصية السابقة محفوظة. الحركة وRAF يتوقفان بعد الانتهاء؛ لا ضمان60fps. S01–S04 محفوظة، وH06 ليس S03 أو توقيعاً خامساً.


## R09 — 2026-12-16

اعتمد المالك R07 عند e9727758196d5baf4c7067d2e361ce63a73c7506، وأجّل R08 وفوّض R09 للاستفسار فقط وفق DEC-V1-STATIC-01. نُفذت الرسالة والاختيارات الأصلية والنسخ والتعافي دون API أو DB أو Backend. H01–H06 والأصول والخطوط محفوظة. لا حركة تمرير جديدة؛علامة الاختيار180ms وفورية عند تقليل الحركة.

كود التشغيل d85b6581180650490a74a8ec1435bba87b4fa5fe في codex/r09-inquiry. التفاصيل المرتبطة بهذا السجل ومراجعها ونتائجها في R09-REVIEW.md وevidence/r09. الوظائف وميزانيات الملفات Pass-lab؛ الفن ينتظر المالك، وثبات أداء البدء P1 مفتوح. حالات التقويم والـquote وDB غير منطبقة في v1. لاR10 أو دمج أو نشر.


## إكمال الرئيسية — R10 إلى R12

أذن المالك بإكمال الصفحة الرئيسية وفق البرومبتات، مع فحوص ضرورية محدودة والتوقف بعدها. هذا تفويض R10 وR11.1–4 وR12، ويتقدم على التوقفات المرحلية القديمة؛ لا يمثل اعتماداً فنياً تلقائياً لـR09 أو الرئيسية. الفرع codex/home-complete؛الأساس التقني 44e30c13dd4cde74232505c18b4e0e162a7760ba؛كود التشغيل 4ab2203e86abf615cc3b6285b50dbc73805d70ee. آخر اعتماد بصري صريح R07 عند e9727758196d5baf4c7067d2e361ce63a73c7506.

الرئيسية مكتملة للمعاينة بمواد مؤقتة، من H01 حتى H14 والتذييل؛H10 وH12 محذوفتان شرطياً لتكرار المعلومات وغياب الأدلة والقصة، دون إعادة ترقيم. لم تُبنَ صفحات المجموعة أو الفلل أو الملاك أو الدعم. لا دمج أو نشر أو استضافة/DB/محرك أو تكلفة جديدة. التوقف لمراجعة الرئيسية فقط. P1 ثبات الأداء والأجهزة/AT والمواد النهائية مفتوحة.

التفصيل والأدلة في HOME-COMPLETE-REVIEW.md وevidence/home. S03 150ms hover/420ms decode-ready/180ms state،S04 عند25% من الصورة850/420/0. H10/H12 محذوفتان شرطياً دون إعادة ترقيم. أُصلح تجاوز320/200% في سطرH04 وإطارH11؛التفاصيل في سجل الفحص المحدود. لا مراجعة أداء موسعة جديدة.


## R12 FINAL — 2026-12-16

S01/S02 محفوظان مصدراً وشوهدا فعلياً850ms وp.450. S03قناع420ms بعدdecode مع تزامن الاسم/العداد؛S04بعدجاهزيةlazyعند25% و8%→0،850/420/0. H09/H11إزاحات16/12pxمرة؛لاpinجديد. التسجيلاتD/Mعادية/مخفضة؛لاضمانFPS.

Base b8984b3598d230b70dfa91b65b51115abddc2d64؛runtime 43be051595f9f946a7ebfdcad3f491b78aca6918؛codex/r12-final-refinement. لا انتقال أو دمج أو نشر.


## R19 — DEC-R19-01
N01 only for verified asset identity/compatible crop; optional enhancement remains globally disabled. Same source filenames in B/C/D are not approved identity or derivative equivalence. R21 visual gate explicit; no alternative movement counts as N01. Keep S01–S04, H06 and internal movements; regression PASS 50541390946. R19-N01-CONTRACT.md.


## 2026-12-20 — R19 final delivery (technical qualification accepted; final administrative/visual review pending)
Existing motion regression and reduced-motion checks pass on e2297630863dc1b3d23a4926986b9bf3cda0061c; three private normal desktop/mobile and reduced/image-failure videos. N01 native navigation only; no claim shared-element animation implemented. R21 visual condition remains open. Physical device/frame timing not inferred.


## R20 — 2026-12-20 — Qualified LAB Preview delivered for review (not owner-approved)
- Candidate d6515646de52d39f9aaac61a7e170be38dcedbc9; branch codex/r20-mobile-qualification; Draft PR37; source fdfa830a5ecfecdd184a0e121d9f07b5d2f8f721. Run [50555472888 attempt 2](https://github.com/mohammedalqam/thara-website/actions/runs/50555472888/attempts/2) SUCCESS; job 155997736186, encrypted artifact 17337453909. Same runtime as attempt 1: no changes between attempts.
- 377/377 geometry/RTL/status strict checks; 104 normal phone profiles with no small text/touch warning; 52 skip first-tab checks, 180 menu cycles, 18/18 groups, 13/13 journeys, 210/210 previous E2E, 8/8 fallback, 4/4 unit, 144/144 lab performance samples and 16/16 static HTTP. Build/typecheck/lint 0 errors (2 inherited warnings), static export PASS. 581 anchors, 0 missing; 256/256 media exact hashes. LCP max 1716ms, CLS max .04498, long-task max 116ms in lab. Prior candidate failures and transient attempt 1 CDP error retained.
- R20-DELIVERY, R20-ACCEPTANCE-MATRIX (M01–12/B18/19), R20-DEFECT-LOG, R20-PAGE-AUDIT, R20-HANDOFF-TO-R21. 91 paired viewports at 320/360/390/430/768/1440/1920, full 320/390, motion/reduced/raw logs; local private export from identical runtime attempt 1. Physical iOS/Android, VoiceOver/TalkBack, system keyboard/pinch/address bar NOT RUN; field metrics and final content remain open. M06/B19 N/A under DEC-V1-STATIC-01. R19 accepted under DEC-R19-CLOSE-01, not self-approved R20.
- STOP for manager review. No R21/R22, merge, DNS/public deploy, costs/new service or original branch modifications.

S/H specs unchanged; normal/reduced journeys and existing gallery/video manual intent state confirmed 210/210 plus 13 new journeys. Native visual-matching N01 not fulfilled; DEC-R19-01 retained. H10/H12 conditional omissions preserved. Physical FPS and real-device motion not claimed.
