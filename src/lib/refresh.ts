/**
 * Grant refresh service — fetches new grant opportunities from all data sources
 * and stores them in the database. Designed to be called periodically.
 */

import { fetchAllSources } from "./sources/index";
import type { GrantOpportunity } from "./sources/types";
import { query, uuid, now } from "./team-db";
import { deduplicateForStorage } from "./dedup";
import { classifyGrant } from "./categories";

/**
 * Run a full refresh: fetch from all sources and upsert into the database.
 * Returns a summary of what was added.
 */
export async function refreshGrants(signal?: AbortSignal): Promise<{ added: number; total: number; errors: string[] }> {
  const errors: string[] = [];
  let added = 0;

  // Get the last refresh timestamp from config
  const lastRefresh = getLastRefreshTimestamp();

  try {
    const results = await fetchAllSources(lastRefresh, signal);

    // Collect all grants for dedup
    const allGrants: GrantOpportunity[] = [];
    for (const result of results) {
      if (result.error) {
        errors.push(`${result.source}: ${result.error}`);
        continue;
      }
      allGrants.push(...result.grants);
    }

    // Apply deduplication across all sources
    const dedupedGrants = deduplicateForStorage(allGrants);

    // Apply category classification
    for (const grant of dedupedGrants) {
      grant.categories = classifyGrant(
        grant.title,
        grant.description,
        grant.agency,
        grant.categories,
      );
    }

    // Store deduped and classified grants
    const sourceStats: Record<string, { added: number; errors: number }> = {};
    for (const grant of dedupedGrants) {
      try {
        if (await upsertGrant(grant)) {
          added++;
          const src = grant.source.split("+")[0];
          if (!sourceStats[src]) sourceStats[src] = { added: 0, errors: 0 };
          sourceStats[src].added++;
        }
      } catch (e) {
        console.error(`[refresh] Error storing grant ${grant.externalId}:`, e);
      }
    }

    // Record per-source stats for health dashboard
    const timestamp = new Date().toISOString();
    for (const [srcId, stats] of Object.entries(sourceStats)) {
      recordSourceHealth(srcId, timestamp, stats.added, 0);
    }

    // Update last refresh timestamp
    setLastRefreshTimestamp(new Date().toISOString());
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") throw error;
    errors.push(`refresh: ${String(error)}`);
  }

  const total = countTotalGrants();
  return { added, total, errors };
}

/**
 * Upsert a grant into the database. Returns true if new, false if updated.
 */
async function upsertGrant(grant: GrantOpportunity): Promise<boolean> {
  // Check if grant already exists by external_id
  const existing = query<{ id: string }>(
    `SELECT id FROM grants WHERE grant_source = '${grant.source.replace(/'/g, "''")}' AND id LIKE '${grant.externalId.replace(/'/g, "''")}%' LIMIT 1`
  );

  const timestamp = now();
  const title = grant.title.replace(/'/g, "''");
  const description = (grant.description || "").replace(/'/g, "''").slice(0, 1000);
  const agency = grant.agency.replace(/'/g, "''");
  const eligibleJson = JSON.stringify(grant.eligibleApplicants).replace(/'/g, "''");
  const categoriesJson = JSON.stringify(grant.categories).replace(/'/g, "''");
  const cfdaJson = JSON.stringify(grant.cfdaNumbers).replace(/'/g, "''");

  if (existing.length > 0) {
    // Update existing
    query(`
      UPDATE grants SET
        title = '${title}',
        description = '${description}',
        agency = '${agency}',
        deadline = ${grant.deadline ? `'${grant.deadline}'` : "NULL"},
        award_amount_min = ${grant.awardAmountMin ?? "NULL"},
        award_amount_max = ${grant.awardAmountMax ?? "NULL"},
        eligible_applicants = '${eligibleJson}',
        categories = '${categoriesJson}',
        cfda_numbers = '${cfdaJson}',
        location = ${grant.location ? `'${grant.location}'` : "NULL"},
        url = '${grant.url.replace(/'/g, "''")}',
        updated_at = '${timestamp}'
      WHERE id = '${existing[0].id}'
    `);
    return false;
  } else {
    // Insert new
    const newId = `${grant.externalId}_${grant.source}`;
    query(`
      INSERT INTO grants (id, organization_id, grant_source, title, description, agency, deadline, award_amount_min, award_amount_max, eligible_applicants, categories, cfda_numbers, location, url, status, created_at, updated_at)
      VALUES ('${newId.replace(/'/g, "''")}', 'system', '${grant.source}', '${title}', '${description}', '${agency}', ${grant.deadline ? `'${grant.deadline}'` : "NULL"}, ${grant.awardAmountMin ?? "NULL"}, ${grant.awardAmountMax ?? "NULL"}, '${eligibleJson}', '${categoriesJson}', '${cfdaJson}', ${grant.location ? `'${grant.location}'` : "NULL"}, '${grant.url.replace(/'/g, "''")}', 'new', '${timestamp}', '${timestamp}')
    `);
    return true;
  }
}

function getLastRefreshTimestamp(): string | null {
  try {
    const rows = query<{ value: string }>(
      "SELECT value FROM config WHERE key = 'last_grant_refresh' LIMIT 1"
    );
    return rows.length > 0 ? rows[0].value : null;
  } catch {
    return null;
  }
}

function setLastRefreshTimestamp(timestamp: string): void {
  try {
    const existing = query<{ value: string }>(
      "SELECT value FROM config WHERE key = 'last_grant_refresh' LIMIT 1"
    );
    if (existing.length > 0) {
      query(`UPDATE config SET value = '${timestamp}' WHERE key = 'last_grant_refresh'`);
    } else {
      query(`INSERT INTO config (key, value) VALUES ('last_grant_refresh', '${timestamp}')`);
    }
  } catch {
    // config may be read-only
    console.error("[refresh] Could not save refresh timestamp");
  }
}

function countTotalGrants(): number {
  try {
    const rows = query<{ count: number }>("SELECT COUNT(*) as count FROM grants");
    return rows[0]?.count ?? 0;
  } catch {
    return 0;
  }
}

/**
 * Update the grants table to add new columns if they don't exist.
 * This is run at startup to ensure schema compatibility.
 */
export function ensureGrantSchema(): void {
  const addIfMissing = [
    `ALTER TABLE grants ADD COLUMN agency TEXT DEFAULT ''`,
    `ALTER TABLE grants ADD COLUMN eligible_applicants TEXT DEFAULT '[]'`,
    `ALTER TABLE grants ADD COLUMN categories TEXT DEFAULT '[]'`,
    `ALTER TABLE grants ADD COLUMN cfda_numbers TEXT DEFAULT '[]'`,
    `ALTER TABLE grants ADD COLUMN match_score REAL DEFAULT 0`,
    `ALTER TABLE grants ADD COLUMN match_reasons TEXT DEFAULT '[]'`,
    `ALTER TABLE grants ADD COLUMN location TEXT`,
  ];

  for (const sql of addIfMissing) {
    try { query(sql); } catch { /* already exists */ }
  }

  // Create source_health table if it doesn't exist
  try {
    query(`
      CREATE TABLE IF NOT EXISTS source_health (
        id TEXT PRIMARY KEY,
        source_id TEXT NOT NULL,
        last_fetch TEXT,
        grants_count INTEGER DEFAULT 0,
        errors_count INTEGER DEFAULT 0,
        status TEXT DEFAULT 'unknown',
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      )
    `);
  } catch { /* already exists */ }
}

/**
 * Record per-source health stats after a refresh cycle.
 */
export function recordSourceHealth(
  sourceId: string,
  timestamp: string,
  grantsCount: number,
  errorsCount: number,
): void {
  try {
    const existing = query<{ id: string }>(
      `SELECT id FROM source_health WHERE source_id = '${sourceId}' LIMIT 1`
    );

    if (existing.length > 0) {
      query(`
        UPDATE source_health SET
          last_fetch = '${timestamp}',
          grants_count = ${grantsCount},
          errors_count = ${errorsCount},
          status = 'ok',
          updated_at = '${timestamp}'
        WHERE source_id = '${sourceId}'
      `);
    } else {
      query(`
        INSERT INTO source_health (id, source_id, last_fetch, grants_count, errors_count, status, created_at, updated_at)
        VALUES ('${sourceId}_${timestamp}', '${sourceId}', '${timestamp}', ${grantsCount}, ${errorsCount}, 'ok', '${timestamp}', '${timestamp}')
      `);
    }
  } catch {
    console.error(`[refresh] Could not save health for ${sourceId}`);
  }
}

/**
 * Get source health data for the admin dashboard.
 */
export function getSourceHealth(): Array<{
  id: string;
  source_id: string;
  last_fetch: string;
  grants_count: number;
  errors_count: number;
  status: string;
}> {
  try {
    return query(
      `SELECT id, source_id, last_fetch, grants_count, errors_count, status
       FROM source_health ORDER BY source_id`
    );
  } catch {
    return [];
  }
}