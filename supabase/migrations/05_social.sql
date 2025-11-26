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
