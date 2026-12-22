"use client";

import { useTransition, type ComponentProps } from "react";
import { LEAD_STATUSES, STATUS_LABELS, type LeadStatus } from "@/lib/leads";
import { setLeadStatus } from "../actions";

/** Submit button that asks for confirmation before the form is sent. */
export function ConfirmButton({ message, ...props }: ComponentProps<"button"> & { message: string }) {
  return (
    <button
      type="submit"
      {...props}
      onClick={(e) => {
        if (!window.confirm(message)) e.preventDefault();
      }}
    />
  );
}

/** Toggles every `ids` checkbox in the surrounding form. */
export function SelectAll() {
  return (
    <input
      type="checkbox"
      aria-label="Select all leads on this page"
      onChange={(e) => {
        const form = e.currentTarget.form;
        form?.querySelectorAll<HTMLInputElement>('input[name="ids"]').forEach((box) => {
          box.checked = e.currentTarget.checked;
        });
      }}
    />
  );
}

export function StatusSelect({ id, status }: { id: string; status: LeadStatus }) {
  const [pending, startTransition] = useTransition();
  return (
    <select
      className={`adm-status adm-status--${status}`}
      value={status}
      disabled={pending}
      aria-label="Lead status"
      onChange={(e) => {
        const next = e.target.value;
        startTransition(() => setLeadStatus(id, next));
      }}
    >
      {LEAD_STATUSES.map((s) => (
        <option key={s} value={s}>
          {STATUS_LABELS[s]}
        </option>
      ))}
    </select>
  );
}
