# فهرس أدلة R02

صور واجهة فعلية من production build المعزول، وليست صوراً مولدة أو wireframes. مقاس الاسم viewport CSS؛ الملفات 2x تحتفظ بالدقة الأصلية.

## الصفحة كاملة

| viewport | الملف الأصلي | أبعاد PNG |
|---|---|---|
| 1440 | [R02-1440-2x-full.png](https://chatgpt.com/space/page_fce555d676a8819195566f41db20e452) | 2880×16436 |
| 768 | [R02-768-2x-full.png](https://chatgpt.com/space/page_fce555d676a8819195566f41db20e452) | 1536×18704 |
| 390 | [R02-390-2x-full.png](https://chatgpt.com/space/page_fce555d676a8819195566f41db20e452) | 780×20556 |
| 320 | [R02-320-2x-full.png](https://chatgpt.com/space/page_fce555d676a8819195566f41db20e452) | 640×20932 |

## الحالات والتسجيل

- العينات 1x تشمل 320/390/768/1024/1440/1920، والافتتاحية و 200% وفشل الخط و forced-colors.
- عينات 2x إضافية: type/actions/forms و menu/dialog لكل 320/390/768/1440. لقطات العناصر الطويلة قد تتضمن حافة الرأس sticky؛ الملف full هو المرجع المتصل.
- [كمبيوتر بحركة](https://chatgpt.com/space/page_fce555d676a8819195566f41db20e452)، [هاتف بحركة](https://chatgpt.com/space/page_fce555d676a8819195566f41db20e452)، [هاتف reduced](https://chatgpt.com/space/page_fce555d676a8819195566f41db20e452). تسجيل Playwright آلي على Chromium/Linux، لا جهاز فعلي ولا إثبات 60fps.

| التسجيل | الأبعاد | المدة/ثانية | FPS التسجيل |
|---|---|---:|---:|
| [R02-1440-motion.mp4](https://chatgpt.com/space/page_fce555d676a8819195566f41db20e452) | 1440×900 | 7.2 | 25/1 |
| [R02-390-motion.mp4](https://chatgpt.com/space/page_fce555d676a8819195566f41db20e452) | 390×844 | 6.9 | 25/1 |
| [R02-390-reduced.mp4](https://chatgpt.com/space/page_fce555d676a8819195566f41db20e452) | 390×844 | 7.6 | 25/1 |

## البيانات الخام

- browser-tests.json/.log:23 اختبار Chromium ناجحاً في السلسلة النهائية، مع تفاصيل البيئة.
- axe.json:12 حالة/مقاس دون مخالفات آلية ضمن tags المفحوصة.
- cross-browser.json والـ runner:FirefoxPass؛WebKitBlocked بسبب اعتماديات المضيف، لا ادعاء Safari.
- font-shaping.json:87 مقارنة؛ قياسات وربط العربية ناجحة،9 فروق raster لاتينية محفوظة.
- cold-warm.json:3cold و 3warm لكل profile مع resource timing و long tasks، لا بيانات ميدانية.
- lighthouse-{mobile,desktop}-{1,2,3}.json و summary:كل النتائج النهائية، بما فيها الأداء 81 فيالهاتف.
- web-audit/legacy-audit-after:0 مبلغ عنها؛ legacy-audit-before يحفظثغرة ws الأصلية.
- preservation.json:85 من 87 ملف base دون تغيير؛ استثناء README و lock فقط.
- manifest.json:بصماتملفاتالأدلةقبلالفهرس.

الـ runtime المقاس: cc9fef9c48203ddaa594300be24653cf33a99b80. لا B01–20 أو DB/auth/backup tests ضمنهذهالمرحلة.

تقارير Lighthouse الأصلية الستة محفوظة في الحزمة الخاصة، بما فيها الأداء81 للهاتف، ولا توجد صورها المضمّنة في المستودع.
