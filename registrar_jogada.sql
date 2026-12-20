-- Contador de jogadas (para o "Mais jogados" da lateral). Rode uma vez no SQL Editor do Supabase.
create table if not exists public.jogadas (
  slug text primary key check (slug ~ '^[a-z0-9-]{1,40}$'),
  total bigint not null default 0
);
alter table public.jogadas enable row level security;
drop policy if exists "jogadas_leitura" on public.jogadas;
create policy "jogadas_leitura" on public.jogadas for select using (true);
create or replace function public.registrar_jogada(p_slug text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if p_slug !~ '^[a-z0-9-]{1,40}$' then return; end if;
  insert into public.jogadas(slug,total) values (p_slug,1)
  on conflict (slug) do update set total = public.jogadas.total + 1;
end $$;
grant select on public.jogadas to anon, authenticated;
grant execute on function public.registrar_jogada(text) to anon, authenticated;
