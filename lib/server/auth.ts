import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { io } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const SESSION_COOKIE = "gk_admin";
export const SESSION_TTL_SECONDS = 60 * 60 * 12;

type Session = { email: string; exp: number };

const sha256 = (value: string) => createHash("sha256").update(value).digest();

const safeEqual = (a: string, b: string) => timingSafeEqual(sha256(a), sha256(b));

function getSecret() {
  const secret = process.env.ADMIN_SESSION_SECRET;
  return secret && secret.length >= 32 ? secret : null;
}

/** True when the admin login has everything it needs in the environment. */
export const isAdminConfigured = () =>
  Boolean(process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD && getSecret());

const sign = (payload: string, secret: string) => createHmac("sha256", secret).update(payload).digest("base64url");

export function checkCredentials(email: string, password: string) {
  const expectedEmail = process.env.ADMIN_EMAIL ?? "";
  const expectedPassword = process.env.ADMIN_PASSWORD ?? "";
  if (!isAdminConfigured()) return false;
  // Evaluate both comparisons so timing doesn't reveal which one failed.
  const emailOk = safeEqual(email.trim().toLowerCase(), expectedEmail.trim().toLowerCase());
  const passwordOk = safeEqual(password, expectedPassword);
  return emailOk && passwordOk;
}

export function createSessionToken(email: string) {
  const secret = getSecret();
  if (!secret) throw new Error("ADMIN_SESSION_SECRET must be at least 32 characters");
  const session: Session = { email, exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS };
  const payload = Buffer.from(JSON.stringify(session)).toString("base64url");
  return `${payload}.${sign(payload, secret)}`;
}

function readSessionToken(token: string | undefined): Session | null {
  const secret = getSecret();
  if (!token || !secret) return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature || !safeEqual(signature, sign(payload, secret))) return null;
  try {
    const session = JSON.parse(Buffer.from(payload, "base64url").toString()) as Session;
    if (typeof session.exp !== "number" || session.exp * 1000 < Date.now()) return null;
    // A changed ADMIN_EMAIL invalidates existing sessions.
    if (session.email !== (process.env.ADMIN_EMAIL ?? "").trim().toLowerCase()) return null;
    return session;
  } catch {
    return null;
  }
}

export async function getAdminSession() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  // The expiry check reads the clock, so keep it out of prerendering.
  await io();
  return readSessionToken(token);
}

/** Redirects to the login page unless the request carries a valid admin session. */
export async function requireAdmin() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");
  return session;
}

export const sessionCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/admin",
  maxAge: SESSION_TTL_SECONDS,
};

const attempts = new Map<string, { count: number; resetAt: number }>();
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000;

/** Best-effort, per-instance throttle on failed logins. */
export function isLoginThrottled(key: string) {
  const entry = attempts.get(key);
  if (!entry || entry.resetAt < Date.now()) return false;
  return entry.count >= MAX_ATTEMPTS;
}

export function recordLoginFailure(key: string) {
  const now = Date.now();
  const entry = attempts.get(key);
  if (!entry || entry.resetAt < now) attempts.set(key, { count: 1, resetAt: now + WINDOW_MS });
  else entry.count += 1;
}

export const clearLoginFailures = (key: string) => attempts.delete(key);
