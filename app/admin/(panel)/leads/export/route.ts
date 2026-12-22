import { STATUS_LABELS, TIME_ZONE, parseLeadQuery, type Lead } from "@/lib/leads";
import { getAdminSession } from "@/lib/server/auth";
import { isDatabaseConfigured } from "@/lib/server/db";
import { exportLeads } from "@/lib/server/leads";

const COLUMNS: [string, (lead: Lead) => string | null | undefined][] = [
  ["ID", (l) => l.id],
  ["Received (IST)", (l) => istDate.format(l.created_at).replace(", ", " ")],
  ["Name", (l) => l.name],
  ["Phone", (l) => l.phone],
  ["Email", (l) => l.email],
  ["Configuration", (l) => l.config],
  ["Variant", (l) => l.variant],
  ["Early advantage", (l) => l.token],
  ["Intent", (l) => l.intent],
  ["Visit date", (l) => l.visit_date],
  ["Form", (l) => l.source],
  ["Status", (l) => STATUS_LABELS[l.status]],
  ["Notes", (l) => l.notes],
  ["UTM source", (l) => l.utm_source],
  ["UTM medium", (l) => l.utm_medium],
  ["UTM campaign", (l) => l.utm_campaign],
  ["UTM term", (l) => l.utm_term],
  ["UTM content", (l) => l.utm_content],
  ["gclid", (l) => l.gclid],
  ["fbclid", (l) => l.fbclid],
  ["Page URL", (l) => l.page],
  ["Sent to CRM", (l) => (l.forwarded ? "Yes" : "No")],
];

const istDate = new Intl.DateTimeFormat("en-CA", {
  timeZone: TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

/** Quotes a CSV cell and neutralises spreadsheet formulas. */
function cell(value: string | null | undefined) {
  let text = value ?? "";
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return /[",\r\n]/.test(text) || text !== text.trim() ? `"${text.replace(/"/g, '""')}"` : text;
}

export async function GET(request: Request) {
  if (!(await getAdminSession())) return new Response("Unauthorized", { status: 401 });
  if (!isDatabaseConfigured()) return new Response("Database not configured", { status: 503 });

  const url = new URL(request.url);
  const { filters } = parseLeadQuery(Object.fromEntries(url.searchParams));
  const leads = await exportLeads(filters);

  const lines = [COLUMNS.map(([header]) => header).join(",")];
  for (const lead of leads) lines.push(COLUMNS.map(([, get]) => cell(get(lead))).join(","));

  const stamp = new Date().toISOString().slice(0, 10);
  // BOM so Excel opens the file as UTF-8.
  return new Response(`\uFEFF${lines.join("\r\n")}\r\n`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="greater-kharadi-leads-${stamp}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
