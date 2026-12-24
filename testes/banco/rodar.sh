#!/bin/bash
# Sobe um Postgres e um PostgREST locais, aplica o SQL duas vezes e tenta furar as permissões. Precisa só do Docker.
set -euo pipefail; cd "$(dirname "$0")"
limpa() { docker rm -f lk-pg lk-rest >/dev/null 2>&1 || true; docker network rm lk-net >/dev/null 2>&1 || true; }
limpa; trap limpa EXIT; docker network create lk-net >/dev/null
docker run -d --name lk-pg --network lk-net -m 300m -e POSTGRES_PASSWORD=local public.ecr.aws/docker/library/postgres:17-alpine >/dev/null
for _ in $(seq 60); do docker exec lk-pg psql -h 127.0.0.1 -U postgres -c 'select 1' >/dev/null 2>&1 && break; sleep 0.5; done
for f in auth.sql ../../banco/linkedinpro.sql ../../banco/linkedinpro.sql; do docker exec -i lk-pg psql -qU postgres -v ON_ERROR_STOP=1 < "$f" 2>&1 | { grep -v NOTICE || true; }; done
docker run -d --name lk-rest --network lk-net -m 200m -p 127.0.0.1:54343:3000 -e PGRST_DB_URI=postgres://authenticator:local@lk-pg/postgres -e PGRST_DB_SCHEMAS=public -e PGRST_DB_ANON_ROLE=anon -e PGRST_JWT_SECRET=segredo-local-de-teste-com-32-caracteres public.ecr.aws/supabase/postgrest:v14.1 >/dev/null
for _ in $(seq 40); do curl -sf -o /dev/null localhost:54343/ && break; sleep 0.5; done
node rls.mjs
