CREATE TABLE public.travel_enquiries (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 created_at timestamptz NOT NULL DEFAULT now(),
 kind text NOT NULL CHECK (kind IN ('contact','trip')),
 name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 100),
 email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 255),
 phone text NOT NULL DEFAULT '' CHECK (char_length(phone) <= 30),
 destination text NOT NULL CHECK (char_length(destination) BETWEEN 1 AND 100),
 message text NOT NULL DEFAULT '' CHECK (char_length(message) <= 2000),
 departure_date date,
 return_date date,
 travellers integer CHECK (travellers BETWEEN 1 AND 30),
 budget integer CHECK (budget BETWEEN 1000 AND 10000000),
 CHECK (return_date IS NULL OR departure_date IS NULL OR return_date >= departure_date)
);
GRANT ALL ON public.travel_enquiries TO service_role;
ALTER TABLE public.travel_enquiries ENABLE ROW LEVEL SECURITY;