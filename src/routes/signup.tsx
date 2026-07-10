import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { hashPassword } from "~/lib/crypto";
import { createSessionCookie } from "~/lib/session";

export const Route = createFileRoute("/signup")({
  component: SignupPage,
});

const signup = createServerFn({ method: "POST" })
  .validator((d: unknown) => d as { orgName: string; name: string; email: string; password: string })
  .handler(async ({ data }) => {
    const { query, uuid, now } = await import("~/lib/team-db");
    const { orgName, name, email, password } = data;

    // Validate
    if (!email || !password || !name || !orgName) {
      return { error: "All fields are required" };
    }
    if (password.length < 8) {
      return { error: "Password must be at least 8 characters" };
    }

    // Check if email already exists
    const existing = query<{ count: number }>(`SELECT COUNT(*) as count FROM users WHERE email = '${email.replace(/'/g, "''")}'`);
    if (existing[0]?.count > 0) {
      return { error: "An account with this email already exists" };
    }

    // Create org
    const orgId = uuid();
    try {
      query(`INSERT INTO organizations (id, name, encrypted_data, created_at, updated_at) VALUES ('${orgId}', '${orgName.replace(/'/g, "''")}', '', '${now()}', '${now()}')`);
    } catch {
      return { error: "Failed to create organization. Please try again." };
    }

    // Create user
    const userId = uuid();
    const passwordHash = await hashPassword(password);
    try {
      query(`INSERT INTO users (id, organization_id, email, password_hash, name, role, created_at, updated_at) VALUES ('${userId}', '${orgId}', '${email.replace(/'/g, "''")}', '${passwordHash}', '${name.replace(/'/g, "''")}', 'admin', '${now()}', '${now()}')`);
    } catch {
      // Rollback org
      query(`DELETE FROM organizations WHERE id = '${orgId}'`);
      return { error: "Failed to create account. Please try again." };
    }

    const sessionCookie = await createSessionCookie({
      userId,
      orgId,
      role: "admin",
      email,
      name,
    });

    return { success: true, sessionCookie };
  });

function SignupPage() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-[calc(100dvh-4rem)] items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">
        <div className="text-center">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Create your account</h1>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Start discovering grants in minutes. Free 14-day trial, no credit card.
          </p>
        </div>
        <form
          className="mt-8 space-y-6"
          onSubmit={async (e) => {
            e.preventDefault();
            const form = e.currentTarget;
            const formData = new FormData(form);
            const result = await signup({
              data: {
                orgName: formData.get("orgName") as string,
                name: formData.get("name") as string,
                email: formData.get("email") as string,
                password: formData.get("password") as string,
              },
            });

            if (result.error) {
              const el = form.querySelector(".error-message");
              if (el) el.textContent = result.error;
            } else if (result.success && result.sessionCookie) {
              // Set cookie via meta refresh (simplified for SSR)
              document.cookie = result.sessionCookie;
              navigate({ to: "/dashboard" });
            }
          }}
        >
          <div className="space-y-4">
            <div>
              <label htmlFor="orgName" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Organization name</label>
              <input id="orgName" name="orgName" type="text" required
                className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white" />
            </div>
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Your name</label>
              <input id="name" name="name" type="text" required
                className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Work email</label>
              <input id="email" name="email" type="email" required
                className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white" />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Password</label>
              <input id="password" name="password" type="password" required minLength={8}
                className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white" />
              <p className="mt-1 text-xs text-gray-500">At least 8 characters</p>
            </div>
          </div>
          <p className="text-sm text-red-600 error-message" />

          <button type="submit"
            className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors">
            Create account
          </button>

          <p className="text-center text-sm text-gray-600 dark:text-gray-400">
            Already have an account?{" "}
            <a href="/login" className="font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400">Log in</a>
          </p>
        </form>
      </div>
    </div>
  );
}