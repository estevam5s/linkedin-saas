-- Currículos: um registro por versão, com o conteúdo em blocos. Só o dono lê e escreve.
create table if not exists public.lk_curriculos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  nome text not null check (length(nome) between 1 and 160),
  modelo text not null default 'classico' check (length(modelo) <= 40),
  cor text not null default '#1c1c1c' check (cor ~ '^#[0-9a-fA-F]{6}$'),
  vaga_id uuid references public.lk_vagas(id) on delete set null,
  dados jsonb not null default '{}'::jsonb check (jsonb_typeof(dados) = 'object' and pg_column_size(dados) < 200000),
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);
create index if not exists lk_curriculos_user on public.lk_curriculos (user_id, atualizado_em desc);
alter table public.lk_curriculos enable row level security;
drop policy if exists dono on public.lk_curriculos;
create policy dono on public.lk_curriculos for all to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()) and (vaga_id is null or exists (select 1 from public.lk_vagas v where v.id = vaga_id and v.user_id = (select auth.uid()))));
revoke all on public.lk_curriculos from public, anon, authenticated;
grant select, insert, update, delete on public.lk_curriculos to authenticated;
create or replace function public.lk_apagar_tudo() returns void language plpgsql set search_path = '' as $$
declare t text; begin
  if auth.uid() is null then raise exception 'sem sessão' using errcode = '42501'; end if;
  foreach t in array array['lk_curriculos','lk_conversas','lk_contatos','lk_vagas','lk_experiencias','lk_versoes','lk_posts','lk_medicoes','lk_modelos','lk_perfis'] loop execute format('delete from public.%I where user_id = $1', t) using auth.uid(); end loop;
end $$;
notify pgrst, 'reload schema';
