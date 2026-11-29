import test from "node:test";
import assert from "node:assert/strict";
import { getAppIconSvg, hasAppIcon } from "@hanzo/products/app-icons";
import {
  BETA_APPS_COUNT,
  CATALOG_APPS,
  CATALOG_DISCLOSURES,
  CATALOG_SUITES,
  CATALOG_SUITE_META,
  CO_CREATION_PROGRAM,
  FOUNDERS_OFFER,
  LIVE_APPS_COUNT,
  PLATFORM_METRICS,
  SUITE_TAGLINES,
  formatAppNumber,
} from "../src/data/catalog99.ts";
import {
  buildFoundersCheckoutUrl,
  buildHanzoAppUrl,
  decorateUrl,
  parseAttribution,
} from "../src/lib/track.ts";

test("catalog contains exactly 99 unique apps across 11 suites (9 each)", () => {
  assert.equal(CATALOG_APPS.length, 99);
  assert.equal(CATALOG_SUITES.length, 11);
  assert.equal(CATALOG_SUITE_META.length, 11);

  const ids = new Set();
  const hips = new Set();
  const suiteCounts = new Map();

  CATALOG_APPS.forEach((app, idx) => {
    assert.equal(app.number, idx + 1, `non-sequential number for ${app.id}`);
    assert.match(app.id, /^[a-z0-9-]+$/);
    assert.match(app.hip, /^HIP-\d{4}$/);
    assert.ok(!ids.has(app.id), `duplicate app id: ${app.id}`);
    assert.ok(!hips.has(app.hip), `duplicate HIP: ${app.hip}`);
    ids.add(app.id);
    hips.add(app.hip);
    suiteCounts.set(app.suite, (suiteCounts.get(app.suite) ?? 0) + 1);
  });

  for (const suite of CATALOG_SUITES) {
    assert.equal(suiteCounts.get(suite), 9, `suite ${suite} must have 9 apps`);
    assert.ok(
      SUITE_TAGLINES[suite] && SUITE_TAGLINES[suite].length >= 10,
      `missing tagline for suite ${suite}`,
    );
  }
});

test("every app has canonical URLs, approved tagline, description, and category references", () => {
  for (const app of CATALOG_APPS) {
    assert.equal(app.detailsUrl, `https://hanzo.ai/${app.id}`);
    assert.equal(app.appUrl, `https://hanzo.app/${app.id}`);
    assert.equal(app.contributeUrl, `https://hanzo.app/${app.id}?contribute=1`);
    assert.match(
      app.hipUrl,
      /^https:\/\/hips\.hanzo\.ai\/docs\/hip-\d{4}-[a-z0-9-]+$/,
      `invalid HIP URL for ${app.id}: ${app.hipUrl}`,
    );
    assert.ok(app.tagline.length >= 6, `tagline too short for ${app.id}`);
    assert.ok(app.summary.length >= 20, `summary too short for ${app.id}`);
    assert.ok(
      Array.isArray(app.familiarAlternatives) && app.familiarAlternatives.length >= 1,
      `missing category references for ${app.id}`,
    );
    assert.equal(formatAppNumber(app.number).length, 2);
  }
  assert.ok(CATALOG_DISCLOSURES.familiarAlternatives.includes("not a claim of verified feature parity"));
});

test("all 99 apps map to 99 unique first-party SVG icons in @hanzo/products/app-icons", () => {
  const uniqueSvgs = new Set();
  for (const app of CATALOG_APPS) {
    assert.equal(hasAppIcon(app.id), true, `missing first-party icon for ${app.id}`);
    const svg = getAppIconSvg(app.id);
    assert.ok(svg && svg.startsWith("<svg"), `invalid SVG for ${app.id}`);
    uniqueSvgs.add(svg);
  }
  assert.equal(uniqueSvgs.size, 99, "all 99 app icons must be unique");
});

test("release status matches verified 10 Live / 89 Beta truth", () => {
  assert.equal(LIVE_APPS_COUNT, 10);
  assert.equal(BETA_APPS_COUNT, 89);
  assert.equal(LIVE_APPS_COUNT + BETA_APPS_COUNT, 99);
  for (const app of CATALOG_APPS) {
    assert.ok(app.status === "live" || app.status === "beta");
  }
});

test("Open Intelligence OS metrics and Co-Scientist program match launch spec", () => {
  assert.equal(PLATFORM_METRICS.hipsCount, 369);
  assert.equal(PLATFORM_METRICS.appsCount, 99);
  assert.equal(PLATFORM_METRICS.suitesCount, 11);
  assert.equal(PLATFORM_METRICS.chainId, 36963);
  assert.equal(CO_CREATION_PROGRAM.tagline, "Made for you. Built with you.");
  assert.equal(CO_CREATION_PROGRAM.contributeUrl, "https://hanzo.ai/contribute");
});

test("Founders Edition terms and checkout link are accurate", () => {
  assert.equal(FOUNDERS_OFFER.priceUsd, 99);
  assert.equal(FOUNDERS_OFFER.billing, "one-time");
  assert.equal(
    FOUNDERS_OFFER.checkoutBaseUrl,
    "https://hanzo.ai/pay/confirm/card?plan=founders-edition",
  );
  assert.equal(FOUNDERS_OFFER.betaBaseUrl, "https://hanzo.app/beta");
});

test("attribution parsing and URL decoration preserve UTM, ref, and click IDs", () => {
  const search =
    "?utm_source=x&utm_medium=paid&utm_campaign=cm26&ref=founder42&gclid=G123&fbclid=FB456&ignored=nope";
  const parsed = parseAttribution(search);
  assert.deepEqual(parsed, {
    utm_source: "x",
    utm_medium: "paid",
    utm_campaign: "cm26",
    ref: "founder42",
    gclid: "G123",
    fbclid: "FB456",
  });

  const checkout = new URL(buildFoundersCheckoutUrl(parsed));
  assert.equal(checkout.origin, "https://hanzo.ai");
  assert.equal(checkout.pathname, "/pay/confirm/card");
  assert.equal(checkout.searchParams.get("plan"), "founders-edition");
  assert.equal(checkout.searchParams.get("utm_source"), "x");
  assert.equal(checkout.searchParams.get("utm_campaign"), "cm26");
  assert.equal(checkout.searchParams.get("ref"), "founder42");
  assert.equal(checkout.searchParams.get("gclid"), "G123");
  assert.equal(checkout.searchParams.get("fbclid"), "FB456");

  const beta = new URL(buildHanzoAppUrl("/beta", parsed));
  assert.equal(beta.origin, "https://hanzo.app");
  assert.equal(beta.pathname, "/beta");
  assert.equal(beta.searchParams.get("ref"), "founder42");
  assert.equal(beta.searchParams.get("gclid"), "G123");

  const fallback = new URL(decorateUrl("https://hanzo.app/chat", {}, { utm_source: "hanzo.one" }));
  assert.equal(fallback.searchParams.get("utm_source"), "hanzo.one");
});
