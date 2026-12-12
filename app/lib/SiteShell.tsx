// Shared by the two root layouts: app/(he)/layout.tsx (Hebrew, rtl) and app/en/layout.tsx
// (English, ltr). Each root layout emits its own <html lang dir> on the server.
import type { Metadata } from "next";
import { Heebo, Inter } from "next/font/google";
import "../globals.css";
import SiteHeader from "../components/SiteHeader";
import SiteContextBar from "../components/SiteContextBar";
import SiteFooter from "../components/SiteFooter";
import Analytics from "../components/Analytics";
import LanguageRouter from "../components/LanguageRouter";
import { OG_IMAGE } from "../lib/seo";
import { languageAlternates } from "../lib/i18n";

const heebo = Heebo({
  subsets: ["hebrew", "latin"],
  variable: "--font-heebo",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const siteMetadata: Metadata = {
  metadataBase: new URL("https://web.mycchub.app"),
  title: {
    default: "CCHUB | מערכת לניהול לקוחות, משימות ומידע עסקי",
    template: "%s | CCHUB",
  },
  description:
    "CCHUB היא מערכת בעברית ובאנגלית לניהול לקוחות, משימות, נכסים דיגיטליים ומידע עסקי, עם יכולות נוספות לפי החבילה. התחילו 14 ימי ניסיון חינם.",
  keywords: [
    "מערכת לניהול לקוחות",
    "CRM בעברית",
    "ניהול משימות",
    "ניהול מסמכים",
    "ניהול סיסמאות",
    "ניהול נכסים דיגיטליים",
    "מרכז ידע",
    "ייבוא מאקסל",
    "ייצוא אקסל",
    "Make",
    "Zapier",
    "Customer Control Hub",
    "client management system",
  ],
  alternates: {
    canonical: "/",
    languages: languageAlternates("/"),
  },
  openGraph: {
    title: "CCHUB | מערכת לניהול לקוחות, משימות ומידע עסקי",
    description:
      "נהלו לקוחות, משימות, נכסים דיגיטליים ומידע עסקי במקום אחד, עם יכולות נוספות לפי החבילה.",
    url: "https://web.mycchub.app",
    siteName: "CCHUB",
    locale: "he_IL",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "CCHUB | מערכת לניהול לקוחות, משימות ומידע עסקי",
    description:
      "מערכת אחת לניהול לקוחות, משימות, נכסים ומידע עסקי. 14 ימי ניסיון חינם.",
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function SiteShell({
  lang,
  dir,
  children,
}: Readonly<{
  lang: "he" | "en";
  dir: "rtl" | "ltr";
  children: React.ReactNode;
}>) {
  return (
    <html
      lang={lang}
      dir={dir}
      className={`${heebo.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <noscript>
          <style>{".reveal{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <Analytics />
        <LanguageRouter />
        <SiteHeader />
        <SiteContextBar />

        {children}

        <SiteFooter />
      </body>
    </html>
  );
}
