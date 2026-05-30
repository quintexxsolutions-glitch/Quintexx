-- Run this SQL in your Supabase project
-- Go to supabase.com > your project > SQL Editor > paste and run

create table contacts (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text not null,
  phone text,
  business text,
  service text,
  message text not null,
  status text default 'new',
  created_at timestamptz default now()
);

-- Allow inserts from the website (anon key)
alter table contacts enable row level security;

create policy "Allow insert for all" on contacts
  for insert with check (true);

create policy "Allow read for service role only" on contacts
  for select using (auth.role() = 'service_role');

create policy "Allow update for service role only" on contacts
  for update using (auth.role() = 'service_role');

-- Also add this policy so logged-in users can see their own enquiries
create policy "Allow users to read own contacts" on contacts
  for select using (email = auth.jwt() ->> 'email');

-- Enable Google OAuth in your Supabase project:
-- Go to supabase.com > your project > Authentication > Providers > Google
-- Enable it and add your Google OAuth Client ID and Secret
-- (Get these from console.cloud.google.com > APIs > Credentials)
-- Set Redirect URL in Google console to: https://your-project.supabase.co/auth/v1/callback
