import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { getSession } from "~/lib/session";
import { getSourceHealth } from "~/lib/refresh";
import React from "react";

const loadSourceHealth = createServerFn({ method: "GET" }).handler(async () => {
  // @ts-expect-error - request context
  const request = globalThis.__request;
  const headers = request?.headers ? new Headers(request.headers) : new Headers();
  const session = await getSession(headers);

  if (!session || session.role !== "admin") {
    return { authorized: false };
  }

  const health = getSourceHealth();

  return {
    authorized: true,
    sources: health,
    totalGrants: health.reduce((sum, s) => sum + s.grants_count, 0),
    totalErrors: health.reduce((sum, s) => sum + s.errors_count, 0),
  };
});

export const Route = createFileRoute("/admin/sources")({
  component: AdminSourcesPage,
  loader: async () => {
    const data = await loadSourceHealth();
    return data;
  },
});

function AdminSourcesPage() {
  const data = Route.useLoaderData();

  if (!data.authorized) {
    return (
      <div className="flex min-h-[calc(100dvh-4rem)] items-center justify-center px-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Access Denied</h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">Admin access required.</p>
          <a href="/dashboard" className="mt-4 inline-block rounded-lg bg-indigo-600 px-6 py-2 text-sm font-semibold text-white">Back to dashboard</a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100dvh-4rem)] bg-gray-50 dark:bg-gray-950">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Source Health Dashboard</h1>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
              Operational status of all grant data sources.
            </p>
          </div>
          <a href="/dashboard" className="text-sm text-indigo-600 hover:text-indigo-500 dark:text-indigo-400">Back to dashboard</a>
        </div>

        {/* Summary stats */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
            <p className="text-sm text-gray-600 dark:text-gray-400">Data Sources</p>
            <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">{data.sources.length}</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
            <p className="text-sm text-gray-600 dark:text-gray-400">Total Grants</p>
            <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">{data.totalGrants}</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
            <p className="text-sm text-gray-600 dark:text-gray-400">Total Errors</p>
            <p className="mt-1 text-2xl font-bold text-red-600 dark:text-red-400">{data.totalErrors > 0 ? data.totalErrors : "0"}</p>
          </div>
        </div>

        {/* Source table */}
        <div className="mt-8 overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-800">
            <thead className="bg-gray-50 dark:bg-gray-800/50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400">Source</th>
                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400">Status</th>
                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400">Last Fetch</th>
                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400">Grants</th>
                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400">Errors</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
              {data.sources.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-sm text-gray-600 dark:text-gray-400">
                    No source data available yet. Run a grant refresh first.
                  </td>
                </tr>
              ) : (
                data.sources.map((source) => (
                  <tr key={source.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                          source.status === "ok" ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300" :
                          source.status === "error" ? "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300" :
                          "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300"
                        }`}>
                          {source.source_id.slice(0, 2).toUpperCase()}
                        </div>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">{source.source_id}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        source.status === "ok" ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300" :
                        source.status === "error" ? "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300" :
                        "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300"
                      }`}>
                        {source.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                      {source.last_fetch ? new Date(source.last_fetch).toLocaleString() : "Never"}
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-white">{source.grants_count}</td>
                    <td className="px-6 py-4 text-sm text-red-600 dark:text-red-400">{source.errors_count > 0 ? source.errors_count : "—"}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-6 rounded-lg border border-gray-200 bg-white p-4 text-sm text-gray-600 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400">
          <p className="flex items-center gap-2">
            <svg className="h-4 w-4 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Source health is updated automatically during each grant refresh cycle (every 6 hours).
            Health data is persisted in the shared database and persists across server restarts.
          </p>
        </div>
      </div>
    </div>
  );
}