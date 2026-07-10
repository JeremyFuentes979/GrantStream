/**
 * Session management utilities.
 * Uses encrypted cookies with a server-side session secret.
 */

import { createServerFn } from "@tanstack/react-start";
import { parse as parseCookie, serialize as serializeCookie } from "cookie-es";
import { encrypt, decrypt } from "~/lib/crypto";

const SESSION_NAME = "grantstream_sid";
const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

export interface SessionData {
  userId: string;
  orgId: string;
  role: "admin" | "member" | "viewer";
  email: string;
  name: string;
}

/**
 * Parse and decrypt the session cookie from a request's Cookie header.
 */
export async function getSession(headers: Headers): Promise<SessionData | null> {
  const cookieHeader = headers.get("cookie");
  if (!cookieHeader) return null;

  const cookies = parseCookie(cookieHeader);
  const encrypted = cookies[SESSION_NAME];
  if (!encrypted) return null;

  try {
    const json = await decrypt(encrypted);
    return JSON.parse(json) as SessionData;
  } catch {
    return null;
  }
}

/**
 * Create a session cookie string.
 */
export async function createSessionCookie(data: SessionData): Promise<string> {
  const encrypted = await encrypt(JSON.stringify(data));
  return serializeCookie(SESSION_NAME, encrypted, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
}

/**
 * Create a cookie string that clears the session.
 */
export function clearSessionCookie(): string {
  return serializeCookie(SESSION_NAME, "", {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

/**
 * Server function to get the current session (for client-side use).
 */
export const getSessionData = createServerFn({ method: "GET" }).handler(async () => {
  // @ts-expect-error - headers are available in server context
  const headers = new Headers();
  try {
    // @ts-expect-error - request context
    const reqHeaders = globalThis.__request?.headers;
    if (reqHeaders) {
      for (const [k, v] of Object.entries(reqHeaders)) {
        if (typeof v === "string") headers.set(k, v);
      }
    }
  } catch {
    /* browser context — no headers */
  }

  const session = await getSession(headers);
  return session
    ? { userId: session.userId, orgId: session.orgId, role: session.role, email: session.email, name: session.name }
    : null;
});