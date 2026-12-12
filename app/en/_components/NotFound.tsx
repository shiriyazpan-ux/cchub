import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { OG_IMAGE_EN } from "../../lib/seo";

// English 404 content and metadata, used by app/global-not-found.tsx for unknown /en/... addresses.
// Same look as the Hebrew 404 in
// app/(he)/not-found.tsx; no canonical or hreflang. noindex is set explicitly: Next.js adds one to
// every 404, but it was missing from the production HTML, so it is not relied on.
export const notFoundMetadata: Metadata = {
  title: { absolute: "Page not found | CCHUB" },
  description: "The page you are looking for could not be found.",
  robots: { index: false, follow: false },
  alternates: null,
  openGraph: {
    title: "Page not found | CCHUB",
    description: "The page you are looking for could not be found.",
    siteName: "CCHUB",
    locale: "en_US",
    type: "website",
    images: [OG_IMAGE_EN],
  },
};

export default function EnglishNotFound() {
  return (
    <main dir="ltr" className="min-h-screen bg-[#F6FAFF] text-[#071B4D]">
      <section className="cchub-container flex min-h-screen items-center justify-center py-16">
        <div className="mx-auto max-w-3xl rounded-[34px] border border-blue-100 bg-white p-6 text-center shadow-2xl sm:p-10">
          <Link href="/en" className="cchub-brand justify-center" aria-label="CCHUB - Home">
            <span className="cchub-logo-frame">
              <Image src="/cchub-logo.png" alt="CCHUB" width={42} height={42} className="cchub-logo" />
            </span>
            <span className="cchub-brand-text">CCHUB</span>
          </Link>

          <div className="mt-8 text-7xl font-black text-blue-100">404</div>

          <h1 className="mt-4 text-4xl font-black">Page not found</h1>

          <p className="mx-auto mt-4 max-w-2xl leading-8 text-slate-600">
            The link may have changed, the page may not exist yet, or the address was typed incorrectly.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link className="cchub-button-primary" href="/en">Back to the home page</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
