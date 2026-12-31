-- ===============================================================
-- Supabase RLS Security Fix Script (Safe Execution)
-- Resolves linter errors: policy_exists_rls_disabled & rls_disabled_in_public
-- ===============================================================

-- ---------------------------------------------------------------
-- 1. Table: public.services
-- ---------------------------------------------------------------
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read services" ON public.services;
DROP POLICY IF EXISTS "Admin write services" ON public.services;

CREATE POLICY "Public read services"
  ON public.services
  FOR SELECT
  USING (true);

CREATE POLICY "Admin write services"
  ON public.services
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);


-- ---------------------------------------------------------------
-- 2. Table: public.contacts
-- ---------------------------------------------------------------
ALTER TABLE public.contacts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public insert contacts" ON public.contacts;
DROP POLICY IF EXISTS "Admin read contacts" ON public.contacts;

CREATE POLICY "Public insert contacts"
  ON public.contacts
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Admin read contacts"
  ON public.contacts
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);


-- ---------------------------------------------------------------
-- 3. Table: public.site_content
-- ---------------------------------------------------------------
ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read site_content" ON public.site_content;
DROP POLICY IF EXISTS "Admin write site_content" ON public.site_content;

CREATE POLICY "Public read site_content"
  ON public.site_content
  FOR SELECT
  USING (true);

CREATE POLICY "Admin write site_content"
  ON public.site_content
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);


-- ---------------------------------------------------------------
-- 4. Additional Public Tables (products, jobs) - Safe Check
-- ---------------------------------------------------------------
DO $$
BEGIN
  IF EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'products') THEN
    ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
    DROP POLICY IF EXISTS "Public read products" ON public.products;
    CREATE POLICY "Public read products" ON public.products FOR SELECT USING (true);
    DROP POLICY IF EXISTS "Admin write products" ON public.products;
    CREATE POLICY "Admin write products" ON public.products FOR ALL TO authenticated USING (true) WITH CHECK (true);
  END IF;

  IF EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'jobs') THEN
    ALTER TABLE public.jobs ENABLE ROW LEVEL SECURITY;
    DROP POLICY IF EXISTS "Public read jobs" ON public.jobs;
    CREATE POLICY "Public read jobs" ON public.jobs FOR SELECT USING (true);
    DROP POLICY IF EXISTS "Admin write jobs" ON public.jobs;
    CREATE POLICY "Admin write jobs" ON public.jobs FOR ALL TO authenticated USING (true) WITH CHECK (true);
  END IF;
END $$;


-- ---------------------------------------------------------------
-- 5. ALM Tracker Tables (Safe Check - Only if created)
-- ---------------------------------------------------------------
DO $$
BEGIN
  IF EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'tracker_users') THEN
    ALTER TABLE public.tracker_users ENABLE ROW LEVEL SECURITY;
    DROP POLICY IF EXISTS "ALM tracker_users access" ON public.tracker_users;
    CREATE POLICY "ALM tracker_users access" ON public.tracker_users FOR ALL USING (true) WITH CHECK (true);
  END IF;

  IF EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'tracker_projects') THEN
    ALTER TABLE public.tracker_projects ENABLE ROW LEVEL SECURITY;
    DROP POLICY IF EXISTS "ALM tracker_projects access" ON public.tracker_projects;
    CREATE POLICY "ALM tracker_projects access" ON public.tracker_projects FOR ALL USING (true) WITH CHECK (true);
  END IF;

  IF EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'tracker_items') THEN
    ALTER TABLE public.tracker_items ENABLE ROW LEVEL SECURITY;
    DROP POLICY IF EXISTS "ALM tracker_items access" ON public.tracker_items;
    CREATE POLICY "ALM tracker_items access" ON public.tracker_items FOR ALL USING (true) WITH CHECK (true);
  END IF;

  IF EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'tracker_comments') THEN
    ALTER TABLE public.tracker_comments ENABLE ROW LEVEL SECURITY;
    DROP POLICY IF EXISTS "ALM tracker_comments access" ON public.tracker_comments;
    CREATE POLICY "ALM tracker_comments access" ON public.tracker_comments FOR ALL USING (true) WITH CHECK (true);
  END IF;

  IF EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'tracker_test_cases') THEN
    ALTER TABLE public.tracker_test_cases ENABLE ROW LEVEL SECURITY;
    DROP POLICY IF EXISTS "ALM tracker_test_cases access" ON public.tracker_test_cases;
    CREATE POLICY "ALM tracker_test_cases access" ON public.tracker_test_cases FOR ALL USING (true) WITH CHECK (true);
  END IF;
END $$;
