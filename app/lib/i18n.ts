import type { Metadata } from "next";

// English pages live under /en. Everything else on the site is Hebrew.
export function isEnglishPath(pathname: string | null | undefined): boolean {
  return !!pathname && (pathname === "/en" || pathname.startsWith("/en/"));
}

// Hebrew page -> English page. `ready: false` means the English page is not approved yet
// (placeholder text, or a legal text waiting for review): it is noindex, left out of the
// sitemap and of hreflang. The page still exists and the language switch still leads to it.
// Flip to true once the final text/price is approved.
export const EN_PAGES = {
  "/": { en: "/en", ready: true },
  "/features": { en: "/en/features", ready: true }, // T-N085 batch 1
  "/pricing": { en: "/en/pricing", ready: true }, // T-N085 batch 1
  "/faq": { en: "/en/faq", ready: true }, // T-N085 batch 1
  "/tutorials": { en: "/en/tutorials", ready: true }, // T-N085 batch 2
  "/tutorials/add-client": { en: "/en/tutorials/add-client", ready: true }, // T-N085 batch 2
  "/tutorials/import-excel": { en: "/en/tutorials/import-excel", ready: true }, // T-N085 batch 2
  "/tutorials/add-task": { en: "/en/tutorials/add-task", ready: true }, // T-N085 batch 2
  "/tutorials/time-costs": { en: "/en/tutorials/time-costs", ready: true }, // T-N085 batch 2
  "/tutorials/close-task": { en: "/en/tutorials/close-task", ready: true }, // T-N085 batch 2
  "/tutorials/daily-workflow": { en: "/en/tutorials/daily-workflow", ready: true }, // T-N085 batch 2
  "/tutorials/client-documents": { en: "/en/tutorials/client-documents", ready: true }, // T-N085 batch 2
  "/tutorials/save-passwords": { en: "/en/tutorials/save-passwords", ready: true }, // T-N085 batch 2
  "/tutorials/digital-assets": { en: "/en/tutorials/digital-assets", ready: true }, // T-N085 batch 2
  "/tutorials/custom-terms": { en: "/en/tutorials/custom-terms", ready: true }, // T-N085 batch 2
  "/tutorials/make-zapier": { en: "/en/tutorials/make-zapier", ready: true }, // T-N085 batch 2
  "/tutorials/user-permissions": { en: "/en/tutorials/user-permissions", ready: true }, // T-N085 batch 2
  "/terms": { en: "/en/terms", ready: false }, // text is in, waits for legal review (Shiri)
  "/privacy": { en: "/en/privacy", ready: false }, // text is in, waits for legal review (Shiri)
  "/refund": { en: "/en/refund", ready: false }, // text is in, waits for legal review (Shiri)
} as const;

export type HebrewPath = keyof typeof EN_PAGES;

// Visitors whose language is neither Hebrew nor English get the English page.
// One switch: set to "he" to send them to the Hebrew site instead.
const X_DEFAULT: "en" | "he" = "en";

export function hebrewFor(enPath: string): string {
  const match = (Object.keys(EN_PAGES) as HebrewPath[]).find((he) => EN_PAGES[he].en === enPath);
  return match ?? "/";
}

// hreflang links for a Hebrew/English pair. Empty while the English page is a placeholder.
export function languageAlternates(hePath: HebrewPath): NonNullable<Metadata["alternates"]>["languages"] | undefined {
  const page = EN_PAGES[hePath];
  if (!page.ready) return undefined;
  return { he: hePath, en: page.en, "x-default": X_DEFAULT === "en" ? page.en : hePath };
}

// robots for an English page: noindex while it is still a placeholder.
export function englishRobots(hePath: HebrewPath): Metadata["robots"] {
  return EN_PAGES[hePath].ready ? { index: true, follow: true } : { index: false, follow: true };
}
