-- ============================================
-- 1. PROFILES (Extends Supabase Auth)
-- ============================================
create table public.profiles (
  id uuid references auth.users not null primary key,
  email text,
  name text,
  role text check (role in ('job-seeker', 'company', 'service-provider', 'admin')),
  phone text unique,
  avatar_url text,
  bio text,
  location text,
  is_active boolean default true,
  
  -- Job Seeker Specifics
  resume_url text,
  portfolio_url text,
  skills text[],
  experience jsonb, -- [{company, role, start, end, description}]
  education jsonb, -- [{institution, degree, start, end}]
  certifications jsonb, -- [{name, issuer, year}] -- ADDED from EditProfileScreen
  languages text[],
  expected_salary text,
  gender text,
  date_of_birth date,
  
  -- Company Specifics
  company_name text,
  company_type text,
  industry text,
  company_size text,
  website text,
  gst_number text,
  pan_number text,
  is_verified boolean default false,
  
  -- Service Provider Specifics
  service_radius integer, -- in km
  availability text,
  hourly_rate numeric,
  
  -- User Settings (from SettingsScreen)
  settings jsonb default '{"notifications": true, "dark_mode": true, "location": true}'::jsonb,
  
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS
alter table public.profiles enable row level security;

create policy "Public profiles are viewable by everyone" 
  on profiles for select using ( true );

create policy "Users can insert their own profile" 
  on profiles for insert with check ( auth.uid() = id );

create policy "Users can update their own profile" 
  on profiles for update using ( auth.uid() = id );
