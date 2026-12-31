-- LinkedinPro: tabelas no Supabase da VPS. Pode rodar de novo sem perder dados.
-- Cada linha é de uma pessoa (user_id) e a RLS só mostra a ela.
create table if not exists public.lk_perfis (user_id uuid primary key default auth.uid() references auth.users on delete cascade, nome text not null check (length(nome) between 1 and 120),
  objetivo text check (length(objetivo) <= 160), palavras text[] not null default '{}' check (cardinality(palavras) <= 40), titulo text check (length(titulo) <= 400), sobre text check (length(sobre) <= 5000), local text check (length(local) <= 160), setor text check (length(setor) <= 160), endereco text check (length(endereco) <= 200),
  competencias text[] not null default '{}' check (cardinality(competencias) <= 200), idiomas text[] not null default '{}' check (cardinality(idiomas) <= 30), formacao text check (length(formacao) <= 3000),
  tem_foto boolean not null default false, tem_capa boolean not null default false, url_propria boolean not null default false, recomendacoes int not null default 0 check (recomendacoes >= 0),
  meta_posts int not null default 1 check (meta_posts between 0 and 50), meta_conversas int not null default 5 check (meta_conversas between 0 and 200), criado_em timestamptz not null default now());
create table if not exists public.lk_admins (user_id uuid primary key references auth.users on delete cascade, criado_em timestamptz not null default now());
create table if not exists public.lk_experiencias (id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references auth.users on delete cascade, cargo text not null check (length(cargo) between 1 and 160), empresa text not null check (length(empresa) between 1 and 160), inicio date, fim date, descricao text check (length(descricao) <= 5000), criado_em timestamptz not null default now(), check (fim is null or inicio is null or fim >= inicio));
create table if not exists public.lk_versoes (id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references auth.users on delete cascade, campo text not null check (campo in ('titulo','sobre')), texto text not null check (length(texto) between 1 and 5000), nota text check (length(nota) <= 300), em_uso_desde date, criado_em timestamptz not null default now());
create table if not exists public.lk_vagas (id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references auth.users on delete cascade, cargo text not null check (length(cargo) between 1 and 160), empresa text not null check (length(empresa) between 1 and 160), link text check (link ~ '^https?://' and length(link) <= 600), descricao text check (length(descricao) <= 20000), situacao text not null default 'salva' check (situacao in ('salva','enviada','conversa','proposta','encerrada')), enviada_em date, proximo text check (length(proximo) <= 300), proximo_em date, ignorar text[] not null default '{}' check (cardinality(ignorar) <= 200), obs text check (length(obs) <= 3000), criado_em timestamptz not null default now());
create table if not exists public.lk_contatos (id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references auth.users on delete cascade, nome text not null check (length(nome) between 1 and 160), empresa text check (length(empresa) <= 160), cargo text check (length(cargo) <= 200), link text check (link ~ '^https?://' and length(link) <= 600), email text check (length(email) <= 200), tipo text not null default 'rede' check (tipo in ('rede','recrutador','cliente','colega','referencia')), conectado_em date, retomar_em date, vaga_id uuid references public.lk_vagas on delete set null, obs text check (length(obs) <= 3000), chave text check (length(chave) <= 700), criado_em timestamptz not null default now(), unique (user_id, chave));
create table if not exists public.lk_conversas (id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references auth.users on delete cascade, contato_id uuid not null references public.lk_contatos on delete cascade, data date not null default current_date, texto text not null check (length(texto) between 1 and 3000), minha boolean not null default true, criado_em timestamptz not null default now());
create table if not exists public.lk_posts (id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references auth.users on delete cascade, titulo text not null check (length(titulo) between 1 and 160), texto text check (length(texto) <= 6000), tema text check (length(tema) <= 60), situacao text not null default 'ideia' check (situacao in ('ideia','rascunho','marcado','publicado')), data date, link text check (link ~ '^https?://' and length(link) <= 600), impressoes int check (impressoes >= 0), reacoes int check (reacoes >= 0), comentarios int check (comentarios >= 0), criado_em timestamptz not null default now(), check (situacao not in ('marcado','publicado') or data is not null));
create table if not exists public.lk_medicoes (id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references auth.users on delete cascade, data date not null, visualizacoes int check (visualizacoes >= 0), buscas int check (buscas >= 0), seguidores int check (seguidores >= 0), marca numeric(4,2) check (marca between 0 and 25), pessoas numeric(4,2) check (pessoas between 0 and 25), ideias numeric(4,2) check (ideias between 0 and 25), relacoes numeric(4,2) check (relacoes between 0 and 25), criado_em timestamptz not null default now(), unique (user_id, data));
create table if not exists public.lk_modelos (id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references auth.users on delete cascade, nome text not null check (length(nome) between 1 and 100), texto text not null check (length(texto) between 1 and 2000), criado_em timestamptz not null default now());
create table if not exists public.lk_ia_uso (user_id uuid not null references auth.users on delete cascade, dia date not null, vezes int not null default 0, primary key (user_id, dia));
create table if not exists public.lk_mensagens (id uuid primary key default gen_random_uuid(), nome text not null, email text not null, texto text not null, ip text, lida boolean not null default false, criado_em timestamptz not null default now());
create index if not exists lk_conv_dono on public.lk_conversas (user_id, data);
create index if not exists lk_conv_contato on public.lk_conversas (contato_id);
create index if not exists lk_posts_dono on public.lk_posts (user_id, data);

do $$ declare t text; extra text; c record; begin
  foreach t in array array['lk_perfis','lk_experiencias','lk_versoes','lk_vagas','lk_contatos','lk_conversas','lk_posts','lk_medicoes','lk_modelos'] loop
    -- quem grava também precisa ser dono da conta, do cartão, da categoria e do resto que está citando
    extra := '';
    for c in select a.attname as col, f.relname as alvo from pg_constraint k join pg_attribute a on a.attrelid = k.conrelid and a.attnum = k.conkey[1] join pg_class f on f.oid = k.confrelid join pg_namespace n on n.oid = f.relnamespace
      where k.contype = 'f' and k.conrelid = format('public.%I', t)::regclass and n.nspname = 'public' order by a.attname loop
      extra := extra || format(' and (%I is null or exists (select 1 from public.%I x where x.id = %I.%I and x.user_id = (select auth.uid())))', c.col, c.alvo, t, c.col);
    end loop;
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists dono on public.%I', t);
    execute format('create policy dono on public.%I for all to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid())%s)', t, extra);
    execute format('revoke all on public.%I from anon, authenticated', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
  end loop;
  foreach t in array array['lk_admins','lk_mensagens','lk_ia_uso'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
  end loop;
end $$;

-- Primeiro acesso: cria o perfil e três modelos de mensagem. Chamar de novo só troca o nome.
create or replace function public.lk_comecar(p_nome text) returns void language plpgsql set search_path = '' as $$
begin
  if exists (select 1 from public.lk_perfis where user_id = auth.uid()) then update public.lk_perfis set nome = trim(p_nome) where user_id = auth.uid(); return; end if;
  insert into public.lk_perfis (user_id, nome) values (auth.uid(), trim(p_nome));
  insert into public.lk_modelos (nome, texto) values
    ('Convite depois de um evento', 'Oi, {nome}. Gostei da sua fala sobre o tema de hoje e queria acompanhar o que você publica. Podemos nos conectar?'),
    ('Pergunta sobre uma vaga', 'Oi, {nome}. Vi a vaga de {cargo} na {empresa} e me candidatei. Você sabe dizer com quem posso falar sobre o dia a dia da função?'),
    ('Retomar contato', 'Oi, {nome}. Faz tempo que não conversamos. Vi que você está na {empresa}, como tem sido?');
end $$;

-- Apaga tudo que a pessoa guardou no LinkedinPro. A conta de acesso continua.
create or replace function public.lk_apagar_tudo() returns void language plpgsql set search_path = '' as $$
declare t text; begin
  if auth.uid() is null then raise exception 'sem sessão' using errcode = '42501'; end if;
  foreach t in array array['lk_curriculos','lk_conversas','lk_contatos','lk_vagas','lk_experiencias','lk_versoes','lk_posts','lk_medicoes','lk_modelos','lk_perfis'] loop execute format('delete from public.%I where user_id = $1', t) using auth.uid(); end loop;
end $$;

-- Limite de pedidos à IA: 40 por conta e 600 no total, por dia. Devolve quantos ainda restam, ou -1 se acabou.
create or replace function public.lk_ia_gastar() returns int language plpgsql security definer set search_path = '' as $$
declare d date := (now() at time zone 'America/Sao_Paulo')::date; v int; begin
  if auth.uid() is null or not exists (select 1 from public.lk_perfis where user_id = auth.uid()) then raise exception 'sem conta' using errcode = '42501'; end if;
  perform pg_advisory_xact_lock(hashtext('lk_ia'));
  if (select coalesce(sum(vezes), 0) from public.lk_ia_uso where dia = d) >= 600 then return -1; end if;
  insert into public.lk_ia_uso as u (user_id, dia, vezes) values (auth.uid(), d, 1) on conflict (user_id, dia) do update set vezes = u.vezes + 1 where u.vezes < 40 returning vezes into v;
  return case when v is null then -1 else 40 - v end;
end $$;

create or replace function public.lk_ip() returns text language sql stable set search_path = '' as $$ select left(trim(split_part(coalesce(nullif(current_setting('request.headers', true), '')::json->>'x-forwarded-for', ''), ',', 1)), 64) $$;
-- Site: mensagem de contato, com limite por endereço e por dia.
create or replace function public.lk_contato(p_nome text, p_email text, p_texto text) returns text language plpgsql security definer set search_path = '' as $$
begin
  if length(trim(coalesce(p_nome,''))) not between 2 and 120 or coalesce(p_email,'') !~ '^[^@\s]{1,64}@[^@\s]+\.[^@\s]{2,}$' or length(p_email) > 200 or length(trim(coalesce(p_texto,''))) not between 5 and 4000 then return 'Confira o nome, o e-mail e a mensagem.'; end if;
  perform pg_advisory_xact_lock(hashtext('lk_contato'));
  if (select count(*) from public.lk_mensagens where criado_em > now() - interval '1 hour' and ip is not distinct from public.lk_ip()) >= 5 or (select count(*) from public.lk_mensagens where criado_em > now() - interval '1 day') >= 200 then return 'Muitas mensagens seguidas. Tente mais tarde.'; end if;
  insert into public.lk_mensagens (nome, email, texto, ip) values (trim(p_nome), trim(p_email), trim(p_texto), public.lk_ip()); return 'ok';
end $$;

-- Administração: quem usa e quem escreveu. O conteúdo de cada conta não sai daqui.
create or replace function public.lk_sou_admin() returns boolean language sql stable security definer set search_path = '' as $$ select exists (select 1 from public.lk_admins where user_id = auth.uid()) $$;
create or replace function public.lk_admin_contas() returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.lk_sou_admin() then raise exception 'acesso negado' using errcode = '42501'; end if;
  return (select coalesce(jsonb_agg(x order by x.criada desc), '[]') from (select u.id, u.email, p.nome, p.criado_em as criada, u.last_sign_in_at as ultimo, exists (select 1 from public.lk_admins a where a.user_id = u.id) as admin,
    (select coalesce(sum(i.vezes), 0) from public.lk_ia_uso i where i.user_id = u.id and i.dia > current_date - 30) as ia,
    (select count(*) from public.lk_vagas v where v.user_id = u.id) + (select count(*) from public.lk_posts v where v.user_id = u.id) + (select count(*) from public.lk_contatos v where v.user_id = u.id) as registros
    from auth.users u join public.lk_perfis p on p.user_id = u.id) x);
end $$;
create or replace function public.lk_admin_papel(p_user uuid, p_admin boolean) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.lk_sou_admin() then raise exception 'acesso negado' using errcode = '42501'; end if;
  if p_user = auth.uid() then raise exception 'não se aplica à própria conta' using errcode = '23514'; end if;
  if p_admin then insert into public.lk_admins (user_id) values (p_user) on conflict do nothing; else delete from public.lk_admins where user_id = p_user; end if;
end $$;
create or replace function public.lk_admin_mensagens(p_lida uuid default null, p_apagar uuid default null) returns jsonb language plpgsql security definer set search_path = '' as $$
begin
  if not public.lk_sou_admin() then raise exception 'acesso negado' using errcode = '42501'; end if;
  update public.lk_mensagens set lida = not lida where id = p_lida; delete from public.lk_mensagens where id = p_apagar;
  return (select coalesce(jsonb_agg(to_jsonb(m) - 'ip' order by m.criado_em desc), '[]') from (select * from public.lk_mensagens order by criado_em desc limit 300) m);
end $$;
do $$ declare f text; begin
  foreach f in array array['lk_comecar(text)','lk_apagar_tudo()','lk_ia_gastar()','lk_contato(text,text,text)','lk_sou_admin()','lk_admin_contas()','lk_admin_papel(uuid,boolean)','lk_admin_mensagens(uuid,uuid)','lk_ip()'] loop execute format('revoke all on function public.%s from public, anon, authenticated', f); end loop;
end $$;
grant execute on function public.lk_contato(text,text,text) to anon, authenticated;
grant execute on function public.lk_comecar(text), public.lk_apagar_tudo(), public.lk_ia_gastar(), public.lk_sou_admin(), public.lk_admin_contas(), public.lk_admin_papel(uuid,boolean), public.lk_admin_mensagens(uuid,uuid) to authenticated;
notify pgrst, 'reload schema';
