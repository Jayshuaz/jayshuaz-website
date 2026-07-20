create table if not exists lead_submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  lead_type text not null check (lead_type in ('no_listings', 'underperforming')),
  service_interest text not null,
  property_name text not null,
  location text not null,
  contact_name text not null,
  email text not null,
  phone text not null,
  property_count text,
  message text,
  source_page text,
  ota_links jsonb not null default '{}'::jsonb,
  whatsapp_opt_in boolean not null default false,
  status text not null default 'new',
  metadata jsonb not null default '{}'::jsonb
);

create index if not exists lead_submissions_created_at_idx on lead_submissions (created_at desc);
create index if not exists lead_submissions_status_idx on lead_submissions (status);
