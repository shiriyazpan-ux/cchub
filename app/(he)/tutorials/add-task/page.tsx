import type { Metadata } from "next";
import { languageAlternates } from "../../../lib/i18n";
import { OG_IMAGE, SITE_URL } from "../../../lib/seo";

export const metadata: Metadata = {
  title: "איך מוסיפים משימה ללקוח ב-CCHUB | מדריך",
  description:
    "מדריך להוספת משימה ללקוח ב-CCHUB: בחירת לקוח ונכס, סטטוס, תאריך יעד, תיעוד, זמן עבודה ועלויות.",
  alternates: { canonical: "/tutorials/add-task", languages: languageAlternates("/tutorials/add-task") },
  openGraph: {
    title: "איך מוסיפים משימה ללקוח ב-CCHUB | מדריך | CCHUB",
    description: "מדריך להוספת משימה ללקוח ב-CCHUB: בחירת לקוח ונכס, סטטוס, תאריך יעד, תיעוד, זמן עבודה ועלויות.",
    url: `${SITE_URL}/tutorials/add-task`,
    siteName: "CCHUB",
    locale: "he_IL",
    type: "article",
    images: [OG_IMAGE],
  },
};

const steps = [
  "לוחצים על כפתור הפלוס הגלובלי ובוחרים משימה חדשה, או נכנסים לעמוד המשימות.",
  "פותחים טופס של משימה חדשה.",
  "בוחרים את הלקוח שאליו המשימה שייכת.",
  "במידת הצורך משייכים את המשימה לנכס דיגיטלי כמו אתר, דומיין או מערכת.",
  "ממלאים כותרת ברורה, תיאור, סטטוס ותאריך יעד.",
  "מוסיפים זמן עבודה או עלות, אם השדות האלה רלוונטיים להתחשבנות שלכם.",
  "שומרים את המשימה וממשיכים לעקוב אחריה עד לסגירה.",
];

const tips = [
  "כותרת משימה צריכה להיות פעולה ברורה, לא משפט כללי.",
  "כדאי לשייך משימה לנכס כדי להבין באיזה אתר, דומיין או מערכת מדובר.",
  "משימות עם זמן ועלויות עוזרות להבין רווחיות והתחשבנות מול לקוח.",
];

export default function AddTaskTutorialPage() {
  return (
    <main dir="rtl" className="min-h-screen bg-[#F6FAFF] text-[#071B4D]">

      <section className="cchub-container py-16">
        <div className="max-w-4xl text-right">
          <span className="cchub-trial-badge-strong">מדריך בסיסי · 4 דקות</span>
          <h1 className="cchub-title-xl mt-5">איך מוסיפים משימה ללקוח <span className="cchub-nowrap">ב-CCHUB</span></h1>
          <p className="cchub-text mt-5">
            משימה טובה לא עומדת לבד. היא מחוברת ללקוח, לנכס הרלוונטי, לתאריך,
            לסטטוס ולתיעוד שמסביר מה צריך לעשות.
          </p>
        </div>

        <div className="mt-10 grid gap-7 lg:grid-cols-[1fr_0.8fr]">
          <article className="cchub-card p-8">
            <h2 className="text-3xl font-black">שלבי הוספת משימה</h2>
            <div className="mt-6 grid gap-4">
              {steps.map((step, index) => (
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
              <h2 className="text-2xl font-black">למי זה מתאים?</h2>
              <p className="mt-3 leading-8 text-slate-600">
                לכל מי שמנהל עבודה שוטפת מול לקוחות ורוצה לדעת מה פתוח, מי אחראי,
                לאיזה לקוח זה שייך ומה העלות או הזמן שהושקעו.
              </p>
            </div>

            <div className="cchub-card p-6">
              <h2 className="text-2xl font-black">טיפים לניהול נכון</h2>
              <div className="mt-4 grid gap-3">
                {tips.map((tip) => (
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
          <h2 className="text-3xl font-black">משימה אחת מסודרת חוסכת הרבה חיפוש</h2>
          <p className="mx-auto mt-3 max-w-2xl text-blue-100">
            כשהמשימה מחוברת ללקוח, לנכס ולתיעוד — הרבה יותר קל להבין מה קורה ומה צריך לעשות.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a className="cchub-button-primary" href="/tutorials">חזרה למרכז ההדרכה</a>
            <a className="cchub-button-dark" href="/pricing">14 ימי ניסיון חינם</a>
          </div>
        </div>
      </section>
    </main>
  );
}
