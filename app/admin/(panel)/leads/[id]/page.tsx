import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { formatDateTime } from "@/lib/leads";
import { requireAdmin } from "@/lib/server/auth";
import { isDatabaseConfigured } from "@/lib/server/db";
import { getLead } from "@/lib/server/leads";
import { deleteLead } from "../../../actions";
import { DatabaseMissing } from "../../DatabaseMissing";
import { ConfirmButton } from "../../ui";
import { LeadEditor } from "./LeadEditor";

export const metadata: Metadata = { title: "Lead" };

type Props = { params: Promise<{ id: string }> };

export default function LeadPage({ params }: Props) {
  return (
    <>
      <Link href="/admin/leads" className="adm-back">
        &larr; All leads
      </Link>
      <Suspense fallback={<p className="adm-muted">Loading lead...</p>}>
        <LeadDetail params={params} />
      </Suspense>
    </>
  );
}

async function LeadDetail({ params }: Props) {
  await requireAdmin();
  if (!isDatabaseConfigured()) return <DatabaseMissing />;
  const { id } = await params;
  const lead = await getLead(id);
  if (!lead) notFound();

  const details: [string, string | null | undefined][] = [
    ["Email", lead.email],
    ["Configuration", lead.config],
    ["Variant", lead.variant],
    ["Early advantage", lead.token],
    ["Intent", lead.intent],
    ["Preferred visit date", lead.visit_date],
    ["Form", lead.source],
    ["Consent", lead.consent ? "Yes" : "No"],
    ["Sent to CRM webhook", lead.forwarded ? "Yes" : "No"],
    ["Last updated", formatDateTime(lead.updated_at)],
  ];
  const tracking: [string, string | null | undefined][] = [
    ["UTM source", lead.utm_source],
    ["UTM medium", lead.utm_medium],
    ["UTM campaign", lead.utm_campaign],
    ["UTM term", lead.utm_term],
    ["UTM content", lead.utm_content],
    ["Google click ID", lead.gclid],
    ["Meta click ID", lead.fbclid],
    ...Object.entries(lead.extra ?? {}).map(([k, v]) => [k, v] as [string, string]),
    ["Page URL", lead.page],
  ];

  return (
    <>
      <header className="adm-head">
        <div>
          <h1>{lead.name}</h1>
          <p className="adm-muted">
            Lead #{lead.id} · received {formatDateTime(lead.created_at)} IST
          </p>
        </div>
        <div className="adm-head__actions">
          <a href={`tel:+91${lead.phone}`} className="adm-btn adm-btn--primary">
            Call +91 {lead.phone}
          </a>
          <a href={`https://wa.me/91${lead.phone}`} target="_blank" rel="noopener" className="adm-btn adm-btn--ghost">
            WhatsApp
          </a>
        </div>
      </header>

      <div className="adm-grid adm-grid--detail">
        <div className="adm-stack">
          <section className="adm-card">
            <h2>Details</h2>
            <DetailList rows={details} />
          </section>
          <section className="adm-card">
            <h2>Tracking</h2>
            <DetailList rows={tracking} />
          </section>
        </div>
        <div className="adm-stack">
          <section className="adm-card">
            <h2>Follow-up</h2>
            <LeadEditor id={lead.id} status={lead.status} notes={lead.notes} />
          </section>
          <form action={deleteLead.bind(null, lead.id)} className="adm-card adm-danger-zone">
            <div>
              <h2>Delete lead</h2>
              <p className="adm-muted">Removes this lead permanently. It cannot be restored.</p>
            </div>
            <ConfirmButton className="adm-btn adm-btn--danger" message={`Delete ${lead.name}'s lead permanently?`}>
              Delete
            </ConfirmButton>
          </form>
        </div>
      </div>
    </>
  );
}

function DetailList({ rows }: { rows: [string, string | null | undefined][] }) {
  return (
    <dl className="adm-dl">
      {rows.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value || "—"}</dd>
        </div>
      ))}
    </dl>
  );
}
