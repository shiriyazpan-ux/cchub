import type { Metadata } from "next";
import AnalyticsLink from "../../components/AnalyticsLink";
import Icon from "../../components/Icon";
import { englishMeta } from "../../lib/seo";
import { englishRobots, languageAlternates } from "../../lib/i18n";
import { CurrencyNote, CurrencySwitch, Money } from "../../components/Money";
import type { PlanSlug } from "../../lib/currency";
import { registerUrl } from "../_config/pricing";

const title = "Pricing | CCHUB plans for client and task management";
const description =
  "CCHUB plans by features and number of clients: Solo Pro, Premium and Enterprise, each with a 14-day free trial.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/en/pricing", languages: languageAlternates("/pricing") },
  robots: englishRobots("/pricing"),
  ...englishMeta("Pricing | CCHUB", description, "/en/pricing"),
};

// Plan content mirrors the Hebrew /pricing page (same limits and features).
// English wording: draft by Ron for Dana's review.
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
    description: "For a business that wants the full picture: clients, assets, tasks, knowledge and automations.",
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
      "Encrypted credentials",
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
          <h1 className="cchub-title-xl mt-5 max-w-4xl">CCHUB plans for clients, tasks and business information</h1>
          <p className="cchub-text mt-5 max-w-3xl">
            Choose the plan that fits where your business is now: an organized start with Solo Pro,
            full client management with Premium, or teamwork with advanced permissions in Enterprise.
          </p>
        </div>
      </section>

      <section className="cchub-container py-14">
        <div className="mx-auto mb-8 flex max-w-6xl flex-col items-center gap-3 text-center">
          <CurrencySwitch lang="en" />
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
                </div>
              </article>
            );
          })}
        </div>

        <CurrencyNote lang="en" className="mx-auto mt-8 max-w-3xl text-center text-sm font-bold leading-7 text-slate-500" />
      </section>

      <section className="cchub-container cchub-section-tight">
        <div className="rounded-[30px] bg-[#061A44] px-8 py-9 text-center text-white shadow-2xl">
          <span className="inline-flex rounded-full bg-white/10 px-5 py-2 text-sm font-black text-blue-100">
            Every plan starts with a 14-day free trial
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
            <a className="cchub-button-dark" href="/en/faq">Questions? Read the FAQ</a>
          </div>
        </div>
      </section>
    </main>
  );
}
