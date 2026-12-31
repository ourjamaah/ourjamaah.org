-- When we sent the one reminder about the questions, so nobody gets it twice.
ALTER TABLE registrations ADD COLUMN reminded_at TEXT;
