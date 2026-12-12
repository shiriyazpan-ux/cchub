import type { Metadata } from "next";
import Icon from "../../components/Icon";
import { englishMeta } from "../../lib/seo";
import { englishRobots, languageAlternates } from "../../lib/i18n";
import { LOGIN_URL_EN } from "../_config/pricing";
import { Blocks, readDoc } from "../_components/MarkdownDoc";

// Text: app/en/_content/faq.md (Dana's draft, T-N085 batch 1). Layout mirrors the Hebrew /faq:
// hero, quick links, one card per group with the questions in two columns, closing call to action.
const title = "Frequently Asked Questions";
const description =
  "Answers about CCHUB: client and task management, plans, the 14-day free trial, Excel import and export, automations and permissions.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/en/faq", languages: languageAlternates("/faq") },
  robots: englishRobots("/faq"),
  ...englishMeta(
    `${title} | CCHUB`,
    "Everything to know about CCHUB before you start: plans, free trial, Excel import, permissions, integrations and client management.",
    "/en/faq",
  ),
};

// Same icons as the Hebrew page, in the same group order.
const groupIcons = ["💡", "💳", "🔗", "✅", "🛡️"];

// Tutorials are linked (T-N085 batch 2). Articles have no English version yet, so they are not linked from here.
const quickLinks = [
  { title: "Features", href: "/en/features", icon: "🧊" },
  { title: "Pricing and plans", href: "/en/pricing", icon: "💳" },
  { title: "Tutorials", href: "/en/tutorials", icon: "🎬" },
];

export default function EnglishFaqPage() {
  const doc = readDoc("faq");
  return (
    <main dir="ltr" lang="en" className="min-h-screen bg-[#F6FAFF] text-[#071B4D]">
      <section className="relative overflow-hidden border-b border-blue-100">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#F7FBFF_0%,#EEF6FF_100%)]" />
        <div className="cchub-container relative py-16 text-left">
          <span className="cchub-trial-badge-strong">FAQ</span>
          <h1 className="cchub-title-xl mt-5 max-w-4xl">Everything to know before you start with CCHUB</h1>
          <p className="cchub-text mt-5 max-w-3xl">
            Answers to the main questions about client and task management, plans, Excel import and export,
            integrations, permissions and the 14-day free trial.
          </p>
          <div className="mt-8 flex flex-wrap justify-start gap-4">
            <a className="cchub-button-primary" href="/en/pricing">Start your 14-day free trial</a>
            <a className="cchub-button-secondary" href="/en/features">View features</a>
          </div>
        </div>
      </section>

      <section className="cchub-container cchub-section-tight">
        <div className="grid gap-4 md:grid-cols-3">
          {quickLinks.map((link) => (
            <a
              key={link.title}
              href={link.href}
              className="cchub-mini-card flex items-center justify-center gap-3 p-5 text-center font-black transition duration-200 hover:-translate-y-1 hover:shadow-xl"
            >
              <span className="text-2xl"><Icon name={link.icon} size={30} /></span>
              <span>{link.title}</span>
            </a>
          ))}
        </div>
      </section>

      <section className="cchub-container pb-14">
        <div className="grid gap-8">
          {doc.sections.map((group, index) => {
            // Each "###" in a group starts one question; the blocks after it are its answer.
            const questions: { q: string; blocks: typeof group.blocks }[] = [];
            for (const block of group.blocks) {
              if (block.type === "h3") questions.push({ q: block.text, blocks: [] });
              else questions[questions.length - 1]?.blocks.push(block);
            }
            return (
              <section key={group.title ?? index} className="cchub-card p-7">
                <div className="mb-6 flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-100 text-3xl">
                    <Icon name={groupIcons[index] ?? "❓"} size={30} />
                  </div>
                  <div>
                    <p className="text-sm font-black text-blue-600">FAQ</p>
                    <h2 className="text-3xl font-black">{group.title}</h2>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  {questions.map((item) => (
                    <article key={item.q} className="border-t border-blue-100 pt-5">
                      <h3 className="text-xl font-black leading-8">{item.q}</h3>
                      <div className="mt-3 grid gap-3">
                        <Blocks blocks={item.blocks} />
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </section>

      <section className="cchub-container cchub-section-tight">
        <div className="rounded-[30px] bg-[#061A44] px-8 py-9 text-center text-white shadow-2xl">
          <span className="inline-flex rounded-full bg-white/10 px-5 py-2 text-sm font-black text-blue-100">14-day free trial</span>
          <h2 className="mt-4 text-3xl font-black">Still have a question? The best way to find out is to try it</h2>
          <p className="mx-auto mt-3 max-w-2xl text-blue-100">
            Start a free trial and see how CCHUB brings clients, tasks, assets and business information together,
            with more features depending on your plan.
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
