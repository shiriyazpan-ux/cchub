// Shared social-share image. Next.js merges metadata shallowly, so every page
// that defines its own `openGraph` must list the image again.
export const SITE_URL = "https://web.mycchub.app";

export const OG_IMAGE = {
  url: `${SITE_URL}/og-image.png`,
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "CCHUB · די לחפש. תתחילו לנהל. מערכת לניהול לקוחות, משימות ומידע עסקי",
};

// English pages. The image is still the Hebrew og-image.png: an English share image
// (/og-image-en.png, 1200x630) is pending (Maya). When it exists, change `url` here only.
export const OG_IMAGE_EN = {
  ...OG_IMAGE,
  alt: "CCHUB - Customer Control Hub",
};

// Shared metadata for every /en page: English Twitter card and keywords, so nothing
// falls back to the Hebrew values in the root layout.
export function englishMeta(title: string, description: string, path: string) {
  return {
    keywords: [
      "client management software",
      "client management system",
      "CRM for service businesses",
      "task management by client",
      "digital assets management",
      "Customer Control Hub",
    ],
    openGraph: {
      title,
      description,
      url: `${SITE_URL}${path}`,
      siteName: "CCHUB",
      locale: "en_US",
      alternateLocale: ["he_IL"],
      type: "website" as const,
      images: [OG_IMAGE_EN],
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images: [OG_IMAGE_EN],
    },
  };
}
