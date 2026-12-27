// Ad click tracking helpers for the jump to the booking app.
//
// GTM's Conversion Linker decorates links to book.ignitionautocare.uk with _gl
// when cookies are accepted. As a safety net (and for visitors who decline
// cookies) we also forward the ad click id and campaign tags from the landing
// URL ourselves, so the booking app can still credit the right campaign.

export const BOOKING_HOST = "book.ignitionautocare.uk";
const STORE_KEY = "ia_ad_params";

const AD_PARAMS = [
  "gclid", "gbraid", "wbraid",
  "oppref",   // ChatGPT ad click id
  "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "utm_id",
  "campaignid", "adgroupid", "keyword", "matchtype", "device",
];

/** Remember this visit's ad params (from the landing URL) for the session. */
export function captureAdParams() {
  try {
    const p = new URLSearchParams(window.location.search);
    const found: Record<string, string> = {};
    for (const k of AD_PARAMS) {
      const v = p.get(k);
      if (v) found[k] = v.slice(0, 500);
    }
    if (Object.keys(found).length) sessionStorage.setItem(STORE_KEY, JSON.stringify(found));
    captureOrigin(found);
  } catch { /* storage blocked — nothing to forward */ }
}

const REF_KEY = "ia_src_ref";
const OWN_SITE = /(^|\.)ignitionautocare\.(co\.uk|uk)$/;

/**
 * Remembers which website sent this visitor (its name only, e.g. "google.com"),
 * so a booking can say more than "came from our main site". Also adds 1 to
 * today's anonymous visit total: no cookie, no visitor id.
 */
function captureOrigin(params: Record<string, string>) {
  let host = "";
  try { host = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, "") : ""; } catch { /* odd referrer */ }
  if (OWN_SITE.test(host)) return;                        // moving around our own sites
  const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
  if (nav && nav.type !== "navigate") return;             // reload or back button

  try {
    if (host || !sessionStorage.getItem(REF_KEY)) sessionStorage.setItem(REF_KEY, host || "none");
  } catch { /* storage blocked */ }

  navigator.sendBeacon?.(`https://${BOOKING_HOST}/api/track`, JSON.stringify({
    kind: "visit",
    google: Boolean(params.gclid || params.gbraid || params.wbraid), chatgpt: Boolean(params.oppref),
    campaign: params.utm_source?.slice(0, 100), medium: params.utm_medium?.slice(0, 100), ref: host || undefined,
  }));
}

function storedParams(): Record<string, string> {
  try {
    const raw = sessionStorage.getItem(STORE_KEY);
    const ref = sessionStorage.getItem(REF_KEY);
    return { ...(raw ? JSON.parse(raw) : {}), ...(ref ? { src_ref: ref } : {}) };
  } catch {
    return {};
  }
}

/** Adds the stored ad params to a booking-app URL (never overwrites existing ones). */
export function decorateBookingUrl(url: string): string {
  try {
    const u = new URL(url, window.location.href);
    if (u.hostname !== BOOKING_HOST) return url;
    for (const [k, v] of Object.entries(storedParams())) {
      if (!u.searchParams.has(k)) u.searchParams.set(k, v);
    }
    return u.toString();
  } catch {
    return url;
  }
}

export function pushEvent(event: string, params: Record<string, string | number | boolean> = {}) {
  try {
    const w = window as Window & { dataLayer?: unknown[] };
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({ event, ...params });
  } catch {
    return;
  }
}
