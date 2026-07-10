/**
 * Server-side scheduler for periodic grant refresh.
 * Runs in the background when the server is active.
 */

import { refreshGrants, ensureGrantSchema } from "./refresh";

let intervalHandle: ReturnType<typeof setInterval> | null = null;

/**
 * Start the background grant refresh scheduler.
 * Refreshes immediately on start, then every 6 hours.
 */
export function startGrantRefreshScheduler(): void {
  // Ensure schema has all columns
  try {
    ensureGrantSchema();
  } catch (e) {
    console.error("[scheduler] Schema migration error:", e);
  }

  // Run initial refresh
  runRefresh();

  // Schedule periodic refreshes every 6 hours
  if (intervalHandle) clearInterval(intervalHandle);
  intervalHandle = setInterval(runRefresh, 6 * 60 * 60 * 1000);
}

/**
 * Stop the background scheduler.
 */
export function stopGrantRefreshScheduler(): void {
  if (intervalHandle) {
    clearInterval(intervalHandle);
    intervalHandle = null;
  }
}

async function runRefresh(): Promise<void> {
  console.log("[scheduler] Starting grant refresh...");
  try {
    const result = await refreshGrants();
    console.log(`[scheduler] Refresh complete: ${result.added} new, ${result.total} total`);
    if (result.errors.length > 0) {
      console.error("[scheduler] Refresh errors:", result.errors);
    }
  } catch (error) {
    console.error("[scheduler] Refresh failed:", error);
  }
}