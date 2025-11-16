# Supabase Schema Migration

Run the following SQL snippets in Supabase SQL Editor (or include them as separate migration files).

## Shared Helpers
```sql
create extension if not exists "pgcrypto";
create extension if not exists "uuid-ossp";

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;
```

## Patients
```sql
create table if not exists public.patients (
  id uuid primary key default gen_random_uuid(),
  slug text unique,
  full_name text not null,
  pronouns text,
  plan text not null default 'Private',
  email text not null,
  phone text,
  city text,
  timezone text,
  tags text[] default array[]::text[],
  focus_areas text[] default array[]::text[],
  outstanding_balance numeric(10,2) not null default 0,
  progress integer not null default 0 check (progress between 0 and 100),
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger patients_updated_at
before update on public.patients
for each row execute function public.set_updated_at();
```

## Appointments
```sql
create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.patients(id) on delete cascade,
  focus text,
  location text,
  mode text check (mode in ('telehealth','in-person')),
  status text default 'confirmed',
  start_time timestamptz not null,
  end_time timestamptz not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_appointments_patient_id on public.appointments(patient_id);
create index if not exists idx_appointments_start_time on public.appointments(start_time);

create trigger appointments_updated_at
before update on public.appointments
for each row execute function public.set_updated_at();
```

## Session Notes
```sql
create table if not exists public.session_notes (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.patients(id) on delete cascade,
  focus text not null,
  summary text not null,
  interventions text,
  locked boolean not null default false,
  locked_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_session_notes_patient_id on public.session_notes(patient_id);

create trigger session_notes_updated_at
before update on public.session_notes
for each row execute function public.set_updated_at();
```

## Invoices
```sql
create table if not exists public.invoices (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.patients(id) on delete cascade,
  amount numeric(10,2) not null,
  method text,
  status text not null default 'pending',
  issued_on date not null default current_date,
  due_on date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_invoices_patient_id on public.invoices(patient_id);
create index if not exists idx_invoices_status on public.invoices(status);

create trigger invoices_updated_at
before update on public.invoices
for each row execute function public.set_updated_at();
```

## Reminders
```sql
create table if not exists public.reminders (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  due_at timestamptz not null,
  status text not null default 'pending',
  created_at timestamptz not null default now()
);

create index if not exists idx_reminders_due_at on public.reminders(due_at);
```

## Automation Hooks
```sql
create table if not exists public.automation_hooks (
  id uuid primary key default gen_random_uuid(),
  resource text not null,
  path text not null,
  description text,
  sample_payload jsonb default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create unique index if not exists idx_automation_hooks_path on public.automation_hooks(path);
```

## Dashboard Metrics View
```sql
create materialized view if not exists public.dashboard_metrics as
select
  count(distinct p.id) as total_patients,
  count(*) filter (where a.start_time::date = current_date) as sessions_today,
  sum(i.amount) filter (where i.status = 'paid' and date_trunc('month', i.issued_on) = date_trunc('month', current_date)) as collected_this_month,
  sum(i.amount) filter (where i.status = 'overdue') as overdue_balance
from public.patients p
left join public.appointments a on a.patient_id = p.id
left join public.invoices i on i.patient_id = p.id;
```

## Row Level Security
```sql
alter table public.patients enable row level security;
alter table public.appointments enable row level security;
alter table public.session_notes enable row level security;
alter table public.invoices enable row level security;
alter table public.reminders enable row level security;
alter table public.automation_hooks enable row level security;
-- Add policies tailored to your auth model, e.g.:
-- create policy "allow authenticated" on public.patients for all using (auth.uid() is not null);
```
