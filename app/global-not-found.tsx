import type { Metadata } from "next";
import { headers } from "next/headers";
import SiteShell, { siteMetadata } from "./lib/SiteShell";
import NotFound, { metadata as notFoundMetadata } from "./(he)/not-found";
import EnglishNotFound, { notFoundMetadata as englishNotFoundMetadata } from "./en/_components/NotFound";

// With two root layouts (app/(he) and app/en) there is no single layout to compose a 404 from,
// so every unmatched address gets this page. proxy.ts marks requests under /en with x-site-lang,
// so an unknown /en/... address gets the English shell (lang="en" dir="ltr") and English content;
// everything else gets the Hebrew shell and the Hebrew not-found content.
async function isEnglishRequest() {
  return (await headers()).get("x-site-lang") === "en";
}

// global-not-found does not inherit a root layout's metadata, so the defaults the 404 used
// to receive from it (title template, og:description) are merged in here.
export async function generateMetadata(): Promise<Metadata> {
  if (await isEnglishRequest()) return englishNotFoundMetadata;
  return {
    ...notFoundMetadata,
    title: "העמוד לא נמצא | CCHUB",
    openGraph: {
      ...notFoundMetadata.openGraph,
      description: siteMetadata.description ?? undefined,
    },
  };
}

export default async function GlobalNotFound() {
  if (await isEnglishRequest()) {
    return (
      <SiteShell lang="en" dir="ltr">
        <EnglishNotFound />
      </SiteShell>
    );
  }
  return (
    <SiteShell lang="he" dir="rtl">
      <NotFound />
    </SiteShell>
  );
}
