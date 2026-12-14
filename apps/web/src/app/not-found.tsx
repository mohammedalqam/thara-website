import Link from "next/link";
export default function NotFound() {
  return (
    <main className="container missing">
      <p className="eyebrow">
        <bdi>404 / R02</bdi>
      </p>
      <h1>هذه الصفحة لم تُبنَ بعد.</h1>
      <p>المتاح الآن هو الافتتاحية ونظام التصميم ومختبر الحركة.</p>
      <Link className="text-link" href="/design-system">
        العودة إلى المعاينة <span aria-hidden="true">←</span>
      </Link>
    </main>
  );
}
