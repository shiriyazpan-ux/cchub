"use client";

import type { ReactNode } from "react";
import { trackCta } from "../lib/analytics";
import { currencyHref, useCurrency } from "./Money";

export default function AnalyticsLink({ href, className, location, lang = "he", children }: {
  href: string; className: string; location: "pricing_monthly" | "pricing_yearly" | "pricing_footer"; lang?: "he" | "en"; children: ReactNode;
}) {
  // Sign-up links also carry the displayed currency (&currency=ils|usd|gbp|eur) for the app.
  const currency = useCurrency(lang);
  const target = href.startsWith("https://mycchub.app/register") ? currencyHref(href, currency, lang) : href;
  return <a href={target} className={className} onClick={() => {
    // Extract only checked plan/billing enums; never send href or visible text.
    try {
      const url = new URL(href, "https://web.mycchub.app");
      trackCta({ location, plan: url.searchParams.get("plan") || undefined, billing: url.searchParams.get("billing") || undefined });
    } catch { /* Analytics must never interrupt navigation. */ }
  }}>{children}</a>;
}
