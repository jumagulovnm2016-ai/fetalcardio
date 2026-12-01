-- ============================================================================
-- FetalCardio — прогресс курсантов на сервере.
-- Запустить ОДИН раз в существующем проекте (после setup.sql):
-- Supabase → SQL Editor → New query → вставить всё → Run.
--
-- Таблица progress: одна строка на аккаунт — изученные разделы, лучший результат теста,
-- интервальное повторение и краткая статистика тестов.
-- Правила (RLS): курсант с активным доступом читает и пишет только свою строку;
-- преподаватель читает всех. Удалять нельзя никому, кроме каскада при удалении аккаунта.
-- Пока скрипт не запущен, приложение работает как раньше (прогресс только в браузере).
-- ============================================================================

create table if not exists public.progress (
  user_id     uuid primary key references public.profiles(id) on delete cascade,
  studied     jsonb not null default '[]'::jsonb check (jsonb_typeof(studied) = 'array'),
  quiz_best   jsonb check (quiz_best is null or jsonb_typeof(quiz_best) = 'object'),
  srs         jsonb not null default '{}'::jsonb check (jsonb_typeof(srs) = 'object'),
  stats       jsonb not null default '{}'::jsonb check (jsonb_typeof(stats) = 'object'),
  updated_at  timestamptz not null default now(),
  constraint progress_size check (pg_column_size(studied) + pg_column_size(srs) + pg_column_size(stats) < 300000)
);

create or replace function public.progress_touch() returns trigger
language plpgsql set search_path = public as $$
begin
  new.updated_at := now();
  new.user_id := auth.uid();          -- писать можно только себе
  return new;
end;
$$;

drop trigger if exists progress_touch on public.progress;
create trigger progress_touch before insert or update on public.progress
  for each row execute function public.progress_touch();

alter table public.progress enable row level security;
revoke all on public.progress from anon;
grant select, insert, update on public.progress to authenticated;
revoke delete on public.progress from authenticated;

drop policy if exists progress_select on public.progress;
create policy progress_select on public.progress for select to authenticated
  using (user_id = auth.uid() or is_teacher());

drop policy if exists progress_insert on public.progress;
create policy progress_insert on public.progress for insert to authenticated
  with check (user_id = auth.uid() and is_active());

drop policy if exists progress_update on public.progress;
create policy progress_update on public.progress for update to authenticated
  using (user_id = auth.uid() and is_active()) with check (user_id = auth.uid());
