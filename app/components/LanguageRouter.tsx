"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { savedLanguage, rememberLanguage } from "../lib/lang";

// Suggests the English site to English-speaking visitors who arrive from Google (T-N064).
//
// "redirect": a client-side replace of "/" with "/en" (no server redirect, so the Hebrew page
//             that crawlers fetch is unchanged: same HTML, same canonical, same hreflang).
// "banner":   no redirect, shows a small dismissible bar instead (Google's preferred pattern).
// One word to change. The conditions below are identical in both modes.
const MODE: "redirect" | "banner" = "redirect";

const BOT = /bot|crawl|spider|slurp|googlebot|adsbot|mediapartners|lighthouse|pagespeed|headless|prerender|facebookexternalhit|preview/i;
const SESSION_KEY = "cchub_lang_suggested";

function shouldSuggestEnglish(): boolean {
  if (typeof window === "undefined") return false;
  if (BOT.test(navigator.userAgent) || navigator.webdriver) return false;
  if (savedLanguage()) return false; // the visitor already chose, a click on "עברית" / "English" wins
  try { if (sessionStorage.getItem(SESSION_KEY)) return false; } catch { /* ignore */ }
  let host = "";
  try { host = new URL(document.referrer).hostname; } catch { return false; }
  if (!/(^|\.)google\.(com|co\.[a-z]{2}|com\.[a-z]{2}|[a-z]{2,3})$/i.test(host)) return false;
  const preferred = (navigator.languages?.length ? navigator.languages : [navigator.language])[0] || "";
  return /^en(-|$)/i.test(preferred); // first preference is English (so not Hebrew)
}

export default function LanguageRouter() {
  const pathname = usePathname();
  const [banner, setBanner] = useState(false);

  useEffect(() => {
    if (pathname !== "/" || !shouldSuggestEnglish()) return;
    try { sessionStorage.setItem(SESSION_KEY, "1"); } catch { /* ignore */ }
    if (MODE === "redirect") {
      window.location.replace(`/en${window.location.search}`);
    } else {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- browser-only signals (referrer, language) are read once after mount
      setBanner(true);
    }
  }, [pathname]);

  if (!banner) return null;
  return (
    <div dir="ltr" lang="en" role="region" aria-label="Language suggestion" className="cchub-lang-banner">
      <span>This site is also available in English.</span>
      <a href="/en" onClick={() => rememberLanguage("en")} className="cchub-lang-banner-go">Continue in English</a>
      <button type="button" aria-label="Dismiss" onClick={() => { rememberLanguage("he"); setBanner(false); }}>×</button>
    </div>
  );
}
