"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import {
  CURRENCIES, CURRENCY_PARAM, SYMBOL, formatPrice, getCurrencySnapshot, getServerCurrencySnapshot,
  resolveCurrency, setCurrency, subscribeCurrency, type Billing, type Currency, type PlanSlug,
} from "../lib/currency";

type Lang = "he" | "en";

export function useCurrency(lang: Lang): Currency {
  const snap = useSyncExternalStore(subscribeCurrency, getCurrencySnapshot, getServerCurrencySnapshot);
  return resolveCurrency(snap, lang);
}

// A plan price in the visitor's currency. bdi + dir=ltr keeps "$25" / "£22" in order inside Hebrew text.
export function Money({ plan, billing, lang }: { plan: PlanSlug; billing: Billing; lang: Lang }) {
  const currency = useCurrency(lang);
  return <bdi dir="ltr" data-currency={currency}>{formatPrice(currency, plan, billing)}</bdi>;
}

const NAMES: Record<Lang, Record<Currency, string>> = {
  he: { ILS: "שקל", USD: "דולר", GBP: "ליש״ט", EUR: "יורו" },
  en: { ILS: "Shekel", USD: "US dollar", GBP: "Pound", EUR: "Euro" },
};

export function CurrencySwitch({ lang }: { lang: Lang }) {
  const current = useCurrency(lang);
  return (
    <div className="cchub-currency" role="group" aria-label={lang === "he" ? "מטבע תצוגה" : "Display currency"}>
      <span className="cchub-currency-label">{lang === "he" ? "מטבע:" : "Currency:"}</span>
      {CURRENCIES.map((c) => (
        <button
          key={c}
          type="button"
          className={`cchub-currency-btn${c === current ? " active" : ""}`}
          aria-pressed={c === current}
          title={NAMES[lang][c]}
          aria-label={NAMES[lang][c]}
          onClick={() => setCurrency(c)}
        >
          <bdi dir="ltr">{SYMBOL[c]}</bdi>
        </button>
      ))}
    </div>
  );
}

const NOTES: Record<Lang, Record<Currency, string>> = {
  he: {
    ILS: "המחיר בשקלים וכולל מע״מ.",
    USD: "המחיר בדולרים. בארה״ב המחיר לפני מס מכירות, וכל מס שחל יחושב בקופה.",
    GBP: "המחיר בליש״ט וכולל מע״מ. מחיר זה חל בבריטניה. במדינות אחרות החיוב לפי מחיר הדולר, כפי שיוצג בקופה.",
    EUR: "המחיר ביורו וכולל מע״מ. מחיר זה חל באירלנד, גרמניה, צרפת, הולנד, איטליה וספרד. במדינות אחרות החיוב לפי מחיר הדולר, כפי שיוצג בקופה.",
  },
  en: {
    ILS: "Prices in Israeli shekels, VAT included.",
    USD: "Prices in US dollars. In the US the price is before sales tax; any tax that applies is calculated at checkout.",
    GBP: "Prices in pounds, VAT included. This price applies in the United Kingdom. Elsewhere the charge follows the US dollar price, as shown at checkout.",
    EUR: "Prices in euros, VAT included. This price applies in Ireland, Germany, France, the Netherlands, Italy and Spain. Elsewhere the charge follows the US dollar price, as shown at checkout.",
  },
};

export function CurrencyNote({ lang, className }: { lang: Lang; className?: string }) {
  const c = useCurrency(lang);
  return <p className={className} data-currency-note={c}>{NOTES[lang][c]}</p>;
}

// Sign-up link that also carries the displayed currency, so the app can open the matching Paddle price.
export function currencyHref(href: string, currency: Currency, lang: Lang): string {
  try {
    const url = new URL(href);
    url.searchParams.set("currency", CURRENCY_PARAM[currency]);
    if (lang === "en") url.searchParams.set("lang", "en");
    return url.toString();
  } catch { return href; }
}

export function CurrencyLink({ href, className, lang, style, children }: {
  href: string; className?: string; lang: Lang; style?: React.CSSProperties; children: ReactNode;
}) {
  const currency = useCurrency(lang);
  return <a href={currencyHref(href, currency, lang)} className={className} style={style}>{children}</a>;
}
