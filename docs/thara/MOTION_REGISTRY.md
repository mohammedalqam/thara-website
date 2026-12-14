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
