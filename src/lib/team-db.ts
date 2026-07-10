/**
 * Server-only database helper for the shared Turso/SQLite database.
 * Uses team-db CLI for all queries (triggered from server-side code only).
 *
 * WARNING: This uses exec() to shell out to team-db. Only call from
 * createServerFn() handlers or API routes — never from client code.
 */

import { execSync } from "node:child_process";

export interface QueryResult {
  [column: string]: unknown;
}

/**
 * Execute a SQL statement via team-db and parse the JSON result.
 * Only supports SELECT and single-statement DDL/DML.
 */
export function query<T extends QueryResult = QueryResult>(sql: string): T[] {
  const escaped = sql.replace(/"/g, '\\"');
  const stdout = execSync(`team-db "${escaped}"`, {
    encoding: "utf-8",
    maxBuffer: 10 * 1024 * 1024,
    timeout: 30_000,
  });

  const lines = stdout.trim().split("\n").filter(Boolean);
  if (lines.length === 0) return [];

  // team-db returns JSON arrays
  const lastLine = lines[lines.length - 1];
  try {
    return JSON.parse(lastLine) as T[];
  } catch {
    return [];
  }
}

/**
 * Generate a UUID v4.
 */
export function uuid(): string {
  return crypto.randomUUID();
}

/**
 * Current ISO timestamp string.
 */
export function now(): string {
  return new Date().toISOString();
}