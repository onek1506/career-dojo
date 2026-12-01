-- ============================================================
-- In-app feedback (lesson end). Write-only from the client: anyone may insert
-- a short row, nobody can read rows through the API. Read them in the
-- Supabase dashboard (table editor / SQL), which uses the service role.
-- Constraints cap size so the table cannot be used as free storage.
-- Rows belong to the account and are deleted with it (GDPR erasure).
-- ============================================================

create table if not exists public.feedback (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  user_id     uuid references auth.users (id) on delete cascade default auth.uid(),
  page        text not null check (char_length(page) <= 120),
  mood        text not null check (mood in ('clear', 'okay', 'stuck')),
  note        text check (note is null or char_length(note) <= 500)
);

alter table public.feedback enable row level security;

-- Anonymous visitors send without user_id; signed-in users only as themselves.
create policy "feedback_insert_own_or_anonymous" on public.feedback
  for insert to anon, authenticated
  with check (user_id is null or user_id = auth.uid());

grant insert on public.feedback to anon, authenticated;
