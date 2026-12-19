-- One row per sign-up. A seat counts only once Stripe confirms payment (status 'paid').
CREATE TABLE registrations (
  id TEXT PRIMARY KEY,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  status TEXT NOT NULL CHECK (status IN ('pending', 'paid', 'waitlist')),
  name TEXT,
  email TEXT,
  phone TEXT,
  seating TEXT,
  laptop TEXT,
  ladder TEXT,
  -- Optional answers from the "help shape the course" form, as JSON.
  details TEXT,
  paid_cents INTEGER,
  stripe_session TEXT,
  paid_at TEXT
);

CREATE INDEX registrations_status ON registrations (status);
