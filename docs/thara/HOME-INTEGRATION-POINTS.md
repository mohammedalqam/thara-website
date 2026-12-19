# نقاط تكامل الرئيسية — R12 FINAL

المصدر المقروء: codex/parallel-r19-navigation،ea06acc2f48125d9da14b49e6149c9cc5f6c973e. لا دمج أو تعديل لأعماله.

| المفتاح | المسار التجريبي المتفق مع المصدر | البديل العامل الآن |
|---|---|---|
|collection|/villas|مرساة المجموعة واكتشاف المميزة|
|featured|/villas/preview-featured|#featured|
|reef|/villas/preview-reef|details داخلH08 +واتساب باسم الفيلا|
|anaqa|/villas/preview-anaqa|details داخلH08 +واتساب باسم الفيلا|
|hudoo|/villas/preview-hudoo|details داخلH08 +واتساب باسم الفيلا|
|owners|/owners|#owner-services +واتساب الملاك|

content/home-link-contract.ts يصدّر candidates وintegratedHomeHref. allowlist فارغة عمداً لأن هذه الصفحات غير موجودة في فرعنا. data-home-destination يحدد نقاط الربط دون تحويلها إلىhref مكسور.

عند تفويض التكامل: تحقق من وجود الصفحات وHTTP200 والـslugs المعتمدة،طابق هوية الصور والبيانات بين الفهرس والتفاصيل،ثم فعّل المفاتيح فيallowlist ضمن التزام التكامل نفسه. راجع أيضاً روابط الرأس والتذييل عند توصيلSiteChrome. هذه أسماءpreview لا اعتمادslugs إنتاجية. لا N01/shared-element مع صور غير موثقة أو قص مختلف؛التنقل الطبيعي صالح دونJS. لا تحويل نشر أوDNS أو دمج تلقائي.
