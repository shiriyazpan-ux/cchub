import SiteShell from "../lib/SiteShell";

export { siteMetadata as metadata } from "../lib/SiteShell";

// Root layout of the Hebrew site: the server renders <html lang="he" dir="rtl">.
// The English site has its own root layout in app/en/layout.tsx.
export default function HebrewRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteShell lang="he" dir="rtl">
      {children}
    </SiteShell>
  );
}
