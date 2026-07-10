/**
 * Data source registry — all available grant data sources.
 * Add new sources here to register them.
 */

import type { DataSource, GrantOpportunity, FetchResult } from "./types";
import { grantsGovSource } from "./grants-gov";
import { samGovSource } from "./sam-gov";

export const sources: DataSource[] = [grantsGovSource, samGovSource];

export { type DataSource, type GrantOpportunity, type FetchResult } from "./types";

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