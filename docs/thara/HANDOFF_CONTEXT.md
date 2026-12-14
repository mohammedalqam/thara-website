# HANDOFF_CONTEXT.md | THARA

2026-12-14 — snapshot استكمال R03/R04. اقرأ الحزمة v1.0 وبصمات SOURCE_REGISTER.json وقرارات المالك الأحدث. رفض المالك النسخة السابقة؛ هذه الجولة استكمال لها ولا تفويضR05. آخر قبول تأسيسي R02=`380d35a24a6b96decad8501b40cb65127a903f14`.

- main/Pages=`7b690b8e7577d980b74d9dd6e1636449949f81b7` محفوظان. لا DNS أو نشر عام أو DB.
- الفرع `codex/r04-cinematic`، PR20 مسودة؛ أساس فرق الصقل `6f472477c5e2c4664dc4c5f8580b0ab218d03c82` checkpoint غير معتمد. SHA runtime والتسليم النهائي في إيصال المعرض وPR لتجنب self-hash.
- `/opening` H01 فقط؛ `/design-system` و`/motion-lab` للتدقيق الخاص. الملاحظات أسفل H01 ليست مشاهد خدمات أو حجز فعلية.
- Amiri وIBM محليان؛ الافتتاحية تحمل ملفي خط. حُذفت GSAP تماماً من app والـlock. S02 native paused WAAPI + sticky؛ هندستها لا تنهار عند pause. S03 يحضّر Image.decode ويلغي المتجاوز ويحافظ على الصورة السابقة ولا يتحرك خارج المشهد. الأربع مع أصول أصلية مؤقتة في المختبر؛ ليست قبولاً لمشاهد لاحقة.
- H01 autoplay/muted/loop بعد الموارد الحرجة، pause28px بصري/44 لمس. ذاكرة نية داخل المستند/زيارة SPA فقط؛ reload جديد يبدأ تلقائياً. reduced/SaveData/2g/failure poster مع فعل يدوي متاح. لا local/sessionStorage تتحكم بالتشغيل. النص وروابط الحجز ظاهرة من SSR ولا تنتظر الحركة.
- الأصول المشتقة ignored/private، تُعاد بسكربت prepare-preview-media وخطوات README. لا AI أو تعديل عمارة؛ مونتاج15s لا تصوير أصلي. `src/content/hero-media.ts` نقطة استبدال الفيلم/القص/alt. المالك سيرسل الفيلم الأصلي؛ لم يستلم أو يعتمد حقه/هويةA.
- 44 e2e+4 unit وbuild/lint/type/format/audit0. Chromium/Firefox/WebKit المحلي فُحصت. WebKit يعمل عبر sysroot خاص خارجGit، لا تثبيت نظام. تبقى الأجهزة وقارئات الشاشة والأداء الميداني Not run، وتذبذب بدء الهاتف P1 مفتوحاً. جميع التشغيلات والأبطأ في الدليل الحالي.
- محرك villa-booking-platform وقاعدته دون تعديل أو طلبات تشغيلية. A فقط للحجز مستقبلاً، B/C/D للاستفسار. قراراتBK ومخاطرR00 عند بواباتها، لا تُغلق باختبار واجهة.
- الدليل الحاكم الحالي `R03-R04-REFINEMENT-REVIEW.md` وevidence/refinement. الصور وMP4 وfull traces في المعرض الخاص فقط؛ التقارير القديمة محفوظة تاريخياً.

توقف للمراجعة الفنية. التراجع إلى poster أو إيقاف سيرفر المعاينة وتشغيل worktree checkpoint6f أو R02؛ لا reset أو force-push أو عكس بيانات. تحديث السجلات لا يمنح تفويضاً جديداً. PROJECT_CONSTITUTION.md غير متأثر بهذه الجولة ولا عُدل.
