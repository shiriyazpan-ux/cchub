import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { OG_IMAGE } from "../lib/seo";

// A 404 has no address of its own: no canonical, hreflang or og:url pointing at the
// home page. noindex is set explicitly: Next.js adds one to every 404, but it was missing
// from the production HTML, so it is not relied on.
export const metadata: Metadata = {
  title: "העמוד לא נמצא",
  robots: { index: false, follow: false },
  alternates: null,
  openGraph: {
    title: "העמוד לא נמצא | CCHUB",
    siteName: "CCHUB",
    locale: "he_IL",
    type: "website",
    images: [OG_IMAGE],
  },
};

export default function NotFound() {
  return (
    <main dir="rtl" className="min-h-screen bg-[#F6FAFF] text-[#071B4D]">
      <section className="cchub-container flex min-h-screen items-center justify-center py-16">
        <div className="mx-auto max-w-3xl rounded-[34px] border border-blue-100 bg-white p-10 text-center shadow-2xl">
          <Link href="/" className="cchub-brand justify-center" aria-label="CCHUB - עמוד הבית">
            <span className="cchub-logo-frame">
              <Image src="/cchub-logo.png" alt="CCHUB" width={42} height={42} className="cchub-logo" />
            </span>
            <span className="cchub-brand-text">CCHUB</span>
          </Link>

          <div className="mt-8 text-7xl font-black text-blue-100">404</div>

          <h1 className="mt-4 text-4xl font-black">העמוד שחיפשת לא נמצא</h1>

          <p className="mx-auto mt-4 max-w-2xl leading-8 text-slate-600">
            ייתכן שהקישור השתנה, שהעמוד עדיין לא נפתח, או שהכתובת הוקלדה לא נכון.
            אפשר לחזור לעמוד הבית או לעבור לעמודי האתר המרכזיים.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link className="cchub-button-primary" href="/">חזרה לעמוד הבית</Link>
            <a className="cchub-button-secondary" href="/features">יכולות המערכת</a>
            <a className="cchub-button-secondary" href="/pricing">מחירים</a>
            <a className="cchub-button-secondary" href="/tutorials">מדריכים</a>
          </div>
        </div>
      </section>
    </main>
  );
}
