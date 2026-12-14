import type { Metadata } from "next";
import Link from "next/link";
import { Suspense, type CSSProperties } from "react";
import { heroMedia } from "@/content/hero-media";
import { OpeningHeader } from "@/components/home/opening-header";
import { HeroVideo } from "@/components/home/hero-video";
import { Icon } from "@/components/ui/icon";
import "./opening.css";
export const metadata: Metadata = {
  title: "ثرا — هنا، يتّسع الوقت. | معاينة R04",
  description: "معاينة خاصة للافتتاحية السينمائية. الصور والمونتاج مؤقتان.",
};
export default function OpeningPreview() {
  return (
    <>
      <Suspense>
        <OpeningHeader />
      </Suspense>
      <main>
        <section
          id="opening"
          className="opening"
          data-theme="dark"
          aria-labelledby="opening-title"
          style={
            {
              "--focal-x": heroMedia.desktop.focalX,
              "--focal-y": heroMedia.desktop.focalY,
              "--mobile-focal-x": heroMedia.mobile.focalX,
              "--mobile-focal-y": heroMedia.mobile.focalY,
            } as CSSProperties
          }
        >
          <div className="opening-media">
            {/* Original-photo derivatives live only in ignored private preview storage. */}
            <picture>
              <source
                media="(min-width: 900px)"
                srcSet={heroMedia.desktop.poster}
                width={heroMedia.desktop.width}
                height={heroMedia.desktop.height}
              />
              <img
                id="opening-poster"
                className="opening-poster"
                src={heroMedia.mobile.poster}
                width={heroMedia.mobile.width}
                height={heroMedia.mobile.height}
                fetchPriority="high"
                loading="eager"
                alt={heroMedia.posterAlt}
              />
            </picture>
            <Suspense>
              <HeroVideo media={heroMedia} />
            </Suspense>
          </div>
          <div className="opening-shade" aria-hidden="true" />
          <div className="container opening-composition">
            <div className="opening-copy">
              <h1 id="opening-title" tabIndex={-1}>
                <span className="opening-here">هنا،</span>{" "}
                <span className="opening-time">يتّسع الوقت.</span>
              </h1>
              <div className="opening-copy-foot">
                <p className="opening-intro">
                  فلل خاصة في أريحا، من مجموعة ثرا.
                </p>
                <div className="opening-actions">
                  <a className="button" href="#booking">
                    تحقّق من التوفّر <Icon name="arrow" />
                  </a>
                  <a className="text-link" href="#preview-collection">
                    اكتشف الفلل <Icon name="arrow" />
                  </a>
                </div>
              </div>
            </div>
          </div>
          <noscript>
            <style>{`.opening-playback{display:none}`}</style>
          </noscript>
        </section>
        <div id="opening-end" aria-hidden="true" />
        <aside
          id="preview-scope"
          className="container opening-scope"
          aria-label="حدود المعاينة الخاصة"
        >
          <p className="eyebrow">
            <bdi>R04 / H01</bdi> · حدود المعاينة
          </p>
          <h2>العتبة الأولى فقط.</h2>
          <p id="opening-media-note">
            مواد مؤقتة للمعاينة الخاصة. هذه معاينة الافتتاحية. المونتاج التجريبي
            حركة ثنائية الأبعاد لصور أصلية، وليس الفيلم الأصلي. هوية العقار
            وحقوق النشر النهائية بانتظار الاعتماد.
          </p>
          <div className="opening-scope-grid">
            <div id="booking">
              <h3>تحقّق من التوفّر</h3>
              <p>
                وجهة الحجز محجوزة هنا للفيلا المميزة. لا تقويم أو دفع أو قبول
                طلبات في هذه المرحلة.
              </p>
            </div>
            <div id="preview-collection">
              <h3>مجموعة ثرا</h3>
              <p>
                الفيلا المميزة للحجز؛ فيلا الريف وفيلا الأناقة وفيلا الهدوء
                للاستفسار. عرض المجموعة لم يُبنَ بعد.
              </p>
            </div>
            <div id="preview-owners">
              <h3>خدمات الملاك</h3>
              <p>
                تأتي صفحة الملاك في مرحلتها المستقلة. لا نموذج إرسال أو إشعار
                فعلي هنا.
              </p>
            </div>
          </div>
          <nav aria-label="أدوات مراجعة المعاينة">
            <Link href="/design-system" prefetch={false} className="text-link">
              نظام التصميم <Icon name="arrow" />
            </Link>
            <Link href="/motion-lab" prefetch={false} className="text-link">
              مختبر الحركة <Icon name="arrow" />
            </Link>
          </nav>
        </aside>
      </main>
    </>
  );
}
