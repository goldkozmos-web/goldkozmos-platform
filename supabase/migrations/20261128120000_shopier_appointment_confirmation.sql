create table if not exists public.shopier_appointment_intents (
  id uuid primary key default gen_random_uuid(),
  product_id text not null,
  product_title text not null,
  amount_kurus bigint not null check (amount_kurus > 0),
  full_name text not null,
  email text not null,
  phone text not null,
  whatsapp_opt_in_at timestamptz not null,
  consent_version text not null,
  status text not null default 'pending' check (status in ('pending', 'paid', 'expired')),
  shopier_order_id text unique,
  paid_at timestamptz,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default (now() + interval '48 hours')
);

create index if not exists shopier_appointment_intents_match_idx
  on public.shopier_appointment_intents (product_id, email, phone, status, created_at desc);

create table if not exists public.shopier_appointment_payments (
  id uuid primary key default gen_random_uuid(),
  shopier_order_id text not null unique,
  product_id text not null,
  product_title text not null,
  amount_kurus bigint not null check (amount_kurus > 0),
  currency text not null check (currency = 'TRY'),
  buyer_name text not null,
  buyer_phone text not null,
  buyer_email text not null,
  intent_id uuid references public.shopier_appointment_intents(id) on delete set null,
  paid_at timestamptz not null,
  verified_at timestamptz not null default now()
);

alter table public.shopier_appointment_intents
  add constraint shopier_appointment_intents_order_fk
  foreign key (shopier_order_id) references public.shopier_appointment_payments(shopier_order_id) on delete set null;

create table if not exists public.shopier_appointment_notifications (
  id uuid primary key default gen_random_uuid(),
  shopier_order_id text not null references public.shopier_appointment_payments(shopier_order_id) on delete cascade,
  recipient_type text not null check (recipient_type in ('customer', 'owner')),
  recipient_phone text not null,
  template_name text not null,
  template_variables jsonb not null default '[]'::jsonb,
  status text not null default 'pending' check (status in ('pending', 'sending', 'sent', 'failed', 'unknown')),
  attempts smallint not null default 0,
  provider_message_id text,
  last_error_code text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (shopier_order_id, recipient_type)
);

create table if not exists public.shopier_appointment_rate_limits (
  bucket text primary key,
  hit_count smallint not null default 0,
  expires_at timestamptz not null
);

create or replace function public.shopier_appointment_take_rate_limit(p_bucket text, p_limit smallint, p_expires_at timestamptz)
returns boolean
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  updated_bucket text;
begin
  insert into public.shopier_appointment_rate_limits (bucket, hit_count, expires_at)
  values (p_bucket, 1, p_expires_at)
  on conflict (bucket) do update
    set hit_count = shopier_appointment_rate_limits.hit_count + 1
    where shopier_appointment_rate_limits.expires_at > now()
      and shopier_appointment_rate_limits.hit_count < p_limit
  returning bucket into updated_bucket;
  return updated_bucket is not null;
end;
$$;

alter table public.shopier_appointment_intents enable row level security;
alter table public.shopier_appointment_payments enable row level security;
alter table public.shopier_appointment_notifications enable row level security;
alter table public.shopier_appointment_rate_limits enable row level security;

revoke all on public.shopier_appointment_intents from anon, authenticated;
revoke all on public.shopier_appointment_payments from anon, authenticated;
revoke all on public.shopier_appointment_notifications from anon, authenticated;
revoke all on public.shopier_appointment_rate_limits from anon, authenticated;
grant all on public.shopier_appointment_intents to service_role;
grant all on public.shopier_appointment_payments to service_role;
grant all on public.shopier_appointment_notifications to service_role;
grant all on public.shopier_appointment_rate_limits to service_role;
revoke all on function public.shopier_appointment_take_rate_limit(text, smallint, timestamptz) from public, anon, authenticated;
grant execute on function public.shopier_appointment_take_rate_limit(text, smallint, timestamptz) to service_role;
