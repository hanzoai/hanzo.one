import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Search, X } from "lucide-react";
import { AppIcon, type AppIconId } from "@hanzo/products/app-icons";
import {
  BETA_APPS_COUNT,
  CATALOG_APPS,
  CATALOG_DISCLOSURES,
  CATALOG_SUITES,
  LIVE_APPS_COUNT,
  PLATFORM_METRICS,
  SUITE_TAGLINES,
  formatAppNumber,
  type AppStatus,
  type CatalogApp,
  type CatalogSuite,
} from "@/data/catalog99";
import {
  buildHanzoAppUrl,
  decorateUrl,
  trackEvent,
  type AttributionMap,
} from "@/lib/track";

type StatusFilter = "all" | AppStatus;
type SuiteFilter = "All" | CatalogSuite;

interface CatalogExplorerProps {
  attribution: AttributionMap;
}

const CatalogExplorer: React.FC<CatalogExplorerProps> = ({ attribution }) => {
  const [query, setQuery] = useState("");
  const [suite, setSuite] = useState<SuiteFilter>("All");
  const [status, setStatus] = useState<StatusFilter>("all");
  const sectionRef = useRef<HTMLElement | null>(null);
  const viewedRef = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || viewedRef.current || typeof IntersectionObserver === "undefined") {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting) && !viewedRef.current) {
          viewedRef.current = true;
          trackEvent("catalog.view", {
            total_apps: CATALOG_APPS.length,
            live_apps: LIVE_APPS_COUNT,
            beta_apps: BETA_APPS_COUNT,
          });
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const suiteCounts = useMemo(() => {
    const counts: Record<string, number> = { All: CATALOG_APPS.length };
    for (const s of CATALOG_SUITES) {
      counts[s] = CATALOG_APPS.filter((a) => a.suite === s).length;
    }
    return counts;
  }, []);

  const filteredApps = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CATALOG_APPS.filter((app) => {
      if (suite !== "All" && app.suite !== suite) return false;
      if (status !== "all" && app.status !== status) return false;
      if (!q) return true;
      return (
        app.name.toLowerCase().includes(q) ||
        app.id.toLowerCase().includes(q) ||
        app.suite.toLowerCase().includes(q) ||
        app.hip.toLowerCase().includes(q) ||
        formatAppNumber(app.number).includes(q) ||
        app.tagline.toLowerCase().includes(q) ||
        app.summary.toLowerCase().includes(q) ||
        app.familiarAlternatives.some((alt) => alt.toLowerCase().includes(q))
      );
    });
  }, [query, suite, status]);

  const handleSuiteChange = (nextSuite: SuiteFilter) => {
    setSuite(nextSuite);
    trackEvent("catalog.view", {
      filter_type: "suite",
      suite: nextSuite,
      status,
    });
  };

  const handleStatusChange = (nextStatus: StatusFilter) => {
    setStatus(nextStatus);
    trackEvent("catalog.view", {
      filter_type: "status",
      suite,
      status: nextStatus,
    });
  };

  const handleReset = () => {
    setQuery("");
    setSuite("All");
    setStatus("all");
  };

  const handleAppClick = (
    app: CatalogApp,
    target: "open" | "details" | "hip",
  ) => {
    trackEvent("app.detail.view", {
      app_number: app.number,
      app_id: app.id,
      app_name: app.name,
      suite: app.suite,
      status: app.status,
      hip: app.hip,
      target,
    });
  };

  return (
    <section
      id="apps"
      ref={sectionRef}
      className="border-t border-zinc-800/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-400">
              {PLATFORM_METRICS.suitesCount} Suites · {PLATFORM_METRICS.appsPerSuite} Apps Each · {PLATFORM_METRICS.hipsCount} HIPs
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#fafafa] sm:text-4xl leading-tight">
              All {CATALOG_APPS.length} applications
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-400 sm:text-base leading-relaxed">
              Every first-party Hanzo OS application ships with a canonical HIP
              specification and its own first-party icon.{" "}
              <span className="text-zinc-200">{LIVE_APPS_COUNT} apps are live today</span>{" "}
              and{" "}
              <span className="text-zinc-200">{BETA_APPS_COUNT} are rolling out through the progressive Beta</span>.
            </p>
          </div>
          <div className="font-mono text-xs text-zinc-400 md:text-right">
            Showing{" "}
            <span className="text-[#fafafa] font-medium">
              {filteredApps.length}
            </span>{" "}
            of {CATALOG_APPS.length}
          </div>
        </div>

        {/* Search + Status Filter Controls */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search 99 apps by name, suite, category, or HIP..."
              aria-label="Search 99 Hanzo apps"
              className="h-10 w-full rounded-lg border border-zinc-800 bg-[#18181b] pl-10 pr-9 text-sm text-[#fafafa] placeholder:text-zinc-500 focus:border-zinc-600 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-zinc-400 hover:text-[#fafafa]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label="Filter by availability status"
            className="inline-flex rounded-lg border border-zinc-800 bg-[#18181b] p-1 self-start sm:self-auto"
          >
            {(
              [
                { value: "all", label: `All (${CATALOG_APPS.length})` },
                { value: "live", label: `Live (${LIVE_APPS_COUNT})` },
                { value: "beta", label: `Beta (${BETA_APPS_COUNT})` },
              ] as const
            ).map((opt) => {
              const active = status === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => handleStatusChange(opt.value)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "bg-zinc-800 text-[#fafafa]"
                      : "text-zinc-400 hover:text-[#fafafa]"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 11 Suite Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter by product suite"
          className="mt-4 flex flex-wrap gap-1.5"
        >
          {(["All", ...CATALOG_SUITES] as const).map((s) => {
            const active = suite === s;
            return (
              <button
                key={s}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSuiteChange(s)}
                className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "border-zinc-500 bg-zinc-800 text-[#fafafa]"
                    : "border-zinc-800/90 bg-[#18181b]/60 text-zinc-400 hover:border-zinc-700 hover:text-[#fafafa]"
                }`}
              >
                {s}{" "}
                <span className="ml-1 font-mono text-[11px] text-zinc-500">
                  {suiteCounts[s]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Suite Tagline Banner */}
        {suite !== "All" && (
          <div className="mt-5 flex flex-col gap-1 rounded-xl border border-zinc-800/90 bg-[#18181b]/70 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-baseline gap-2.5">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                {suite} Suite
              </span>
              <span className="text-sm font-medium text-[#fafafa]">
                {SUITE_TAGLINES[suite]}
              </span>
            </div>
            <span className="font-mono text-[11px] text-zinc-500">
              {filteredApps.filter((a) => a.status === "live").length} Live ·{" "}
              {filteredApps.filter((a) => a.status === "beta").length} Beta
            </span>
          </div>
        )}

        {/* App Grid */}
        {filteredApps.length === 0 ? (
          <div className="mt-8 rounded-xl border border-zinc-800 bg-[#18181b] p-12 text-center">
            <p className="text-sm text-zinc-300">
              No applications match{" "}
              {query ? (
                <>
                  <span className="font-mono text-[#fafafa]">“{query}”</span>
                  {suite !== "All" ? ` in ${suite}` : ""}
                </>
              ) : (
                "the current filters"
              )}
              .
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-4 inline-flex items-center rounded-md border border-zinc-700 px-3.5 py-2 text-xs font-medium text-[#fafafa] transition-colors hover:bg-zinc-800"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredApps.map((app) => {
              const openHref = buildHanzoAppUrl(`/${app.id}`, attribution);
              const detailsHref = decorateUrl(app.detailsUrl, attribution, {
                utm_source: "hanzo.one",
                utm_campaign: "cyber-monday-founders",
              });

              return (
                <article
                  key={app.id}
                  data-app-card={app.id}
                  data-status={app.status}
                  className="flex flex-col justify-between rounded-xl border border-zinc-800/90 bg-[#18181b] p-4 transition-colors hover:border-zinc-700"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2.5">
                      <div className="flex items-start gap-3 min-w-0">
                        <AppIcon
                          id={app.id as AppIconId}
                          size={36}
                          framed
                          theme="dark"
                          className="shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="flex items-baseline gap-1.5 min-w-0">
                            <span className="font-mono text-[11px] text-zinc-500 shrink-0">
                              {formatAppNumber(app.number)}
                            </span>
                            <h3 className="truncate text-sm font-semibold text-[#fafafa] leading-snug">
                              {app.name}
                            </h3>
                          </div>
                          <p className="mt-0.5 truncate font-mono text-[11px] text-zinc-500">
                            {app.suite}
                          </p>
                        </div>
                      </div>

                      {app.status === "live" ? (
                        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-zinc-600/80 bg-zinc-800 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-zinc-100">
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-[#fafafa]"
                            aria-hidden="true"
                          />
                          Live
                        </span>
                      ) : (
                        <span className="inline-flex shrink-0 items-center rounded-full border border-zinc-800 bg-zinc-900/80 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-zinc-400">
                          Beta
                        </span>
                      )}
                    </div>

                    <p className="mt-3 text-xs font-medium text-zinc-200 leading-snug">
                      {app.tagline}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                      {app.summary}
                    </p>
                    <p className="mt-2.5 font-mono text-[10px] leading-relaxed text-zinc-500">
                      Category: {app.familiarAlternatives.join(" · ")}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-zinc-800/80 pt-3 text-xs">
                    <a
                      href={app.hipUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => handleAppClick(app, "hip")}
                      className="font-mono text-[11px] text-zinc-500 transition-colors hover:text-[#fafafa]"
                    >
                      {app.hip}
                    </a>

                    <div className="flex items-center gap-3">
                      <a
                        href={detailsHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => handleAppClick(app, "details")}
                        className="text-zinc-400 transition-colors hover:text-[#fafafa]"
                      >
                        Details
                      </a>
                      <a
                        href={openHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => handleAppClick(app, "open")}
                        className="inline-flex items-center gap-0.5 font-medium text-[#fafafa] transition-colors hover:text-zinc-300"
                      >
                        Open
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Required Honest Disclosure for Category References */}
        <p className="mt-6 text-[11px] leading-relaxed text-zinc-500">
          Category references: {CATALOG_DISCLOSURES.familiarAlternatives}
        </p>
      </div>
    </section>
  );
};

export default CatalogExplorer;
