import type { Metadata } from "next";
import { englishMeta } from "../../lib/seo";
import { englishRobots, languageAlternates } from "../../lib/i18n";
import DocPage from "../_components/DocPage";

// Text: app/en/_content/refund.md (placeholder until the final English text is pasted there).
const title = "Cancellation and Refund Policy";
const description = "How to cancel a CCHUB subscription and how refund requests are handled.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/en/refund", languages: languageAlternates("/refund") },
  robots: englishRobots("/refund"),
  ...englishMeta(`${title} | CCHUB`, description, "/en/refund"),
};

export default function EnglishRefundPage() {
  return <DocPage name="refund" fallbackTitle={title} />;
}
