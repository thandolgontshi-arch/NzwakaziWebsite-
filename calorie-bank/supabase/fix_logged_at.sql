-- Existing rows were stored without a timezone offset. In South Africa (SAST),
-- the old timestamp was interpreted as UTC, so displayed two hours late.
-- This adjusts existing rows created before the app timestamp fix.
update public.meals
set logged_at = logged_at - interval '2 hours'
where created_at < '2027-01-01T08:21:00Z';
