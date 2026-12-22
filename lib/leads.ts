export const LEAD_STATUSES = ["new", "contacted", "site_visit", "closed"] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

export const STATUS_LABELS: Record<LeadStatus, string> = {
  new: "New",
  contacted: "Contacted",
  site_visit: "Site visit",
  closed: "Closed",
};

export const isLeadStatus = (value: unknown): value is LeadStatus =>
  typeof value === "string" && (LEAD_STATUSES as readonly string[]).includes(value);

export type Lead = {
  id: string;
  created_at: Date;
  updated_at: Date;
  name: string;
  phone: string;
  email: string | null;
  config: string | null;
  variant: string | null;
  token: string | null;
  intent: string | null;
  visit_date: string | null;
  consent: boolean;
  source: string | null;
  page: string | null;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  utm_term: string | null;
  utm_content: string | null;
  gclid: string | null;
  fbclid: string | null;
  extra: Record<string, string>;
  status: LeadStatus;
  notes: string;
  forwarded: boolean;
};

export type LeadFilters = {
  q?: string;
  status?: LeadStatus;
  source?: string;
  config?: string;
  from?: string;
  to?: string;
};

export const PAGE_SIZE = 25;

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

type SearchParams = Record<string, string | string[] | undefined>;

const one = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value)?.trim() || undefined;

/** Parses the leads list query string into validated filters and a page number. */
export function parseLeadQuery(params: SearchParams): { filters: LeadFilters; page: number } {
  const status = one(params.status);
  const from = one(params.from);
  const to = one(params.to);
  const page = Number.parseInt(one(params.page) ?? "1", 10);
  return {
    filters: {
      q: one(params.q)?.slice(0, 100),
      status: isLeadStatus(status) ? status : undefined,
      source: one(params.source)?.slice(0, 200),
      config: one(params.config)?.slice(0, 50),
      from: from && DATE_RE.test(from) ? from : undefined,
      to: to && DATE_RE.test(to) ? to : undefined,
    },
    page: Number.isFinite(page) && page > 0 ? page : 1,
  };
}

/** Serialises filters back into a query string, dropping empty values. */
export function leadQueryString(filters: LeadFilters, extra: Record<string, string | number> = {}) {
  const qs = new URLSearchParams();
  for (const [key, value] of Object.entries({ ...filters, ...extra })) {
    if (value !== undefined && value !== "") qs.set(key, String(value));
  }
  const str = qs.toString();
  return str ? `?${str}` : "";
}

export const TIME_ZONE = "Asia/Kolkata";

const dateTimeFormat = new Intl.DateTimeFormat("en-IN", {
  timeZone: TIME_ZONE,
  day: "2-digit",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

export const formatDateTime = (date: Date) => dateTimeFormat.format(date);
