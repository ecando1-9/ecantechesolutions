-- Create contacts table for storing "Get in Touch" messages
CREATE TABLE public.contacts (
  id bigint GENERATED ALWAYS AS IDENTITY NOT NULL,
  created_at timestamp with time zone DEFAULT now(),
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  CONSTRAINT contacts_pkey PRIMARY KEY (id)
);
