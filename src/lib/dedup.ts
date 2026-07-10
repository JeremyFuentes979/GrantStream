/**
 * Deduplication module — detects and merges duplicate grant records
 * across different data sources.
 *
 * A grant may appear on grants.gov AND a state portal (e.g., pass-through
 * federal funds). We detect these by comparing external IDs, CFDA numbers,
 * title similarity, and agency.
 */

import type { GrantOpportunity } from "./sources/types";

export interface DedupedGrant extends GrantOpportunity {
  /** All sources that reported this grant */
  allSources: string[];
  /** Whether this is a merge of multiple source records */
  isMerged: boolean;
}

/**
 * Deduplicate a list of grants from multiple sources.
 * Returns grants sorted by confidence (merged grants first, then by source count).
 */
export function deduplicateGrants(grants: GrantOpportunity[]): DedupedGrant[] {
  const groups = new Map<string, GrantOpportunity[]>();

  for (const grant of grants) {
    const key = dedupKey(grant);
    if (!groups.has(key)) {
      groups.set(key, []);
    }
    groups.get(key)!.push(grant);
  }

  const result: DedupedGrant[] = [];

  for (const [, group] of groups) {
    if (group.length === 1) {
      // No dedup needed
      result.push({
        ...group[0],
        allSources: [group[0].source],
        isMerged: false,
      });
    } else {
      // Merge multiple records — take the best data from each
      result.push(mergeGroup(group));
    }
  }

  // Sort: merged/high-confidence first
  return result.sort((a, b) => {
    if (a.isMerged !== b.isMerged) return a.isMerged ? -1 : 1;
    return b.allSources.length - a.allSources.length;
  });
}

/**
 * Generate a deduplication key for a grant.
 * Uses external ID, CFDA numbers, and title fingerprint.
 */
function dedupKey(grant: GrantOpportunity): string {
  // If it has a CFDA number, use that as the primary key
  if (grant.cfdaNumbers.length > 0) {
    return `cfda:${grant.cfdaNumbers.sort().join(",")}`;
  }

  // If it has a grant number/externalId that looks like a standard format
  if (grant.externalId && /^[A-Z0-9-]{5,30}$/i.test(grant.externalId)) {
    return `ext:${grant.externalId}`;
  }

  // Fall back to title fingerprint + agency
  const titleFp = fingerprint(grant.title);
  const agencyFp = fingerprint(grant.agency || "");
  return `fp:${titleFp}:${agencyFp}`;
}

/**
 * Create a fuzzy fingerprint from a string.
 */
function fingerprint(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .split(/\s+/)
    .filter((w) => w.length > 3) // only words longer than 3 chars
    .sort()
    .slice(0, 6) // take first 6 significant words
    .join("-");
}

/**
 * Merge multiple grant records into one, taking the best data from each.
 */
function mergeGroup(group: GrantOpportunity[]): DedupedGrant {
  const sources = [...new Set(group.map((g) => g.source))];
  const categories = [...new Set(group.flatMap((g) => g.categories))];
  const cfdaNumbers = [...new Set(group.flatMap((g) => g.cfdaNumbers))];
  const eligibleApplicants = [
    ...new Set(group.flatMap((g) => g.eligibleApplicants)),
  ];

  // Take the best (non-null, longest description) data
  const bestDescription = group.reduce((best, g) =>
    (g.description?.length || 0) > (best?.length || 0) ? g.description : best,
    group[0].description,
  );

  const bestAwardMax = group.reduce((best, g) =>
    (g.awardAmountMax ?? 0) > (best ?? 0) ? g.awardAmountMax : best,
    group[0].awardAmountMax,
  );

  const bestDeadline = group
    .map((g) => g.deadline)
    .filter(Boolean)
    .sort()
    .shift() || null; // Earliest deadline

  return {
    ...group[0],
    description: bestDescription,
    awardAmountMax: bestAwardMax,
    deadline: bestDeadline,
    categories,
    cfdaNumbers,
    eligibleApplicants,
    source: sources.join("+"),
    allSources: sources,
    isMerged: true,
  };
}

/**
 * Apply deduplication during the refresh pipeline.
 * Takes raw grants, deduplicates, and returns the cleaned list.
 */
export function deduplicateForStorage(grants: GrantOpportunity[]): GrantOpportunity[] {
  const deduped = deduplicateGrants(grants);

  return deduped.map((g) => {
    // Tag the description with source info for transparency
    const sourceTag = g.isMerged
      ? `[Sources: ${g.allSources.join(", ")}]`
      : `[Source: ${g.source}]`;

    return {
      ...g,
      description: g.description
        ? `${sourceTag} ${g.description}`
        : sourceTag,
      // Encode sources in categories for filtering
      categories: [...new Set([...g.categories, `source:${g.source}`])],
    };
  });
}