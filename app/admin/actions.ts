"use server";

import { refresh } from "next/cache";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { isLeadStatus } from "@/lib/leads";
import {
  SESSION_COOKIE,
  checkCredentials,
  clearLoginFailures,
  createSessionToken,
  isAdminConfigured,
  isLoginThrottled,
  recordLoginFailure,
  sessionCookieOptions,
} from "@/lib/server/auth";
import { deleteLeads, updateLead } from "@/lib/server/leads";

export type LoginState = { error?: string; email?: string };

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").slice(0, 200);
  const password = String(formData.get("password") ?? "").slice(0, 200);

  if (!isAdminConfigured()) {
    return { email, error: "Admin login is not configured. Set ADMIN_EMAIL, ADMIN_PASSWORD and ADMIN_SESSION_SECRET." };
  }

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (isLoginThrottled(ip)) {
    return { email, error: "Too many failed attempts. Try again in 15 minutes." };
  }
  if (!checkCredentials(email, password)) {
    recordLoginFailure(ip);
    return { email, error: "Incorrect email or password." };
  }

  clearLoginFailures(ip);
  (await cookies()).set(SESSION_COOKIE, createSessionToken(email.trim().toLowerCase()), sessionCookieOptions);
  redirect("/admin");
}

export async function logout() {
  (await cookies()).delete({ name: SESSION_COOKIE, path: sessionCookieOptions.path });
  redirect("/admin/login");
}

export async function setLeadStatus(id: string, status: string) {
  if (!isLeadStatus(status)) throw new Error("Invalid status");
  await updateLead(id, { status });
  refresh();
}

export type SaveLeadState = { saved?: boolean; error?: string };

export async function saveLead(id: string, _prev: SaveLeadState, formData: FormData): Promise<SaveLeadState> {
  const status = formData.get("status");
  const notes = String(formData.get("notes") ?? "").slice(0, 5000);
  if (!isLeadStatus(status)) return { error: "Choose a valid status." };
  await updateLead(id, { status, notes });
  refresh();
  return { saved: true };
}

export async function deleteLead(id: string) {
  await deleteLeads([id]);
  redirect("/admin/leads");
}

export async function deleteSelectedLeads(formData: FormData) {
  const ids = formData.getAll("ids").map(String);
  await deleteLeads(ids);
  refresh();
}
