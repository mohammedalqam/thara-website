import type { Metadata } from "next";
import Link from "next/link";
import { Suspense, type CSSProperties } from "react";
import { heroMedia } from "@/content/hero-media";
import { OpeningHeader } from "@/components/home/opening-header";
import { HeroVideo } from "@/components/home/hero-video";
import { FeaturedReveal } from "@/components/home/featured-reveal";
import { VillaFacts } from "@/components/home/villa-facts";
import { HomeGallery } from "@/components/home/home-gallery";
import { HomeStory } from "@/components/home/home-story";
import { inquiryHref } from "@/content/release";
import { Icon } from "@/components/ui/icon";
import "./opening.css";
export const metadata: Metadata = {
  title: "ثرا — دفتر المكان | معرض R07",
  description:
    "معاينة خاصة متصلة من الافتتاحية إلى المعرض. الصور والحقائق التجريبية مؤقتة.",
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
                  <Link className="button" href="#booking" prefetch={false}>
                    استفسر عن الإقامة <Icon name="arrow" />
                  </Link>
                  <Link
                    className="text-link"
                    href="#preview-collection"
                    prefetch={false}
                  >
                    اكتشف الفلل <Icon name="arrow" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <noscript>
            <style>{`.opening-playback{display:none}`}</style>
          </noscript>
        </section>
        <div id="opening-end" aria-hidden="true" />
        <HomeStory />
        <FeaturedReveal />
        <VillaFacts />
        <HomeGallery />
        <aside
          id="preview-scope"
          className="container opening-scope"
          aria-label="حدود المعاينة الخاصة"
        >
          <p className="eyebrow">
            <bdi>R07 / H01–H06</bdi> · حدود المعاينة
          </p>
          <p id="opening-media-note">
            معاينة خاصة بمواد مؤقتة. الفيلم مونتاج متحرك من صور أصلية، ريثما يصل
            الفيديو الحقيقي وحقوقه. صور أريحا وإذن استخدامها مؤكّدان من المالك؛
            استبدال الأصول المؤقتة مطلوب للقبول النهائي. صور المميزة وحقائقها في
            هذه المعاينة تجريبية ولا توثق العقار.
          </p>
          <div className="opening-scope-grid">
            <div id="booking">
              <h3>استفسر عن الإقامة</h3>
              <p>
                للاستفسار عن الإقامة والتوفّر، تواصلوا مع ثرا عبر واتساب. لا يوجد
                تأكيد آلي أو دفع إلكتروني.
              </p>
              <a
                className="text-link"
                href={inquiryHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                تواصل عبر واتساب <Icon name="arrow" />
              </a>
            </div>
            <div id="preview-collection">
              <h3>مجموعة ثرا</h3>
              <p>
                المميزة والريف والأناقة والهدوء؛ الاستفسارات عبر واتساب. عرض
                المجموعة في مرحلته اللاحقة.
              </p>
            </div>
            <div id="preview-owners">
              <h3>خدمات الملاك</h3>
              <p>صفحة مستقلة في مرحلتها المخصّصة؛ لا إرسال أو إشعار فعلي هنا.</p>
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
