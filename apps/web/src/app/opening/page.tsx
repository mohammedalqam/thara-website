import type { Metadata } from "next";
import Link from "next/link";
import { Suspense, type CSSProperties } from "react";
import { heroMedia } from "@/content/hero-media";
import { SiteHeader } from "@/components/navigation/site-chrome";
import { HeroVideo } from "@/components/home/hero-video";
import { FeaturedReveal } from "@/components/home/featured-reveal";
import { VillaFacts } from "@/components/home/villa-facts";
import { HomeGallery } from "@/components/home/home-gallery";
import { HomeInquiry } from "@/components/home/home-inquiry";
import { HomeStory } from "@/components/home/home-story";
import { Icon } from "@/components/ui/icon";
import { VillaIndex } from "@/components/home-complete/villa-index";
import { HomeEnding } from "@/components/home-complete/home-ending";
import "./opening.css";
export const metadata: Metadata = {
  title: "ثرا — بين الضوء والظل | الرئيسية",
  description:
    "معاينة خاصة متصلة من الافتتاحية إلى الاستفسار عبر واتساب. الأصول مؤقتة.",
};
export default function OpeningPreview() {
  return (
    <>
      <Suspense>
        <SiteHeader current="home" skipTo="opening-title" />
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
        <HomeInquiry />
        <VillaIndex />
        <HomeEnding />
        <p id="opening-media-note" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)" }}>معاينة خاصة بمواد مؤقتة؛ الصور لا تثبت هوية العقار، والفيلم مونتاج من صور وليس الفيديو النهائي.</p>
      </main>
    </>
  );
}
