import DocumentLanguage from "../components/DocumentLanguage";

// Every page under /en is English and left-to-right. The root layout serves
// <html lang="he" dir="rtl">; the inline script switches it while the HTML is parsed
// (so no page is painted as Hebrew/RTL), and DocumentLanguage keeps it right on
// client-side navigation and restores Hebrew when leaving /en.
export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.lang="en";document.documentElement.dir="ltr";' }} />
      <DocumentLanguage lang="en" dir="ltr" />
      {children}
    </>
  );
}
