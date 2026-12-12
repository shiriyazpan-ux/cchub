import SiteShell from "../lib/SiteShell";

export { siteMetadata as metadata } from "../lib/SiteShell";

// Root layout of the English site (every page under /en): the server renders
// <html lang="en" dir="ltr">, so no client script is needed to switch language or direction.
export default function EnglishRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteShell lang="en" dir="ltr">
      {children}
    </SiteShell>
  );
}
