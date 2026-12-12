import type { Metadata } from "next";
import { englishMeta } from "../../lib/seo";
import { englishRobots, languageAlternates } from "../../lib/i18n";
import DocPage from "../_components/DocPage";

// Text: app/en/_content/privacy.md (Dana's draft, T-N085 batch 1; legal text, waiting for Shiri's review).
// Stays noindex and out of the sitemap and hreflang until EN_PAGES["/privacy"].ready is set to true.
const title = "Privacy Policy | CCHUB";
const description = "How CCHUB handles information on its website and system: business data, payments, integrations, cookies and your choices.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/en/privacy", languages: languageAlternates("/privacy") },
  robots: englishRobots("/privacy"),
  ...englishMeta(title, "CCHUB's privacy policy for the website, the system, business information, payments and integrations.", "/en/privacy"),
};

export default function EnglishPrivacyPage() {
  return <DocPage name="privacy" fallbackTitle={"Privacy Policy"} />;
}
