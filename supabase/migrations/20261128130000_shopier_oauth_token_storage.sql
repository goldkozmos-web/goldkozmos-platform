create table if not exists public.shopier_oauth_tokens (
  id text primary key check (id = 'primary'),
  encrypted_access_token text not null,
  encrypted_refresh_token text not null,
  access_expires_at timestamptz not null,
  refresh_locked_until timestamptz,
  updated_at timestamptz not null default now()
);

alter table public.shopier_oauth_tokens enable row level security;
revoke all on public.shopier_oauth_tokens from anon, authenticated;
grant all on public.shopier_oauth_tokens to service_role;

create or replace function public.shopier_oauth_claim_refresh(p_now timestamptz, p_lock_until timestamptz)
returns boolean
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  claimed_id text;
begin
  update public.shopier_oauth_tokens
     set refresh_locked_until = p_lock_until
   where id = 'primary'
     and (refresh_locked_until is null or refresh_locked_until <= p_now)
   returning id into claimed_id;
  return claimed_id is not null;
end;
$$;

create or replace function public.shopier_oauth_release_refresh()
returns void
language sql
security definer
set search_path = public, pg_temp
as $$
  update public.shopier_oauth_tokens set refresh_locked_until = null where id = 'primary';
$$;

revoke all on function public.shopier_oauth_claim_refresh(timestamptz, timestamptz) from public, anon, authenticated;
revoke all on function public.shopier_oauth_release_refresh() from public, anon, authenticated;
grant execute on function public.shopier_oauth_claim_refresh(timestamptz, timestamptz) to service_role;
grant execute on function public.shopier_oauth_release_refresh() to service_role;
