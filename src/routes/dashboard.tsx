import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { getSession, clearSessionCookie } from "~/lib/session";
import { decrypt } from "~/lib/crypto";
import { matchGrants } from "~/lib/matching";
import type { MatchedGrant } from "~/lib/matching";
import React from "react";

// Note: scheduler is started in the checkAuth handler on the server side

const checkAuth = createServerFn({ method: "GET" }).handler(async () => {
  // @ts-expect-error - request context
  const request = globalThis.__request;
  const headers = request?.headers ? new Headers(request.headers) : new Headers();
  const session = await getSession(headers);

  if (!session) {
    return { authenticated: false };
  }

  // Dynamically import team-db (server-only) and start scheduler
  const { query } = await import("~/lib/team-db");
  const { startGrantRefreshScheduler } = await import("~/lib/scheduler");
  // Start the scheduler once per process
  try { startGrantRefreshScheduler(); } catch {}

  // Get org data for matching
  const orgs = query<{ industry: string; org_size: string; location: string; encrypted_data: string }>(
    `SELECT industry, org_size, location, encrypted_data FROM organizations WHERE id = '${session.orgId}'`
  );

  let fundingPriorities: string[] = [];
  if (orgs.length > 0 && orgs[0].encrypted_data) {
    try {
      const decrypted = await decrypt(orgs[0].encrypted_data);
      const data = JSON.parse(decrypted);
      fundingPriorities = data.fundingPriorities || [];
    } catch {
      // ignore
    }
  }

  const orgProfile = {
    industry: orgs[0]?.industry || "",
    orgSize: orgs[0]?.org_size || "",
    location: orgs[0]?.location || "",
    fundingPriorities,
  };

  // Get all grants
  const grants = query<{
    id: string; grant_source: string; title: string; description: string;
    agency: string; deadline: string; award_amount_min: number; award_amount_max: number;
    eligible_applicants: string; categories: string; cfda_numbers: string;
    location: string; url: string; status: string; created_at: string;
  }>(
    `SELECT id, grant_source, title, description, agency, deadline, award_amount_min, award_amount_max,
            eligible_applicants, categories, cfda_numbers, location, url, status, created_at
     FROM grants ORDER BY created_at DESC LIMIT 100`
  );

  // Match grants against org profile
  const matchedGrants = matchGrants(orgProfile, grants.map((g) => ({
    externalId: g.id,
    title: g.title,
    description: g.description || "",
    agency: g.agency || "",
    deadline: g.deadline || null,
    awardAmountMin: g.award_amount_min ?? null,
    awardAmountMax: g.award_amount_max ?? null,
    eligibleApplicants: safeParseArray(g.eligible_applicants),
    categories: safeParseArray(g.categories),
    cfdaNumbers: safeParseArray(g.cfda_numbers),
    location: g.location || null,
    url: g.url || "",
    source: g.grant_source,
  })));

  const grantCounts = {
    total: matchedGrants.length,
    highPriority: matchedGrants.filter((g) => g.matchScore >= 70).length,
    upcomingDeadlines: matchedGrants.filter((g) => {
      if (!g.deadline) return false;
      const d = new Date(g.deadline);
      return d > new Date() && d.getTime() - Date.now() < 30 * 24 * 60 * 60 * 1000;
    }).length,
  };

  return {
    authenticated: true,
    name: session.name,
    hasProfile: orgs.length > 0 && !!orgs[0]?.industry,
    grants: matchedGrants.slice(0, 20),
    grantCounts,
  };
});

function safeParseArray(val: string | null | undefined): string[] {
  if (!val) return [];
  try {
    const parsed = JSON.parse(val);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

const refreshGrants = createServerFn({ method: "POST" }).handler(async () => {
  const { refreshGrants: doRefresh } = await import("~/lib/refresh");
  const result = await doRefresh();
  return result;
});

const logout = createServerFn({ method: "POST" }).handler(async () => {
  return { sessionCookie: clearSessionCookie() };
});

export const Route = createFileRoute("/dashboard")({
  component: DashboardPage,
  loader: async () => {
    const auth = await checkAuth();
    return auth;
  },
  errorComponent: () => (
    <div className="flex min-h-[calc(100dvh-4rem)] items-center justify-center px-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Something went wrong</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">Please try again.</p>
        <a href="/login" className="mt-4 inline-block rounded-lg bg-indigo-600 px-6 py-2 text-sm font-semibold text-white">Log in</a>
      </div>
    </div>
  ),
});

function DashboardPage() {
  const auth = Route.useLoaderData();
  const [isRefreshing, setIsRefreshing] = React.useState(false);
  const [refreshResult, setRefreshResult] = React.useState<string | null>(null);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    setRefreshResult(null);
    try {
      const result = await refreshGrants();
      setRefreshResult(`Added ${result.added} new grants. Total: ${result.total}.`);
      // Reload the route data
      window.location.reload();
    } catch {
      setRefreshResult("Refresh failed. Please try again.");
    }
    setIsRefreshing(false);
  };

  if (!auth.authenticated) {
    return (
      <div className="flex min-h-[calc(100dvh-4rem)] items-center justify-center px-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Sign in required</h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">Please log in to view your dashboard.</p>
          <a href="/login" className="mt-4 inline-block rounded-lg bg-indigo-600 px-6 py-2 text-sm font-semibold text-white">Log in</a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100dvh-4rem)] bg-gray-50 dark:bg-gray-950">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
              Welcome back, {auth.name}. Your matched grant opportunities.
            </p>
          </div>
          <div className="flex items-center gap-3">
            {!auth.hasProfile && (
              <a href="/dashboard/profile"
                className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-2 text-sm font-medium text-amber-700 hover:bg-amber-100 dark:border-amber-700 dark:bg-amber-950 dark:text-amber-300">
                ⚠ Set up profile
              </a>
            )}
            <a href="/dashboard/profile"
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800">
              Edit profile
            </a>
            <form onSubmit={async (e) => { e.preventDefault(); const r = await logout(); document.cookie = r.sessionCookie; window.location.href = "/"; }}>
              <button type="submit" className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800">
                Log out
              </button>
            </form>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Matched Grants</p>
            <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">{auth.grantCounts?.total || 0}</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">High Priority</p>
            <p className="mt-2 text-3xl font-bold text-green-600 dark:text-green-400">{auth.grantCounts?.highPriority || 0}</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Upcoming Deadlines</p>
            <p className="mt-2 text-3xl font-bold text-amber-600 dark:text-amber-400">{auth.grantCounts?.upcomingDeadlines || 0}</p>
          </div>
        </div>

        {/* Refresh button */}
        <div className="mt-6 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Matched Grant Opportunities</h2>
          <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500 transition-colors disabled:opacity-50"
          >
            {isRefreshing ? "Refreshing..." : "Refresh grants"}
          </button>
        </div>
        {refreshResult && (
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{refreshResult}</p>
        )}

        {/* Grant Cards */}
        {!auth.hasProfile && (
          <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-6 dark:border-amber-800 dark:bg-amber-950">
            <h3 className="font-semibold text-amber-800 dark:text-amber-200">Set up your organization profile</h3>
            <p className="mt-1 text-sm text-amber-700 dark:text-amber-300">
              Complete your profile to get personalized grant matches. We use your industry, location, and funding priorities to find the best opportunities.
            </p>
            <a href="/dashboard/profile" className="mt-3 inline-block rounded-lg bg-amber-600 px-4 py-2 text-sm font-medium text-white hover:bg-amber-500">
              Set up profile
            </a>
          </div>
        )}

        <div className="mt-4 space-y-4">
          {(!auth.grants || auth.grants.length === 0) ? (
            <div className="rounded-xl border border-gray-200 bg-white p-8 text-center dark:border-gray-800 dark:bg-gray-900">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <p className="mt-4 text-gray-600 dark:text-gray-400">No grants discovered yet.</p>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-500">
                Click "Refresh grants" to fetch the latest opportunities from Grants.gov and SAM.gov.
              </p>
            </div>
          ) : (
            auth.grants.map((grant, i) => (
              <GrantCard key={`${grant.source}-${grant.externalId}-${i}`} grant={grant} />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

function GrantCard({ grant }: { grant: MatchedGrant }) {
  const deadlineDate = grant.deadline ? new Date(grant.deadline) : null;
  const daysUntilDeadline = deadlineDate
    ? Math.ceil((deadlineDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24))
    : null;

  const scoreColor =
    grant.matchScore >= 70 ? "text-green-600 dark:text-green-400" :
    grant.matchScore >= 40 ? "text-amber-600 dark:text-amber-400" :
    "text-gray-600 dark:text-gray-400";

  const deadlineColor = daysUntilDeadline !== null && daysUntilDeadline <= 30
    ? "text-red-600 dark:text-red-400 font-medium"
    : "text-gray-600 dark:text-gray-400";

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 transition-shadow hover:shadow-md dark:border-gray-800 dark:bg-gray-900">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-medium text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
              {grant.source === "grants-gov" ? "Grants.gov" : grant.source === "sam-gov" ? "SAM.gov" : grant.source}
            </span>
            {grant.agency && (
              <span className="text-xs text-gray-500 dark:text-gray-500 truncate">{grant.agency}</span>
            )}
          </div>
          <a href={grant.url} target="_blank" rel="noopener noreferrer"
            className="mt-2 block text-base font-semibold text-gray-900 hover:text-indigo-600 dark:text-white dark:hover:text-indigo-400 truncate">
            {grant.title}
          </a>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
            {grant.description}
          </p>
        </div>
        <div className="flex flex-col items-end shrink-0">
          <span className={`text-2xl font-bold ${scoreColor}`}>{grant.matchScore}%</span>
          <span className="text-xs text-gray-500 dark:text-gray-500">match</span>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
        {grant.awardAmountMax && (
          <span className="text-gray-600 dark:text-gray-400">
            Up to <strong>${grant.awardAmountMax.toLocaleString()}</strong>
          </span>
        )}
        {deadlineDate && (
          <span className={deadlineColor}>
            {daysUntilDeadline !== null && daysUntilDeadline > 0
              ? `${daysUntilDeadline} days left`
              : "Deadline passed"}
            {" — "}{deadlineDate.toLocaleDateString()}
          </span>
        )}
      </div>

      {grant.matchReasons.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {grant.matchReasons.slice(0, 3).map((reason, i) => (
            <span key={i}
              className="inline-flex items-center rounded-full bg-green-50 px-2.5 py-0.5 text-xs text-green-700 dark:bg-green-950 dark:text-green-300">
              {reason}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}