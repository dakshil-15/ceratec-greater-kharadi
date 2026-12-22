"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { track } from "@/lib/analytics";
import { CONFIG_OPTIONS, TOKEN_OPTIONS } from "@/lib/content";
import { PHONE_DISPLAY, STORAGE_KEYS } from "@/lib/site";
import { useIsClient } from "@/lib/useIsClient";
import { useLanding, type DrawerIntent } from "./LandingProvider";

type FieldError = "name" | "phone" | "email" | "consent";

type LeadFormProps = {
  formName: "Enquire section" | "Sidebar" | "Popup";
  idPrefix: string;
  id?: string;
  compact?: boolean;
  withEmail?: boolean;
  withVisitDate?: boolean;
  withConfig?: boolean;
  withToken?: boolean;
  /** Bind the configuration and token chips to the page-wide selection (main form only). */
  bindSelection?: boolean;
  intent?: DrawerIntent;
  consentText: string;
  submitLabel: string;
};

const todayISO = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

export function LeadForm({
  formName,
  idPrefix,
  id,
  compact = false,
  withEmail = false,
  withVisitDate = false,
  withConfig = false,
  withToken = false,
  bindSelection = false,
  intent,
  consentText,
  submitLabel,
}: LeadFormProps) {
  const { selection, setConfig, setToken } = useLanding();
  const [errors, setErrors] = useState<Set<FieldError>>(new Set());
  const [message, setMessage] = useState<ReactNode>("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [visitDate, setVisitDate] = useState("");
  const [prevIntent, setPrevIntent] = useState(intent);
  const isClient = useIsClient();
  const router = useRouter();
  const started = useRef(false);
  const msgRef = useRef<HTMLParagraphElement>(null);

  if (intent !== prevIntent) {
    setPrevIntent(intent);
    if (intent !== "visit") setVisitDate("");
  }

  const fail = (text: string, error: string) => {
    setMessage(text);
    msgRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    track("form_error", { form: formName, error });
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status !== "idle") return;
    const form = e.currentTarget;
    const fields = form.elements;
    const name = fields.namedItem("name") as HTMLInputElement;
    const phone = fields.namedItem("phone") as HTMLInputElement;
    const email = fields.namedItem("email") as HTMLInputElement | null;
    const consent = fields.namedItem("consent") as HTMLInputElement;

    const next = new Set<FieldError>();
    if (name.value.trim().length < 2) next.add("name");
    if (!/^[6-9]\d{9}$/.test(phone.value)) next.add("phone");
    if (email && email.value && !email.validity.valid) next.add("email");
    if (next.size) {
      setErrors(next);
      return fail("Please enter your name and a valid 10-digit mobile number.", "invalid_fields");
    }
    if (!consent.checked) {
      setErrors(new Set(["consent"]));
      return fail("Please tick the box so our team can contact you.", "no_consent");
    }
    setErrors(new Set());

    const data: Record<string, string> = {};
    new FormData(form).forEach((v, k) => {
      if (typeof v === "string") data[k] = v;
    });
    data.source = `Greater Kharadi LP / ${formName}`;
    data.page = window.location.href;
    new URLSearchParams(window.location.search).forEach((v, k) => {
      if (k.startsWith("utm_") || k === "gclid" || k === "fbclid") data[k] = v;
    });

    setStatus("sending");
    setMessage("Sending...");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
    } catch {
      setStatus("idle");
      fail(`Something went wrong. Please try again, or call us on ${PHONE_DISPLAY}.`, "submit_failed");
      return;
    }

    try {
      localStorage.setItem(STORAGE_KEYS.lead, "1");
    } catch {}
    track("generate_lead", { form: formName, configuration: data.config || "", intent: data.intent || "enquiry" });
    if (data.intent === "site visit") track("site_visit_request", { form: formName });

    setStatus("sent");
    const first = name.value.trim().split(" ")[0];
    const nextStep =
      data.intent === "site visit"
        ? "Our relationship manager will call you shortly to confirm your site visit."
        : "Our relationship manager will call you shortly with priority access to Greater Kharadi.";
    setMessage(
      <>
        <b>Thank you, {first}.</b>
        {nextStep}
      </>
    );

    // Leave the thank-you message on screen briefly before moving on.
    const ty = new URLSearchParams({ name: first });
    if (data.intent === "site visit") ty.set("intent", "visit");
    setTimeout(() => router.push(`/thank-you?${ty}`), 1200);
  };

  const fieldClass = (field: FieldError, extra = "") =>
    ["form__field", extra, errors.has(field) ? "is-error" : ""].filter(Boolean).join(" ");

  const formClass = ["form", compact && "form--compact", status === "sending" && "is-sending", status === "sent" && "is-sent"]
    .filter(Boolean)
    .join(" ");

  return (
    <form
      className={formClass}
      id={id}
      data-lead={formName}
      noValidate
      onSubmit={onSubmit}
      onFocus={() => {
        if (started.current) return;
        started.current = true;
        track("form_start", { form: formName });
      }}
    >
      {intent && <input type="hidden" name="intent" value={intent === "visit" ? "site visit" : "enquiry"} />}
      <div className={fieldClass("name")}>
        <input id={`${idPrefix}-name`} name="name" type="text" required autoComplete="name" placeholder=" " />
        <label htmlFor={`${idPrefix}-name`}>Full Name</label>
      </div>
      <div className={fieldClass("phone")}>
        <input
          id={`${idPrefix}-phone`}
          name="phone"
          type="tel"
          required
          inputMode="numeric"
          pattern={bindSelection ? "[6-9][0-9]{9}" : undefined}
          maxLength={10}
          autoComplete="tel-national"
          placeholder=" "
          onInput={(e) => {
            const input = e.currentTarget;
            input.value = input.value.replace(/\D/g, "").slice(0, 10);
          }}
        />
        <label htmlFor={`${idPrefix}-phone`}>Mobile Number</label>
        <span className="form__prefix">+91</span>
      </div>
      {withEmail && (
        <div className={fieldClass("email")}>
          <input id={`${idPrefix}-email`} name="email" type="email" autoComplete="email" placeholder=" " />
          <label htmlFor={`${idPrefix}-email`}>Email (optional)</label>
        </div>
      )}
      {withVisitDate && (
        <div className="form__field form__field--visit">
          <input
            id={`${idPrefix}-date`}
            name="visit_date"
            type="date"
            min={isClient ? todayISO() : undefined}
            value={visitDate}
            onChange={(e) => setVisitDate(e.target.value)}
          />
          <label htmlFor={`${idPrefix}-date`}>Preferred visit date (optional)</label>
        </div>
      )}

      {bindSelection && <input type="hidden" name="variant" value={selection.variant} />}

      {withConfig && (
        <fieldset className="form__chips">
          <legend>I&rsquo;m interested in</legend>
          {CONFIG_OPTIONS.map((value) => (
            <label key={value}>
              <input
                type="radio"
                name="config"
                value={value}
                {...(bindSelection
                  ? { checked: selection.config === value, onChange: () => setConfig(value) }
                  : {})}
              />
              <span>{value}</span>
            </label>
          ))}
        </fieldset>
      )}

      {withToken && (
        <fieldset className="form__chips">
          <legend>Early advantage</legend>
          {TOKEN_OPTIONS.map((opt) => (
            <label key={opt.value}>
              <input
                type="radio"
                name="token"
                value={opt.value}
                {...(bindSelection
                  ? { checked: selection.token === opt.value, onChange: () => setToken(opt.value) }
                  : {})}
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </fieldset>
      )}

      <label className={errors.has("consent") ? "form__consent is-error" : "form__consent"}>
        <input type="checkbox" name="consent" required />
        <span>{consentText}</span>
      </label>

      <button type="submit" className="btn btn--red btn--block" data-hover disabled={status !== "idle"}>
        <span>{submitLabel}</span>
        <i>&rarr;</i>
      </button>
      <p className="form__assure">No spam. A relationship manager will call you back.</p>
      <p className="form__msg" role="status" aria-live="polite" ref={msgRef}>
        {message}
      </p>
    </form>
  );
}
