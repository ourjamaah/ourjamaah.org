CREATE TABLE guest_passes (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  remaining INTEGER NOT NULL CHECK (remaining >= 0),
  checked_at INTEGER NOT NULL DEFAULT (unixepoch())
);
