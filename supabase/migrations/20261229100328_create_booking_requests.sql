/*
# Create booking_requests table

1. Purpose
- Stores online booking requests submitted from the «АвтоПрофи» landing page form.

2. New Tables
- `booking_requests`
  - `id` (uuid, primary key, generated)
  - `name` (text, customer name, 2-100 chars, not null)
  - `phone` (text, contact phone, not null)
  - `service` (text, selected service, one of the price-list services, not null)
  - `car_brand` (text, car brand, up to 50 chars, not null)
  - `preferred_date` (text, optional preferred date, up to 20 chars, nullable)
  - `comment` (text, optional comment, up to 1000 chars, nullable)
  - `status` (text, workflow status, default 'new')
  - `created_at` (timestamptz, default now())

3. Security
- Enable RLS on `booking_requests`.
- No SELECT/UPDATE/DELETE for anon or authenticated — visitors can only submit.
- Single INSERT policy for anon + authenticated with server-side validation
  (name length, phone format, service whitelist, field lengths).
- Grants: REVOKE all, then INSERT on the six user-supplied columns only.
  Visitors cannot set `id`, `status` or `created_at`.
- `service_role` gets full access for back-office use.

4. Notes
- Single-tenant, no sign-in screen; policies scoped TO anon, authenticated.
- Idempotent: IF NOT EXISTS / DROP POLICY IF EXISTS.
*/

CREATE TABLE IF NOT EXISTS booking_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  service text NOT NULL,
  car_brand text NOT NULL,
  preferred_date text,
  comment text,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE booking_requests ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON booking_requests FROM anon, authenticated;

GRANT INSERT (name, phone, service, car_brand, preferred_date, comment)
  ON booking_requests TO anon, authenticated;

GRANT SELECT, UPDATE ON booking_requests TO service_role;

DROP POLICY IF EXISTS "Anyone can submit a booking request" ON booking_requests;

CREATE POLICY "Anyone can submit a booking request"
ON booking_requests FOR INSERT
TO anon, authenticated
WITH CHECK (
  char_length(name) BETWEEN 2 AND 100
  AND phone ~ '^[0-9+()\- ]{6,20}$'
  AND service IN (
    'Диагностика ходовой',
    'Замена масла',
    'Шиномонтаж',
    'Развал-схождение',
    'Ремонт тормозов'
  )
  AND char_length(car_brand) BETWEEN 2 AND 50
  AND (preferred_date IS NULL OR char_length(preferred_date) <= 20)
  AND (comment IS NULL OR char_length(comment) <= 1000)
);
