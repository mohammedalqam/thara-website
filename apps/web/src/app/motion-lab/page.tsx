/* eslint-disable @next/next/no-img-element -- pre-optimized private test photos, sized and lazy, with no optimizer service */
import type { Metadata } from "next";
import { Suspense } from "react";
import { LabControls } from "@/components/motion/lab-controls";
import "./motion-lab.css";
export const metadata: Metadata = { title: "ثرا — مختبر الحركة R03" };
export default function MotionLab() {
  return (
    <main id="motion-lab" className="container motion-lab">
      <p className="eyebrow">
        معاينة خاصة · R03 · تجارب حركة بصور مؤقتة، وليست مشاهد الموقع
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
        <div className="lab-surface lab-photo" data-reveal-media>
          <img
            src="/preview-media/opening-desktop.webp"
            alt=""
            width="1920"
            height="1080"
            loading="lazy"
          />
          <span>صورة أصلية مؤقتة لاختبار الحركة</span>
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
          <div
            className="lab-surface lab-photo lab-surface--pin"
            data-pin-media
          >
            <img
              src="/preview-media/opening-desktop.webp"
              alt=""
              width="1920"
              height="1080"
              loading="lazy"
            />
            <span>فتح الصورة عبر ثلاثة مواضع</span>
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
            ظهرت العينة الأولى. صور مؤقتة دون إسناد عقار معتمد.
          </p>
        </div>
        <div className="lab-index-desktop">
          <div className="lab-index-stage">
            <div
              className="lab-surface lab-photo lab-index-previous"
              data-index-previous
              data-committed="1"
              aria-hidden="true"
            >
              <img
                src="/preview-media/lab-index-1.webp"
                alt=""
                width="1280"
                height="800"
                loading="lazy"
              />
            </div>
            <div
              className="lab-surface lab-photo"
              data-index-panel
              data-committed="1"
              aria-hidden="true"
            >
              <img
                src="/preview-media/lab-index-1.webp"
                alt=""
                width="1280"
                height="800"
                loading="lazy"
              />
              <span data-panel-label>الدراسة الأولى</span>
            </div>
          </div>
          <p data-committed-label>الدراسة الأولى</p>
        </div>
        <div className="lab-index-mobile">
          {["الأولى", "الثانية", "الثالثة"].map((name, i) => (
            <article key={name}>
              <div className="lab-surface lab-photo" data-committed={i + 1}>
                <img
                  src={`/preview-media/lab-index-${i + 1}.webp`}
                  alt=""
                  width="1280"
                  height="800"
                  loading="lazy"
                />
                <span>الدراسة {name}</span>
              </div>
              <h3>دراسة بصرية {name}</h3>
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
        <div
          className="lab-surface lab-photo lab-surface--last"
          data-reveal-media
        >
          <img
            src="/preview-media/opening-desktop.webp"
            alt=""
            width="1920"
            height="1080"
            loading="lazy"
          />
          <span>عينة ختامية بصور مؤقتة</span>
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
