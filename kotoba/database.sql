create table public.accounts (
  nome text primary key,
  user_id uuid not null unique references auth.users(id) on delete cascade,
  chiave_hash text not null
);
create table public.risultati (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  set_nome text not null check (char_length(set_nome) <= 40),
  percentuale int not null check (percentuale between 0 and 100)
);
alter table public.accounts enable row level security;
alter table public.risultati enable row level security;

revoke all on public.accounts, public.risultati from anon, authenticated;
grant select, insert on public.risultati to authenticated;
grant all on public.accounts, public.risultati to service_role;

create policy "leggo i miei risultati" on public.risultati
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "salvo i miei risultati" on public.risultati
  for insert to authenticated with check ((select auth.uid()) = user_id);
