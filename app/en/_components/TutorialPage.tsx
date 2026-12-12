import type { Metadata } from "next";
import { englishMeta } from "../../lib/seo";
import { SITE_URL } from "../../lib/seo";
import { englishRobots, languageAlternates, type HebrewPath } from "../../lib/i18n";
import { tutorials } from "../_content/tutorials";

// Layout shared by the 12 English guides. Mirrors the Hebrew guides: badge, heading, intro,
// steps card, two side boxes, closing call to action. Text lives in app/en/_content/tutorials.ts.
export function tutorialMetadata(slug: string): Metadata {
  const t = tutorials[slug];
  const hePath = `/tutorials/${slug}` as HebrewPath;
  const base = englishMeta(t.ogTitle, t.ogDescription, `/en/tutorials/${slug}`);
  return {
    title: { absolute: t.title },
    description: t.description,
    alternates: { canonical: `/en/tutorials/${slug}`, languages: languageAlternates(hePath) },
    robots: englishRobots(hePath),
    ...base,
    openGraph: { ...base.openGraph, type: "article", url: `${SITE_URL}/en/tutorials/${slug}` },
  };
}

export default function TutorialPage({ slug }: { slug: string }) {
  const t = tutorials[slug];
  // "CCHUB" stays on one line, like the Hebrew heading.
  const h1 = t.h1.endsWith(" CCHUB")
    ? <>{t.h1.slice(0, -6)} <span className="cchub-nowrap">CCHUB</span></>
    : t.h1;
  return (
    <main dir="ltr" lang="en" className="min-h-screen bg-[#F6FAFF] text-[#071B4D]">
      <section className="cchub-container py-16">
        <div className="max-w-4xl text-left">
          <span className="cchub-trial-badge-strong">{t.badge}</span>
          <h1 className="cchub-title-xl mt-5">{h1}</h1>
          <p className="cchub-text mt-5">{t.intro}</p>
        </div>

        <div className="mt-10 grid gap-7 lg:grid-cols-[1fr_0.8fr]">
          <article className="cchub-card p-8">
            <h2 className="text-3xl font-black">{t.stepsTitle}</h2>
            <div className="mt-6 grid gap-4">
              {t.steps.map((step, index) => (
                <div key={step} className="flex gap-4 border-t border-blue-100 pt-4 first:border-t-0 first:pt-0">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0B7A70] font-black text-white">
                    {index + 1}
                  </span>
                  <p className="leading-8 text-slate-700">{step}</p>
                </div>
              ))}
            </div>
          </article>

          <aside className="grid gap-5">
            <div className="cchub-card p-6">
              <h2 className="text-2xl font-black">{t.box1Title}</h2>
              <p className="mt-3 leading-8 text-slate-600">{t.box1Text}</p>
            </div>

            <div className="cchub-card p-6">
              <h2 className="text-2xl font-black">{t.box2Title}</h2>
              <div className="mt-4 grid gap-3">
                {t.tips.map((tip) => (
                  <div key={tip} className="price-row">
                    <span className="price-row-mark">✓</span>
                    <span className="price-row-text">{tip}</span>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>

        <div className="mt-10 rounded-[30px] bg-[#061A44] p-8 text-center text-white">
          <h2 className="text-3xl font-black">{t.ctaTitle}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-blue-100">{t.ctaText}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a className="cchub-button-primary" href={t.ctaHref}>{t.ctaLabel}</a>
            <a className="cchub-button-dark" href="/en/pricing">14-day free trial</a>
          </div>
        </div>
      </section>
    </main>
  );
}
