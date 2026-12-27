-- Run once in the project's SQL editor / migration tool. No service-role key in the browser.
create table public.study_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  revision bigint not null default 1 check (revision >= 1),
  state jsonb not null check (jsonb_typeof(state) = 'object'),
  updated_at timestamptz not null default now()
);
alter table public.study_progress enable row level security;
revoke all on public.study_progress from anon, authenticated;
grant select, insert, update on public.study_progress to authenticated;
create policy "Read own study progress" on public.study_progress for select to authenticated using ((select auth.uid()) = user_id);
create policy "Insert own study progress" on public.study_progress for insert to authenticated with check ((select auth.uid()) = user_id and revision = 1);
create policy "Update own study progress" on public.study_progress for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create function public.study_progress_revision() returns trigger language plpgsql set search_path = '' as $$
begin
  if new.user_id <> old.user_id or new.revision <> old.revision + 1 then
    raise exception 'Invalid revision';
  end if;
  new.updated_at := now();
  return new;
end;
$$;
create trigger study_progress_revision before update on public.study_progress
for each row execute function public.study_progress_revision();
