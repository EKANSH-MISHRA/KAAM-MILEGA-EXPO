-- ============================================
-- 0. INITIALIZATION
-- ============================================
-- Enable UUID extension for generating unique IDs
create extension if not exists "uuid-ossp";

-- Enable Full Text Search if needed later
create extension if not exists "pg_trgm";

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
  subscription_tier text default 'free' check (subscription_tier in ('free', 'premium')),
  subscription_expiry timestamp with time zone,
  
  -- Service Provider Specifics
  service_radius integer, -- in km
  availability text,
  is_online boolean default false, -- For toggle switch
  hourly_rate numeric,
  rating numeric default 0, -- Universal rating for all roles
  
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

-- ============================================
-- 5. SERVICES
-- ============================================
create table public.services (
  id uuid default uuid_generate_v4() primary key,
  provider_id uuid references public.profiles(id) not null,
  
  title text not null,
  description text,
  category text not null,
  sub_category text,
  
  price_type text check (price_type in ('fixed', 'hourly', 'negotiable')),
  price numeric,
  images text[],
  service_radius integer,
  
  status text default 'pending' check (status in ('pending', 'approved', 'rejected')),
  rating numeric default 0,
  review_count integer default 0,
  views integer default 0,
  bookings_count integer default 0,
  
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.services enable row level security;
create policy "Approved services are viewable by everyone" on services for select using ( status = 'approved' or auth.uid() = provider_id );
create policy "Providers can manage their services" on services for all using ( auth.uid() = provider_id );

-- ============================================
-- 6. BOOKINGS
-- ============================================
create table public.bookings (
  id uuid default uuid_generate_v4() primary key,
  service_id uuid references public.services(id) not null,
  customer_id uuid references public.profiles(id) not null,
  provider_id uuid references public.profiles(id) not null,
  
  booking_date timestamp with time zone not null,
  status text default 'pending' check (status in ('pending', 'confirmed', 'in_progress', 'completed', 'cancelled')),
  address text,
  
  payment_status text default 'pending' check (payment_status in ('pending', 'paid', 'failed', 'refunded')),
  payment_method text,
  amount numeric,
  
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.bookings enable row level security;
create policy "Users can view own bookings" on bookings for select using ( auth.uid() = customer_id or auth.uid() = provider_id );
create policy "Customers can create bookings" on bookings for insert with check ( auth.uid() = customer_id );
create policy "Providers can update booking status" on bookings for update using ( auth.uid() = provider_id );

-- ============================================
-- 7. REVIEWS
-- ============================================
create table public.reviews (
  id uuid default uuid_generate_v4() primary key,
  booking_id uuid references public.bookings(id) not null unique,
  service_id uuid references public.services(id) not null,
  reviewer_id uuid references public.profiles(id) not null,
  
  rating integer check (rating >= 1 and rating <= 5),
  comment text,
  images text[],
  status text default 'approved',
  
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.reviews enable row level security;
create policy "Public reviews are viewable" on reviews for select using ( status = 'approved' );
create policy "Users can review" on reviews for insert with check ( auth.uid() = reviewer_id );

-- ============================================
-- 8. WALLETS (New Table for Balance)
-- ============================================
create table public.wallets (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) not null unique,
  balance numeric default 0.00,
  currency text default 'INR',
  
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.wallets enable row level security;
create policy "Users can view own wallet" on wallets for select using ( auth.uid() = user_id );

-- ============================================
-- 9. TRANSACTIONS
-- ============================================
create table public.transactions (
  id uuid default uuid_generate_v4() primary key,
  wallet_id uuid references public.wallets(id) not null,
  user_id uuid references public.profiles(id) not null, -- Redundant but useful for queries
  
  amount numeric not null,
  type text check (type in ('credit', 'debit')),
  category text, -- 'add_money', 'service_payment', 'withdrawal', 'referral_bonus'
  description text,
  status text default 'completed',
  reference_id text, -- External payment ID (Razorpay etc)
  
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.transactions enable row level security;
create policy "Users can view own transactions" on transactions for select using ( auth.uid() = user_id );

-- ============================================
-- 10. SAVED ITEMS
-- ============================================
create table public.saved_items (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) not null,
  item_type text check (item_type in ('job', 'service')),
  item_id uuid not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(user_id, item_type, item_id)
);

alter table public.saved_items enable row level security;
create policy "Users can manage saved items" on saved_items for all using ( auth.uid() = user_id );

-- ============================================
-- 11. MESSAGES
-- ============================================
create table public.messages (
  id uuid default uuid_generate_v4() primary key,
  sender_id uuid references public.profiles(id) not null,
  receiver_id uuid references public.profiles(id) not null,
  content text not null,
  is_read boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.messages enable row level security;
create policy "Users can view own messages" on messages for select using ( auth.uid() = sender_id or auth.uid() = receiver_id );
create policy "Users can send messages" on messages for insert with check ( auth.uid() = sender_id );

-- ============================================
-- 12. NOTIFICATIONS
-- ============================================
create table public.notifications (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) not null,
  title text not null,
  message text not null,
  type text,
  is_read boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.notifications enable row level security;
create policy "Users can view own notifications" on notifications for select using ( auth.uid() = user_id );

-- ============================================
-- TRIGGERS & FUNCTIONS
-- ============================================

-- 1. Handle New User (Create Profile & Wallet)
create or replace function public.handle_new_user() returns trigger as $$
begin
  -- Create Profile
  insert into public.profiles (id, email, name, role, phone)
  values (new.id, new.email, new.raw_user_meta_data->>'name', new.raw_user_meta_data->>'role', new.raw_user_meta_data->>'phone');
  
  -- Create Wallet
  insert into public.wallets (user_id)
  values (new.id);
  
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created 
  after insert on auth.users 
  for each row execute procedure public.handle_new_user();

-- 2. Update Service Rating
create or replace function update_service_rating() returns trigger as $$
begin
  update public.services
  set rating = (select avg(rating) from public.reviews where service_id = new.service_id),
      review_count = (select count(*) from public.reviews where service_id = new.service_id)
  where id = new.service_id;
  return new;
end;
$$ language plpgsql;

create trigger update_rating_on_review 
  after insert on public.reviews 
  for each row execute procedure update_service_rating();

-- 3. Auto-update updated_at
create or replace function update_updated_at_column() returns trigger as $$
begin
    new.updated_at = now();
    return new;
end;
$$ language plpgsql;

create trigger update_profiles_updated_at before update on public.profiles for each row execute procedure update_updated_at_column();
create trigger update_jobs_updated_at before update on public.jobs for each row execute procedure update_updated_at_column();
create trigger update_services_updated_at before update on public.services for each row execute procedure update_updated_at_column();
