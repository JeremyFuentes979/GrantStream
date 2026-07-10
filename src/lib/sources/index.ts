/**
 * Data source registry — all available grant data sources.
 * Add new sources here to register them.
 */

import type { DataSource, GrantOpportunity, FetchResult } from "./types";
import { grantsGovSource } from "./grants-gov";
import { samGovSource } from "./sam-gov";
import { stateSources } from "./states";
import { foundationSources } from "./foundations";

export const sources: DataSource[] = [
  grantsGovSource,
  samGovSource,
  ...stateSources,
  ...foundationSources,
];

export { type DataSource, type GrantOpportunity, type FetchResult } from "./types";

// Re-export individual source groups for the admin dashboard
export { grantsGovSource } from "./grants-gov";
export { samGovSource } from "./sam-gov";
export { stateSources } from "./states";
export { foundationSources } from "./foundations";

/**
 * Fetch from all registered sources.
 * Respects each source's rate limit and returns results with metadata.
 */
export async function fetchAllSources(since: string | null, signal?: AbortSignal): Promise<FetchResult[]> {
  const results: FetchResult[] = [];
  const fetchedAt = new Date().toISOString();

  for (const source of sources) {
    try {
      const grants = await source.fetch(since, signal);
      results.push({ source: source.id, grants, fetchedAt });
      // Respect rate limit between different sources
      if (source.rateLimitMs > 0) {
        await new Promise((r) => setTimeout(r, source.rateLimitMs));
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") throw error;
      results.push({ source: source.id, grants: [], fetchedAt, error: String(error) });
    }
  }

  return results;
}

/**
 * Fetch source health info without fetching full grants.
 * Returns just the status of each source.
 */
export async function checkSourceHealth(signal?: AbortSignal): Promise<
  Array<{ id: string; name: string; reachable: boolean; error?: string; responseTimeMs: number }>
> {
  const results: Array<{ id: string; name: string; reachable: boolean; error?: string; responseTimeMs: number }> = [];

  for (const source of sources) {
    const start = Date.now();
    try {
      // Just try a HEAD or small GET to check reachability
      const url = source.id === "grants-gov"
        ? "https://www.grants.gov/grantsws/rest/opportunencies/search"
        : source.id === "sam-gov"
          ? "https://api.sam.gov/opportunities/v2/search?limit=1"
          : null;

      if (url) {
        const resp = await fetch(url, { method: "HEAD", signal });
        results.push({
          id: source.id,
          name: source.name,
          reachable: resp.ok || resp.status === 405, // 405 means server is alive
          responseTimeMs: Date.now() - start,
        });
      } else {
        results.push({
          id: source.id,
          name: source.name,
          reachable: true,
          responseTimeMs: 0,
        });
      }
    } catch (error) {
      results.push({
        id: source.id,
        name: source.name,
        reachable: false,
        error: String(error),
        responseTimeMs: Date.now() - start,
      });
    }

    await new Promise((r) => setTimeout(r, 500));
  }

  return results;
}