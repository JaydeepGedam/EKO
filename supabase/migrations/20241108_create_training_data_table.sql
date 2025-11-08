-- Create training_data table
create table public.training_data (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  content text not null,
  summary text not null,
  tone text,
  style text,
  topics text[], -- Array of topics
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security
alter table public.training_data enable row level security;

-- Create policy: Users can only view their own training data
create policy "Users can view their own training data"
  on public.training_data
  for select
  using (auth.uid() = user_id);

-- Create policy: Users can insert their own training data
create policy "Users can insert their own training data"
  on public.training_data
  for insert
  with check (auth.uid() = user_id);

-- Create policy: Users can update their own training data
create policy "Users can update their own training data"
  on public.training_data
  for update
  using (auth.uid() = user_id);

-- Create policy: Users can delete their own training data
create policy "Users can delete their own training data"
  on public.training_data
  for delete
  using (auth.uid() = user_id);

-- Create index for faster queries
create index training_data_user_id_idx on public.training_data(user_id);
create index training_data_created_at_idx on public.training_data(created_at desc);

-- Create updated_at trigger
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = timezone('utc'::text, now());
  return new;
end;
$$ language plpgsql;

create trigger set_updated_at
  before update on public.training_data
  for each row
  execute procedure public.handle_updated_at();
