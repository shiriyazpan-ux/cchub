import type { Metadata } from "next";
import { englishMeta } from "../../lib/seo";
import { englishRobots, languageAlternates } from "../../lib/i18n";
import DocPage from "../_components/DocPage";

// Text: app/en/_content/faq.md (placeholder until the final English text is pasted there).
const title = "Frequently asked questions";
const description = "FAQ: CCHUB plans, free trial, Excel import and export, automations and permissions.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/en/faq", languages: languageAlternates("/faq") },
  robots: englishRobots("/faq"),
  ...englishMeta(`${title} | CCHUB`, description, "/en/faq"),
};

export default function EnglishFaqPage() {
  return <DocPage name="faq" fallbackTitle={title} trialCta />;
}
