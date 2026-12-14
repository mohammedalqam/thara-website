import { PreviewHeader } from "@/components/navigation/preview-header";
import { Suspense } from "react";
import Link from "next/link";
import {
  ActionSpecimens,
  FormSpecimens,
  LayerSpecimens,
} from "@/components/specimen/interactive-specimens";
import { Icon } from "@/components/ui/icon";
import { villas } from "@/content/villas";
import { readColorToken } from "@/styles/read-token";

function SectionHeading({
  number,
  title,
  note,
}: {
  number: string;
  title: string;
  note: string;
}) {
  return (
    <div className="section-heading">
      <span className="eyebrow">
        <bdi>{number} /</bdi> عناصر اللغة
      </span>
      <h2>{title}</h2>
      <p>{note}</p>
    </div>
  );
}
const palette = [
  ["stone", "الحجر", "للضوء والسرد"],
  ["paper", "الورق", "للقراءة الدقيقة"],
  ["olive", "الزيتون", "للفعل"],
  ["shadow", "الظل", "للعمق"],
  ["sand", "الرمل", "لحافة هادئة"],
  ["clay", "الطين", "لإشارة تحريرية"],
] as const;

export default function DesignSystem() {
  return (
    <>
      <Suspense>
        <PreviewHeader />
      </Suspense>
      <main id="main" tabIndex={-1}>
        <section
          className="specimen-cover container"
          aria-labelledby="specimen-title"
        >
          <div className="cover-topline">
            <p className="eyebrow">ثرا — بين الضوء والظل</p>
            <p className="caption">
              <bdi>DESIGN LANGUAGE / 01</bdi>
            </p>
          </div>
          <div className="cover-composition">
            <div className="cover-copy">
              <p className="eyebrow cover-kicker">
                دراسة في الحافة، والفراغ، والكلمة.
              </p>
              <h1 id="specimen-title">
                لغةٌ
                <br />
                <span>تُشبه المكان.</span>
              </h1>
              <p className="cover-summary">
                نظام تصميم عربي.
                <br />
                حضور هادئ، وفعل واضح.
              </p>
              <a href="#type" className="text-link">
                استكشف عناصر اللغة <Icon name="arrow" />
              </a>
            </div>
            <div className="architectural-study" aria-hidden="true">
              <div className="study-plane" />
              <div className="study-void" />
              <div className="study-line" />
              <span className="study-caption">الضوء / الظل</span>
            </div>
          </div>
          <div className="cover-bottomline">
            <p>
              معاينة خاصة <bdi>R02</bdi> · لوحة مكونات قابلة للتجربة
            </p>
            <p>لا حجز أو إرسال فعلي · ليست الصفحة الرئيسية</p>
          </div>
        </section>
        <section id="type" className="section container">
          <SectionHeading
            number="01"
            title="الكلمة، بوصفها عمارة."
            note="Amiri للعناوين الإبداعية. IBM Plex Sans Arabic للواجهة والنص. ملفات فعلية، ونصوص متصلة قابلة للتحديد."
          />
          <div className="type-feature">
            <div className="type-feature-label">
              <bdi>AMIRI / 400</bdi>
              <span>حافة تتّسع للكلمة</span>
            </div>
            <p className="display-sample" data-testid="arabic-shaping">
              هنا، يتّسع الوقت.
            </p>
            <div className="type-feature-bottom">
              <p className="lead">أريحا، كما تستحق أن تُعاش.</p>
              <p>
                عينة طباعية للمراجعة. يمتد السطر مع المعنى، ويحافظ على الهمزة
                والشدّة والنوازل، دون تفكيك الحروف أو مباعدتها.
              </p>
            </div>
          </div>
          <div className="type-scale">
            <div>
              <span className="eyebrow">عنوان رئيسي / H1</span>
              <p className="type-h1">بين الضوء والظل</p>
            </div>
            <div>
              <span className="eyebrow">عنوان ثانٍ / H2</span>
              <p className="type-h2">تفاصيل تصنع الإقامة</p>
            </div>
            <div>
              <span className="eyebrow">عنوان وظيفي / H3</span>
              <p className="type-h3">مساحة للوضوح</p>
            </div>
            <div className="body-specimen">
              <span className="eyebrow">
                <bdi>IBM PLEX SANS ARABIC / 400 + 500</bdi>
              </span>
              <p>
                تحقّق من التوفّر. اختر موعداً، وراجع التفاصيل، ثم اتخذ قرارك بوضوح.
                هذا نص لاختبار القراءة والتشكيل فقط.
              </p>
              <p className="caption">
                مرجع تجريبي <bdi className="latin">THARA–DEMO–07</bdi> · من{" "}
                <bdi className="latin">12–15 / 07 / 2027</bdi>
              </p>
            </div>
          </div>
          <div className="stress-sample">
            <span className="eyebrow">
              اختبار الامتداد · اسم طويل تجريبي، لا اسم عقار
            </span>
            <h3>
              الفيلا التجريبية ذات الاسم العربي الطويل لاختبار إعادة التدفق
            </h3>
            <p>
              ثرا · الإقامة · أُفق · شُرفة · تحقّق من التوفّر · لا إله إلا الله ·{" "}
              <bdi className="latin">0123456789</bdi>
            </p>
          </div>
        </section>
        <section id="palette" className="section palette-section">
          <div className="container">
            <SectionHeading
              number="02"
              title="مادة. ضوء. ومسافة."
              note="لون للفعل، ولون للتنفس. الحواف الزخرفية منفصلة عن حدود الحقول، والتباين يحكم استخدام اللون."
            />
            <div className="palette-strip">
              {palette.map(([key, name, role]) => (
                <div className={`swatch swatch--${key}`} key={key}>
                  <div className="swatch-paint" aria-hidden="true" />
                  <div className="swatch-label">
                    <span>{name}</span>
                    <bdi>{readColorToken(key)}</bdi>
                    <small>{role}</small>
                  </div>
                </div>
              ))}
            </div>
            <div className="grid-heading">
              <h3>
                شبكة واحدة.
                <br />
                تكوين يتغيّر.
              </h3>
              <p>
                اثنا عشر عموداً للاتساع، وثمانية للمساحة الوسطى، وأربعة للهاتف.
                كل قراءة تبدأ من اليمين.
              </p>
            </div>
            <div className="grid-specimen" aria-label="عينة الشبكة المتجاوبة">
              {Array.from({ length: 12 }, (_, i) => (
                <span key={i}>
                  <bdi>{String(i + 1).padStart(2, "0")}</bdi>
                </span>
              ))}
            </div>
            <div className="grid-footnote caption">
              <span className="grid-label--phone">4 أعمدة · هوامش 16–20</span>
              <span className="grid-label--tablet">8 أعمدة · هوامش 32</span>
              <span className="grid-label--desktop">
                12 عموداً · هوامش متجاوبة حتى 160
              </span>
              <span>حواف مستقيمة · فراغ مقصود</span>
            </div>
          </div>
        </section>
        <section id="actions" className="section container">
          <SectionHeading
            number="03"
            title="الفعل، بلا التباس."
            note="52px للفعل الرئيسي، و44px هدف لمس أدنى. لا حركة تُبعد الزر عن اليد، ولا اعتماد على المرور بالمؤشر."
          />
          <Suspense>
            <ActionSpecimens />
          </Suspense>
        </section>
        <section id="forms" className="section forms-section">
          <div className="container">
            <SectionHeading
              number="04"
              title="وضوحٌ يحترم الزائر."
              note="تسمية دائمة، ورسالة بجوار سببها. الحقول تعيد التدفق على الهاتف، وتُبقي الكتابة عند الخطأ."
            />
            <Suspense>
              <FormSpecimens />
            </Suspense>
          </div>
        </section>
        <section id="layers" className="section container">
          <SectionHeading
            number="05"
            title="سطحٌ يفتح. وتركيزٌ يعود."
            note="حوارات في الطبقة العليا الأصلية، وقائمة هاتف مستقلة. كل حالة لها معنى مكتوب، لا لون وحده."
          />
          <Suspense>
            <LayerSpecimens />
          </Suspense>
        </section>
        <section
          id="catalog"
          className="section contract-section"
          data-theme="dark"
        >
          <div className="container">
            <SectionHeading
              number="06"
              title="هوية واحدة. وظائف واضحة."
              note="هذه عينات أسماء وعقود محتوى فقط؛ لا واجهة S03، ولا فهرس فلل نهائي. لا صور أو مواصفات غير مؤكدة."
            />
            <div className="catalog-contracts">
              {villas.map((villa, index) => (
                <div className="catalog-contract" key={villa.key}>
                  <bdi className="contract-number">0{index + 1}</bdi>
                  <h3>{villa.name}</h3>
                  <span>
                    {villa.intent === "booking"
                      ? "حجز موحد لاحقاً · غير متصل"
                      : "استفسار فقط"}
                  </span>
                </div>
              ))}
            </div>
            <div className="contract-note">
              <Icon name="info" />
              <p>
                المميزة وحدها مصدر حجز واحد بين الرئيسية وصفحتها. الاستفسارات
                وخدمات الملاك مساران مستقلان. لا أسعار أو إتاحة أو سياسة مفترضة.
              </p>
            </div>
          </div>
        </section>
        <section
          className="section container motion-section"
          aria-labelledby="motion-title"
        >
          <div>
            <span className="eyebrow">إيقاع المكونات</span>
            <h2 id="motion-title">حركة تفسّر الفعل.</h2>
            <p>
              اضغط الأزرار أو افتح القائمة لتجربة الاستجابة. تقليل الحركة يثبت
              الحالات فوراً. التوقيعات S01–S04 محفوظة لمراحلها.
            </p>
          </div>
          <dl className="motion-values">
            <div>
              <dt>الضغط</dt>
              <dd>
                <bdi>100 ms</bdi>
              </dd>
            </div>
            <div>
              <dt>الحالة والتركيز</dt>
              <dd>
                <bdi>180 ms</bdi>
              </dd>
            </div>
            <div>
              <dt>اللوحة</dt>
              <dd>
                <bdi>240 ms</bdi>
              </dd>
            </div>
            <div>
              <dt>تقليل الحركة</dt>
              <dd>
                <bdi>0 ms</bdi>
              </dd>
            </div>
          </dl>
        </section>
      </main>
      <footer className="specimen-footer container">
        <Link className="text-link" href="/opening" prefetch={false}>
          الافتتاحية السينمائية ←
        </Link>
        <Link className="text-link" href="/motion-lab" prefetch={false}>
          مختبر الحركة ←
        </Link>
        <a href="#main" className="wordmark">
          ثرا
        </a>
        <p>
          لغة التصميم · إصدار المراجعة <bdi>R02 / 01</bdi>
        </p>
        <span>للمراجعة فقط · لا نشر عام</span>
      </footer>
    </>
  );
}
