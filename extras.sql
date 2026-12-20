-- JogosFlip: ranking semanal + avatares. Rode uma vez no SQL Editor do Supabase.
alter table public.profiles add column if not exists avatar text;

create table if not exists public.scores_semana (
  user_id uuid not null references public.profiles(id) on delete cascade, game text not null, semana date not null,
  best integer not null, updated_at timestamptz not null default now(),
  primary key (user_id, game, semana)
);
alter table public.scores_semana enable row level security;

create or replace function public.semana_atual() returns date language sql stable as
$$ select date_trunc('week', now() at time zone 'America/Bahia')::date $$;

create or replace function public.submit_score_semana(p_game text, p_score integer)
returns void language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null or p_score is null or p_score <= 0 then return; end if;
  if p_game !~ '^[a-z0-9-]{1,40}$' then return; end if;
  insert into public.scores_semana(user_id, game, semana, best)
  values (auth.uid(), p_game, public.semana_atual(), p_score)
  on conflict (user_id, game, semana) do update
    set best = greatest(public.scores_semana.best, excluded.best),
        updated_at = case when excluded.best > public.scores_semana.best then now() else public.scores_semana.updated_at end;
end $$;

create or replace function public.top_scores_semana(p_game text, p_limit integer default 20)
returns table(nick text, best integer, rank bigint) language sql stable security definer set search_path = public as $$
  select p.nick, s.best, rank() over (order by s.best desc)
  from public.scores_semana s join public.profiles p on p.id = s.user_id
  where s.game = p_game and s.semana = public.semana_atual()
  order by s.best desc, s.updated_at asc limit least(p_limit, 50)
$$;

create or replace function public.my_rank_semana(p_game text)
returns table(rank bigint, best integer) language sql stable security definer set search_path = public as $$
  with r as (select user_id, best, rank() over (order by best desc) as rk
             from public.scores_semana where game = p_game and semana = public.semana_atual())
  select rk, best from r where user_id = auth.uid()
$$;

create or replace function public.top_vitorias_semana(p_game text, p_limit integer default 20)
returns table(nick text, best integer, rank bigint) language sql stable security definer set search_path = public as $$
  with c as (select vencedor as uid, count(*)::int as n, max(criada) as ult from public.partidas
             where jogo = p_game and vencedor is not null and perdedor is not null
               and criada >= public.semana_atual()::timestamp at time zone 'America/Bahia' group by vencedor)
  select p.nick, c.n, rank() over (order by c.n desc) from c join public.profiles p on p.id = c.uid
  order by c.n desc, c.ult asc limit least(p_limit, 50)
$$;

create or replace function public.my_wins_semana(p_game text)
returns table(rank bigint, best integer) language sql stable security definer set search_path = public as $$
  with c as (select vencedor as uid, count(*)::int as n from public.partidas
             where jogo = p_game and vencedor is not null and perdedor is not null
               and criada >= public.semana_atual()::timestamp at time zone 'America/Bahia' group by vencedor),
  r as (select uid, n, rank() over (order by n desc) as rk from c)
  select rk, n from r where uid = auth.uid()
$$;

create or replace function public.set_avatar(p_av text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then return; end if;
  if p_av is not null and p_av not in ('🐱','🐶','🦊','🐼','🐸','🦁','🐵','🐰','🐯','🦄','🐧','🐙','🐢','🦖','🐝','🦉','🚀','⭐','⚽','🎮','👻','🤖','🍕','🌈') then return; end if;
  update public.profiles set avatar = p_av where id = auth.uid();
end $$;

create or replace function public.avatares(p_nicks text[])
returns table(nick text, avatar text) language sql stable security definer set search_path = public as $$
  select nick, avatar from public.profiles where nick = any(p_nicks) and avatar is not null and cardinality(p_nicks) <= 60
$$;

create or replace function public.limpa_partidas() returns trigger language plpgsql security definer set search_path = public as $$
begin
  update public.partidas set vencedor = null where vencedor = old.id;
  update public.partidas set perdedor = null where perdedor = old.id;
  return old;
end $$;
drop trigger if exists trg_limpa_partidas on public.profiles;
create trigger trg_limpa_partidas before delete on public.profiles for each row execute function public.limpa_partidas();

grant execute on function public.semana_atual() to anon, authenticated;
grant execute on function public.submit_score_semana(text,integer) to authenticated;
grant execute on function public.top_scores_semana(text,integer) to anon, authenticated;
grant execute on function public.my_rank_semana(text) to anon, authenticated;
grant execute on function public.top_vitorias_semana(text,integer) to anon, authenticated;
grant execute on function public.my_wins_semana(text) to anon, authenticated;
grant execute on function public.set_avatar(text) to authenticated;
grant execute on function public.avatares(text[]) to anon, authenticated;
