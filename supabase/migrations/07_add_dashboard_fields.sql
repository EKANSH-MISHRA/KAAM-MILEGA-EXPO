-- ============================================
-- 7. ADD MISSING DASHBOARD FIELDS
-- ============================================

-- Add 'is_online' for Service Provider toggle
alter table public.profiles 
add column if not exists is_online boolean default false;

-- Add 'rating' for universal user rating (Job Seekers & Providers)
alter table public.profiles 
add column if not exists rating numeric default 0;
