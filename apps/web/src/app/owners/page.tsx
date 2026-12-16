import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { InquiryRecovery } from "@/components/ui/inquiry-recovery";
import { VillaPicture } from "@/components/villa/villa-picture";
import { OwnersMotion } from "@/components/owners/owners-motion";
import { ownerFaq, ownerInquiryHref, ownerRefinementMedia, ownerMessage, ownerPreview, ownerQuestions, ownerSteps, ownerTopics } from "@/content/owners-preview";
import styles from "@/components/owners/owners.module.css";

export const metadata: Metadata = {
  title: "خدمات الملاك | ثرا — معاينة R16",
  description: "معاينة خاصة لصفحة التعاون مع أصحاب الفلل في أريحا. نطاق الخدمات قيد الاعتماد.",
  robots: { index: false, follow: false, nocache: true },
};

export default function OwnersPage() {
  return (
    <div className={styles.page}>
      <a className="skip-link" href="#owners-title">تجاوز إلى المحتوى</a>
      <header className={styles.header}>
        <div className={`container ${styles.headerInner}`}>
          <Link href="/opening" prefetch={false} className="wordmark" aria-label="ثرا، الرئيسية">ثرا<span lang="en">THARA</span></Link>
          <nav aria-label="تنقل الملاك" className={styles.nav}>
            <Link href="/villas" prefetch={false}>مجموعة الفلل</Link>
            <a href="#owners-title" aria-current="page">خدمات الملاك</a>
          </nav>
          <a href="#partner" className="text-link"><span>ابدأ الحديث معنا</span> <Icon name="arrow" /></a>
        </div>
      </header>
      <main>
        <section data-owner-scene="O01" data-theme="dark" className={styles.hero} aria-labelledby="owners-title">
          <div className={`container ${styles.heroInner}`}>
            <div className={styles.heroCopy}>
              <p className={styles.chapter}>ثرا / لأصحاب الفلل</p>
              <h1 id="owners-title" data-owner-motion="title" tabIndex={-1}>تعاون يبدأ<br /><span>بفهم فيلتكم.</span></h1>
              <p className={styles.lead}>لكل فيلا طابعها. نناقش معكم طريقة تقديم المكان للضيوف ونطاق التعاون الذي يناسب احتياجاتكم، قبل أي اتفاق.</p>
              <a href="#partner" className="button"><span>ابدأ الحديث معنا</span> <Icon name="arrow" /></a>
              <p className={styles.notice}>لأصحاب الفلل في أريحا · نطاق الخدمات والشروط التفصيلية قيد الاعتماد.</p>
            </div>
            <div className={styles.heroArt} data-owner-motion="hero">
              <VillaPicture photo={ownerRefinementMedia.hero} caption={ownerPreview.imageNotice} priority compactDesktop responsiveSizes={{desktop:"(min-width: 1440px) 600px, 46vw",mobile:"(min-width: 704px) 43vw, (min-width: 600px) calc(100vw - 64px), min(calc(100vw - 40px), 44svh)"}} />
            </div>
          </div>
        </section>

        <section data-owner-scene="O02" className={`container ${styles.questions}`} aria-labelledby="owners-questions">
          <div>
            <p className="eyebrow">وجهة نظر المالك / ٠٢</p>
            <h2 id="owners-questions">ما الذي يجعل<br />عرض الفيلا واضحاً؟</h2>
          </div>
          <ol className={styles.questionList}>
            {ownerQuestions.map((question, i) => (
              <li key={question}><bdi aria-hidden="true">{["٠١", "٠٢", "٠٣"][i]}</bdi><p>{question}</p></li>
            ))}
          </ol>
        </section>

        <section data-owner-scene="O03" className={`container ${styles.method}`} aria-labelledby="owners-method">
          <div className={styles.methodCopy}>
            <p className="eyebrow">منهج التعاون / ٠٣</p>
            <h2 id="owners-method">المكان أولاً.<br />ثم طريقة تقديمه.</h2>
            <p className={styles.lead}>لكل فيلا تفاصيلها، ولكل مالك أولوياته.</p>
            <p>نناقش تفاصيل فيلتكم وأهدافكم ونحدد نطاق تعاون مناسب قبل البدء. لا نضع خدمة أو التزاماً ضمن الاتفاق قبل أن يكون واضحاً للطرفين.</p>
            <Link href="/villas" className="text-link" prefetch={false}><span>تعرّفوا إلى مجموعة ثرا</span> <Icon name="arrow" /></Link>
          </div>
          <VillaPicture photo={ownerRefinementMedia.method} caption={ownerPreview.imageNotice} className={styles.methodArt} compactDesktop responsiveSizes={{desktop:"(min-width: 1440px) 720px, 55vw",mobile:"(min-width: 704px) 46vw, calc(100vw - 40px)"}} />
        </section>

        {/* O04 deliberately absent: no approved completed-work proof. */}
        <section data-owner-scene="O05" className={styles.scope} aria-labelledby="owners-scope">
          <div className={`container ${styles.scopeInner}`}>
            <div className={styles.scopeIntro}>
              <p className="eyebrow">المسؤوليات / ٠٥</p>
              <h2 id="owners-scope">نتفق على التفاصيل<br />قبل أن نبدأ.</h2>
              <p>هذه محاور لمناقشة نطاق التعاون، وليست قائمة خدمات معتمدة. نتفق على دور كل طرف والشروط قبل البدء.</p>
            </div>
            <dl className={styles.scopeList} data-owner-scope="discussion-only" aria-label="محاور للنقاش وليست خدمات معتمدة">
              {ownerTopics.map((topic, i) => (
                <div key={topic.title}>
                  <dt><span aria-hidden="true" className={styles.number}>{["٠١", "٠٢", "٠٣", "٠٤"][i]}</span><span>{topic.title}</span></dt><dd>{topic.description}</dd>
                </div>
              ))}
            </dl>
            <a href="#partner" className={`text-link ${styles.scopeAction}`}><span>ناقشوا نطاق التعاون</span> <Icon name="arrow" /></a>
          </div>
        </section>

        <section data-owner-scene="O06" className={`container ${styles.journey}`} aria-labelledby="owners-journey">
          <p className="eyebrow">رحلة التعاون / ٠٦</p>
          <h2 id="owners-journey">من الحديث الأول<br />إلى بدء العمل.</h2>
          <p className={styles.notice}>مسار تعاون مقترح للمناقشة، وليس وعداً بقبول الفيلا.</p>
          <div className={styles.journeyTrack} data-owner-journey>
            <span aria-hidden="true" className={styles.track} data-owner-motion="line" />
            <ol className={styles.steps}>
              {ownerSteps.map((step) => (
                <li key={step.number}>
                  <bdi className={styles.stepNumber} aria-hidden="true">{step.number}</bdi>
                  <h3>{step.title}</h3><p>{step.description}</p>
                  <dl className={styles.stepDetails}><div><dt>المسؤول</dt><dd>{step.actor}</dd></div><div><dt>النتيجة المقترحة</dt><dd>{step.outcome}</dd></div></dl>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section data-owner-scene="O07" className={`container ${styles.faq}`} aria-labelledby="owners-faq">
          <div>
            <p className="eyebrow">أسئلة الملاك / ٠٧</p>
            <h2 id="owners-faq">أسئلة أصحاب الفلل.</h2>
          </div>
          <div className={styles.faqList}>
            {ownerFaq.map(({ question, answer }) => (
              <details key={question}><summary><span>{question}</span><Icon name="plus" /></summary><p>{answer}</p></details>
            ))}
          </div>
        </section>

        <section data-owner-scene="O08" id="partner" className={`container ${styles.partner}`} aria-labelledby="owners-partner">
          <div className={styles.partnerCopy}>
            <p className="eyebrow">باب الشراكة / ٠٨</p>
            <h2 id="owners-partner">حدّثونا<br />عن فيلتكم.</h2>
            <p>أرسلوا تعريفاً أولياً بالمكان وطبيعة التعاون الذي ترغبون في مناقشته.</p>
            <p className={styles.notice}>التواصل عبر واتساب مباشرة، وليس نموذجاً يُرسل من الموقع.</p>
          </div>
          <div className={styles.letter} data-owner-handoff="whatsapp" aria-labelledby="owner-letter-title">
            <div className={styles.letterTop}><h3 id="owner-letter-title">مراسلات ثرا</h3><span>استفسار مالك / ٠٨</span></div>
            <div className={styles.letterBody}>
              <p className={styles.notice}>رسالة مقترحة للمراجعة</p>
              <p className={styles.message} data-owner-message>{ownerMessage}</p>
              <p>بعد فتح واتساب، أضيفوا ما يناسبكم من هذه التفاصيل:</p>
              <ul className={styles.ownerDetails}>
                <li>اسم الفيلا أو وصف مختصر لها.</li>
                <li>المنطقة العامة، دون عنوان دقيق.</li>
                <li>هدف التعاون ورابط عام للفيلا إن توفر.</li>
              </ul>
            </div>
            <a className="button" data-owner-inquiry href={ownerInquiryHref} target="_blank" rel="noopener noreferrer" aria-describedby="owner-handoff-note"><span>ابدأ الحديث عبر واتساب</span> <Icon name="arrow" /></a>
            <p id="owner-handoff-note" className={styles.notice}>يفتح الرابط واتساب لتراجعوا الرسالة وترسلوها بأنفسكم. لا يستقبل الموقع بياناتكم أو يرسل الطلب تلقائياً. لا ترسلوا مستندات أو معلومات حساسة؛ التواصل ليس قبولاً للفيلا أو التزاماً تعاقدياً.</p>
            <div className={styles.ownerRecovery}>
              <InquiryRecovery className={styles.notice} />
              <a href={ownerInquiryHref} data-owner-retry className="text-link" target="_blank" rel="noopener noreferrer"><span>أعد فتح واتساب</span> <Icon name="arrow" /></a>
            </div>
            <p className={styles.notice}>بيان الخصوصية النهائي قيد الاعتماد. <Link href="/privacy" className="text-link" prefetch={false}>معاينة بيان الخصوصية</Link></p>
          </div>
        </section>

        <section data-owner-scene="O09" data-theme="dark" className={styles.finale} aria-labelledby="owners-end">
          <div className={`container ${styles.finaleInner}`}>
            <div><p className="eyebrow">ثرا / تعاون</p><h2 id="owners-end">لنبدأ بفهم المكان.</h2></div>
            <div className={styles.finaleActions}>
              <p>تواصلوا معنا لمناقشة شكل التعاون الذي يناسب فيلتكم.</p>
              <a href="#partner" className="button"><span>ابدأ الحديث</span> <Icon name="arrow" /></a>
              <a href={ownerInquiryHref} data-owner-inquiry className="text-link" target="_blank" rel="noopener noreferrer"><span>واتساب الملاك</span> <Icon name="arrow" /></a>
            </div>
          </div>
          <footer className={`container ${styles.footer}`}>
            <Link href="/opening" className="wordmark" prefetch={false}>ثرا</Link>
            <span>أريحا، فلسطين</span>
            <Link href="/about" prefetch={false} className="text-link">عن ثرا</Link>
            <Link href="/contact" prefetch={false} className="text-link">تواصل معنا</Link>
            <Link href="/villas" className="text-link" prefetch={false}><span>مجموعة الفلل</span> <Icon name="arrow" /></Link>
          </footer>
        </section>
      </main>
      <OwnersMotion />
    </div>
  );
}
