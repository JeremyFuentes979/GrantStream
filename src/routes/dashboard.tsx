import { createFileRoute, useRouter } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { query } from "~/lib/team-db";
import { getSession, clearSessionCookie } from "~/lib/session";

export const Route = createFileRoute("/dashboard")({
  component: DashboardPage,
  beforeLoad: async () => {
    // @ts-expect-error - request context
    const headers = globalThis.__request?.headers ? new Headers(globalThis.__request.headers) : new Headers();
    const session = await getSession(headers);
    if (!session) {
      throw new Error("Not authenticated");
    }
    return { session };
  },
  errorComponent: ({ error }) => {
    if (error.message === "Not authenticated") {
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
    return <div>Something went wrong</div>;
  },
});

const logout = createServerFn({ method: "POST" }).handler(async () => {
  return { sessionCookie: clearSessionCookie() };
});

function DashboardPage() {
  const router = useRouter();

  return (
    <div className="min-h-[calc(100dvh-4rem)] bg-gray-50 dark:bg-gray-950">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
              Your grant opportunities and applications at a glance.
            </p>
          </div>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const result = await logout();
              document.cookie = result.sessionCookie;
              router.navigate({ to: "/" });
            }}
          >
            <button type="submit"
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800">
              Log out
            </button>
          </form>
        </div>

        {/* Stats */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Grants</p>
            <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">0</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Pending Applications</p>
            <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">0</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Upcoming Deadlines</p>
            <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">0</p>
          </div>
        </div>

        {/* Recent Grants */}
        <div className="mt-8">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Matches</h2>
          <div className="mt-4 rounded-xl border border-gray-200 bg-white p-8 text-center dark:border-gray-800 dark:bg-gray-900">
            <p className="text-gray-600 dark:text-gray-400">No grants discovered yet.</p>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-500">
              Grant matching will begin once your organization profile is set up.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}