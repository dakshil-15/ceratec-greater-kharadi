"use client";

import { startTransition, useActionState } from "react";
import { LEAD_STATUSES, STATUS_LABELS, type LeadStatus } from "@/lib/leads";
import { saveLead, type SaveLeadState } from "../../../actions";

export function LeadEditor({ id, status, notes }: { id: string; status: LeadStatus; notes: string }) {
  const [state, action, pending] = useActionState<SaveLeadState, FormData>(saveLead.bind(null, id), {});
  return (
    <form
      className="adm-form"
      // Dispatched manually: a form `action` resets the fields afterwards, which reverts the select to its first-render value.
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => action(data));
      }}
    >
      <label className="adm-field">
        <span>Status</span>
        <select name="status" defaultValue={status}>
          {LEAD_STATUSES.map((s) => (
            <option key={s} value={s}>
              {STATUS_LABELS[s]}
            </option>
          ))}
        </select>
      </label>
      <label className="adm-field">
        <span>Notes</span>
        <textarea name="notes" rows={7} defaultValue={notes} placeholder="Call outcome, budget, preferred tower, next follow-up..." />
      </label>
      <div className="adm-form__row">
        <button type="submit" className="adm-btn adm-btn--primary" disabled={pending}>
          {pending ? "Saving..." : "Save"}
        </button>
        <span role="status" className={state.error ? "adm-error" : "adm-muted"}>
          {state.error ?? (state.saved && !pending ? "Saved." : "")}
        </span>
      </div>
    </form>
  );
}
