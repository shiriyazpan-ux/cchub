// Display currencies for plan prices (T-N064).
// The values come from the Paddle price table created on 11.12.2026
// (USD base; GBP override for GB; EUR override for IE, DE, FR, NL, IT, ES).
// ILS are the existing shekel prices. No other currency and no conversion is
// shown: a price that is not in this table is never displayed.
export type Currency = "ILS" | "USD" | "GBP" | "EUR";
export type PlanSlug = "solo-pro" | "premium" | "enterprise";
export type Billing = "month" | "year";

export const CURRENCIES: Currency[] = ["ILS", "USD", "GBP", "EUR"];

export const PRICES: Record<Currency, Record<PlanSlug, Record<Billing, number>>> = {
  ILS: {
    "solo-pro": { month: 99, year: 990 },
    premium: { month: 199, year: 1990 },
    enterprise: { month: 399, year: 3990 },
  },
  USD: {
    "solo-pro": { month: 25, year: 250 },
    premium: { month: 49, year: 490 },
    enterprise: { month: 99, year: 990 },
  },
  GBP: {
    "solo-pro": { month: 22, year: 220 },
    premium: { month: 45, year: 450 },
    enterprise: { month: 89, year: 890 },
  },
  EUR: {
    "solo-pro": { month: 29, year: 290 },
    premium: { month: 55, year: 550 },
    enterprise: { month: 109, year: 1090 },
  },
};

export const SYMBOL: Record<Currency, string> = { ILS: "₪", USD: "$", GBP: "£", EUR: "€" };

// Value of the `currency` query parameter on the sign-up link (read by the app, see the T-N064 report).
export const CURRENCY_PARAM: Record<Currency, string> = { ILS: "ils", USD: "usd", GBP: "gbp", EUR: "eur" };

export function formatPrice(currency: Currency, plan: PlanSlug, billing: Billing): string {
  const amount = PRICES[currency][plan][billing].toLocaleString("en-US");
  // The existing Hebrew pages write the shekel after the number (99₪).
  return currency === "ILS" ? `${amount}₪` : `${SYMBOL[currency]}${amount}`;
}

// Default currency when the visitor has not chosen one: shekel on Hebrew pages, dollar on English pages.
// On English pages a region in the browser language (en-GB, de-DE...) can pick GBP/EUR. This is only a
// hint from the browser settings, not a location lookup.
const EUR_REGIONS = ["IE", "DE", "FR", "NL", "IT", "ES"];
export function currencyFromBrowserRegion(locales: readonly string[]): Currency {
  for (const locale of locales) {
    const region = locale.split("-")[1]?.toUpperCase();
    if (region === "GB") return "GBP";
    if (region && EUR_REGIONS.includes(region)) return "EUR";
    if (region === "US") return "USD";
  }
  return "USD";
}

const KEY = "cchub_currency";
const listeners = new Set<() => void>();

function isCurrency(v: string | null): v is Currency {
  return v === "ILS" || v === "USD" || v === "GBP" || v === "EUR";
}

// Snapshot: the visitor's saved choice, or "auto-<hint>" when there is none.
export function getCurrencySnapshot(): string {
  try {
    const saved = localStorage.getItem(KEY);
    if (isCurrency(saved)) return saved;
  } catch { /* storage blocked: fall through to the default */ }
  return `auto-${currencyFromBrowserRegion(navigator.languages?.length ? navigator.languages : [navigator.language])}`;
}
export const getServerCurrencySnapshot = () => "auto-USD";

export function subscribeCurrency(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => { listeners.delete(cb); window.removeEventListener("storage", cb); };
}

export function setCurrency(currency: Currency) {
  try { localStorage.setItem(KEY, currency); } catch { /* ignore */ }
  listeners.forEach((l) => l());
}

export function resolveCurrency(snapshot: string, lang: "he" | "en"): Currency {
  if (isCurrency(snapshot)) return snapshot;
  return lang === "en" ? (snapshot.slice(5) as Currency) : "ILS";
}
