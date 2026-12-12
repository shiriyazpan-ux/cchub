"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { hebrewFor, isEnglishPath } from "../lib/i18n";

const hebrewLinks = [
  { href: "/features", label: "יכולות המערכת" },
  { href: "/pricing", label: "מחירים" },
  { href: "/faq", label: "שאלות נפוצות" },
  { href: "/terms", label: "תנאי שימוש" },
  { href: "/privacy", label: "מדיניות פרטיות" },
  { href: "/refund", label: "מדיניות ביטול והחזרים" },
  { href: "/accessibility", label: "הצהרת נגישות" },
];

// English pages. The accessibility statement exists only in Hebrew, so it is marked as a Hebrew link.
// Tutorials are in English (T-N085 batch 2). No link to articles until their English versions exist (stages 3-4).
const englishLinks: { href: string; label: string; hebrew?: boolean }[] = [
  { href: "/en/features", label: "Features" },
  { href: "/en/tutorials", label: "Tutorials" },
  { href: "/en/pricing", label: "Pricing" },
  { href: "/en/faq", label: "FAQ" },
  { href: "/en/terms", label: "Terms of use" },
  { href: "/en/privacy", label: "Privacy policy" },
  { href: "/en/refund", label: "Cancellation and refund policy" },
  { href: "/accessibility", label: "Accessibility statement (Hebrew)", hebrew: true },
];

export default function SiteFooter() {
  const pathname = usePathname();
  const english = isEnglishPath(pathname);
  const links: { href: string; label: string; hebrew?: boolean }[] = english ? englishLinks : hebrewLinks;

  return (
    <footer className="cchub-footer" dir={english ? "ltr" : "rtl"} lang={english ? "en" : "he"}>
      <div className="cchub-container flex flex-col items-center justify-between gap-4 text-sm text-blue-100 md:flex-row">
        <div className="font-en font-bold">© 2026 CCHUB</div>

        <div className="flex flex-wrap items-center justify-center gap-5">
          {english
            ? <Link href={hebrewFor(pathname ?? "/en")} lang="he" hrefLang="he">עברית</Link>
            : <Link href="/">עמוד הבית</Link>}
          {links.map((link) => (
            <a key={link.href} href={link.href} {...(link.hebrew ? { hrefLang: "he" } : {})}>{link.label}</a>
          ))}
          <a className="font-en" dir="ltr" href="mailto:mycchubapp@gmail.com">mycchubapp@gmail.com</a>
        </div>
      </div>
    </footer>
  );
}
