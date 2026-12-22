import "server-only";
import { PAGE_SIZE, TIME_ZONE, type Lead, type LeadFilters, type LeadStatus } from "@/lib/leads";
import { requireAdmin } from "./auth";
import { getSql } from "./db";

const COLUMNS = [
  "name",
  "phone",
  "email",
  "config",
  "variant",
  "token",
  "intent",
  "visit_date",
  "source",
  "page",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "fbclid",
] as const;

/** Stores a validated lead from the public form. Unknown utm_* keys go to `extra`. */
export async function insertLead(fields: Record<string, string>) {
  const sql = getSql();
  const row: Record<string, string | boolean | Record<string, string> | null> = { consent: Boolean(fields.consent) };
  for (const column of COLUMNS) row[column] = fields[column] || null;
  const extra: Record<string, string> = {};
  for (const [key, value] of Object.entries(fields)) {
    if (key.startsWith("utm_") && !(COLUMNS as readonly string[]).includes(key)) extra[key] = value;
  }
  row.extra = extra;
  const [inserted] = await sql<{ id: string }[]>`insert into leads ${sql(row)} returning id`;
  return inserted.id;
}

export async function markLeadForwarded(id: string) {
  await getSql()`update leads set forwarded = true where id = ${id}`;
}

function whereClause(filters: LeadFilters) {
  const sql = getSql();
  const conditions = [sql`true`];
  if (filters.q) {
    const like = `%${filters.q.replace(/[\\%_]/g, "\\$&")}%`;
    const digits = filters.q.replace(/\D/g, "");
    conditions.push(
      digits.length >= 3
        ? sql`(name ilike ${like} or email ilike ${like} or phone like ${`%${digits.slice(-10)}%`})`
        : sql`(name ilike ${like} or email ilike ${like})`
    );
  }
  if (filters.status) conditions.push(sql`status = ${filters.status}`);
  if (filters.source) conditions.push(sql`source = ${filters.source}`);
  if (filters.config) conditions.push(sql`config = ${filters.config}`);
  if (filters.from) conditions.push(sql`created_at >= (${filters.from}::date)::timestamp at time zone ${TIME_ZONE}`);
  if (filters.to) conditions.push(sql`created_at < (${filters.to}::date + 1)::timestamp at time zone ${TIME_ZONE}`);
  return conditions.reduce((acc, condition) => sql`${acc} and ${condition}`);
}

export async function listLeads(filters: LeadFilters, page: number) {
  await requireAdmin();
  const sql = getSql();
  const where = whereClause(filters);
  const [rows, [{ total }]] = await Promise.all([
    sql<Lead[]>`
      select * from leads where ${where}
      order by created_at desc, id desc
      limit ${PAGE_SIZE} offset ${(page - 1) * PAGE_SIZE}`,
    sql<{ total: number }[]>`select count(*)::int as total from leads where ${where}`,
  ]);
  return { rows, total };
}

/** Every matching lead, oldest first, for CSV export. */
export async function exportLeads(filters: LeadFilters) {
  await requireAdmin();
  const sql = getSql();
  return sql<Lead[]>`select * from leads where ${whereClause(filters)} order by created_at asc, id asc`;
}

export async function getLead(id: string) {
  await requireAdmin();
  if (!/^\d+$/.test(id)) return null;
  const [lead] = await getSql()<Lead[]>`select * from leads where id = ${id}`;
  return lead ?? null;
}

export async function updateLead(id: string, changes: { status?: LeadStatus; notes?: string }) {
  await requireAdmin();
  const sql = getSql();
  const set: Record<string, string> = {};
  if (changes.status) set.status = changes.status;
  if (changes.notes !== undefined) set.notes = changes.notes;
  if (!Object.keys(set).length) return;
  await sql`update leads set ${sql(set)}, updated_at = now() where id = ${id}`;
}

export async function deleteLeads(ids: string[]) {
  await requireAdmin();
  const valid = ids.filter((id) => /^\d+$/.test(id));
  if (!valid.length) return 0;
  const result = await getSql()`delete from leads where id in ${getSql()(valid)}`;
  return result.count;
}

/** Distinct values for the list filters. */
export async function getFilterOptions() {
  await requireAdmin();
  const sql = getSql();
  const [sources, configs] = await Promise.all([
    sql<{ value: string }[]>`select distinct source as value from leads where source is not null order by 1`,
    sql<{ value: string }[]>`select distinct config as value from leads where config is not null order by 1`,
  ]);
  return { sources: sources.map((r) => r.value), configs: configs.map((r) => r.value) };
}

type Count = { label: string; count: number };

export async function getLeadStats() {
  await requireAdmin();
  const sql = getSql();
  const today = sql`(now() at time zone ${TIME_ZONE})::date`;
  const day = sql`(created_at at time zone ${TIME_ZONE})::date`;
  const [[totals], statuses, daily, sources, campaigns, configs, intents] = await Promise.all([
    sql<{ total: number; today: number; week: number; month: number }[]>`
      select
        count(*)::int as total,
        count(*) filter (where ${day} = ${today})::int as today,
        count(*) filter (where ${day} > ${today} - 7)::int as week,
        count(*) filter (where ${day} > ${today} - 30)::int as month
      from leads`,
    sql<{ status: LeadStatus; count: number }[]>`select status, count(*)::int as count from leads group by status`,
    sql<{ day: string; count: number }[]>`
      select to_char(d, 'YYYY-MM-DD') as day, count(l.id)::int as count
      from generate_series(${today} - 29, ${today}, interval '1 day') as d
      left join leads l on (l.created_at at time zone ${TIME_ZONE})::date = d::date
      group by d order by d`,
    sql<Count[]>`
      select coalesce(source, 'Unknown') as label, count(*)::int as count
      from leads group by 1 order by 2 desc limit 8`,
    sql<Count[]>`
      select coalesce(nullif(utm_source, ''), 'Direct / none') || coalesce(' / ' || nullif(utm_campaign, ''), '') as label,
             count(*)::int as count
      from leads group by 1 order by 2 desc limit 8`,
    sql<Count[]>`
      select coalesce(config, 'Not selected') as label, count(*)::int as count
      from leads group by 1 order by 2 desc limit 8`,
    sql<Count[]>`
      select initcap(coalesce(intent, 'enquiry')) as label, count(*)::int as count
      from leads group by 1 order by 2 desc`,
  ]);
  return { totals, statuses, daily, sources, campaigns, configs, intents };
}
