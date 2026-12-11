import type { Metadata } from "next";
import { englishMeta } from "../../lib/seo";
import { englishRobots, languageAlternates } from "../../lib/i18n";
import DocPage from "../_components/DocPage";

// Text: app/en/_content/privacy.md (placeholder until the final English text is pasted there).
const title = "Privacy Policy";
const description = "How CCHUB collects, uses and protects personal information on the website and in the service.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/en/privacy", languages: languageAlternates("/privacy") },
  robots: englishRobots("/privacy"),
  ...englishMeta(`${title} | CCHUB`, description, "/en/privacy"),
};

export default function EnglishPrivacyPage() {
  return <DocPage name="privacy" fallbackTitle={title} />;
}
