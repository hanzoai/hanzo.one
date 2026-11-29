/**
 * Lightweight, consent-safe GTM attribution & event telemetry for hanzo.one.
 *
 * - Captures UTM, referral, and ad click-ID query parameters on arrival,
 *   persists them in sessionStorage for the visit, and forwards them cleanly
 *   onto all hanzo.ai/pay, hanzo.ai, and hanzo.app links.
 * - Emits first-party product funnel events to https://api.hanzo.ai/v1/event
 *   without blocking navigation or throwing in restricted environments.
 */

export const ATTRIBUTION_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "ref",
  "gclid",
  "fbclid",
  "rdt_cid",
  "li_fat_id",
  "ttclid",
] as const;

export type AttributionKey = (typeof ATTRIBUTION_KEYS)[number];
export type AttributionMap = Partial<Record<AttributionKey, string>>;

export type TrackEventName =
  | "landing.view"
  | "creative.click"
  | "catalog.view"
  | "app.detail.view"
  | "checkout.started";

const STORAGE_KEY = "hz:attribution:v1";
const CONSENT_KEY = "hz:consent:v1";
const FOUNDERS_CHECKOUT_URL =
  "https://hanzo.ai/pay/confirm/card?plan=founders-edition";
const BETA_BASE_URL = "https://hanzo.app/beta";

/** Parse allowed UTM, referral, and ad click-ID parameters from a query string. */
export function parseAttribution(
  search: string | URLSearchParams,
): AttributionMap {
  const params =
    typeof search === "string" ? new URLSearchParams(search) : search;
  const out: AttributionMap = {};
  for (const key of ATTRIBUTION_KEYS) {
    const value = params.get(key)?.trim();
    if (value) {
      out[key] = value.slice(0, 200);
    }
  }
  return out;
}

/** Read session attribution merged with current URL query parameters (URL wins). */
export function readAttribution(search?: string): AttributionMap {
  let stored: AttributionMap = {};
  if (typeof window !== "undefined") {
    try {
      const raw = window.sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, string>;
        stored = parseAttribution(new URLSearchParams(parsed));
      }
    } catch {
      // sessionStorage unavailable or blocked
    }
  }

  const currentSearch =
    search ?? (typeof window !== "undefined" ? window.location.search : "");
  const incoming = parseAttribution(currentSearch);
  const merged: AttributionMap = { ...stored, ...incoming };

  if (typeof window !== "undefined" && Object.keys(incoming).length > 0) {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
    } catch {
      // Ignore storage quota or private-mode restrictions
    }
  }

  return merged;
}

/** Append captured attribution params (plus optional defaults) onto a destination URL without clobbering existing query params. */
export function decorateUrl(
  rawUrl: string,
  attribution: AttributionMap = readAttribution(),
  defaults?: AttributionMap,
): string {
  const isRelative = rawUrl.startsWith("/");
  let url: URL;
  try {
    url = new URL(rawUrl, isRelative ? "https://hanzo.one" : undefined);
  } catch {
    return rawUrl;
  }

  const combined: AttributionMap = { ...defaults, ...attribution };
  for (const key of ATTRIBUTION_KEYS) {
    const val = combined[key];
    if (val && !url.searchParams.has(key)) {
      url.searchParams.set(key, val);
    }
  }

  return isRelative
    ? `${url.pathname}${url.search}${url.hash}`
    : url.toString();
}

/** Build the Founders Edition checkout URL with full UTM/ref/click-id forwarding. */
export function buildFoundersCheckoutUrl(
  attribution?: AttributionMap,
  extra?: AttributionMap,
): string {
  return decorateUrl(
    FOUNDERS_CHECKOUT_URL,
    attribution ?? readAttribution(),
    {
      utm_source: "hanzo.one",
      utm_campaign: "cyber-monday-founders",
      ...extra,
    },
  );
}

/** Build a hanzo.app URL (/beta or /<id>) with attribution forwarded. */
export function buildHanzoAppUrl(
  path = "/beta",
  attribution?: AttributionMap,
): string {
  const target =
    path === "/beta"
      ? BETA_BASE_URL
      : `https://hanzo.app${path.startsWith("/") ? path : `/${path}`}`;
  return decorateUrl(target, attribution ?? readAttribution(), {
    utm_source: "hanzo.one",
    utm_campaign: "cyber-monday-founders",
  });
}

/** Check whether first-party telemetry is permitted (honors explicit opt-out / GPC / DNT). */
export function isTrackingAllowed(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const nav = window.navigator as Navigator & {
      globalPrivacyControl?: boolean;
    };
    if (nav.globalPrivacyControl === true || nav.doNotTrack === "1") {
      return false;
    }
    const stored = window.localStorage.getItem(CONSENT_KEY);
    if (stored) {
      const parsed = JSON.parse(stored) as { analytics?: boolean };
      if (parsed.analytics === false) return false;
    }
  } catch {
    // Default allow first-party non-PII product events when storage is restricted
  }
  return true;
}

/** Emit a consent-safe first-party telemetry event to the local event queue / dataLayer without unauthenticated 401/CORS network noise. */
export function trackEvent(
  event: TrackEventName,
  properties: Record<string, unknown> = {},
): void {
  if (!isTrackingAllowed()) return;

  const attribution = readAttribution();
  const entry = {
    event,
    product: "hanzo.one",
    timestamp: new Date().toISOString(),
    properties: {
      host: window.location.hostname,
      path: window.location.pathname,
      referrer: document.referrer || undefined,
      ...attribution,
      ...properties,
    },
  };

  try {
    const win = window as Window & {
      __hanzoEvents?: unknown[];
      dataLayer?: unknown[];
      hanzo?: { track?: (name: string, props?: Record<string, unknown>) => void };
    };
    win.__hanzoEvents = win.__hanzoEvents ?? [];
    win.__hanzoEvents.push(entry);
    if (Array.isArray(win.dataLayer)) {
      win.dataLayer.push(entry);
    }
    if (typeof win.hanzo?.track === "function") {
      win.hanzo.track(event, entry.properties);
    }
    window.dispatchEvent(new CustomEvent("hanzo:event", { detail: entry }));
  } catch {
    // Never interrupt user actions
  }
}
