-- TETRON: tabla de récords online. Pégalo en Supabase → SQL Editor → Run.
create table if not exists public.scores (
  id bigint generated always as identity primary key,
  mode text not null check (mode in ('arcade','classic','galactron','palatron','burbutron')),
  name text not null check (char_length(name) between 1 and 16),
  score integer not null check (score between 1 and 10000000),
  level integer not null check (level between 1 and 200),
  extra integer not null default 0 check (extra between 0 and 100000),
  start_level integer not null default 1 check (start_level between 1 and 200),
  created_at timestamptz not null default now()
);
create index if not exists scores_mode_score on public.scores (mode, score desc);
alter table public.scores enable row level security;
drop policy if exists "leer records" on public.scores;
create policy "leer records" on public.scores for select to anon using (true);
drop policy if exists "guardar records" on public.scores;
create policy "guardar records" on public.scores for insert to anon with check (true);
grant select, insert on public.scores to anon;

-- Si ya habías creado la tabla antes de GALACTRON, ejecuta también esto:
alter table public.scores drop constraint if exists scores_mode_check;
alter table public.scores add constraint scores_mode_check check (mode in ('arcade','classic','galactron','palatron','burbutron'));
