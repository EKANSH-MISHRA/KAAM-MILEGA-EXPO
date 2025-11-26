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
