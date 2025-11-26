-- ============================================
-- 2. JOBS
-- ============================================
create table public.jobs (
  id uuid default uuid_generate_v4() primary key,
  posted_by uuid references public.profiles(id) not null,
  title text not null,
  company_name text,
  description text not null,
  requirements text[],
  skills_required text[],
  
  location text not null,
  is_remote boolean default false,
  job_type text,
  salary_min numeric,
  salary_max numeric,
  salary_currency text default 'INR',
  positions_available integer default 1,
  
  status text default 'pending' check (status in ('pending', 'approved', 'rejected', 'closed')),
  is_active boolean default true,
  expires_at timestamp with time zone,
  
  views integer default 0,
  applications_count integer default 0,
  is_boosted boolean default false,
  
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.jobs enable row level security;
create policy "Approved jobs are viewable by everyone" on jobs for select using ( status = 'approved' or auth.uid() = posted_by );
create policy "Companies can insert jobs" on jobs for insert with check ( auth.uid() = posted_by );
create policy "Companies can update their own jobs" on jobs for update using ( auth.uid() = posted_by );

-- ============================================
-- 3. APPLICATIONS
-- ============================================
create table public.applications (
  id uuid default uuid_generate_v4() primary key,
  job_id uuid references public.jobs(id) not null,
  applicant_id uuid references public.profiles(id) not null,
  
  status text default 'pending' check (status in ('pending', 'reviewed', 'shortlisted', 'interviewing', 'hired', 'rejected')),
  cover_letter text,
  resume_url text,
  match_score integer,
  
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(job_id, applicant_id)
);

alter table public.applications enable row level security;
create policy "Applicants can view own applications" on applications for select using ( auth.uid() = applicant_id );
create policy "Companies can view applications for their jobs" on applications for select using ( exists (select 1 from jobs where jobs.id = applications.job_id and jobs.posted_by = auth.uid()) );
create policy "Job seekers can apply" on applications for insert with check ( auth.uid() = applicant_id );

-- ============================================
-- 4. INTERVIEWS
-- ============================================
create table public.interviews (
  id uuid default uuid_generate_v4() primary key,
  application_id uuid references public.applications(id) not null,
  company_id uuid references public.profiles(id) not null,
  candidate_id uuid references public.profiles(id) not null,
  
  scheduled_date timestamp with time zone not null,
  interview_type text check (interview_type in ('in-person', 'video', 'phone')),
  location_or_link text,
  status text default 'scheduled' check (status in ('scheduled', 'completed', 'cancelled')),
  notes text,
  feedback text,
  
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.interviews enable row level security;
create policy "Interviews viewable by participants" on interviews for select using ( auth.uid() = company_id or auth.uid() = candidate_id );
create policy "Companies can manage interviews" on interviews for all using ( auth.uid() = company_id );
