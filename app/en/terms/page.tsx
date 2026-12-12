import type { Metadata } from "next";
import { englishMeta } from "../../lib/seo";
import { englishRobots, languageAlternates } from "../../lib/i18n";
import DocPage from "../_components/DocPage";

// Text: app/en/_content/terms.md (Dana's draft, T-N085 batch 1; legal text, waiting for Shiri's review).
// Stays noindex and out of the sitemap and hreflang until EN_PAGES["/terms"].ready is set to true.
const title = "Terms of Use | CCHUB";
const description = "The terms for using the CCHUB website and system, including accounts, subscriptions, the free trial, payments, data and integrations.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/en/terms", languages: languageAlternates("/terms") },
  robots: englishRobots("/terms"),
  ...englishMeta(title, "Terms for using the CCHUB website and system: account, subscription, free trial, payments, data and integrations.", "/en/terms"),
};

export default function EnglishTermsPage() {
  return <DocPage name="terms" fallbackTitle={"Terms of Use"} />;
}
