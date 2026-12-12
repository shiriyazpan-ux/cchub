import type { Metadata } from "next";
import Icon from "../../components/Icon";
import { englishMeta } from "../../lib/seo";
import { englishRobots, languageAlternates } from "../../lib/i18n";
import { LOGIN_URL_EN } from "../_config/pricing";

// Text: Dana's draft for T-N085 batch 2 (tutorials index). Same sections, groups and order as the Hebrew /tutorials.
const title = "CCHUB Tutorials | How to Use CCHUB";
const description =
  "The CCHUB learning center: guides to managing clients, tasks, document links, digital assets, Excel import, work time and permissions.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/en/tutorials", languages: languageAlternates("/tutorials") },
  robots: englishRobots("/tutorials"),
  ...englishMeta(
    "Tutorials | CCHUB",
    "Short guides to using CCHUB: add a client, import from Excel, manage tasks, documents, assets and permissions.",
    "/en/tutorials",
  ),
};

const tutorialGroups = [
  {
    title: "Quick start",
    icon: "🚀",
    description: "The first steps to start working in an organized way with CCHUB.",
    tutorials: [
      { title: "How to add a new client", time: "4 min", level: "Basic", href: "/en/tutorials/add-client",
        text: "Open an organized client file, add the basic details and prepare for managing tasks, documents and assets." },
      { title: "How to import clients from Excel", time: "4 min", level: "Basic", href: "/en/tutorials/import-excel",
        text: "Load existing data from Excel so you can start working without re-entering everything by hand." },
      { title: "How to add a task to a client", time: "4 min", level: "Basic", href: "/en/tutorials/add-task",
        text: "Create a task, link it to a client and an asset, set a status and record the work in one place." },
    ],
  },
  {
    title: "Managing day-to-day work",
    icon: "✅",
    description: "Manage tasks, notes, time and costs in an organized way.",
    tutorials: [
      { title: "How to track work time and costs", time: "4 min", level: "Advanced", href: "/en/tutorials/time-costs",
        text: "Use the time fields, hour estimates and costs to understand how much work went into each task." },
      { title: "How to close a task and keep its history", time: "3 min", level: "Basic", href: "/en/tutorials/close-task",
        text: "Close tasks without losing information, so every action stays part of the client's history." },
      { title: "How to build a daily work routine", time: "4 min", level: "Basic", href: "/en/tutorials/daily-workflow",
        text: "Use the overview, open tasks and clients to see what to handle first." },
    ],
  },
  {
    title: "Documents, access and assets",
    icon: "🔒",
    description: "Keep all the sensitive and important information around a client in one place.",
    tutorials: [
      { title: "How to save documents by client", time: "4 min", level: "Basic", href: "/en/tutorials/client-documents",
        text: "Collect secure links to documents and quotes inside the client file." },
      { title: "How to save passwords and access details", time: "4 min", level: "Enterprise", href: "/en/tutorials/save-passwords",
        text: "Store encrypted login details by client and asset, with the right permissions." },
      { title: "How to manage digital assets", time: "4 min", level: "Advanced", href: "/en/tutorials/digital-assets",
        text: "Manage the websites, domains, systems and platforms connected to each client." },
    ],
  },
  {
    title: "Customization and automations",
    icon: "🔗",
    description: "Adapt the system to your business's language and connect it to outside processes.",
    tutorials: [
      { title: "How to customize names and terms in the system", time: "4 min", level: "Advanced", href: "/en/tutorials/custom-terms",
        text: "Adapt words and names in the system to the internal language of your business and team." },
      { title: "How to work with Make / Zapier", time: "4 min", level: "Advanced", href: "/en/tutorials/make-zapier",
        text: "A checklist for connecting CCHUB to automations on the Premium and Enterprise plans." },
      { title: "How to manage user permissions", time: "4 min", level: "Enterprise", href: "/en/tutorials/user-permissions",
        text: "Set up users, teams and advanced permissions for businesses that work with several people." },
    ],
  },
];

const learningPath = [
  "Start by adding your first client",
  "Connect one task to that client",
  "Add a link to a document or other information included in your plan",
  "Create a digital asset if needed",
  "Check time and costs on your tasks",
  "Move on to Excel import when you have existing data",
];

const topics = [
  ["👥", "Clients", "Add, edit and manage a client file"],
  ["✅", "Tasks", "Statuses, dates, time and costs"],
  ["📁", "Documents", "Links and records by client"],
  ["🔒", "Access", "Encrypted login details on Enterprise"],
  ["🧊", "Assets", "Websites, domains and systems"],
  ["📥", "Excel", "Import data for a quick start"],
];

export default function EnglishTutorialsPage() {
  return (
    <main dir="ltr" lang="en" className="min-h-screen bg-[#F6FAFF] text-[#071B4D]">
      <section className="relative overflow-hidden border-b border-blue-100">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#F7FBFF_0%,#EEF6FF_100%)]" />
        <div className="cchub-container relative py-16 text-left">
          <span className="cchub-trial-badge-strong">Learning center</span>
          <h1 className="cchub-title-xl mt-5 max-w-4xl">
            Short guides to help you start working in an organized way with CCHUB
          </h1>
          <p className="cchub-text mt-5 max-w-3xl">
            Simple guides to managing clients, tasks, document links, digital assets, Excel import,
            work time and permissions, depending on your plan.
          </p>
          <div className="mt-8 flex flex-wrap justify-start gap-4">
            <a className="cchub-button-primary" href="/en/pricing">Start your 14-day free trial</a>
            <a className="cchub-button-secondary" href="/en/features">See what the system can do</a>
          </div>
        </div>
      </section>

      <section className="cchub-container cchub-section">
        <div className="grid gap-7 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="cchub-card p-7">
            <p className="text-sm font-black text-blue-600">Recommended path</p>
            <h2 className="mt-2 text-3xl font-black">What should you learn first?</h2>
            <p className="mt-4 leading-8 text-slate-600">
              You do not need to learn everything in one day. The right way is to start with a first client file,
              add tasks and information, and then move on to import, automations and permissions.
            </p>
            <div className="mt-6 grid gap-3">
              {learningPath.map((item, index) => (
                <div key={item} className="flex items-center gap-4 rounded-2xl border border-blue-100 bg-blue-50 p-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0B7A70] text-sm font-black text-white">
                    {index + 1}
                  </span>
                  <span className="font-black">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] border border-blue-100 bg-white p-6 shadow-sm">
            <div className="grid gap-4 md:grid-cols-2">
              {topics.map(([icon, name, text]) => (
                <div key={name} className="rounded-3xl border border-blue-100 bg-blue-50/60 p-5 text-center">
                  <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-3xl shadow-sm text-[#0f8a7f]">
                    <Icon name={icon} size={30} />
                  </div>
                  <h3 className="text-xl font-black">{name}</h3>
                  <p className="mt-2 leading-7 text-slate-600">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="cchub-container cchub-section">
          <div className="text-center">
            <p className="text-sm font-black text-blue-600">All guides</p>
            <h2 className="cchub-title-lg mt-2">Guides by topic</h2>
            <p className="mx-auto mt-4 max-w-3xl leading-8 text-slate-600">
              Each card leads to a dedicated guide. In the first stage we opened the guides that are essential
              for getting started, and we will add more guides for every process in the system.
            </p>
          </div>

          <div className="mt-9 grid gap-8">
            {tutorialGroups.map((group) => (
              <section key={group.title} className="rounded-[30px] border border-blue-100 bg-blue-50/60 p-6">
                <div className="mb-6 flex flex-col items-center text-center">
                  <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-3xl bg-white text-3xl shadow-sm text-[#0f8a7f]">
                    <Icon name={group.icon} size={30} />
                  </div>
                  <h2 className="text-3xl font-black">{group.title}</h2>
                  <p className="mt-2 max-w-2xl leading-7 text-slate-600">{group.description}</p>
                </div>

                <div className="grid items-stretch gap-5 md:grid-cols-3">
                  {group.tutorials.map((tutorial) => (
                    <article key={tutorial.title} className="cchub-mini-card flex min-h-[280px] flex-col p-6 transition duration-200 hover:-translate-y-1 hover:shadow-xl">
                      <div className="mb-4 flex items-center justify-between gap-3">
                        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-black text-blue-700">{tutorial.level}</span>
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-black text-slate-500">{tutorial.time}</span>
                      </div>
                      <h3 className="text-2xl font-black leading-tight">{tutorial.title}</h3>
                      <p className="mt-4 leading-8 text-slate-600">{tutorial.text}</p>
                      <div className="mt-auto pt-5">
                        <a href={tutorial.href} className="cchub-button-secondary w-full justify-center">
                          Read the full guide
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="cchub-container cchub-section-tight">
        <div className="rounded-[30px] bg-[#061A44] px-8 py-9 text-center text-white shadow-2xl">
          <span className="inline-flex rounded-full bg-white/10 px-5 py-2 text-sm font-black text-blue-100">A simple start</span>
          <h2 className="mt-4 text-3xl font-black">The best way to learn is to start working with your first client</h2>
          <p className="mx-auto mt-3 max-w-2xl text-blue-100">
            Start a 14-day free trial, open your first client file, and add your first task, document or password.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a className="cchub-button-primary" href="/en/pricing">Start your 14-day free trial</a>
            <a className="cchub-button-dark" href={LOGIN_URL_EN}>Log in</a>
          </div>
        </div>
      </section>
    </main>
  );
}
