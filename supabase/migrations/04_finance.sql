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
