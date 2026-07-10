import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { verifyPassword } from "~/lib/crypto";
import { createSessionCookie } from "~/lib/session";

export const Route = createFileRoute("/login")({
  component: LoginPage,
});

const login = createServerFn({ method: "POST" })
  .validator((d: unknown) => d as { email: string; password: string })
  .handler(async ({ data }) => {
    const { query } = await import("~/lib/team-db");
    const { email, password } = data;

    if (!email || !password) {
      return { error: "Email and password are required" };
    }

    const users = query<{ id: string; organization_id: string; email: string; password_hash: string; name: string; role: string }>(
      `SELECT id, organization_id, email, password_hash, name, role FROM users WHERE email = '${email.replace(/'/g, "''")}'`
    );

    if (users.length === 0) {
      return { error: "Invalid email or password" };
    }

    const user = users[0];
    const valid = await verifyPassword(password, user.password_hash);
    if (!valid) {
      return { error: "Invalid email or password" };
    }

    const sessionCookie = await createSessionCookie({
      userId: user.id,
      orgId: user.organization_id,
      role: user.role as "admin" | "member" | "viewer",
      email: user.email,
      name: user.name,
    });

    return { success: true, sessionCookie };
  });

function LoginPage() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-[calc(100dvh-4rem)] items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">
        <div className="text-center">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Welcome back</h1>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Log in to your GrantStream account.
          </p>
        </div>
        <form
          className="mt-8 space-y-6"
          onSubmit={async (e) => {
            e.preventDefault();
            const form = e.currentTarget;
            const formData = new FormData(form);
            const result = await login({
              data: {
                email: formData.get("email") as string,
                password: formData.get("password") as string,
              },
            });

            if (result.error) {
              const el = form.querySelector(".error-message");
              if (el) el.textContent = result.error;
            } else if (result.success && result.sessionCookie) {
              document.cookie = result.sessionCookie;
              navigate({ to: "/dashboard" });
            }
          }}
        >
          <div className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
              <input id="email" name="email" type="email" required autoComplete="email"
                className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white" />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Password</label>
              <input id="password" name="password" type="password" required autoComplete="current-password"
                className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white" />
            </div>
          </div>
          <p className="text-sm text-red-600 error-message" />

          <button type="submit"
            className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors">
            Log in
          </button>

          <p className="text-center text-sm text-gray-600 dark:text-gray-400">
            Don't have an account?{" "}
            <a href="/signup" className="font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400">Sign up</a>
          </p>
        </form>
      </div>
    </div>
  );
}