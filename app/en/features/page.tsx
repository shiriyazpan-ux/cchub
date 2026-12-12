import type { Metadata } from "next";
import Icon from "../../components/Icon";
import { englishMeta } from "../../lib/seo";
import { englishRobots, languageAlternates } from "../../lib/i18n";
import { LOGIN_URL_EN } from "../_config/pricing";

// Text: Dana's draft for T-N085 batch 1. Same sections, order and structure as the Hebrew /features.
const title = "CCHUB Features | Client, Task and Business Management";
const description =
  "See what CCHUB does and which plan includes it: clients, tasks, assets, documents, knowledge, encrypted credentials, Excel, automations and permissions.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/en/features", languages: languageAlternates("/features") },
  robots: englishRobots("/features"),
  ...englishMeta(
    "Features | CCHUB",
    "CCHUB features for managing clients, tasks, assets and business information, with a clear label showing which plan includes each one.",
    "/en/features",
  ),
};

const coreFeatures = [
  {
    title: "Client management",
    icon: "👥",
    availability: "Solo Pro and above",
    text:
      "One client file that brings together the information and tools included in your plan: contacts, tasks, assets, documents, knowledge and credentials. Every client gets a clear, organized picture of the work.",
    points: ["A full picture of every client", "An organized work history", "Connected to every part of the system"],
  },
  {
    title: "Task management",
    icon: "✅",
    availability: "Solo Pro and above",
    text:
      "Tasks by client and asset, with statuses, dates, notes and clear priorities for the day's work. Every task is saved in the right context, so nothing gets lost.",
    points: ["Open and closed tasks", "Linked to a client and an asset", "Fewer things slipping through the cracks"],
  },
  {
    title: "Time, costs and billing",
    icon: "⏱️",
    availability: "Solo Pro and above",
    text:
      "Tasks can include time worked, estimated hours and labor costs. This makes it easy to see how much time was spent and what the basis is for billing clients or for internal accounting.",
    points: ["Time tracking per task", "Labor cost calculation", "An organized basis for billing"],
  },
  {
    title: "Document management",
    icon: "📁",
    availability: "Premium and above",
    text:
      "Keep links to documents, quotes and files in one place, by client. Documents can stay in your business's own Drive; the link and its context are saved in the client file.",
    points: ["Documents by client", "Quick access to files", "Drive documents linked to the client file"],
  },
  {
    title: "Password management",
    icon: "🔒",
    availability: "Enterprise",
    text:
      "Manage access credentials with AES-256 encryption, linked to a client and an asset. User permissions control who can view and manage sensitive information.",
    points: ["Centralized, secure access details", "Saved by client and asset", "Less reliance on old messages"],
  },
  {
    title: "Digital assets",
    icon: "🧊",
    availability: "Solo Pro and above",
    text:
      "Manage the websites, domains, systems, accounts and platforms that belong to a client. Each asset can be linked to tasks, documents, passwords and knowledge.",
    points: ["Websites and domains", "External systems", "Tasks and documents linked to the asset"],
  },
  {
    title: "Knowledge base",
    icon: "📘",
    availability: "Premium and above",
    text:
      "One place for decisions, meeting summaries, procedures, notes and anything you need to come back to. Knowledge is stored next to the client instead of disappearing between messages.",
    points: ["Decisions on record", "Work summaries", "Knowledge that does not get lost"],
  },
  {
    title: "Custom names and terms",
    icon: "✏️",
    availability: "On supported plans",
    text:
      "You can adapt names, words and terms to your business's internal language. Your team works in terms it already knows instead of adapting to the system.",
    points: ["Your business terms", "An internal language that fits your business", "Less confusion for your team and users"],
  },
];

const advancedFeatures = [
  {
    title: "Excel import",
    icon: "📥",
    availability: "Solo Pro and above",
    text: "Get started quickly by loading data from Excel, so you do not have to rebuild everything by hand.",
  },
  {
    title: "Excel export",
    icon: "📤",
    availability: "Premium and above",
    text: "Export data on the plans and for the users that support it, so you stay in full control of your information.",
  },
  {
    title: "Make / Zapier",
    icon: "🔗",
    availability: "Premium and above",
    text: "Connect to automations and external tools, for suitable users and more advanced workflows.",
  },
  {
    title: "Permissions",
    icon: "🛡️",
    availability: "Enterprise",
    text: "Separate capabilities by user type, including advanced permissions on the relevant plans.",
  },
  {
    title: "Custom terminology",
    icon: "📝",
    availability: "On supported plans",
    text: "Replace names, words and terms in the system so they match your business's language.",
  },
  {
    title: "Time and costs on tasks",
    icon: "💰",
    availability: "Solo Pro and above",
    text: "Track time worked, costs and estimated hours as part of task management.",
  },
  {
    title: "Backups",
    icon: "☁️",
    availability: "All plans",
    text: "Automatic daily backup, plus the option of a manual backup, as part of protecting your operational data.",
  },
  {
    title: "Overview",
    icon: "📊",
    availability: "All plans",
    text: "A management dashboard that shows what is open, what matters and what needs attention.",
  },
];

const useCases = [
  "Managing regular clients over time",
  "Tracking open tasks",
  "Tracking time and costs per task",
  "Storing encrypted credentials (Enterprise)",
  "Linking documents (Premium and above) and assets (every plan)",
  "Adapting the system's language to your business",
  "Spending less time searching email, WhatsApp and Drive",
  "Building an internal knowledge base (Premium and above)",
];

const comparisonRows = [
  {
    before: "Focused mainly on sales",
    after: "Manages the client after the work has started",
  },
  {
    before: "Many fields you do not always need",
    after: "A simple structure built around client, asset, task and knowledge",
  },
  {
    before: "Does not always fit your business's internal language",
    after: "Names and terms can be adapted in the system",
  },
  {
    before: "Billing and time tracking stay in other tools",
    after: "Tasks include time, costs and billing",
  },
  {
    before: "Operational information stays scattered",
    after: "All operational information in one place",
  },
];

export default function EnglishFeaturesPage() {
  return (
    <main dir="ltr" lang="en" className="min-h-screen bg-[#F6FAFF] text-[#071B4D]">
      <section className="relative overflow-hidden border-b border-blue-100">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#F7FBFF_0%,#EEF6FF_100%)]" />

        <div className="cchub-container relative py-16 text-left">
          <span className="cchub-trial-badge-strong">Features</span>

          <h1 className="cchub-title-xl mt-5 max-w-4xl">
            Manage clients, tasks and business information in one place, on the plan that fits you
          </h1>

          <p className="cchub-text mt-5 max-w-3xl">
            CCHUB is built for businesses that manage clients over the long term and want to work in an
            organized way. Clients, digital assets and tasks are the foundation. Documents, knowledge,
            credentials, reports, automations and permissions are added depending on your plan.
          </p>

          <div className="mt-8 flex flex-wrap justify-start gap-4">
            <a className="cchub-button-primary" href="/en/pricing">
              Start your 14-day free trial
            </a>
            <a className="cchub-button-secondary" href="/en/pricing">
              View plans
            </a>
          </div>
        </div>
      </section>

      <section className="cchub-container cchub-section">
        <div className="text-center">
          <p className="text-sm font-black text-blue-600">Core features</p>
          <h2 className="cchub-title-lg mt-2">Built around the way your business actually works</h2>
          <p className="mx-auto mt-4 max-w-3xl leading-8 text-slate-600">
            Instead of one more disconnected tool, every part of the system is tied to the client and to
            your workflow. It is easier to see what is happening, what is open, how long work takes and
            what it costs.
          </p>
        </div>

        <div className="mt-9 grid items-stretch gap-5 md:grid-cols-2 lg:grid-cols-4">
          {coreFeatures.map((feature) => (
            <article
              key={feature.title}
              className="cchub-card flex flex-col items-start p-6 text-left transition duration-200 hover:-translate-y-1 hover:shadow-2xl md:min-h-[390px]"
            >
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-blue-100 text-3xl text-[#0f8a7f] shadow-sm">
                <Icon name={feature.icon} size={30} />
              </div>

              <h3 className="text-2xl font-black leading-tight md:min-h-[58px]">{feature.title}</h3>

              <span className="mt-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-black text-blue-700">
                {feature.availability}
              </span>

              <p className="mt-3 text-left text-[15px] leading-7 text-slate-600 md:min-h-[150px]">{feature.text}</p>

              <div className="mt-auto grid w-full gap-3 pt-5 text-left">
                {feature.points.map((point) => (
                  <div key={point} className="price-row">
                    <span className="price-row-mark">✓</span>
                    <span className="price-row-text">{point}</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white">
        <div className="cchub-container cchub-section">
          <div className="grid items-stretch gap-7 lg:grid-cols-[0.88fr_1.12fr]">
            <div className="cchub-card flex flex-col justify-center p-8 text-left">
              <p className="text-sm font-black text-blue-600">Not just a CRM</p>

              <h2 className="mt-3 text-4xl font-black leading-tight">
                CCHUB is a work management system built around clients
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                A standard CRM helps manage sales. CCHUB helps manage everything that happens after the
                client already exists: tasks, assets, time and costs, and, on the relevant plans,
                documents, knowledge, credentials and automations.
              </p>

              <p className="mt-3 leading-8 text-slate-600">
                It also lets you adapt the system&apos;s names to your business&apos;s internal language, so the
                system feels natural to your team rather than like a foreign tool.
              </p>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4">
                  <div className="text-2xl" style={{ color: "#0f8a7f" }}><Icon name="🧩" size={30} /></div>
                  <div className="mt-2 font-black">Fits your business</div>
                  <div className="mt-1 text-sm leading-6 text-slate-600">
                    Names, terms and internal language that match yours.
                  </div>
                </div>

                <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4">
                  <div className="text-2xl" style={{ color: "#0f8a7f" }}><Icon name="clock" size={30} /></div>
                  <div className="mt-2 font-black">Time and costs</div>
                  <div className="mt-1 text-sm leading-6 text-slate-600">
                    Tasks with time worked, estimates and costs.
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a className="cchub-button-primary" href="/en/pricing">
                  Start your free trial
                </a>
              </div>
            </div>

            <div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="cchub-card p-5">
                  <div className="mb-4 inline-flex rounded-full bg-red-50 px-4 py-2 text-sm font-black text-red-600">
                    Classic CRM
                  </div>

                  <div className="grid gap-3">
                    {comparisonRows.map((row) => (
                      <div
                        key={row.before}
                        className="rounded-2xl border border-red-100 bg-red-50/60 p-4 text-sm font-bold leading-6 text-slate-600"
                      >
                        <span className="me-2 text-red-500">×</span>
                        {row.before}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="cchub-card p-5">
                  <div className="mb-4 inline-flex rounded-full bg-green-50 px-4 py-2 text-sm font-black text-green-700">
                    CCHUB
                  </div>

                  <div className="grid gap-3">
                    {comparisonRows.map((row) => (
                      <div
                        key={row.after}
                        className="rounded-2xl border border-green-100 bg-green-50/70 p-4 text-sm font-black leading-6 text-blue-700"
                      >
                        <span className="me-2 text-green-600">✓</span>
                        {row.after}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-4 rounded-3xl border border-blue-100 bg-white p-5 text-center">
                <div className="flex justify-center text-[#0f8a7f]" aria-hidden="true" style={{ transform: "scaleX(-1)" }}><Icon name="arrow" size={28} /></div>
                <p className="mt-2 font-black text-blue-700">
                  Less of a heavy sales system, more day-to-day control over clients, work, information and costs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cchub-container cchub-section">
        <div className="text-center">
          <p className="text-sm font-black text-blue-600">Advanced features</p>
          <h2 className="cchub-title-lg mt-2">
            Import, export, automations, customization and permissions, depending on your plan and user
          </h2>
        </div>

        <div className="mt-8 grid items-stretch gap-5 md:grid-cols-2 lg:grid-cols-4">
          {advancedFeatures.map((feature) => (
            <article
              key={feature.title}
              className="cchub-mini-card flex min-h-[220px] flex-col items-start p-6 text-left transition duration-200 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-3xl">
                <Icon name={feature.icon} size={30} />
              </div>
              <h3 className="text-xl font-black leading-tight md:min-h-[54px]">{feature.title}</h3>
              <span className="mt-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-black text-blue-700">
                {feature.availability}
              </span>
              <p className="mt-3 text-left leading-7 text-slate-600">{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="cchub-container cchub-section-tight">
        <div className="interface-shell">
          <div className="interface-top">
            <div>
              <p className="text-sm font-black text-blue-600">Common uses</p>
              <h2 className="mt-1 text-2xl font-black">What can you manage in CCHUB?</h2>
            </div>
            <div className="hidden rounded-full bg-blue-50 px-4 py-2 text-sm font-black text-blue-700 md:block">
              Everything is connected to one client
            </div>
          </div>

          <div className="grid gap-4 p-6 md:grid-cols-2 lg:grid-cols-4">
            {useCases.map((item) => (
              <div key={item} className="price-row rounded-2xl border border-blue-100 bg-white p-4">
                <span className="price-row-mark">✓</span>
                <span className="price-row-text font-black">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cchub-container cchub-section-tight">
        <div className="rounded-[30px] bg-[#061A44] px-8 py-9 text-center text-white shadow-2xl">
          <span className="inline-flex rounded-full bg-white/10 px-5 py-2 text-sm font-black text-blue-100">
            14-day free trial
          </span>

          <h2 className="mt-4 text-3xl font-black">
            Want to see how all the features come together in one organized workflow?
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-blue-100">
            Start with CCHUB and manage clients, tasks, documents, passwords, time, costs and knowledge in one place.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a className="cchub-button-primary" href="/en/pricing">
              Start your 14-day free trial
            </a>
            <a className="cchub-button-dark" href={LOGIN_URL_EN}>
              Log in
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
