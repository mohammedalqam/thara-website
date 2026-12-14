# حدود التكامل وخريطة المسارات — R02

## ما نُفّذ

تطبيق مستقل في apps/web، دون API handlers أو DB driver أو مفاتيح أو طلبات خارجية. `content/villas.ts` يحتفظ بالأسماء المعتمدة فقط؛ facts/engineId/approvedSlug قيم null، والصور فارغة. مفتاح featured مفتاح معاينة، وليس UUID أو رابطاً لمحرك التشغيل. يضمن التمييز النوعي أن InquiryVilla لا يدخل FutureBookingPort.

`contracts/booking.ts` يصف حدوداً مستقبلية فقط، ولا يصدّر adapter عاملاً. H07/A07 سيكونان عميلين لمكوّن وخدمة واحدة. تواريخ محلية، asOf/timezone، quoteId/policyVersion/expiresAt، والمبلغ والعملة من الخادم. لا يُحسم نموذج ليلة/يوم، أو الاحتجاز أو الدفع أو العملة في R02. عقود إنشاء الطلب والقدرة الأمنية محجوبة حتى BK و R08.

## شروط تقييم إعادة الاستخدام في R08

المصدر المحفوظ: mohammedalqam/villa-booking-platform عند 2877baea520f4bf689a88ae56b9e5029fd531419، وقاعدة Neon المرتبطة المثبتة في R00. لم تُقرأ بيانات عملاء أو تُستدعَ endpoints المحرك هنا؛ بعض GET فيه قد يكتب تسويات hold أو counters.

1. تثبيت هوية A ومعرفها وربط أسماء الأربع؛ رفض B/C/D في الخادم، لا إخفاء زر فقط.
2. BK-05/BK-08 قبل المجال التشغيلي. DAILY القديم يعني ليالي بتوقيت وصول/مغادرة، ولا يُرفض بسبب اسم الحقل وحده.
3. مراجعة idempotency scoped capability/session + canonical hash، وحماية replay و lookup token بين عميلين.
4. quote/policy consent قبل الإنشاء؛ لا قبول سعر جديد صامت. رفض نشر قواعد سعر متساوية الأولوية بدلاً من كسر التعادل بمعرف.
5. الاحتفاظ بضمانات DB الفعلية (reservation_slots، EXCLUDE GiST، triggers/locks، clock_timestamp بعد القفل)، ثم إثبات B01–20 بقاعدة اختبار مستقلة.
6. Auth/CSRF/rate-limit/no-store/outbox/backup/restore ومخطط هجرة متوافق عند تفويضهما فقط.

هذه شروط تقييم، وليست قرار إعادة بناء المحرك أو دمجه أو ترحيل بياناته. لا قاعدة اختبار جديدة أنشئت في R02.

## المسارات

التنفيذ الحالي: `/` → `/design-system`، و`/design-system` و`/robots.txt` فقط؛ أي مسار غير منفذ يعيد HTTP404. noindex في metadata و HTTP، مع حماية Cloud خارج التطبيق.

المخطط المقترح مسجل آلياً في `src/content/navigation.ts`؛ لا redirects إنتاجية مفعّلة:

| الرابط القديم | الوجهة المستقبلية | الحالة |
|---|---|---|
| /index.html | / | بعد بناء الرئيسية واعتماد التحويل |
| /villas.html | /villas | مقترح R13/R17 |
| /villas/al-reef/ | صفحة الريف | slug ومعرف نهائيان مطلوبان |
| /villas/al-anaqa/ | صفحة الأناقة | slug ومعرف نهائيان مطلوبان |
| /villas/al-hudoo/ | صفحة الهدوء | ليست A بحكم أول سجل قديم |
| لا رابط قديم مثبت للمميزة | صفحة المميزة | slug ومعرف ومطابقة أصول مطلوبان |
| /about.html، /faq.html | محتوى مكافئ أو صفحة اختيارية | قرار محتوى، لا redirect شامل للرئيسية |
| /contact.html، /privacy.html، /terms.html | /contact، /privacy، /terms | مقترح، مشروط بالمحتوى المعتمد |
| خدمات الملاك | /owners | مقترح R16، لا تقويم ضيوف |
| سياسة/حالة الحجز | غير مثبت | BK والأمان أولاً؛ الحالة خاصة/no-store |

CNAME والنطاق و Pages وملفات جميع الروابط القديمة محفوظة في base؛ لا تغيير إنتاجي.
