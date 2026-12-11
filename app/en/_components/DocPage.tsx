import { Blocks, readDoc } from "./MarkdownDoc";
import { registerUrl } from "../_config/pricing";

// Shared layout for the English FAQ, terms, privacy and refund pages.
// The text comes from app/en/_content/<name>.md: replace that file to update the page.
export default function DocPage({ name, fallbackTitle, intro, trialCta = false }: { name: string; fallbackTitle: string; intro?: React.ReactNode; trialCta?: boolean }) {
  const doc = readDoc(name);
  return (
    <main dir="ltr" lang="en" className="min-h-screen bg-[#F6FAFF] text-[#071B4D]">
      <section className="relative overflow-hidden border-b border-blue-100">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#F7FBFF_0%,#EEF6FF_100%)]" />
        <div className="cchub-container relative py-16 text-left">
          {doc.updated && <span className="cchub-trial-badge-strong">Last updated: {doc.updated}</span>}
          <h1 className="cchub-title-xl mt-5 max-w-4xl">{doc.title ?? fallbackTitle}</h1>
          {intro && <div className="cchub-text mt-5 max-w-3xl">{intro}</div>}
          {doc.intro.length > 0 && <div className="mt-5 grid max-w-3xl gap-3"><Blocks blocks={doc.intro} /></div>}
          {doc.placeholder && (
            <p className="mt-6 inline-block rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-black text-amber-800" data-text-placeholder="TBD">
              Placeholder: the final English text has not been added yet.
            </p>
          )}
        </div>
      </section>

      {doc.sections.length > 0 && (
        <section className="cchub-container py-14">
          <div className="mx-auto grid max-w-5xl gap-5">
            {doc.sections.map((section, index) => (
              <article key={index} className="rounded-3xl border border-blue-100 bg-white p-7 shadow-sm">
                {section.title && <h2 className="text-2xl font-black">{section.title}</h2>}
                <div className="mt-4 grid gap-3">
                  <Blocks blocks={section.blocks} />
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {trialCta && (
        <section className="cchub-container cchub-section-tight">
          <div className="rounded-[30px] bg-[#061A44] px-8 py-9 text-center text-white shadow-2xl">
            <span className="inline-flex rounded-full bg-white/10 px-5 py-2 text-sm font-black text-blue-100">14-day free trial</span>
            <h2 className="mt-4 text-3xl font-black">Still have a question? The best way is to try it</h2>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <a className="cchub-button-primary" href="/en/pricing">View plans</a>
              <a className="cchub-button-dark" href={registerUrl()}>Start free trial</a>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
