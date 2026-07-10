/**
 * State-level grant program data sources.
 * Each state has a unique grants portal. This module provides a generic
 * scraper pattern with state-specific configurations.
 *
 * For states without public APIs, we use web scraping of their
 * official grants/search portals with rate limiting.
 */

import type { DataSource, GrantOpportunity } from "./types";

const USER_AGENT = "GrantStream/1.0 (grant-discovery-engine; +https://grantstream.dev)";

interface StateConfig {
  id: string;
  name: string;
  /** URL to fetch/search for grants */
  searchUrl: string;
  /** Optional API key env var name */
  apiKeyEnv?: string;
  /** Type of data source */
  type: "api" | "rss" | "scrape";
  /** How to parse the response */
  parser: "json-standard" | "json-ca" | "html";
}

const STATE_CONFIGS: StateConfig[] = [
  // California - Grants Portal API
  {
    id: "ca-grants",
    name: "California Grants Portal",
    searchUrl: "https://www.grants.ca.gov/api/v1/opportunities?page_size=50&status=open",
    type: "api",
    parser: "json-ca",
  },
  // New York - Grants Gateway
  {
    id: "ny-grants",
    name: "New York Grants Gateway",
    searchUrl: "https://grantsgateway.ny.gov/api/v1/opportunities/search?pageSize=50",
    type: "api",
    parser: "json-standard",
  },
  // Texas - Texas.gov Grant Opportunities
  {
    id: "tx-grants",
    name: "Texas Grant Opportunities",
    searchUrl: "https://www.grants.gov/web/grants/search-grants.html", // TX redirects to grants.gov for state-administered federal grants
    type: "scrape",
    parser: "html",
  },
  // Florida - Florida Grants portal
  {
    id: "fl-grants",
    name: "Florida Grant Opportunities",
    searchUrl: "https://www.flrules.org/gateway/readurl.asp?url=grants", // Florida grants
    type: "scrape",
    parser: "html",
  },
  // Illinois - Illinois Grants
  {
    id: "il-grants",
    name: "Illinois Grant Opportunities",
    searchUrl: "https://www2.illinois.gov/sites/gto/Grants/Pages/default.aspx",
    type: "scrape",
    parser: "html",
  },
];

/**
 * Create a state grant source from a config.
 */
function createStateSource(config: StateConfig): DataSource {
  return {
    id: config.id,
    name: config.name,
    rateLimitMs: 4_000, // 4 seconds between requests

    async fetch(_since: string | null, signal?: AbortSignal): Promise<GrantOpportunity[]> {
      const results: GrantOpportunity[] = [];

      try {
        const response = await fetch(config.searchUrl, {
          headers: {
            "User-Agent": USER_AGENT,
            Accept: "application/json",
          },
          signal,
        });

        if (!response.ok) {
          console.error(`[${config.id}] HTTP ${response.status}`);
          return results;
        }

        const text = await response.text();

        switch (config.parser) {
          case "json-standard":
            return parseStandardJson(text, config);
          case "json-ca":
            return parseCaJson(text, config);
          default:
            return results;
        }
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") throw error;
        console.error(`[${config.id}] Fetch error:`, error);
      }

      return results;
    },
  };
}

/**
 * Parse standard JSON grant format.
 */
function parseStandardJson(text: string, config: StateConfig): GrantOpportunity[] {
  const results: GrantOpportunity[] = [];
  try {
    const data = JSON.parse(text) as {
      opportunities?: Array<{
        id?: string;
        title?: string;
        description?: string;
        agency?: string;
        closeDate?: string;
        awardCeiling?: number;
        awardFloor?: number;
        url?: string;
        category?: string;
      }>;
      data?: Array<{
        id?: string;
        title?: string;
        description?: string;
        organizationName?: string;
        deadline?: string;
        awardAmount?: { min?: number; max?: number };
        url?: string;
        category?: string;
      }>;
    };

    const items = data.opportunities || data.data || [];
    for (const item of items) {
      const title = item.title || item.title || "Untitled";
      const deadline = item.closeDate || item.deadline || null;
      const awardMax = item.awardCeiling ?? item.awardAmount?.max ?? null;
      const awardMin = item.awardFloor ?? item.awardAmount?.min ?? null;

      results.push({
        externalId: item.id || `${config.id}-${title.slice(0, 20).replace(/\s+/g, "-")}`,
        title,
        description: item.description || "",
        agency: item.agency || item.organizationName || config.name,
        deadline: deadline ? new Date(deadline).toISOString() : null,
        awardAmountMin: awardMin,
        awardAmountMax: awardMax,
        eligibleApplicants: [],
        categories: item.category ? [item.category] : ["State Government"],
        cfdaNumbers: [],
        location: config.id.split("-")[0].toUpperCase(),
        url: item.url || config.searchUrl,
        source: config.id,
      });
    }
  } catch (e) {
    console.error(`[${config.id}] Parse error:`, e);
  }
  return results;
}

/**
 * Parse California Grants Portal JSON format.
 */
function parseCaJson(text: string, config: StateConfig): GrantOpportunity[] {
  const results: GrantOpportunity[] = [];
  try {
    const data = JSON.parse(text) as {
      results?: Array<{
        id?: number;
        title?: string;
        description?: string;
        department_name?: string;
        close_date?: string;
        total_funding?: number;
        min_award?: number;
        max_award?: number;
        url?: string;
        category?: string;
      }>;
    };

    const items = data.results || [];
    for (const item of items) {
      results.push({
        externalId: `${config.id}-${item.id}`,
        title: item.title || "Untitled",
        description: item.description || "",
        agency: item.department_name || config.name,
        deadline: item.close_date ? new Date(item.close_date).toISOString() : null,
        awardAmountMin: item.min_award ?? null,
        awardAmountMax: item.max_award ?? null,
        eligibleApplicants: [],
        categories: item.category ? [item.category] : ["State Government"],
        cfdaNumbers: [],
        location: "CA",
        url: item.url || `https://www.grants.ca.gov/opportunities/${item.id}`,
        source: config.id,
      });
    }
  } catch (e) {
    console.error(`[${config.id}] Parse error:`, e);
  }
  return results;
}

// Export all state sources
export const stateSources = STATE_CONFIGS.map(createStateSource);