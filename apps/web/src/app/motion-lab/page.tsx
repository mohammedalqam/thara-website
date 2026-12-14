import type { Metadata } from "next";
import { Suspense } from "react";
import { LabControls } from "@/components/motion/lab-controls";
import "./motion-lab.css";
export const metadata: Metadata = { title: "ثرا — مختبر الحركة R03" };
export default function MotionLab() {
  return (
    <main id="motion-lab" className="container motion-lab">
      <p className="eyebrow">
        معاينة خاصة · R03 · تجارب هندسية وليست مشاهد الموقع
      </p>
      <h1>
        أربع لحظات.
        <br />
        وتحكّم كامل.
      </h1>
      <p>
        المحتوى ظاهر قبل الحركة. التمرير طبيعي، وتقليل الحركة يعرض الحالة
        الكاملة فوراً.
      </p>
      <Suspense>
        <LabControls />
      </Suspense>
      <section data-reveal="S01" className="lab-section">
        <div>
          <p className="eyebrow">
            <bdi>S01 / 850 · 420 · 0 ms</bdi>
          </p>
          <h2>عتبة الضوء</h2>
          <p>الحافة تتحرك على الوسيط وحده. النص والفعل لا يختفيان.</p>
          <a className="text-link" href="#lab-action">
            انتقل مباشرة إلى الفعل ←
          </a>
        </div>
        <div className="lab-surface" data-reveal-media>
          <span>عينة هندسية، لا صورة عقار</span>
        </div>
      </section>
      <section data-motion-pin className="lab-section lab-pin">
        <div data-pin-frame>
          <div>
            <p className="eyebrow">
              <bdi>S02 / 42 → 72 → 100%</bdi>
            </p>
            <h2>الظل يفتح المكان</h2>
            <p>
              تثبيت واحد في المختبر عند عرض1200 وارتفاع700 ومؤشر ملائم. الهاتف
              يعرض السطح كاملاً.
            </p>
          </div>
          <div className="lab-surface lab-surface--pin" data-pin-media>
            <span>تكوين هندسي ثابت</span>
          </div>
        </div>
      </section>
      <section
        data-motion-index
        data-readiness-delay="60"
        className="lab-section"
      >
        <div>
          <p className="eyebrow">
            <bdi>S03 / 420 ms</bdi>
          </p>
          <h2>استكشاف، لا مؤشر أسماء.</h2>
          <p>
            اختر معاينة صريحة. حالة الاستكشاف مستقلة عن الحركة وعن الاستفسار.
          </p>
          <div className="lab-index-buttons">
            {["الأولى", "الثانية", "الثالثة"].map((name, i) => (
              <button
                key={name}
                type="button"
                className="button button--secondary"
                data-preview={String(i + 1)}
                data-label={`الدراسة ${name}`}
                aria-pressed={i === 0}
              >
                معاينة {name}
              </button>
            ))}
          </div>
          <p data-index-status role="status" className="caption">
            ظهرت العينة الأولى. لا بيانات عقار حقيقية.
          </p>
        </div>
        <div className="lab-index-desktop">
          <div className="lab-index-stage">
            <div
              className="lab-surface lab-index-previous"
              data-index-previous
              data-committed="1"
              aria-hidden="true"
            />
            <div
              className="lab-surface"
              data-index-panel
              data-committed="1"
              aria-hidden="true"
            >
              <span data-panel-label>الدراسة الأولى</span>
            </div>
          </div>
          <p data-committed-label>الدراسة الأولى</p>
        </div>
        <div className="lab-index-mobile">
          {["الأولى", "الثانية", "الثالثة"].map((name, i) => (
            <article key={name}>
              <div className="lab-surface" data-committed={i + 1}>
                <span>الدراسة {name}</span>
              </div>
              <h3>دراسة هندسية {name}</h3>
              <a href="#lab-action" className="text-link">
                انتقل إلى الاستفسار التجريبي ←
              </a>
            </article>
          ))}
        </div>
      </section>
      <section data-reveal="S04" className="lab-section">
        <div>
          <p className="eyebrow">
            <bdi>S04 / 850 · 420 · 0 ms</bdi>
          </p>
          <h2>آخر الضوء</h2>
          <p>حافة سفلية مرة واحدة. الروابط جاهزة قبل الكشف وبعده.</p>
        </div>
        <div className="lab-surface lab-surface--last" data-reveal-media>
          <span>عينة ختامية هندسية</span>
        </div>
      </section>
      <section id="lab-action" className="lab-action" tabIndex={-1}>
        <h2>وصلت إلى الفعل.</h2>
        <p>هذه مرساة اختبار فقط. لا حجز أو إرسال أو بيانات تشغيل.</p>
        <a className="text-link" href="#motion-lab">
          العودة إلى بداية المختبر ↑
        </a>
      </section>
    </main>
  );
}
