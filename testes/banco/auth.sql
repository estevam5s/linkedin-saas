create role anon nologin; create role authenticated nologin; create role authenticator login password 'local' noinherit; grant anon, authenticated to authenticator;
create schema auth; create table auth.users (id uuid primary key default gen_random_uuid(), email text unique, last_sign_in_at timestamptz default now());
create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claims', true)::json->>'sub','')::uuid $$;
grant usage on schema auth, public to anon, authenticated; grant execute on function auth.uid() to anon, authenticated;
alter default privileges in schema public grant all on tables to anon, authenticated;
insert into auth.users values ('00000000-0000-4000-8000-000000000001','ana@exemplo.com'),('00000000-0000-4000-8000-000000000002','bia@exemplo.com');
