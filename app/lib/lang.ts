// Remembers a manual language choice, so a click on "עברית" / "English" beats the
// automatic suggestion for Google visitors. Cookie only holds "he" or "en".
export const LANG_COOKIE = "cchub_lang";

export function rememberLanguage(lang: "he" | "en") {
  try {
    document.cookie = `${LANG_COOKIE}=${lang}; path=/; max-age=${60 * 60 * 24 * 365}; SameSite=Lax`;
  } catch { /* ignore */ }
}

export function savedLanguage(): "he" | "en" | null {
  try {
    const m = document.cookie.match(new RegExp(`(?:^|; )${LANG_COOKIE}=(he|en)`));
    return m ? (m[1] as "he" | "en") : null;
  } catch { return null; }
}
