# R20 — مصفوفة القبول الأصلية

الحاكم: 07 §22، 06 §19، 10 B18/B19، Execution_Prompts/R20.md، 11 §03/§R20، DEC-V1-STATIC-01 وDEC-R19-CLOSE-01. حالة PASS-LAB تعني نجاح المتصفح المختبري فقط، وليست قبول جهاز فعلي أو محتوى أو فن أو إطلاق. N/A يعني خارج الإصدار الحالي لا «نجح».

| ID | معيار الخطة | الدليل للنسخة الأخيرة | الحالة |
|---|---|---|---|
| M01 | 320×568، 360×800، 390×844، 430×932؛ كل المشاهد/الصفحات دون overflow أو قطع | مصفوفة matrix.json؛ 13 مساراً × المقاسات الأربعة × المحركين؛ لقطات 320/390 كاملة؛ H01/H04/H05 والهاتف، P02 وCTA المميزة. | PASS-LAB |
| M02 | حدود الشبكة 599/600، 768، 899/900، 1024، 1199/1200، 1440، 1920 | Chromium كل الحدود، WebKit السبعة الأساسية؛ قائمة الهاتف وعودة التركيز ودورانها؛ لقطات مستقلة. | PASS-LAB |
| M03 | Safari iOS وAndroid Chrome متوسط فعليان، landscape | Chromium/WebKit Linux emulation فقط، landscape 568×320 و844×390؛ لا جهاز/إصدار نظام حقيقي ولا فيديو جهاز. | BLOCKED (الجهاز الفعلي)، lab separately |
| M04 | 200% text/reflow 320 CSSpx وpinch | text-only proxy 320/390/768 في Chromium و320 في WebKit؛ الاختبارات السابقة للتكبير/معرض؛ لا pinch فعلي. | PASS-LAB؛ pinch فعلي BLOCKED |
| M05 | VoiceOver/TalkBack، keyboard، ترتيب قراءة وتركيز مرئي وحوار | Tab/skip/activation/scroll، 10 دورات Menu/Escape/focus × 18 مجموعة، gallery focus والاختبارات السابقة/axe؛ لا VoiceOver/TalkBack. | PASS-LAB؛ AT فعلي BLOCKED |
| M06 | تقويم H07/A07، شهران، يوم محظور، سعر | DEC-V1-STATIC-01: لا تقويم ولا محرك أو أسعار؛ الاستفسار الموضح في M07/11؛ المواصفة محفوظة. | N/A للنسخة التسويقية، ليست PASS |
| M07 | بطء/offline، نقر مزدوج، إعادة تحميل، عدم إنشاء مكرر | H07/A07 inquiry offline/دوران واختيار محفوظ وتسليم URL معترض دون اتصال أو رسالة؛ regression السابقة و3 cold/warm. لا طلب server أو نجاح وهمي. | PASS-LAB |
| M08 | 20 اختيار سريع، سحب عمودي قرب المعرض، فتح حوار | حلقة 20 في الرئيسية والمميزة في المحركين؛ 5 معارض touch/rotate/dialog، اختبارات R07/14/15 للـlatest selection والسحب والذاكرة. | PASS-LAB |
| M09 | فشل poster/autoplay وreduced/hidden tab؛ النص والزر متاحان | تسجيل reduced-media-failure في المحركين، legacy R04/R05/R07؛ فيديو الحركة العادية مقابل reduced؛ لا إرسال حقيقي. | PASS-LAB |
| M10 | قائمة/لوحة المفاتيح/دوران؛ لا فقد حالة | landscape menu، keyboard-height 390×400 proxy، CDP safe areas، عنوان عربي طويل، اختيار الاستفسار offline/rotation؛ لوحة مفاتيح نظام فعلية وaddress bar فعلي غير متاحان؛ الحجز N/A. | PASS-LAB؛ نظام الجهاز BLOCKED |
| M11 | واتساب/الملاك/السياسات/404 وروابط الوجهة | R19 regression H11→O01→#partner→O08→intercepted WA وBack privacy؛ كل المسارات وHTTP، static anchors؛ لا نشر أو اختبار إنتاج. | PASS-LAB |
| M12 | 3 cold/warm لكل إعداد؛ trace/network/paint/budget | 12 مساراً × 2 profiles × 3 cold + 3 warm = 144؛ ملفات الأداء، traces، المحاكاة والتوقيت؛ لا field p75 أو INP حقيقي. | PASS-LAB؛ قياس ميداني مفتوح |
| B18 | 320/390/768/1440، keyboard/VoiceOver، تباين وعدم overflow | الاستفسار بدلاً من booking؛ keyboard وأهداف اللمس وRTL والاختبارات المشتركة. VoiceOver الحقيقي غير مختبر؛ عقد الحجز محفوظ غير مطبق. | PASS-LAB؛ VoiceOver BLOCKED |
| B19 | حجز H07 ثم A07 والعودة دون محرك مزدوج | الحجز خارج v1؛ اختبار نفس استفسار الفيلا على H07 وA07 وBack، لا قاعدة أو request. | N/A booking؛ راجع M07/11 |

المرشح `d6515646de52d39f9aaac61a7e170be38dcedbc9`؛ Run 50555472888 attempt 2, job 155997736186: SUCCESS.
