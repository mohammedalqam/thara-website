# TECHNICAL_DECISIONS.md | THARA

| ADR | القرار والبدائل | التفويض | المخاطر/الحماية/التراجع |
|---|---|---|---|
| TECH-01 | Next.js App Router + TypeScript، تطبيق منفصل apps/web؛ البديل HTML فقط لا يلبي تشغيل الحجز لاحقاً | المالك، قبول المسار ثم R02 | إطار ثابت في lock؛ root Pages محفوظ. إغلاق PR وإيقاف المعاينة يعيدان الوضع السابق دون مساس main |
| TECH-PREVIEW-02 | Cloud HTTP قائم ومصادق، port3000، لا حساب/خدمة/تكلفة جديدة | المالك، TECH/R02 | مؤقت مرتبط بعمر Cloud؛ لا تحويله لاستضافة عامة، ولا نشر Vercel |
| TECH-ENGINE-02 | حفظ المحرك وقاعدته، contracts فقط دون adapter أو اتصال | المالك، R00 ثم R02 | سد فجوات idempotency/quotes/pricing/identity قبل R08؛ لا بيانات تشغيل هنا |
| TECH-DEP-02 | ws 8.22.0→8.23.2 في legacy lock فقط | مراجعة تبعيات R02 | عولج GHSA-37g9-w4hg-h9qr؛ 11 اختباراً قديماً و build/check ناجحة؛ ملفات الموقع دون تغيير |
| TECH-LINT-02 | ESLint10 مع إضافات Next/TypeScript/Hooks ذات peers متوافقة | تفصيل تنفيذي R02 | تجنب eslint-config-next الذي يجلب plugins مقيدة بـ 9؛ lint/typecheck/axe فعلية؛ لا peer override أو --force |
| TECH-FONT-02 | WOFF2 محلي، subset مرخص قابل لإعادة الإنتاج؛ الاسم المحجوز Plex محمي بإعادة تسمية النسخة المعدلة | الخطوط من المالك، التفصيل الترخيصي R02 | لا تغيير رسوم/وزن؛ حقوق ومصدر وتغطية وقياسات في FONTS.md |
| TECH-SEC-02 | noindex/robots + Cloud auth، CSP محلي ومنع form-action/خدمات خارجية | R02 | noindex ليس حماية؛ CSP inline للـ Next preview فقط ويعاد تدقيق الإنتاج R23 |

Node24.22.3/npm11.19.1، Next16.5.1/React19.3.1/TS5.9.3 مثبتة. قاعدة البيانات والاستضافة النهائية وإعدادات main لم تتغير. لم تُعتمد فرضية Vercel أو غيابه عالمياً من البحث المحدود.

2026-12-14 / ADR-MOTION-03: جرب ScrollTrigger ثم استبعده بعد نموالمستمعات وحلقةRAF؛ GSAPCore مؤجل وCSSsticky طبيعي، بلا قراءاتlayout كلإطار. لاكتابةحجز أوتعديلTECHالاستضافة؛ الاختيار ضمنشرط التوافق والأداء في06. الدليلR03-REVIEW.

2026-12-14 / ADR-H01-04: فيديو HTML أصلي دون SDK، ولا src قبل اكتمال الموارد الحرجة؛ native IO بهامشي50/25، سياسة مشتركة hidden/modal/BFCache/reduced، نية المستخدم محفوظة. ملفات المونتاج مشتقات خاصة ignored، وNext config يرفض التطبيق دون THARA_PREVIEW_ONLY=1. الاستثناء unsafe-eval وws في development فقط لعمل React/HMR؛ لا يضاف إلى CSP الإنتاج. لا مشروع استضافة أو تكلفة أو ربط backend جديد. التراجع poster أو تشغيل worktree السابق.

2026-12-14 / ADR-H01-PREF: seen وuserPaused تفضيلان وظيفيان في sessionStorage لهذا التبويب، مع fallback ذاكرة؛ لا هوية أو تتبع أو نقل خارجي. الغرض احترام الإيقاف وعدم إعادة S01 بعد client remount/reload. لا يكتبان أي حالة حجز. الحالة ليست in-memory فقط كما في المسودة الأولى.

## ADR-REFINE-03-04 — 2026-12-14

- Native WAAPI بدل GSAP Core في S02؛ أزيلت dependency دون بديل خارجي. نفس مواضع0/.45/1، ولا ticker أو قراءات layout في كل إطار.
- `pinLayout` مستقل عن حالة الإيقاف، لحفظ هندسة التمرير عند الحوار/التوقف. السلوك الوظيفي وموارد المشهد محلية وقابلة للإلغاء.
- S03 له عقد تحضير صور decode ثم commit، وAbortSignal وrelease؛ لا تحديث للصورة أو الاسم قبل الجاهزية، ولا تحريك خارج المشهد.
- تفضيل تشغيل H01 صار على مستوى الزيارة في الذاكرة، لا sessionStorage عبر reload. هذا تنفيذ لطلب التشغيل الافتراضي الجديد، مع احترام الإيقاف ضمن الزيارة.
- الموارد في `hero-media.ts`؛ media variants مستقلة، poster مطابق، والنص البديل قابل للاستبدال. لا خدمة أو hosting جديد. WebKit dependencies خاصة بمجلد العمل، لا تغيير نظام أو مستودع بيانات.

## ADR-R05-01 — 2026-12-14

H02/H03 مكوّنان من الخادم، مع محتوى ومصادر مستقلة في home-ar.ts، وpicture/srcset محسّنة مسبقاً، وأبعاد محجوزة وlazy/low. لا اعتماد برمجي أو خط أو خدمة جديدة. StoryMotion تعزيز WAAPI/IO محلي؛ المحتوى والحالات النهائية في SSR. الخط420ms عند30% مع رؤية الخط؛ التفصيل18px واسع و8px ضيق عند20% بعد decode. تقليل الحركة أو الإيقاف أو الخروج أو التنقل يعيد الحالة الكاملة وينظف الموارد. لا opacity أو parallax أو pin أو RAF مستمر.

**ADR-R05-HISTORY:** أعاد الاختبار URL #place بعد الرجوع من SPA دون إعادة DOM، لأن رابط fragment الأصلي أنشأ history.state خالياً. استُخدمت NextLink لروابط المسار الداخلية مع prefetch=false؛ تظل<a href> حقيقية في SSR وتعمل بلا JS بتمرير أصلي. لا تغيير بصري لـH01 أو ربط حجز. الرأس يصبح absolute في no-JS كيلا يغطي النص الكلسي. صُحح اختبار R03 بانتظار تغير السياسة الأصلية بدلاً من فحص GSAP spacer غير الموجود.

## ADR-R05-RF-01 — 2026-12-14 — تنفيذ للمعاينة؛ اعتماد الفن معلق

عمق صورة H03 اختياري ±12px باستخدام CSS ScrollTimeline الأصلية، بدلاً من حلقة تمرير JS أو SDK أو تحريك النص. التفعيل مشروط بعرض1100 أو أكثر ومؤشر دقيق وخط≤20px وتكبير1 ودعم API ورؤية الإطار وإذن الحركة. الهاتف وreduced/no-JS/unsupported ثابتة. طلب المالك الأحدث يجيز عمقاً هادئاً ثنائي الأبعاد؛ يعدل هذا الخيار الساكن السابق للمشهد ولا يلزم بقية المشاهد.

المخاطر: تفاوت دعم المتصفحات وأداء البدء المفتوح. اختبرت الحدود والتعطيل والتنظيف محلياً؛ لا ضمان أجهزة فعلية. التراجع: إزالة animation/ScrollTimeline مع الحفاظ على SSR والهندسة. لا اعتماد برمجي جديد أو API أو ربط حجز أو تعديل DB. سبب تفاوت البدء غير مثبت، فلا ينسب إلى CSS دون دليل.

## ADR-PERF-01 — 2026-12-15

بوابة مختبر الأساسPass دون تعديل كود أو جودة. التنافس على المعالج عامل مثبت باختبار مقابل/recovery؛سبب outlier16.6s التاريخي غير محسوم لغياب raw trace المقابل. جميع العينات محفوظة. PERFORMANCE-GATE-REVIEW.md يوضح حدود القرار. يتفعل تفويض R06 المشروط، ولا R07 أو نشر.

## ADR-R06-01 / ADR-R06-FONT-01 — 2026-12-15

S02 has one progress clock driving two paused WAAPI effects: wrapper clip and image scale. Native CSS sticky reserves75vh through ::after. Eligibility is bounded; pause preserves geometry and leaving the stage plus600px preparation margin releases effects and RAF. Native BFCache, resize, Tab, direct anchors, reduced motion, API failure and image failure were tested. Rollback:motionEnabled=false preserves complete SSR. No SDK, backend, database or hosting change.

HeroVideo now waits for CSS, actual first-screen fonts and poster readiness instead of window.load/document.fonts.ready. A held below-fold500 font reproduced the old blockage; before/after probes and a regression test prove the fix. H01 design, S01 and media quality are preserved. Scope clears its Set after actual cancel to avoid stale counts while cancel events are queued; native getAnimations() is independently asserted. Visual rollback need not remove this startup fix. Risks remain physical devices, final media and field performance.


## ADR-V1-STATIC-01 — قرار مالك معتمد

DEC-V1-STATIC-01 يحكم الإصدار الأول: static export قابل للاستضافة على خادم ملفات،لا API أو DB أو admin أو payment أو realtime availability. Next.js للعرض والبناء فقط؛Vercel خيار لاحق غير إلزامي. رقم واتساب من main/index.html؛لا إرسال تلقائي. المحرك وقاعدته محفوظان خارج نطاق الإصدار. الصقل الفني R06 فقط،ولا R07 أو نشر.

## R06-REFINEMENT — 2026-12-15

ADR-R06-RF-PHONE: أظهر الفحص قراءة هندسة S02 عند كل scroll حتى في الحالات غير المؤهلة. صار المستمع مملوكاً للنطاق،ومربوطاً فقط عند pinLayout وقرب المرحلة وعدم فشل الأصل،ويزال عند الخروج أو تغير الأهلية أوdispose. اختبار مرئي السلوك يقيس1قراءة قبل/0بعد،مع بقاء المعايير والعكس والresize كما هي. هذا إصلاح محدد،ولا يثبت سبب كل longtask. التصدير الساكن وروبوتاته اختبرا فعلياً؛لا API أو اختيار استضافة أو نشر.

## ADR-R07-01 — 2026-12-15

اختيار الصورة له current واحد، وintent وtoken مستقلان مع إلغاء الطلب السابق. يفصل controller المشترك السلوك عن تخطيط H06 وأي صفحة فيلا مستقبلية. لا مكتبة جديدة. WAAPI اختياري مع تبديل مباشر عند غيابه، وحوار native بتركيز صحيح، وصور موسعة عند الطلب. ذاكرة الزيارة تحفظ معرف الصورة فقط ولا تستخدم تخزين الزائر.

اختبار متصفح مستقل وheap أثبتا احتفاظ Chromium بكائنات Image منفصلة عبر MediaQueryMatcher. يستخدم المحضّر الآن picture مخفياً متصلاً بالوثيقة، بمصادر مطابقة للصورة المرئية، ويمسح مصادره ويزيله عند النجاح والخطأ والإلغاء. المتابعة300 اختيار و30 حوار بعدwarmup أبقت DOM والمستمعات ثابتة. احتفاظ مقابض الاختبار بالحوارات صُحح في أداة القياس أيضاً؛ كل النتائج السابقة محفوظة.

لم تتغير الاعتمادات أو الاستضافة أو المحرك أو القاعدة. نجح التصدير الثابت في خمس حالات على خادم ملفات. التراجع يعطّل الأثر الاختياري أو يعيد المعاينة إلى c8 دون main أو بيانات. ما زالت DEC-V1-STATIC-01 حاكمة.


## R09 — 2026-12-16

اعتمد المالك R07 عند e9727758196d5baf4c7067d2e361ce63a73c7506، وأجّل R08 وفوّض R09 للاستفسار فقط وفق DEC-V1-STATIC-01. نُفذت الرسالة والاختيارات الأصلية والنسخ والتعافي دون API أو DB أو Backend. H01–H06 والأصول والخطوط محفوظة. لا حركة تمرير جديدة؛علامة الاختيار180ms وفورية عند تقليل الحركة.

كود التشغيل d85b6581180650490a74a8ec1435bba87b4fa5fe في codex/r09-inquiry. التفاصيل المرتبطة بهذا السجل ومراجعها ونتائجها في R09-REVIEW.md وevidence/r09. الوظائف وميزانيات الملفات Pass-lab؛ الفن ينتظر المالك، وثبات أداء البدء P1 مفتوح. حالات التقويم والـquote وDB غير منطبقة في v1. لاR10 أو دمج أو نشر.


## إكمال الرئيسية — R10 إلى R12

أذن المالك بإكمال الصفحة الرئيسية وفق البرومبتات، مع فحوص ضرورية محدودة والتوقف بعدها. هذا تفويض R10 وR11.1–4 وR12، ويتقدم على التوقفات المرحلية القديمة؛ لا يمثل اعتماداً فنياً تلقائياً لـR09 أو الرئيسية. الفرع codex/home-complete؛الأساس التقني 44e30c13dd4cde74232505c18b4e0e162a7760ba؛كود التشغيل 4ab2203e86abf615cc3b6285b50dbc73805d70ee. آخر اعتماد بصري صريح R07 عند e9727758196d5baf4c7067d2e361ce63a73c7506.

الرئيسية مكتملة للمعاينة بمواد مؤقتة، من H01 حتى H14 والتذييل؛H10 وH12 محذوفتان شرطياً لتكرار المعلومات وغياب الأدلة والقصة، دون إعادة ترقيم. لم تُبنَ صفحات المجموعة أو الفلل أو الملاك أو الدعم. لا دمج أو نشر أو استضافة/DB/محرك أو تكلفة جديدة. التوقف لمراجعة الرئيسية فقط. P1 ثبات الأداء والأجهزة/AT والمواد النهائية مفتوحة.

التفصيل والأدلة في HOME-COMPLETE-REVIEW.md وevidence/home. S03 150ms hover/420ms decode-ready/180ms state،S04 عند25% من الصورة850/420/0. H10/H12 محذوفتان شرطياً دون إعادة ترقيم. أُصلح تجاوز320/200% في سطرH04 وإطارH11؛التفاصيل في سجل الفحص المحدود. لا مراجعة أداء موسعة جديدة.


## R12 FINAL — 2026-12-16

ADR-R12-LAST-IMAGE: ربطS04 بعدload/decode لصورة محملة فقط دون سحبlazy إلى البداية؛تنظيفloadlistener وحالةalive عندالمغادرة. ADR-R12-LINKS: عقد مسارات مطابق لفرعR19معallowlistفارغة وبدائل محلية عاملة؛لا دمج.

Base b8984b3598d230b70dfa91b65b51115abddc2d64؛runtime 43be051595f9f946a7ebfdcad3f491b78aca6918؛codex/r12-final-refinement. لا انتقال أو دمج أو نشر.


## R19 — 2026-12-18
ADR-R19-ROOT: / renders homepage; /opening continuity alias, no public redirects. Shared site route manifest and native same-origin links; no forced router or transition. H11 receives /owners same tab and #partner secondary. Encrypted private evidence only, no public hosting. See R19-ROUTES-AND-NAVIGATION.md.
