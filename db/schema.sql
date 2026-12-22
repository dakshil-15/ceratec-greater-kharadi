-- Lead storage for the Greater Kharadi landing page and admin panel.
-- Safe to run repeatedly: `npm run db:migrate`.

CREATE TABLE IF NOT EXISTS leads (
  id           BIGSERIAL PRIMARY KEY,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT now(),

  name         TEXT NOT NULL,
  phone        TEXT NOT NULL,
  email        TEXT,
  config       TEXT,
  variant      TEXT,
  token        TEXT,
  intent       TEXT,
  visit_date   TEXT,
  consent      BOOLEAN NOT NULL DEFAULT false,
  source       TEXT,
  page         TEXT,

  utm_source   TEXT,
  utm_medium   TEXT,
  utm_campaign TEXT,
  utm_term     TEXT,
  utm_content  TEXT,
  gclid        TEXT,
  fbclid       TEXT,
  extra        JSONB NOT NULL DEFAULT '{}'::jsonb,

  status       TEXT NOT NULL DEFAULT 'new'
               CHECK (status IN ('new', 'contacted', 'site_visit', 'closed')),
  notes        TEXT NOT NULL DEFAULT '',
  forwarded    BOOLEAN NOT NULL DEFAULT false
);

CREATE INDEX IF NOT EXISTS leads_created_at_idx ON leads (created_at DESC);
CREATE INDEX IF NOT EXISTS leads_status_idx ON leads (status);
CREATE INDEX IF NOT EXISTS leads_phone_idx ON leads (phone);
