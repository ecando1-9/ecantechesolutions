-- Run this SQL in your Supabase Dashboard -> SQL Editor to enable sorting.

ALTER TABLE public.products ADD COLUMN IF NOT EXISTS display_order bigint DEFAULT 0;
ALTER TABLE public.services ADD COLUMN IF NOT EXISTS display_order bigint DEFAULT 0;
ALTER TABLE public.jobs ADD COLUMN IF NOT EXISTS display_order bigint DEFAULT 0;
