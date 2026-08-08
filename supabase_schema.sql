-- SQL Database Schema for Majestic Verdure
-- Execute this SQL script in your Supabase SQL Editor to initialize your database tables.

-- Enable UUID extension
create extension if not exists "uuid-ossp";

----------------------------------------------------
-- 1. AMENITIES TABLE
----------------------------------------------------
create table public.amenities (
    id uuid default gen_random_uuid() primary key,
    name text not null unique,
    description text,
    category text, -- 'Wellness', 'Dining', 'Room Service', etc.
    icon_name text, -- Material Symbols icon name e.g., 'spa', 'pool'
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.amenities enable row level security;

-- Policies
create policy "Allow public read access to amenities" on public.amenities
    for select using (true);

create policy "Allow authenticated admin write access to amenities" on public.amenities
    for all using (auth.role() = 'service_role');


----------------------------------------------------
-- 2. ROOMS TABLE
----------------------------------------------------
create table public.rooms (
    id uuid default gen_random_uuid() primary key,
    name text not null,
    slug text not null unique,
    description text not null,
    long_description text,
    price_per_night numeric not null,
    size_sq_ft integer,
    capacity_guests integer default 2,
    bed_type text default 'King',
    image_url text,
    images text[], -- Array of extra image URLs
    features text[], -- e.g., ['Soaking Tub', 'Fireplace', 'Private Pool']
    is_available boolean default true,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.rooms enable row level security;

-- Policies
create policy "Allow public read access to rooms" on public.rooms
    for select using (true);

create policy "Allow authenticated admin write access to rooms" on public.rooms
    for all using (auth.role() = 'service_role');


----------------------------------------------------
-- 3. REVIEWS TABLE
----------------------------------------------------
create table public.reviews (
    id uuid default gen_random_uuid() primary key,
    guest_name text not null,
    guest_avatar_url text,
    stay_date date,
    rating numeric check (rating >= 1 and rating <= 5) not null,
    content text not null,
    room_id uuid references public.rooms(id) on delete set null,
    is_featured boolean default false,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.reviews enable row level security;

-- Policies
create policy "Allow public read access to reviews" on public.reviews
    for select using (true);

create policy "Allow anyone to submit a review" on public.reviews
    for insert with check (true);


----------------------------------------------------
-- 4. BOOKINGS TABLE
----------------------------------------------------
create table public.bookings (
    id uuid default gen_random_uuid() primary key,
    room_id uuid references public.rooms(id) on delete cascade not null,
    guest_id uuid, -- Optional if linked to Supabase Auth User
    guest_name text not null,
    guest_email text not null,
    check_in date not null,
    check_out date not null,
    total_price numeric not null,
    status text default 'pending' check (status in ('pending', 'confirmed', 'cancelled', 'completed')),
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.bookings enable row level security;

-- Policies
create policy "Allow users to view their own bookings" on public.bookings
    for select using (auth.uid() = guest_id or guest_email = auth.jwt() ->> 'email');

create policy "Allow anyone to create a booking" on public.bookings
    for insert with check (true);


----------------------------------------------------
-- 5. INITIAL SEED DATA (OPTIONAL)
----------------------------------------------------
-- Uncomment below to insert initial data for testing

-- INSERT INTO public.rooms (name, slug, description, price_per_night, size_sq_ft, features, image_url) VALUES
-- ('The Canopy Suite', 'canopy-suite', 'Suspended amongst the treeline, offering panoramic views of the valley and a private wrap-around terrace.', 850, 1200, ARRAY['1 King', 'Soaking Tub', 'Fireplace'], 'https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'),
-- ('Corner Vista Retreat', 'corner-vista-retreat', 'Dual-aspect floor-to-ceiling windows flooding the space with natural light and breathtaking twilight vistas.', 1200, 1800, ARRAY['Lounge', 'Terrace', '24/7 Service'], 'https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'),
-- ('The Grand Penthouse', 'grand-penthouse', 'The pinnacle of luxury. Features a private plunge pool, dedicated butler service, and exclusive access to the wellness roof.', 2500, 2500, ARRAY['Plunge Pool', 'Private Bar', 'Wellness Access'], 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80');
