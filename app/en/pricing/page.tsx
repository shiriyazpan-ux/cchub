import type { Metadata } from "next";
import AnalyticsLink from "../../components/AnalyticsLink";
import Icon from "../../components/Icon";
import { englishMeta } from "../../lib/seo";
import { englishRobots, languageAlternates } from "../../lib/i18n";
import { CurrencyNote, CurrencySwitch, Money } from "../../components/Money";
import type { PlanSlug } from "../../lib/currency";
import { registerUrl } from "../_config/pricing";

const title = "Pricing | CCHUB Plans for Clients and Tasks";
const description =
  "CCHUB plans: Solo Pro from $25, Premium from $49 and Enterprise from $99 per month. Every plan starts with a 14-day free trial. See what each includes.";
const ogDescription =
  "Choose the CCHUB plan that fits your business: Solo Pro, Premium or Enterprise, with a clear list of what each plan includes.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/en/pricing", languages: languageAlternates("/pricing") },
  robots: englishRobots("/pricing"),
  ...englishMeta("Pricing | CCHUB", ogDescription, "/en/pricing"),
};

// Plan content mirrors the Hebrew /pricing page (same limits and features).
// English wording: Dana's draft for T-N085 batch 1. Prices come only from app/lib/currency.ts.
const plans: {
  slug: PlanSlug; name: string; className: string; badge: string; tag: string; label: string;
  description: string; clients: string; users: string; cta: string; features: string[]; notIncluded: string[];
}[] = [
  {
    slug: "solo-pro",
    name: "Solo Pro",
    className: "basic",
    badge: "👤",
    tag: "For a business getting started",
    label: "14-day free trial",
    description: "For a business that wants to get organized without a heavy system.",
    clients: "Up to 200 clients",
    users: "1 user",
    cta: "Start Solo Pro",
    features: [
      "Up to 200 clients",
      "Excel import",
      "Clients, tasks and digital assets",
      "Contacts",
      "Automatic backups",
      "Activity history",
      "Full dashboard",
    ],
    notIncluded: ["Excel export", "Leads", "Documents and knowledge base", "Make / Zapier", "Users and teams", "Advanced permissions"],
  },
  {
    slug: "premium",
    name: "Premium",
    className: "pro",
    badge: "👑",
    tag: "Most popular",
    label: "Most popular · 14-day free trial",
    description: "For a business that wants the full picture of clients, assets, tasks, knowledge and automations.",
    clients: "Up to 1,000 clients",
    users: "1 user",
    cta: "Start Premium",
    features: [
      "Up to 1,000 clients",
      "Everything in Solo Pro",
      "Leads, documents and knowledge base",
      "Make / Zapier integrations",
      "Advanced reports and insights",
      "Custom tags",
      "Excel import and export",
      "Priority support",
    ],
    notIncluded: ["Users and teams", "Import / export permissions per user", "Integration permissions per user"],
  },
  {
    slug: "enterprise",
    name: "Enterprise",
    className: "business",
    badge: "🏢",
    tag: "For teams and growing businesses",
    label: "14-day free trial",
    description: "For businesses and teams that need shared work, advanced permissions and integrations.",
    clients: "Up to 5,000 clients",
    users: "Users and teams",
    cta: "Start Enterprise",
    features: [
      "Up to 5,000 clients",
      "Everything in Premium",
      "Encrypted credentials and passwords",
      "Users and teams",
      "Advanced permissions",
      "Import / export permissions per user",
      "Integration permissions per user",
      "Alerts and due-date tracking",
      "Dedicated support",
    ],
    notIncluded: [],
  },
];

const comparisonRows: {
  label: string; price?: "month" | "year"; basic?: string; pro?: string; business?: string;
}[] = [
  { label: "Monthly price", price: "month" },
  { label: "Yearly price", price: "year" },
  { label: "Number of clients", basic: "Up to 200", pro: "Up to 1,000", business: "Up to 5,000" },
  { label: "Users", basic: "1 user", pro: "1 user", business: "Users and teams" },
  { label: "Client management", basic: "✓", pro: "✓", business: "✓" },
  { label: "Task management", basic: "✓", pro: "✓", business: "✓" },
  { label: "Documents, passwords and knowledge", basic: "—", pro: "Documents and knowledge", business: "Documents, knowledge and passwords" },
  { label: "Excel import", basic: "✓", pro: "✓", business: "✓" },
  { label: "Excel export", basic: "—", pro: "✓", business: "✓" },
  { label: "Digital assets", basic: "✓", pro: "✓", business: "✓" },
  { label: "Contacts", basic: "✓", pro: "✓", business: "✓" },
  { label: "Leads", basic: "—", pro: "✓", business: "✓" },
  { label: "Make / Zapier", basic: "—", pro: "✓", business: "✓" },
  { label: "Backups and system activity", basic: "✓", pro: "✓", business: "✓" },
  { label: "Advanced reports and tags", basic: "—", pro: "✓", business: "✓" },
  { label: "Advanced permissions", basic: "—", pro: "—", business: "✓" },
];

const faqs = [
  {
    q: "Is there a 14-day free trial?",
    a: "Yes. Every plan starts with a 14-day free trial. A payment method is required, and you are not charged during the trial. If you do not cancel before the trial ends, your subscription renews automatically on the plan you selected.",
  },
  {
    q: "Does Solo Pro include Excel export?",
    a: "No. Solo Pro includes Excel import. Excel export is available in Premium and Enterprise.",
  },
  {
    q: "Who is Premium for?",
    a: "Premium suits a business that wants to manage up to 1,000 clients and add leads, documents, a knowledge base, Excel export, reports and integrations to what Solo Pro offers.",
  },
  {
    q: "When do I need Enterprise?",
    a: "Enterprise is the right fit when you need up to 5,000 clients, users and teams, advanced permissions, import / export permissions per user and integration permissions.",
  },
];

function Price({ plan, period }: { plan: PlanSlug; period: string }) {
  return (
    <>
      <span className="font-en text-5xl font-black text-[#061A44]"><Money plan={plan} billing="month" lang="en" /></span>
      <span className="pb-2 text-sm font-black text-slate-500">{period}</span>
    </>
  );
}

export default function EnglishPricingPage() {
  return (
    <main dir="ltr" lang="en" className="min-h-screen bg-[#F6FAFF] text-[#071B4D]">
      <section className="relative overflow-hidden border-b border-blue-100">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#F7FBFF_0%,#EEF6FF_100%)]" />
        <div className="cchub-container relative py-16 text-left">
          <span className="cchub-trial-badge-strong">14-day free trial</span>
          <h1 className="cchub-title-xl mt-5 max-w-4xl">CCHUB plans for managing clients, tasks and business information</h1>
          <p className="cchub-text mt-5 max-w-3xl">
            Choose the plan that fits where your business is now: an organized start with Solo Pro,
            full management with Premium, or teamwork with advanced permissions in Enterprise.
          </p>
        </div>
      </section>

      <section className="cchub-container py-14">
        <div className="mx-auto mb-8 flex max-w-6xl flex-col items-center gap-3 text-center">
          <CurrencySwitch lang="en" />
          <CurrencyNote lang="en" className="max-w-3xl text-sm font-bold leading-7 text-slate-500" />
        </div>
        <div className="pricing-grid mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          {plans.map((plan) => {
            return (
              <article key={plan.slug} className={`price-card ${plan.className}`}>
                <div className={`price-label ${plan.className === "pro" ? "pro-label" : ""}`}>{plan.label}</div>

                <div className="price-head">
                  <div className="text-4xl"><Icon name={plan.badge} size={30} /></div>
                  {plan.className !== "pro" && <p className="mt-2 text-sm font-black text-blue-700">{plan.tag}</p>}
                  <h2 className="font-en mt-2 text-3xl font-black text-[#061A44]">{plan.name}</h2>

                  <div className="mt-4 flex items-end justify-center gap-2">
                    <Price plan={plan.slug} period="per month" />
                  </div>
                  <p className="mt-2 text-sm font-black text-blue-700">
                    or <Money plan={plan.slug} billing="year" lang="en" /> per year
                  </p>

                  <p className="mt-3 min-h-[58px] text-sm font-bold leading-7 text-slate-500">{plan.description}</p>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl bg-blue-50 p-4">
                      <div className="text-xs font-black text-slate-400">Clients</div>
                      <div className="mt-1 font-black text-blue-700">{plan.clients}</div>
                    </div>
                    <div className="rounded-2xl bg-blue-50 p-4">
                      <div className="text-xs font-black text-slate-400">Users</div>
                      <div className="mt-1 font-black text-blue-700">{plan.users}</div>
                    </div>
                  </div>
                </div>

                <div className="price-body">
                  <div className="price-list">
                    {plan.features.map((item) => (
                      <div key={item} className="price-row">
                        <span className="price-row-mark">✓</span>
                        <span className="price-row-text">{item}</span>
                      </div>
                    ))}
                    {plan.notIncluded.map((item) => (
                      <div key={item} className="flex items-center gap-3 text-left text-sm font-bold text-slate-400">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-400">—</span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="price-actions">
                  <AnalyticsLink className="cchub-button-primary" href={registerUrl(plan.slug, "month")} lang="en" location="pricing_monthly">
                    {plan.cta}
                  </AnalyticsLink>
                  <AnalyticsLink className="cchub-button-secondary" href={registerUrl(plan.slug, "year")} lang="en" location="pricing_yearly">
                    Yearly plan
                  </AnalyticsLink>
                  <a className="cchub-button-secondary" href="/en/features">
                    View features
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-white">
        <div className="cchub-container cchub-section">
          <div className="text-center">
            <p className="text-sm font-black text-blue-600">Compare plans</p>
            <h2 className="cchub-title-lg mt-2">What is included in each plan?</h2>
          </div>

          <div className="mt-8 overflow-hidden rounded-[26px] border border-blue-100 bg-white shadow-sm">
            <div className="grid grid-cols-[minmax(0,1.5fr)_repeat(3,minmax(0,1fr))] bg-[#061A44] text-center text-xs font-black text-white sm:text-sm">
              <div className="p-2 text-left sm:p-4">Feature</div>
              <div className="px-1 py-2 sm:p-4">Solo Pro</div>
              <div className="bg-[#0B7A70] px-1 py-2 sm:p-4">Premium</div>
              <div className="px-1 py-2 sm:p-4">Enterprise</div>
            </div>

            {comparisonRows.map((row, index) => (
              <div
                key={row.label}
                className={`grid grid-cols-[minmax(0,1.5fr)_repeat(3,minmax(0,1fr))] items-center border-t border-blue-50 text-center text-xs font-bold sm:text-sm ${
                  index % 2 === 0 ? "bg-blue-50/40" : "bg-white"
                }`}
              >
                <div className="break-words p-2 text-left font-black text-[#071B4D] sm:p-4">{row.label}</div>
                <div className="break-words px-1 py-2 text-[#071B4D] sm:p-4">{row.price ? <Money plan="solo-pro" billing={row.price} lang="en" /> : row.basic}</div>
                <div className="h-full break-words bg-[#0B7A70]/[0.07] px-1 py-2 font-black text-[#071B4D] sm:p-4">{row.price ? <Money plan="premium" billing={row.price} lang="en" /> : row.pro}</div>
                <div className="break-words px-1 py-2 text-[#071B4D] sm:p-4">{row.price ? <Money plan="enterprise" billing={row.price} lang="en" /> : row.business}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cchub-container cchub-section">
        <div className="grid gap-7 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="cchub-card p-7">
            <p className="text-sm font-black text-blue-600">How to choose</p>
            <h2 className="mt-2 text-3xl font-black">Start with the level of organization you need right now</h2>
            <p className="mt-4 leading-8 text-slate-600">
              Solo Pro suits an organized start with up to 200 clients. Premium suits a business that wants up to
              1,000 clients, plus assets, leads, export and automations. Enterprise suits teamwork with up to 5,000
              clients and advanced permissions.
            </p>

            <div className="mt-6 grid gap-3">
              {[
                "Want to start managing up to 200 clients? Solo Pro.",
                "Need up to 1,000 clients, assets, leads, export and integrations? Premium.",
                "Have a team, need advanced permissions and up to 5,000 clients? Enterprise.",
              ].map((item) => (
                <div key={item} className="price-row rounded-2xl border border-blue-100 bg-blue-50 p-4">
                  <span className="price-row-mark">✓</span>
                  <span className="price-row-text font-black">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4">
            {faqs.map((item) => (
              <article key={item.q} className="rounded-3xl border border-blue-100 bg-white p-6 shadow-sm">
                <h3 className="text-xl font-black">{item.q}</h3>
                <p className="mt-3 leading-7 text-slate-600">{item.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cchub-container cchub-section-tight">
        <div className="rounded-[30px] bg-[#061A44] px-8 py-9 text-center text-white shadow-2xl">
          <span className="inline-flex rounded-full bg-white/10 px-5 py-2 text-sm font-black text-blue-100">
            Start with a 14-day free trial
          </span>
          <h2 className="mt-4 text-3xl font-black">Start small and grow when you need to</h2>
          <p className="mx-auto mt-3 max-w-2xl text-blue-100">
            A valid payment method is required. You are not charged during the trial, and the selected
            plan renews automatically unless you cancel before the trial ends.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <AnalyticsLink className="cchub-button-primary" href={registerUrl()} lang="en" location="pricing_footer">
              Start free trial
            </AnalyticsLink>
            <a className="cchub-button-dark" href="/en/features">Back to features</a>
          </div>
        </div>
      </section>
    </main>
  );
}
