import type { Metadata } from "next";
import SiteShell, { siteMetadata } from "./lib/SiteShell";
import NotFound, { metadata as notFoundMetadata } from "./(he)/not-found";

// global-not-found does not inherit a root layout's metadata, so the defaults the 404 used
// to receive from it (title template, og:description) are merged in here.
export const metadata: Metadata = {
  ...notFoundMetadata,
  title: "העמוד לא נמצא | CCHUB",
  openGraph: {
    ...notFoundMetadata.openGraph,
    description: siteMetadata.description ?? undefined,
  },
};

// With two root layouts (app/(he) and app/en) there is no single layout to compose a 404 from,
// so every unmatched address gets this page: the Hebrew shell with the Hebrew not-found content.
export default function GlobalNotFound() {
  return (
    <SiteShell lang="he" dir="rtl">
      <NotFound />
    </SiteShell>
  );
}
