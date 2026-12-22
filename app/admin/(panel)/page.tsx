import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { LEAD_STATUSES, STATUS_LABELS, formatDateTime } from "@/lib/leads";
import { requireAdmin } from "@/lib/server/auth";
import { isDatabaseConfigured } from "@/lib/server/db";
import { getLeadStats, listLeads } from "@/lib/server/leads";
import { DatabaseMissing } from "./DatabaseMissing";

export const metadata: Metadata = { title: "Dashboard" };

export default function DashboardPage() {
  return (
    <>
      <header className="adm-head">
        <div>
          <h1>Dashboard</h1>
          <p className="adm-muted">Lead activity across all landing page forms. Times are in IST.</p>
        </div>
        <Link href="/admin/leads" className="adm-btn adm-btn--primary">
          View all leads
        </Link>
      </header>
      <Suspense fallback={<p className="adm-muted">Loading dashboard...</p>}>
        <Dashboard />
      </Suspense>
    </>
  );
}

const dayLabel = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", timeZone: "UTC" });

async function Dashboard() {
  await requireAdmin();
  if (!isDatabaseConfigured()) return <DatabaseMissing />;
  const [stats, recent] = await Promise.all([getLeadStats(), listLeads({}, 1)]);
  const { totals, daily } = stats;
  const statusCount = Object.fromEntries(stats.statuses.map((s) => [s.status, s.count]));
  const peak = Math.max(1, ...daily.map((d) => d.count));

  return (
    <div className="adm-stack">
      <section className="adm-kpis" aria-label="Lead totals">
        <Kpi label="Today" value={totals.today} />
        <Kpi label="Last 7 days" value={totals.week} />
        <Kpi label="Last 30 days" value={totals.month} />
        <Kpi label="All time" value={totals.total} />
      </section>

      <section className="adm-kpis adm-kpis--status" aria-label="Leads by status">
        {LEAD_STATUSES.map((status) => (
          <Link key={status} href={`/admin/leads?status=${status}`} className={`adm-kpi adm-kpi--${status}`}>
            <span>{STATUS_LABELS[status]}</span>
            <b>{statusCount[status] ?? 0}</b>
          </Link>
        ))}
      </section>

      <section className="adm-card">
        <h2>Leads per day</h2>
        <p className="adm-muted">Last 30 days</p>
        <div className="adm-chart" role="img" aria-label="Bar chart of leads per day over the last 30 days">
          {daily.map((d) => (
            <div key={d.day} className="adm-chart__col" title={`${dayLabel.format(new Date(d.day))}: ${d.count}`}>
              <span className="adm-chart__val">{d.count || ""}</span>
              <span className="adm-chart__bar" style={{ height: `${(d.count / peak) * 100}%` }} />
            </div>
          ))}
        </div>
        <div className="adm-chart__axis">
          <span>{dayLabel.format(new Date(daily[0].day))}</span>
          <span>{dayLabel.format(new Date(daily[daily.length - 1].day))}</span>
        </div>
      </section>

      <div className="adm-grid adm-grid--four">
        <Breakdown title="By form" rows={stats.sources} />
        <Breakdown title="By campaign (UTM source / campaign)" rows={stats.campaigns} />
        <Breakdown title="By configuration" rows={stats.configs} />
        <Breakdown title="By intent" rows={stats.intents} />
      </div>

      <section className="adm-card">
        <div className="adm-card__head">
          <h2>Latest leads</h2>
          <Link href="/admin/leads">See all</Link>
        </div>
        {recent.rows.length ? (
          <ul className="adm-recent">
            {recent.rows.slice(0, 6).map((lead) => (
              <li key={lead.id}>
                <Link href={`/admin/leads/${lead.id}`}>
                  <b>{lead.name}</b>
                  <span>+91 {lead.phone}</span>
                  <span className="adm-muted">{lead.source?.replace(/^Greater Kharadi LP \/ /, "") ?? ""}</span>
                  <span className="adm-muted">{formatDateTime(lead.created_at)}</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="adm-muted">No leads yet.</p>
        )}
      </section>
    </div>
  );
}

function Kpi({ label, value }: { label: string; value: number }) {
  return (
    <div className="adm-kpi">
      <span>{label}</span>
      <b>{value.toLocaleString("en-IN")}</b>
    </div>
  );
}

function Breakdown({ title, rows }: { title: string; rows: { label: string; count: number }[] }) {
  const max = Math.max(1, ...rows.map((r) => r.count));
  return (
    <section className="adm-card">
      <h2>{title}</h2>
      {rows.length ? (
        <ul className="adm-bars">
          {rows.map((row) => (
            <li key={row.label}>
              <div className="adm-bars__label">
                <span>{row.label.replace(/^Greater Kharadi LP \/ /, "")}</span>
                <b>{row.count}</b>
              </div>
              <div className="adm-bars__track">
                <span style={{ width: `${(row.count / max) * 100}%` }} />
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="adm-muted">No data yet.</p>
      )}
    </section>
  );
}
