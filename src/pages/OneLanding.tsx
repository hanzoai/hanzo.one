import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import CatalogExplorer from "@/components/one/CatalogExplorer";
import {
  BETA_APPS_COUNT,
  CATALOG_APPS,
  CATALOG_SUITES,
  CO_CREATION_PROGRAM,
  FOUNDERS_OFFER,
  LIVE_APPS_COUNT,
  PLATFORM_METRICS,
} from "@/data/catalog99";
import {
  buildFoundersCheckoutUrl,
  buildHanzoAppUrl,
  decorateUrl,
  readAttribution,
  trackEvent,
} from "@/lib/track";

const BETA_STEPS = [
  {
    step: "01",
    title: "Apply — or skip the line with Founders",
    description:
      "Join the 99-app progressive Beta at hanzo.app/beta. Founders Edition members receive priority access immediately upon checkout.",
  },
  {
    step: "02",
    title: "Pick your first 3 beta apps",
    description: `Start with all ${LIVE_APPS_COUNT} live apps today, then choose any 3 beta apps across the ${CATALOG_SUITES.length} suites to activate inside your Hanzo workspace.`,
  },
  {
    step: "03",
    title: "Unlock +1 new beta app every day",
    description: `Come back each day to unlock another app, test pre-release builds, file feedback directly against each app's HIP, and shape all ${CATALOG_APPS.length} apps as they ship.`,
  },
] as const;

const COMPARISON_ROWS = [
  {
    feature: "First-party applications",
    free: "Free-tier live apps",
    founders: "All 99 apps as released (lifetime)",
    cloud: "Works with Free or Founders apps",
  },
  {
    feature: "License & use",
    free: "Personal evaluation",
    founders: "Named-user personal & commercial",
    cloud: "Individual, team & enterprise orgs",
  },
  {
    feature: "99-app progressive Beta",
    free: "Standard waitlist",
    founders: "Priority access (pick 3, +1/day)",
    cloud: "Included with account",
  },
  {
    feature: "Local open-weight models",
    free: "Included (BYO weights / Zen)",
    founders: "Included (BYO weights / Zen)",
    cloud: "Hybrid local + hosted routing",
  },
  {
    feature: "Metered AI inference",
    free: "Pay-as-you-go if enabled",
    founders: "Billed separately via Hanzo Cloud",
    cloud: "Metered / Pro / Max / Ultra plans",
  },
  {
    feature: "Hosted compute & storage",
    free: "Billed separately",
    founders: "Billed separately",
    cloud: "Managed GPUs, microVMs & S3",
  },
  {
    feature: "Additional seats",
    free: "Per user",
    founders: "1 named user; extra seats separate",
    cloud: "Org seats & SSO via hanzo.id",
  },
] as const;

const ARCHITECTURE_PROOFS = [
  {
    label: "HIP-0504",
    title: "One Cross-Platform Design System",
    body: "Every app shares @hanzo/ui, @hanzo/gui, semantic @hanzo/design tokens, and 99 first-party icons across web, desktop, and mobile.",
    href: "https://ui.hanzo.ai",
    cta: "ui.hanzo.ai",
  },
  {
    label: "HIP-1415",
    title: "Native Google A2UI 1.0",
    body: "Agents emit declarative, allowlisted component trees instead of raw HTML — safe, themeable, and compilable to TSX.",
    href: "https://hips.hanzo.ai/docs/hip-1415-generative-ui-a2ui-protocol",
    cta: "Read HIP-1415",
  },
  {
    label: "ENSO · ZEN",
    title: "Local & Frontier Models",
    body: "Run Zen open-weight models locally at zero cloud cost, or route across 400+ frontier models through Enso.",
    href: "https://hanzo.ai/models",
    cta: "Explore models",
  },
  {
    label: "API.HANZO.AI",
    title: "Unified /v1/ Cloud API",
    body: "One OpenAI-compatible gateway under /v1/ covering chat, embeddings, audio, images, search, Kai decisions, and tools.",
    href: "https://hanzo.ai/api",
    cta: "View API",
  },
  {
    label: `${PLATFORM_METRICS.hipsCount} HIPS · CHAIN ${PLATFORM_METRICS.chainId}`,
    title: "Open Specs & Hanzo Network",
    body: `${PLATFORM_METRICS.hipsCount} published HIPs, MIT / Apache-2.0 open core, local-first storage, and sovereign settlement on Hanzo Chain (Chain ID ${PLATFORM_METRICS.chainId}).`,
    href: "https://hips.hanzo.ai",
    cta: "Browse 369 HIPs",
  },
] as const;

const FAQS = [
  {
    q: "What exactly does the $99 Founders Edition include — and what is billed separately?",
    a: "Founders Edition is a $99 one-time payment granting a named-user lifetime license to Hanzo first-party applications as they are released, for both personal and commercial use, plus priority access to the 99-app progressive Beta. Metered AI inference, hosted cloud compute, hosted storage, third-party services, and additional team seats are billed separately.",
  },
  {
    q: "Are all 99 apps live today?",
    a: `No — we never label unshipped apps as GA. Today, ${LIVE_APPS_COUNT} apps are live across Hanzo hosts, and the remaining ${BETA_APPS_COUNT} are rolling out through the 99-app progressive Beta program. Every app card above displays an honest Live or Beta status badge alongside its HIP specification.`,
  },
  {
    q: "How does the /beta progressive unlock work?",
    a: `Visit hanzo.app/beta to join. You start with access to the ${LIVE_APPS_COUNT} live apps, pick your first 3 beta apps to unlock immediately, and unlock +1 additional beta app every day as you explore, test, and share feedback. Founders Edition holders receive priority entry.`,
  },
  {
    q: "Can I run Hanzo apps without paying recurring cloud fees?",
    a: "Yes. Hanzo apps support local-first workflows and local open-weight models (including Zen models or your own local endpoints). You only pay Hanzo Cloud if you choose to use metered hosted AI inference, hosted compute, hosted storage, or paid add-ons.",
  },
  {
    q: "What is the difference between hanzo.ai and sensei.group?",
    a: "hanzo.ai is the Open Intelligence Platform — building Hanzo OS, all 99 first-party applications, 369 open HIP specifications, Zen open-weight models, and cloud infrastructure. sensei.group is our separate Agency & Growth Studio for bespoke product engineering, growth campaigns, and enterprise creative services.",
  },
  {
    q: "Where can I inspect the specs or contribute as a Co-Scientist?",
    a: `All ${PLATFORM_METRICS.hipsCount} Hanzo Improvement Proposals (HIPs) — including every one of the 99 applications, the cross-platform design system (HIP-0504), and native A2UI 1.0 (HIP-1415) — are published at hips.hanzo.ai. Visit hanzo.ai/contribute to participate as a Co-Scientist.`,
  },
] as const;

const OneLanding: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const attribution = useMemo(
    () =>
      readAttribution(
        typeof window !== "undefined" ? window.location.search : "",
      ),
    [],
  );

  const checkoutUrl = useMemo(
    () => buildFoundersCheckoutUrl(attribution),
    [attribution],
  );
  const betaUrl = useMemo(
    () => buildHanzoAppUrl("/beta", attribution),
    [attribution],
  );
  const openAppUrl = useMemo(
    () => buildHanzoAppUrl("/", attribution),
    [attribution],
  );
  const contributeUrl = useMemo(
    () =>
      decorateUrl(CO_CREATION_PROGRAM.contributeUrl, attribution, {
        utm_source: "hanzo.one",
        utm_campaign: "cyber-monday-founders",
      }),
    [attribution],
  );
  const downloadUrl = useMemo(
    () =>
      decorateUrl("https://hanzo.ai/download", attribution, {
        utm_source: "hanzo.one",
        utm_campaign: "cyber-monday-founders",
      }),
    [attribution],
  );
  const pricingUrl = useMemo(
    () =>
      decorateUrl("https://hanzo.ai/pricing", attribution, {
        utm_source: "hanzo.one",
        utm_campaign: "cyber-monday-founders",
      }),
    [attribution],
  );

  useEffect(() => {
    trackEvent("landing.view", {
      offer: FOUNDERS_OFFER.plan,
      price_usd: FOUNDERS_OFFER.priceUsd,
      total_apps: CATALOG_APPS.length,
      live_apps: LIVE_APPS_COUNT,
      beta_apps: BETA_APPS_COUNT,
    });
  }, []);

  const handleFoundersClick = (placement: string) => {
    trackEvent("creative.click", {
      cta: "founders-edition",
      placement,
      destination: checkoutUrl,
    });
    trackEvent("checkout.started", {
      plan: FOUNDERS_OFFER.plan,
      price_usd: FOUNDERS_OFFER.priceUsd,
      billing: FOUNDERS_OFFER.billing,
      placement,
    });
  };

  const handleLinkClick = (cta: string, placement: string, destination: string) => {
    trackEvent("creative.click", { cta, placement, destination });
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-[#fafafa]">
      {/* Masthead */}
      <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-[#09090b]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <a
            href="#top"
            className="flex items-center gap-2.5 text-[#fafafa] transition-opacity hover:opacity-85"
          >
            <img
              src="/logo.svg"
              alt="Hanzo"
              className="h-5 w-5"
              width={20}
              height={20}
            />
            <span className="font-mono text-sm font-medium tracking-tight">
              hanzo.one
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 text-sm text-zinc-400 md:flex"
          >
            <a href="#apps" className="transition-colors hover:text-[#fafafa]">
              99 Apps
            </a>
            <a href="#beta" className="transition-colors hover:text-[#fafafa]">
              Beta
            </a>
            <a href="#contribute" className="transition-colors hover:text-[#fafafa]">
              Co-Scientist
            </a>
            <a href="#pricing" className="transition-colors hover:text-[#fafafa]">
              Pricing
            </a>
            <a
              href={downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleLinkClick("download", "masthead", downloadUrl)}
              className="transition-colors hover:text-[#fafafa]"
            >
              Download
            </a>
            <a
              href={openAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleLinkClick("open-app", "masthead", openAppUrl)}
              className="transition-colors hover:text-[#fafafa]"
            >
              Open App
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={checkoutUrl}
              onClick={() => handleFoundersClick("masthead")}
              className="inline-flex h-9 items-center justify-center rounded-lg bg-[#fafafa] px-3.5 text-xs font-semibold text-[#09090b] transition-colors hover:bg-zinc-200 sm:px-4 sm:text-sm"
            >
              Get Founders Edition — $99
            </a>
            <button
              type="button"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 text-zinc-300 hover:bg-zinc-900 md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-zinc-800/80 bg-[#09090b] px-4 py-4 md:hidden">
            <nav className="flex flex-col gap-3 text-sm text-zinc-300">
              <a
                href="#apps"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-[#fafafa]"
              >
                99 Apps
              </a>
              <a
                href="#beta"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-[#fafafa]"
              >
                Beta
              </a>
              <a
                href="#contribute"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-[#fafafa]"
              >
                Co-Scientist
              </a>
              <a
                href="#pricing"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-[#fafafa]"
              >
                Pricing
              </a>
              <a
                href={downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleLinkClick("download", "mobile-nav", downloadUrl);
                }}
                className="py-1 hover:text-[#fafafa]"
              >
                Download
              </a>
              <a
                href={openAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleLinkClick("open-app", "mobile-nav", openAppUrl);
                }}
                className="py-1 hover:text-[#fafafa]"
              >
                Open App
              </a>
            </nav>
          </div>
        )}
      </header>

      <main id="top">
        {/* Hero */}
        <section className="py-20 sm:py-28 lg:py-32">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-[#18181b] px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-300">
              OPEN INTELLIGENCE OS · FOUNDERS EDITION
            </div>

            <h1 className="mt-8 text-5xl font-bold tracking-[-0.035em] text-[#fafafa] sm:text-6xl lg:text-7xl leading-[1.04]">
              99 apps. $99. For life.
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              Open Intelligence OS. One platform. Everything you do. Buy once
              for lifetime access to every first-party Hanzo app as released —
              powered by native Generative UI (A2UI 1.0) and your own local
              models or Hanzo Cloud.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={checkoutUrl}
                onClick={() => handleFoundersClick("hero")}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#fafafa] px-6 text-sm font-semibold text-[#09090b] transition-colors hover:bg-zinc-200 sm:w-auto"
              >
                Claim Founders Edition ($99)
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={betaUrl}
                onClick={() => handleLinkClick("beta-join", "hero", betaUrl)}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg border border-zinc-700 bg-transparent px-6 text-sm font-medium text-[#fafafa] transition-colors hover:border-zinc-500 hover:bg-[#18181b] sm:w-auto"
              >
                Join 99-App Beta (Pick 3, +1/day)
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <p className="mx-auto mt-5 max-w-xl text-xs leading-relaxed text-zinc-500">
              {LIVE_APPS_COUNT} Live · {BETA_APPS_COUNT} Beta. One-time payment.
              Named-user personal &amp; commercial license. Applications as
              released; metered inference, compute &amp; storage billed
              separately.
            </p>

            {/* Canonical Launch Stats Bar */}
            <div
              aria-label="Open Intelligence OS metrics"
              className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-zinc-800/90 bg-zinc-800/80 sm:grid-cols-5"
            >
              {[
                { value: `${PLATFORM_METRICS.hipsCount}`, label: "HIPs" },
                { value: `${CATALOG_APPS.length}`, label: "Applications" },
                { value: `${CATALOG_SUITES.length}`, label: "Suites" },
                {
                  value: `${LIVE_APPS_COUNT} / ${BETA_APPS_COUNT}`,
                  label: "Live / Beta",
                },
                {
                  value: `${PLATFORM_METRICS.chainId}`,
                  label: "Chain ID",
                  spanMobile: true,
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className={`bg-[#18181b] px-4 py-5 ${
                    stat.spanMobile ? "col-span-2 sm:col-span-1" : ""
                  }`}
                >
                  <div className="font-mono text-xl font-semibold text-[#fafafa] sm:text-2xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs text-zinc-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive 99-App Explorer */}
        <CatalogExplorer attribution={attribution} />

        {/* /beta Progressive Unlock Game */}
        <section
          id="beta"
          className="border-t border-zinc-800/80 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-400">
                Progressive Unlock · hanzo.app/beta
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#fafafa] sm:text-4xl leading-tight">
                Unlock the 99-app suite, one day at a time
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
                Rather than shipping bloated monoliths behind closed doors,
                Hanzo opens its 99-app roadmap progressively. Start with the{" "}
                {LIVE_APPS_COUNT} live apps, pick your first 3 beta apps, and
                unlock another every 24 hours.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
              {BETA_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-xl border border-zinc-800/90 bg-[#18181b] p-6"
                >
                  <div className="font-mono text-xs text-zinc-500">
                    STEP {item.step}
                  </div>
                  <h3 className="mt-3 text-base font-semibold text-[#fafafa] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={betaUrl}
                onClick={() => handleLinkClick("beta-enter", "beta-section", betaUrl)}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-zinc-700 bg-transparent px-5 text-sm font-medium text-[#fafafa] transition-colors hover:border-zinc-500 hover:bg-[#18181b]"
              >
                Enter the 99-App Beta
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <span className="text-xs text-zinc-500">
                Founders Edition includes priority Beta access.
              </span>
            </div>
          </div>
        </section>

        {/* Co-Scientist Co-Creation Section */}
        <section
          id="contribute"
          className="border-t border-zinc-800/80 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="rounded-2xl border border-zinc-800/90 bg-[#18181b] p-8 sm:p-10">
              <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-400">
                    Co-Scientist Program · Open Intelligence
                  </p>
                  <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#fafafa] sm:text-4xl leading-tight">
                    {CO_CREATION_PROGRAM.tagline}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
                    Every application in Hanzo OS is specified in the open across{" "}
                    {PLATFORM_METRICS.hipsCount} HIPs. Join as a{" "}
                    {CO_CREATION_PROGRAM.role} to propose features, refine
                    standards, report bugs, improve models, and help shape all{" "}
                    {CATALOG_APPS.length} applications.
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
                  <a
                    href={contributeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      handleLinkClick(
                        "co-scientist-contribute",
                        "co-scientist",
                        contributeUrl,
                      )
                    }
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#fafafa] px-5 text-sm font-semibold text-[#09090b] transition-colors hover:bg-zinc-200"
                  >
                    Become a Co-Scientist
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="https://hips.hanzo.ai"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      handleLinkClick(
                        "co-scientist-hips",
                        "co-scientist",
                        "https://hips.hanzo.ai",
                      )
                    }
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-zinc-700 bg-transparent px-5 text-sm font-medium text-[#fafafa] transition-colors hover:border-zinc-500 hover:bg-zinc-900"
                  >
                    Read 369 HIPs
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-2 border-t border-zinc-800/80 pt-6">
                {CO_CREATION_PROGRAM.contributionTypes.map((type) => (
                  <span
                    key={type}
                    className="rounded-md border border-zinc-800 bg-[#09090b] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                  >
                    {type}
                  </span>
                ))}
              </div>

              <p className="mt-4 text-[11px] leading-relaxed text-zinc-500">
                {CO_CREATION_PROGRAM.disclosure}
              </p>
            </div>
          </div>
        </section>

        {/* Transparent Economics & Comparison */}
        <section
          id="pricing"
          className="border-t border-zinc-800/80 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-400">
                Transparent Economics
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#fafafa] sm:text-4xl leading-tight">
                Own the software. Meter only the cloud you use.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
                No hidden seat traps, and no fake “unlimited free cloud compute”
                promises. Your $99 Founders Edition covers lifetime named-user
                application access; cloud inference, compute, storage, and extra
                seats stay cleanly separated and transparently priced.
              </p>
            </div>

            {/* 3 Tier Cards */}
            <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-3">
              {/* Free */}
              <div className="flex flex-col justify-between rounded-xl border border-zinc-800/90 bg-[#18181b] p-6">
                <div>
                  <div className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                    Free
                  </div>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-4xl font-bold tracking-tight text-[#fafafa]">
                      $0
                    </span>
                    <span className="text-xs text-zinc-500">forever</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    Explore live Hanzo apps, run local open-weight models, and
                    join the standard 99-app Beta queue.
                  </p>
                  <ul className="mt-6 space-y-2.5 text-xs text-zinc-300">
                    {[
                      `Free-tier access across ${LIVE_APPS_COUNT} live apps on hanzo.app`,
                      "Bring your own local models (Zen / Enso)",
                      "Standard 99-app Beta waitlist",
                      "MIT / Apache-2.0 open core",
                    ].map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-400"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={openAppUrl}
                  onClick={() =>
                    handleLinkClick("free-open-app", "pricing-free", openAppUrl)
                  }
                  className="mt-8 inline-flex h-10 items-center justify-center rounded-lg border border-zinc-700 text-sm font-medium text-[#fafafa] transition-colors hover:border-zinc-500 hover:bg-zinc-900"
                >
                  Open Hanzo App
                </a>
              </div>

              {/* Founders Edition */}
              <div className="flex flex-col justify-between rounded-xl border border-zinc-400/50 bg-[#18181b] p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs uppercase tracking-wider text-[#fafafa]">
                      Founders Edition
                    </span>
                    <span className="rounded-full border border-zinc-700 bg-zinc-900 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-200">
                      Limited Offer
                    </span>
                  </div>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-4xl font-bold tracking-tight text-[#fafafa]">
                      $99
                    </span>
                    <span className="text-xs text-zinc-400">one-time</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                    {FOUNDERS_OFFER.scope}
                  </p>
                  <ul className="mt-6 space-y-2.5 text-xs text-zinc-200">
                    {[
                      "All 99 first-party Hanzo apps as released",
                      "Named-user lifetime personal & commercial license",
                      "Priority 99-app progressive Beta (pick 3, +1/day)",
                      "Native A2UI 1.0 Generative UI & local models",
                      "Excludes metered inference, hosted compute/storage, 3rd-party services & extra seats",
                    ].map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#fafafa]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={checkoutUrl}
                  onClick={() => handleFoundersClick("pricing-founders")}
                  className="mt-8 inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#fafafa] text-sm font-semibold text-[#09090b] transition-colors hover:bg-zinc-200"
                >
                  Claim Founders Edition ($99)
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              {/* Cloud Intelligence */}
              <div className="flex flex-col justify-between rounded-xl border border-zinc-800/90 bg-[#18181b] p-6">
                <div>
                  <div className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                    Cloud Intelligence
                  </div>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-3xl font-bold tracking-tight text-[#fafafa]">
                      Metered
                    </span>
                    <span className="text-xs text-zinc-500">
                      / Pro / Max / Ultra
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    Optional hosted inference, GPUs, storage, and organization
                    seats when you want managed scale.
                  </p>
                  <ul className="mt-6 space-y-2.5 text-xs text-zinc-300">
                    {[
                      "Enso, Zen & 400+ frontier models on api.hanzo.ai",
                      "Dedicated GPUs, microVMs & managed databases",
                      "Encrypted S3 storage & edge hosting",
                      "Multi-seat orgs, IAM SSO & enterprise SLAs",
                    ].map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-400"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={pricingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    handleLinkClick("cloud-pricing", "pricing-cloud", pricingUrl)
                  }
                  className="mt-8 inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-zinc-700 text-sm font-medium text-[#fafafa] transition-colors hover:border-zinc-500 hover:bg-zinc-900"
                >
                  View Cloud Pricing
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Comparison Table */}
            <div className="mt-10 overflow-x-auto rounded-xl border border-zinc-800/90 bg-[#18181b]">
              <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-zinc-800 text-zinc-400">
                    <th className="px-4 py-3.5 font-medium">Dimension</th>
                    <th className="px-4 py-3.5 font-medium">Free ($0)</th>
                    <th className="px-4 py-3.5 font-semibold text-[#fafafa]">
                      Founders Edition ($99 one-time)
                    </th>
                    <th className="px-4 py-3.5 font-medium">
                      Cloud Intelligence
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/80">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.feature}>
                      <td className="px-4 py-3.5 font-medium text-zinc-200">
                        {row.feature}
                      </td>
                      <td className="px-4 py-3.5 text-zinc-400">{row.free}</td>
                      <td className="px-4 py-3.5 text-[#fafafa]">
                        {row.founders}
                      </td>
                      <td className="px-4 py-3.5 text-zinc-400">{row.cloud}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Open Architecture Proof Strip */}
        <section
          id="architecture"
          className="border-t border-zinc-800/80 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-400">
                Open Architecture · {PLATFORM_METRICS.hipsCount} HIPs · Chain ID{" "}
                {PLATFORM_METRICS.chainId}
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#fafafa] sm:text-4xl leading-tight">
                Built on open standards from silicon to interface
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {ARCHITECTURE_PROOFS.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col justify-between rounded-xl border border-zinc-800/90 bg-[#18181b] p-5"
                >
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      {item.label}
                    </div>
                    <h3 className="mt-2 text-sm font-semibold text-[#fafafa] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                      {item.body}
                    </p>
                  </div>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      handleLinkClick(`arch-${item.label}`, "architecture", item.href)
                    }
                    className="mt-4 inline-flex items-center gap-1 font-mono text-xs text-zinc-300 transition-colors hover:text-[#fafafa]"
                  >
                    {item.cta}
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section
          id="faq"
          className="border-t border-zinc-800/80 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-400">
              Questions
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#fafafa] sm:text-4xl leading-tight">
              Straight answers
            </h2>

            <div className="mt-8 divide-y divide-zinc-800/90 border-y border-zinc-800/90">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="py-5">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 text-left text-sm font-medium text-[#fafafa] sm:text-base"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-zinc-400 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-3 pr-8 text-sm leading-relaxed text-zinc-400">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Closing Conversion Band */}
        <section className="border-t border-zinc-800/80 py-20 sm:py-24">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
            <h2 className="text-3xl font-semibold tracking-tight text-[#fafafa] sm:text-5xl leading-tight">
              99 apps. $99. For life.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              Lock in lifetime named-user access to Hanzo first-party
              applications as released, with priority entry into the 99-app
              progressive Beta.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={checkoutUrl}
                onClick={() => handleFoundersClick("closing-cta")}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#fafafa] px-6 text-sm font-semibold text-[#09090b] transition-colors hover:bg-zinc-200 sm:w-auto"
              >
                Claim Founders Edition ($99)
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={betaUrl}
                onClick={() =>
                  handleLinkClick("beta-join", "closing-cta", betaUrl)
                }
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg border border-zinc-700 bg-transparent px-6 text-sm font-medium text-[#fafafa] transition-colors hover:border-zinc-500 hover:bg-[#18181b] sm:w-auto"
              >
                Join 99-App Beta
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <p className="mt-4 text-xs text-zinc-500">
              {FOUNDERS_OFFER.excludesSummary}
            </p>
          </div>
        </section>
      </main>

      {/* Clean Monochrome Footer with Platform vs Agency Clarity */}
      <footer className="border-t border-zinc-800/80 py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            {/* Brand & Architecture Summary */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <img
                  src="/logo.svg"
                  alt="Hanzo"
                  className="h-5 w-5"
                  width={20}
                  height={20}
                />
                <span className="font-mono text-sm font-medium text-[#fafafa]">
                  hanzo.one
                </span>
              </div>
              <p className="mt-3 max-w-sm text-xs leading-relaxed text-zinc-400">
                Open Intelligence OS. {PLATFORM_METRICS.hipsCount} HIPs ·{" "}
                {CATALOG_APPS.length} Applications ({LIVE_APPS_COUNT} Live /{" "}
                {BETA_APPS_COUNT} Beta) · {CATALOG_SUITES.length} Suites · Chain
                ID {PLATFORM_METRICS.chainId}.
              </p>
              <p className="mt-2 font-mono text-[11px] text-zinc-500">
                {CO_CREATION_PROGRAM.tagline}
              </p>
            </div>

            {/* Platform vs Agency Clarity */}
            <div className="md:col-span-4">
              <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Platform &amp; Agency
              </div>
              <div className="mt-3 space-y-2.5 text-xs">
                <div>
                  <a
                    href="https://hanzo.ai"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      handleLinkClick("footer-hanzo-ai", "footer", "https://hanzo.ai")
                    }
                    className="font-medium text-[#fafafa] transition-colors hover:text-zinc-300"
                  >
                    hanzo.ai
                  </a>
                  <span className="text-zinc-500">
                    {" "}
                    — Open Intelligence Platform
                  </span>
                </div>
                <div>
                  <a
                    href="https://sensei.group"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      handleLinkClick(
                        "footer-sensei-group",
                        "footer",
                        "https://sensei.group",
                      )
                    }
                    className="font-medium text-[#fafafa] transition-colors hover:text-zinc-300"
                  >
                    sensei.group
                  </a>
                  <span className="text-zinc-500">
                    {" "}
                    — Agency &amp; Growth Studio
                  </span>
                </div>
                <div>
                  <a
                    href={contributeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      handleLinkClick(
                        "footer-contribute",
                        "footer",
                        contributeUrl,
                      )
                    }
                    className="font-medium text-[#fafafa] transition-colors hover:text-zinc-300"
                  >
                    hanzo.ai/contribute
                  </a>
                  <span className="text-zinc-500">
                    {" "}
                    — Co-Scientist Program
                  </span>
                </div>
              </div>
            </div>

            {/* Canonical Ecosystem Links */}
            <div className="md:col-span-3">
              <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Ecosystem
              </div>
              <nav
                aria-label="Footer links"
                className="mt-3 flex flex-col gap-2 text-xs text-zinc-400"
              >
                {[
                  { label: "hanzo.app", href: openAppUrl },
                  { label: "hips.hanzo.ai", href: "https://hips.hanzo.ai" },
                  { label: "ui.hanzo.ai", href: "https://ui.hanzo.ai" },
                  { label: "Download", href: downloadUrl },
                  { label: "Pricing", href: pricingUrl },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      handleLinkClick(`footer-${link.label}`, "footer", link.href)
                    }
                    className="transition-colors hover:text-[#fafafa]"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-2 border-t border-zinc-800/80 pt-6 text-xs text-zinc-500 sm:flex-row">
            <span>© {new Date().getFullYear()} Hanzo AI Inc.</span>
            <span>
              Founders Edition: $99 one-time · named-user personal &amp;
              commercial license · applications as released.
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default OneLanding;
