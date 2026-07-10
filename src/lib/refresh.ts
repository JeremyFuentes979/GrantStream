/**
 * Grant refresh service — fetches new grant opportunities from all data sources
 * and stores them in the database. Designed to be called periodically.
 */

import { fetchAllSources } from "./sources/index";
import type { GrantOpportunity } from "./sources/types";
import { query, uuid, now } from "./team-db";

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

    for (const result of results) {
      if (result.error) {
        errors.push(`${result.source}: ${result.error}`);
        continue;
      }

      for (const grant of result.grants) {
        try {
          if (await upsertGrant(grant)) {
            added++;
          }
        } catch (e) {
          console.error(`[refresh] Error storing grant ${grant.externalId}:`, e);
        }
      }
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
  // These are best-effort; the table was created with basic columns
  // and may need additional columns for enriched data
  const addIfMissing = [
    `ALTER TABLE grants ADD COLUMN agency TEXT DEFAULT ''`,
    `ALTER TABLE grants ADD COLUMN eligible_applicants TEXT DEFAULT '[]'`,
    `ALTER TABLE grants ADD COLUMN categories TEXT DEFAULT '[]'`,
    `ALTER TABLE grants ADD COLUMN cfda_numbers TEXT DEFAULT '[]'`,
    `ALTER TABLE grants ADD COLUMN match_score REAL DEFAULT 0`,
    `ALTER TABLE grants ADD COLUMN match_reasons TEXT DEFAULT '[]'`,
  ];

  for (const sql of addIfMissing) {
    try {
      query(sql);
    } catch {
      // Column already exists — safe to ignore
    }
  }
}