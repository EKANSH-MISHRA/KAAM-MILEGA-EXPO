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
