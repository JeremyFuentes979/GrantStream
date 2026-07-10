/**
 * Data source types for grant opportunities.
 */

export interface GrantOpportunity {
  externalId: string;
  title: string;
  description: string;
  agency: string;
  deadline: string | null;
  awardAmountMin: number | null;
  awardAmountMax: number | null;
  eligibleApplicants: string[];
  categories: string[];
  cfdaNumbers: string[];
  location: string | null; // geographic restriction if any
  url: string;
  source: string;
}

export interface DataSource {
  /** Unique source identifier (e.g., "grants-gov", "sam-gov") */
  id: string;
  /** Human-readable name */
  name: string;
  /** Fetch new/updated opportunities since the given timestamp (ISO string or null for all) */
  fetch(since: string | null, signal?: AbortSignal): Promise<GrantOpportunity[]>;
  /** Rate limit: ms between requests */
  rateLimitMs: number;
}

export interface FetchResult {
  source: string;
  grants: GrantOpportunity[];
  fetchedAt: string;
  error?: string;
}