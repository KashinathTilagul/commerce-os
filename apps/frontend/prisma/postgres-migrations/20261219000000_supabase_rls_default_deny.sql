-- Commerce OS: default-deny tenant isolation for the Supabase Data API.
--
-- NOT auto-applied: prisma/postgres-migrations is outside the `prisma migrate
-- deploy` path. Review, then run once in the Supabase SQL editor (or psql) as
-- the database owner. Safe to re-run.
--
-- Why: the app reaches Postgres only through Prisma as the owner role, which
-- bypasses RLS. Tenant isolation is enforced in the API layer (organizationId
-- scoping). Supabase also exposes every public table through PostgREST to the
-- `anon` and `authenticated` roles, whose key is public. With RLS on and no
-- policies, those roles see nothing; Prisma keeps working unchanged.
-- Do NOT add FORCE ROW LEVEL SECURITY: that would also block the owner role.

DO $$
DECLARE r RECORD;
BEGIN
  FOR r IN SELECT tablename FROM pg_tables WHERE schemaname = 'public' LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', r.tablename);
  END LOOP;
END $$;

DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'anon') AND EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'authenticated') THEN
    REVOKE ALL ON ALL TABLES IN SCHEMA public FROM anon, authenticated;
    REVOKE ALL ON ALL SEQUENCES IN SCHEMA public FROM anon, authenticated;
    REVOKE ALL ON ALL FUNCTIONS IN SCHEMA public FROM anon, authenticated;
    ALTER DEFAULT PRIVILEGES IN SCHEMA public REVOKE ALL ON TABLES FROM anon, authenticated;
    ALTER DEFAULT PRIVILEGES IN SCHEMA public REVOKE ALL ON SEQUENCES FROM anon, authenticated;
    ALTER DEFAULT PRIVILEGES IN SCHEMA public REVOKE ALL ON FUNCTIONS FROM anon, authenticated;
  END IF;
END $$;

-- New tables created later by `prisma migrate deploy` get RLS automatically.
CREATE OR REPLACE FUNCTION public.commerce_os_enable_rls_on_create()
RETURNS event_trigger LANGUAGE plpgsql SET search_path = pg_catalog AS $$
DECLARE obj RECORD;
BEGIN
  FOR obj IN SELECT * FROM pg_event_trigger_ddl_commands() WHERE command_tag = 'CREATE TABLE' AND schema_name = 'public' LOOP
    EXECUTE format('ALTER TABLE %s ENABLE ROW LEVEL SECURITY', obj.object_identity);
  END LOOP;
END $$;
REVOKE ALL ON FUNCTION public.commerce_os_enable_rls_on_create() FROM PUBLIC;

DROP EVENT TRIGGER IF EXISTS commerce_os_enable_rls_on_create;
CREATE EVENT TRIGGER commerce_os_enable_rls_on_create ON ddl_command_end
  WHEN TAG IN ('CREATE TABLE') EXECUTE FUNCTION public.commerce_os_enable_rls_on_create();

-- Storage: the app keeps files on its own disk (STORAGE_DIR), not in Supabase
-- Storage. If any bucket exists in this project, make sure it is private:
--   SELECT id, public FROM storage.buckets;
--   UPDATE storage.buckets SET public = false WHERE public;
