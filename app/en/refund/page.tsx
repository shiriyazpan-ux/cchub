import type { Metadata } from "next";
import { englishMeta } from "../../lib/seo";
import { englishRobots, languageAlternates } from "../../lib/i18n";
import DocPage from "../_components/DocPage";

// Text: app/en/_content/refund.md (Dana's draft, T-N085 batch 1; legal text, waiting for Shiri's review).
// Stays noindex and out of the sitemap and hreflang until EN_PAGES["/refund"].ready is set to true.
const title = "Cancellation and Refund Policy | CCHUB";
const description = "How to cancel a CCHUB subscription, how long it stays active, and how refund requests are handled through Paddle.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/en/refund", languages: languageAlternates("/refund") },
  robots: englishRobots("/refund"),
  ...englishMeta(title, "How to cancel a CCHUB subscription, how long it stays active, and how refund requests are handled through Paddle.", "/en/refund"),
};

export default function EnglishRefundPage() {
  return <DocPage name="refund" fallbackTitle={"Cancellation and Refund Policy"} />;
}
