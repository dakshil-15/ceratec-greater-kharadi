import type { Metadata } from "next";
import Form from "next/form";
import Link from "next/link";
import { Suspense } from "react";
import {
  LEAD_STATUSES,
  PAGE_SIZE,
  STATUS_LABELS,
  formatDateTime,
  leadQueryString,
  parseLeadQuery,
  type LeadFilters,
} from "@/lib/leads";
import { requireAdmin } from "@/lib/server/auth";
import { isDatabaseConfigured } from "@/lib/server/db";
import { getFilterOptions, listLeads } from "@/lib/server/leads";
import { deleteSelectedLeads } from "../../actions";
import { DatabaseMissing } from "../DatabaseMissing";
import { ConfirmButton, SelectAll, StatusSelect } from "../ui";

export const metadata: Metadata = { title: "Leads" };

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default function LeadsPage({ searchParams }: Props) {
  return (
    <Suspense fallback={<p className="adm-muted">Loading leads...</p>}>
      <Leads searchParams={searchParams} />
    </Suspense>
  );
}

const shortSource = (source: string | null) => source?.replace(/^Greater Kharadi LP \/ /, "") ?? "—";

async function Leads({ searchParams }: Props) {
  await requireAdmin();
  const { filters, page } = parseLeadQuery(await searchParams);

  const header = (
    <header className="adm-head">
      <div>
        <h1>Leads</h1>
        <p className="adm-muted">Search, filter, update status and export enquiries.</p>
      </div>
      {isDatabaseConfigured() && (
        <a href={`/admin/leads/export${leadQueryString(filters)}`} className="adm-btn adm-btn--primary" download>
          Export CSV
        </a>
      )}
    </header>
  );
  if (!isDatabaseConfigured()) {
    return (
      <>
        {header}
        <DatabaseMissing />
      </>
    );
  }

  const [{ rows, total }, options] = await Promise.all([listLeads(filters, page), getFilterOptions()]);
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const hasFilters = Object.values(filters).some(Boolean);

  return (
    <>
      {header}
      <Filters key={leadQueryString(filters)} filters={filters} sources={options.sources} configs={options.configs} hasFilters={hasFilters} />

      <form action={deleteSelectedLeads} className="adm-card adm-card--flush">
        <div className="adm-table__bar">
          <span className="adm-muted">
            {total.toLocaleString("en-IN")} {total === 1 ? "lead" : "leads"}
            {hasFilters ? (total === 1 ? " matches these filters" : " match these filters") : ""}
          </span>
          <ConfirmButton className="adm-btn adm-btn--danger adm-btn--sm" message="Delete the selected leads? This cannot be undone.">
            Delete selected
          </ConfirmButton>
        </div>
        <div className="adm-table__wrap">
          <table className="adm-table">
            <thead>
              <tr>
                <th className="adm-table__check">
                  <SelectAll />
                </th>
                <th>Received</th>
                <th>Name</th>
                <th>Phone</th>
                <th>Interest</th>
                <th>Form</th>
                <th>Campaign</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((lead) => (
                <tr key={lead.id}>
                  <td className="adm-table__check">
                    <input type="checkbox" name="ids" value={lead.id} aria-label={`Select ${lead.name}`} />
                  </td>
                  <td className="adm-nowrap">{formatDateTime(lead.created_at)}</td>
                  <td>
                    <Link href={`/admin/leads/${lead.id}`} className="adm-link">
                      {lead.name}
                    </Link>
                    {lead.email && <small className="adm-muted adm-block">{lead.email}</small>}
                  </td>
                  <td className="adm-nowrap">
                    <a href={`tel:+91${lead.phone}`} className="adm-link">
                      +91 {lead.phone}
                    </a>
                  </td>
                  <td>
                    {[lead.config, lead.intent === "site visit" ? "Site visit" : null].filter(Boolean).join(" · ") || "—"}
                    {lead.visit_date && <small className="adm-muted adm-block">Visit {lead.visit_date}</small>}
                  </td>
                  <td>{shortSource(lead.source)}</td>
                  <td>{[lead.utm_source, lead.utm_campaign].filter(Boolean).join(" / ") || "—"}</td>
                  <td>
                    {/* Keyed so the bulk-delete form's reset can't restore a stale selection. */}
                    <StatusSelect key={lead.status} id={lead.id} status={lead.status} />
                  </td>
                </tr>
              ))}
              {!rows.length && (
                <tr>
                  <td colSpan={8} className="adm-table__empty">
                    {hasFilters ? "No leads match these filters." : "No leads yet."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </form>

      {pages > 1 && (
        <nav className="adm-pager" aria-label="Pagination">
          {page > 1 ? (
            <Link href={`/admin/leads${leadQueryString(filters, { page: page - 1 })}`} className="adm-btn adm-btn--ghost adm-btn--sm">
              &larr; Previous
            </Link>
          ) : (
            <span />
          )}
          <span className="adm-muted">
            Page {page} of {pages}
          </span>
          {page < pages ? (
            <Link href={`/admin/leads${leadQueryString(filters, { page: page + 1 })}`} className="adm-btn adm-btn--ghost adm-btn--sm">
              Next &rarr;
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}
    </>
  );
}

function Filters({
  filters,
  sources,
  configs,
  hasFilters,
}: {
  filters: LeadFilters;
  sources: string[];
  configs: string[];
  hasFilters: boolean;
}) {
  return (
    <Form className="adm-card adm-filters" action="/admin/leads">
      <label className="adm-field adm-filters__search">
        <span>Search</span>
        <input type="search" name="q" defaultValue={filters.q} placeholder="Name, phone or email" />
      </label>
      <label className="adm-field">
        <span>Status</span>
        <select name="status" defaultValue={filters.status ?? ""}>
          <option value="">All</option>
          {LEAD_STATUSES.map((s) => (
            <option key={s} value={s}>
              {STATUS_LABELS[s]}
            </option>
          ))}
        </select>
      </label>
      <label className="adm-field">
        <span>Form</span>
        <select name="source" defaultValue={filters.source ?? ""}>
          <option value="">All</option>
          {sources.map((s) => (
            <option key={s} value={s}>
              {shortSource(s)}
            </option>
          ))}
        </select>
      </label>
      <label className="adm-field">
        <span>Configuration</span>
        <select name="config" defaultValue={filters.config ?? ""}>
          <option value="">All</option>
          {configs.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </label>
      <label className="adm-field">
        <span>From</span>
        <input type="date" name="from" defaultValue={filters.from} />
      </label>
      <label className="adm-field">
        <span>To</span>
        <input type="date" name="to" defaultValue={filters.to} />
      </label>
      <div className="adm-filters__actions">
        <button type="submit" className="adm-btn adm-btn--primary">
          Apply
        </button>
        {hasFilters && (
          <Link href="/admin/leads" className="adm-btn adm-btn--ghost">
            Clear
          </Link>
        )}
      </div>
    </Form>
  );
}
