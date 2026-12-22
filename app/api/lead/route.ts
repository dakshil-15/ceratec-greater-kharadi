import { isDatabaseConfigured } from "@/lib/server/db";
import { insertLead, markLeadForwarded } from "@/lib/server/leads";

const ALLOWED_FIELDS = [
  "name",
  "phone",
  "email",
  "config",
  "variant",
  "token",
  "intent",
  "visit_date",
  "consent",
  "source",
  "page",
  "gclid",
  "fbclid",
];

const MAX_LENGTH = 500;

/** Receives leads from the landing page forms, stores them for the admin panel and forwards them to the CRM webhook. */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }
  if (!body || typeof body !== "object") {
    return Response.json({ ok: false, error: "invalid_body" }, { status: 400 });
  }

  const lead: Record<string, string> = {};
  for (const [key, value] of Object.entries(body)) {
    if (typeof value !== "string") continue;
    if (!ALLOWED_FIELDS.includes(key) && !key.startsWith("utm_")) continue;
    lead[key] = value.trim().slice(0, MAX_LENGTH);
  }

  if ((lead.name ?? "").length < 2 || !/^[6-9]\d{9}$/.test(lead.phone ?? "") || !lead.consent) {
    return Response.json({ ok: false, error: "invalid_fields" }, { status: 422 });
  }
  lead.received_at = new Date().toISOString();

  const endpoint = process.env.LEAD_WEBHOOK_URL;
  const databaseConfigured = isDatabaseConfigured();
  if (!endpoint && !databaseConfigured) {
    console.warn("Neither DATABASE_URL nor LEAD_WEBHOOK_URL is set; lead was not saved.", { source: lead.source });
    return Response.json({ ok: true, stored: false, forwarded: false });
  }

  let leadId: string | null = null;
  if (databaseConfigured) {
    try {
      leadId = await insertLead(lead);
    } catch (error) {
      console.error("Saving lead failed", error);
    }
  }

  let forwarded = false;
  if (endpoint) {
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
      });
      if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
      forwarded = true;
      if (leadId) await markLeadForwarded(leadId).catch((error) => console.error("Marking lead forwarded failed", error));
    } catch (error) {
      console.error("Lead webhook failed", error);
    }
  }

  // The visitor only sees an error when the lead was lost everywhere.
  if (!leadId && !forwarded) {
    return Response.json({ ok: false, error: "save_failed" }, { status: 502 });
  }
  return Response.json({ ok: true, stored: Boolean(leadId), forwarded });
}
