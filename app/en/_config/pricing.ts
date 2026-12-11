// Prices (ILS / USD / GBP / EUR) now live in app/lib/currency.ts, one table for every language.
// This file only builds the English sign-up link.

// Sign-up in the CCHUB app. `lang=en` is not read by the app yet (checked in the
// 11.11 code backup: the app language comes from localStorage or the user profile,
// default Hebrew). It is sent so the app can open in English once it supports it.
export function registerUrl(plan?: "solo-pro" | "premium" | "enterprise", billing?: "month" | "year") {
  const url = new URL("https://mycchub.app/register");
  if (plan) url.searchParams.set("plan", plan);
  if (billing) url.searchParams.set("billing", billing);
  url.searchParams.set("lang", "en");
  return url.toString();
}

export const LOGIN_URL_EN = "https://mycchub.app/login";
