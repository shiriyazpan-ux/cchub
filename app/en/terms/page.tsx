import type { Metadata } from "next";
import { englishMeta } from "../../lib/seo";
import { englishRobots, languageAlternates } from "../../lib/i18n";
import DocPage from "../_components/DocPage";

// Text: app/en/_content/terms.md (placeholder until the final English text is pasted there).
const title = "Terms of Use";
const description = "Terms of use for the CCHUB website and service: account, subscription, free trial, payments, data and integrations.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/en/terms", languages: languageAlternates("/terms") },
  robots: englishRobots("/terms"),
  ...englishMeta(`${title} | CCHUB`, description, "/en/terms"),
};

export default function EnglishTermsPage() {
  return <DocPage name="terms" fallbackTitle={title} />;
}
