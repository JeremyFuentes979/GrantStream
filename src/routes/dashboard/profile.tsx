import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { getSession, createSessionCookie } from "~/lib/session";
import { encrypt, decrypt } from "~/lib/crypto";
import React from "react";

export const Route = createFileRoute("/dashboard/profile")({
  component: ProfilePage,
});

const loadProfile = createServerFn({ method: "GET" }).handler(async () => {
  // @ts-expect-error - request context
  const request = globalThis.__request;
  const headers = request?.headers ? new Headers(request.headers) : new Headers();
  const session = await getSession(headers);
  if (!session) return { authenticated: false };

  const { query, now } = await import("~/lib/team-db");

  const orgs = query<{ name: string; encrypted_data: string; industry: string; org_size: string; location: string }>(
    `SELECT name, encrypted_data, industry, org_size, location FROM organizations WHERE id = '${session.orgId}'`
  );

  if (orgs.length === 0) return { authenticated: true, profile: null };

  const org = orgs[0];
  let fundingPriorities: string[] = [];

  if (org.encrypted_data) {
    try {
      const decrypted = await decrypt(org.encrypted_data);
      const data = JSON.parse(decrypted);
      fundingPriorities = data.fundingPriorities || [];
    } catch {
      // ignore
    }
  }

  return {
    authenticated: true,
    profile: {
      name: org.name,
      industry: org.industry || "",
      orgSize: org.org_size || "",
      location: org.location || "",
      fundingPriorities,
    },
  };
});

const saveProfile = createServerFn({ method: "POST" })
  .validator((d: unknown) => d as {
    name: string;
    industry: string;
    orgSize: string;
    location: string;
    fundingPriorities: string;
  })
  .handler(async ({ data }) => {
    // @ts-expect-error - request context
    const request = globalThis.__request;
    const headers = request?.headers ? new Headers(request.headers) : new Headers();
    const session = await getSession(headers);
    if (!session) return { error: "Not authenticated" };

    const { query, now } = await import("~/lib/team-db");

    const { name, industry, orgSize, location, fundingPriorities } = data;
    const priorities = fundingPriorities.split(",").map((s) => s.trim()).filter(Boolean);

    // Encrypt sensitive data (funding priorities are business-sensitive)
    const encryptedData = await encrypt(JSON.stringify({ fundingPriorities: priorities }));
    const timestamp = now();

    query(`
      UPDATE organizations SET
        name = '${name.replace(/'/g, "''")}',
        industry = '${industry.replace(/'/g, "''")}',
        org_size = '${orgSize.replace(/'/g, "''")}',
        location = '${location.replace(/'/g, "''")}',
        encrypted_data = '${encryptedData}',
        updated_at = '${timestamp}'
      WHERE id = '${session.orgId}'
    `);

    return { success: true };
  });