// Basic consent only: do not load Google's tag or queue events before permission.
export const CONSENT_COOKIE = "cchub_analytics_consent";
// Separate advertising choice (Google Ads: ad_storage, ad_user_data, ad_personalization).
// Same plain "granted" / "denied" value and Domain=mycchub.app as CONSENT_COOKIE, so the
// CCHUB app can read it. Missing or any other value = denied. CONSENT_COOKIE keeps its
// existing meaning (analytics), so older code that reads only it is unaffected.
export const ADS_CONSENT_COOKIE = "cchub_ads_consent";
export const CONSENT_EVENT = "cchub:analytics-consent";
export const ATTRIBUTION_COOKIE = "cchub_analytics_attribution";
export const SOURCES = ["youtube", "facebook", "instagram", "linkedin", "tiktok", "google", "newsletter"] as const;
export const MEDIUMS = ["organic", "social", "paid_social", "cpc", "email", "video", "referral"] as const;
// utm_campaign / utm_content: a strict name format instead of a fixed list, so new
// campaign and creative names work without a code change. Lowercased first; anything
// else is dropped. The format cannot carry an email, URL, spaces, Hebrew or other free
// text; a run of 7+ digits (phone or ID number) is also dropped, so write dates as
// 2026-11, not 20261108.
const NAME_FORMAT = /^[a-z0-9][a-z0-9_-]{0,79}$/;
export function approvedName(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const name = value.toLowerCase();
  return NAME_FORMAT.test(name) && /[a-z]/.test(name) && !/[0-9]{7,}/.test(name) ? name : undefined;
}
// Kept in page_location (only on a public page, after analytics consent): utm_* keys whose
// value passes approvedName (so no email, phone, ID number or free text), and the Google Ads
// click IDs only with advertising consent. Any other query key, the hash and duplicates are dropped.
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "utm_id"] as const;
const CLICK_IDS = ["gclid", "gbraid", "wbraid"] as const;
const CLICK_ID_FORMAT = /^[A-Za-z0-9_-]{1,256}$/;
export const PUBLIC_PATHS = [
  "/", "/features", "/pricing", "/faq", "/tutorials", "/tutorials/add-client",
  "/tutorials/import-excel", "/tutorials/add-task", "/tutorials/time-costs",
  "/tutorials/close-task", "/tutorials/daily-workflow", "/tutorials/client-documents",
  "/tutorials/save-passwords", "/tutorials/digital-assets", "/tutorials/custom-terms",
  "/tutorials/make-zapier", "/tutorials/user-permissions", "/articles",
  "/articles/hebrew-client-management-system", "/articles/stop-searching-business-information",
  "/articles/tasks-by-client", "/articles/crm-for-small-business", "/articles/manage-long-term-clients",
  "/articles/import-excel-to-client-system", "/articles/business-password-management",
  "/articles/internal-knowledge-base", "/articles/client-digital-assets", "/articles/task-time-costs",
  "/articles/make-zapier-business-automation", "/articles/user-permissions-business",
  "/privacy", "/terms", "/refund", "/accessibility", "/en",
  "/en/features", "/en/pricing", "/en/faq", "/en/terms", "/en/privacy", "/en/refund",
  "/en/tutorials", "/en/tutorials/add-client", "/en/tutorials/import-excel", "/en/tutorials/add-task", "/en/tutorials/time-costs", "/en/tutorials/close-task", "/en/tutorials/daily-workflow", "/en/tutorials/client-documents", "/en/tutorials/save-passwords", "/en/tutorials/digital-assets", "/en/tutorials/custom-terms", "/en/tutorials/make-zapier", "/en/tutorials/user-permissions",
] as const;
const publicPaths = new Set<string>(PUBLIC_PATHS);
const locations = new Set(["header_desktop", "header_mobile", "pricing_monthly", "pricing_yearly", "pricing_footer"]);
const plans = new Set(["solo-pro", "premium", "enterprise"]);
const billing = new Set(["month", "year"]);
export type Consent = "granted" | "denied" | null;
export type Attribution = { source: string; medium: string; campaign?: string; content?: string };
export type Cta = { location: string; plan?: string; billing?: string };
type Snapshot = { url: string; referrer: string; consent: Consent; ads?: boolean; attribution?: Attribution | null };
export type Runtime = {
  snapshot: () => Snapshot;
  disable: (disabled: boolean) => void;
  emit: (...args: unknown[]) => void;
};

export function validId(id: string | undefined): id is string {
  return !!id && /^G-[A-Z0-9]{6,20}$/.test(id);
}
export function validContainer(id: string | undefined): id is string {
  return !!id && /^GTM-[A-Z0-9]{4,12}$/.test(id);
}
export function publicUrl(raw: string, ads = false): URL | null {
  try {
    const url = new URL(raw);
    // Production host, or local development only. Preview hosts are excluded.
    if (!(url.protocol === "https:" && url.hostname === "web.mycchub.app") &&
        !(url.protocol === "http:" && ["localhost", "127.0.0.1"].includes(url.hostname))) return null;
    if (url.username || url.password || !publicPaths.has(url.pathname)) return null;
    const clean = new URL(url.origin + url.pathname);
    const keep = (key: string, valid: (value: string) => string | undefined) => {
      const values = url.searchParams.getAll(key);
      const value = values.length === 1 ? valid(values[0]) : undefined;
      if (value) clean.searchParams.set(key, value);
    };
    for (const key of UTM_KEYS) keep(key, approvedName);
    if (ads) for (const key of CLICK_IDS) keep(key, (value) => CLICK_ID_FORMAT.test(value) ? value : undefined);
    return clean;
  } catch { return null; }
}
export function safeReferrer(raw: string): string {
  try {
    const url = new URL(raw);
    if (!["http:", "https:"].includes(url.protocol) || url.username || url.password) return "";
    // Never include an external path, query, hash, or arbitrary page title.
    return url.origin;
  } catch { return ""; }
}
export function approvedAttribution(value: unknown): Attribution | null {
  if (!value || typeof value !== "object") return null;
  const { source, medium, campaign, content } = value as Record<string, unknown>;
  if (!(typeof source === "string" && typeof medium === "string" &&
    (SOURCES as readonly string[]).includes(source) && (MEDIUMS as readonly string[]).includes(medium))) return null;
  // Campaign and content are optional: an invalid one is dropped, source/medium are kept.
  const name = approvedName(campaign);
  const creative = approvedName(content);
  return { source, medium, ...(name ? { campaign: name } : {}), ...(creative ? { content: creative } : {}) };
}
export function attributionFromUrl(raw: string): Attribution | null {
  try {
    const params = new URL(raw).searchParams;
    // Duplicate keys are ambiguous; reject rather than choosing attacker input.
    if (params.getAll("utm_source").length !== 1 || params.getAll("utm_medium").length !== 1) return null;
    // A duplicated campaign or content key is ambiguous too, so only that field is dropped.
    const single = (key: string) => params.getAll(key).length === 1 ? params.get(key) : undefined;
    return approvedAttribution({
      source: params.get("utm_source"), medium: params.get("utm_medium"),
      campaign: single("utm_campaign"), content: single("utm_content"),
    });
  } catch { return null; }
}
function campaignParams(attribution: Attribution | null) {
  // Explicit overrides prevent raw UTM values from being inferred by the tag.
  return {
    campaign_source: attribution?.source || "(not set)",
    campaign_medium: attribution?.medium || "(not set)",
    campaign_name: attribution?.campaign || "(not set)",
    campaign_content: attribution?.content || "(not set)",
    campaign_term: "(not set)", campaign_id: "(not set)",
  };
}
function pageParams(url: URL, referrer: string, attribution: Attribution | null) {
  return {
    page_location: url.href, page_referrer: referrer,
    page_title: `CCHUB | ${url.pathname === "/" ? "home" : url.pathname.slice(1)}`,
    // Every event (page_view, cta_click) carries the site language, so /en can be separated.
    language: url.pathname === "/en" || url.pathname.startsWith("/en/") ? "en" : "he",
    ...campaignParams(attribution),
  };
}

function consentState(ads: boolean) {
  const ad = ads ? "granted" : "denied";
  return { analytics_storage: "granted", ad_storage: ad, ad_user_data: ad, ad_personalization: ad };
}

// One controller survives React re-renders and effect replays. A revisit is a
// new transition; changing only a query or granting consent again is not.
export function createAnalytics(id: string | undefined, runtime: Runtime) {
  let loaded = false;
  let initialized = false;
  let observed: string | null | undefined;
  let visit = 0;
  let emittedVisit = -1;
  let previousPublic = "";
  let referrer = "";
  let primed = false;
  let consentAds: boolean | undefined;
  function current() {
    const snapshot = runtime.snapshot();
    const ads = snapshot.consent === "granted" && snapshot.ads === true;
    const url = publicUrl(snapshot.url, ads);
    const path = url?.pathname || null;
    if (path !== observed) {
      visit += 1;
      referrer = previousPublic || safeReferrer(snapshot.referrer);
      observed = path;
      // A referrer is origin + path only, never the query (UTM or click IDs).
      previousPublic = url ? url.origin + url.pathname : "";
    }
    const allowed = validId(id) && snapshot.consent === "granted" && !!url;
    runtime.disable(!allowed);
    return { url, allowed, ads, attribution: approvedAttribution(snapshot.attribution) };
  }
  // Before GTM's gtm.js event: consent defaults (advertising from the stored choice)
  // and sanitized page fields, so the container's Google tag never reads a raw URL.
  function prime() {
    const state = current();
    if (primed || !state.allowed || !state.url) return false;
    runtime.emit("consent", "default", consentState(state.ads));
    runtime.emit("set", pageParams(state.url, referrer, state.attribution));
    consentAds = state.ads;
    primed = true;
    return true;
  }
  function sync() {
    const state = current();
    if (!state.allowed || !state.url) return false;
    const params = pageParams(state.url, referrer, state.attribution);
    if (primed && state.ads !== consentAds) {
      // Advertising choice changed during this page load (banner reopened, or another tab).
      runtime.emit("consent", "update", consentState(state.ads));
      runtime.emit("set", params);
      consentAds = state.ads;
    }
    if (!loaded || !primed) return false;
    if (!initialized) {
      runtime.emit("js", new Date());
      runtime.emit("config", id, {
        send_page_view: false, cookie_domain: "mycchub.app",
        allow_google_signals: false, allow_ad_personalization_signals: false,
        ...params,
      });
      initialized = true;
    }
    if (visit === emittedVisit) return false;
    // Update safe defaults too, so subsequent automatic engagement uses them.
    runtime.emit("set", params);
    runtime.emit("event", "page_view", { ...params, send_to: id });
    emittedVisit = visit;
    return true;
  }
  return {
    sync,
    prime,
    ready() { loaded = true; return sync(); },
    trackCta(cta: Cta) {
      const state = current();
      if (!state.allowed || !state.url || !loaded || !initialized || !locations.has(cta.location)) return false;
      if (cta.plan !== undefined && !plans.has(cta.plan)) return false;
      if (cta.billing !== undefined && !billing.has(cta.billing)) return false;
      runtime.emit("event", "cta_click", {
        ...pageParams(state.url, referrer, state.attribution), send_to: id,
        cta_location: cta.location,
        ...(cta.plan ? { plan_slug: cta.plan } : {}),
        ...(cta.billing ? { billing_cycle: cta.billing } : {}),
      });
      return true;
    },
  };
}

// Public stream ID: the complete app/ folder works without a Vercel env edit.
// An explicit empty override still disables the tag and all collection.
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "G-RH58NH7KSM";
// The same GTM container as the CCHUB app. It holds the Google tag for GA_ID; the code
// still owns consent, page_view and events. An explicit empty override disables loading.
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-WFKFLPNS";
declare global {
  interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void; }
}
function cookieValue(name: string) {
  if (typeof document === "undefined") return null;
  const entry = document.cookie.split("; ").find((part) => part.startsWith(`${name}=`));
  try { return entry ? decodeURIComponent(entry.slice(name.length + 1)) : null; } catch { return null; }
}
function writeCookie(name: string, value: string, maxAge: number) {
  const hostname = window.location.hostname;
  const shared = hostname === "mycchub.app" || hostname.endsWith(".mycchub.app");
  document.cookie = `${name}=${encodeURIComponent(value)}; Path=/; Max-Age=${maxAge}; SameSite=Lax${shared ? "; Domain=mycchub.app" : ""}${window.location.protocol === "https:" ? "; Secure" : ""}`;
}
export function readConsent(): Consent {
  const choice = cookieValue(CONSENT_COOKIE);
  return choice === "granted" || choice === "denied" ? choice : null;
}
// True only with analytics consent and an explicit advertising "granted".
export function readAdsConsent(): boolean {
  return readConsent() === "granted" && cookieValue(ADS_CONSENT_COOKIE) === "granted";
}
function readAttribution(): Attribution | null {
  if (readConsent() !== "granted") return null;
  try { return approvedAttribution(JSON.parse(cookieValue(ATTRIBUTION_COOKIE) || "null")); } catch { return null; }
}
let landing: Attribution | null | undefined;
let gtmStarted = false;
export function prepareTag() {
  if (!validId(GA_ID) || !validContainer(GTM_ID) || !publicUrl(window.location.href)) return;
  // Approved initial source/medium may be held in memory before permission;
  // no cookie, Google script, or event exists until the user grants consent.
  if (landing === undefined) landing = attributionFromUrl(window.location.href);
  if (readConsent() !== "granted") return;
  // Called in layout effect, before next/script's afterInteractive effect.
  window.dataLayer ||= [];
  // eslint-disable-next-line prefer-rest-params -- Google's gtag bootstrap queues arguments objects.
  window.gtag ||= function () { window.dataLayer!.push(arguments); };
  const attribution = landing || readAttribution();
  if (attribution) writeCookie(ATTRIBUTION_COOKIE, JSON.stringify(attribution), 1800);
  // Consent defaults and safe page fields first, then GTM's start event, once per page load.
  analytics.prime();
  if (!gtmStarted) {
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    gtmStarted = true;
  }
}
const browserRuntime: Runtime = {
  snapshot: () => ({ url: window.location.href, referrer: document.referrer, consent: readConsent(), ads: readAdsConsent(), attribution: readAttribution() }),
  disable: (disabled) => {
    if (validId(GA_ID)) (window as unknown as Record<string, unknown>)[`ga-disable-${GA_ID}`] = disabled;
  },
  emit: (...args) => window.gtag?.(...args),
};
export const analytics = createAnalytics(GA_ID, browserRuntime);
export function setConsent(choice: Exclude<Consent, null>, ads = false) {
  if (choice !== "granted" && choice !== "denied") return;
  // Disable synchronously before notifying React or navigating.
  browserRuntime.disable(true);
  writeCookie(CONSENT_COOKIE, choice, 15552000);
  // Advertising needs analytics consent too; declining analytics also declines advertising.
  writeCookie(ADS_CONSENT_COOKIE, choice === "granted" && ads === true ? "granted" : "denied", 15552000);
  if (choice === "denied") { writeCookie(ATTRIBUTION_COOKIE, "", 0); landing = undefined; }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: choice }));
}
export function subscribeConsent(callback: () => void) {
  window.addEventListener(CONSENT_EVENT, callback);
  window.addEventListener("focus", callback);
  // Consent is shared across sibling hosts and tabs, without localStorage.
  const interval = window.setInterval(callback, 1000);
  return () => { window.removeEventListener(CONSENT_EVENT, callback); window.removeEventListener("focus", callback); window.clearInterval(interval); };
}
export function trackCta(cta: Cta) {
  try { return analytics.trackCta(cta); } catch { return false; }
}
