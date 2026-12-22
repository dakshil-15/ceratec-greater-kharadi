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

/** Receives leads from the landing page forms and forwards them to the CRM webhook. */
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
  if (!endpoint) {
    console.warn("LEAD_WEBHOOK_URL is not set; lead was not forwarded.", { source: lead.source });
    return Response.json({ ok: true, forwarded: false });
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
  } catch (error) {
    console.error("Lead webhook failed", error);
    return Response.json({ ok: false, error: "forward_failed" }, { status: 502 });
  }

  return Response.json({ ok: true, forwarded: true });
}
