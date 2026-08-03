create table cities (
  id uuid primary key default gen_random_uuid(),
  name varchar(100) not null,
  description text,
  image_url text,
  created_at timestamptz default now()
);

create table tourist_places (
  id uuid primary key default gen_random_uuid(),
  city_id uuid not null references cities(id) on delete cascade,
  name varchar(200) not null,
  description text,
  image_url text,
  location text,
  created_at timestamptz default now()
);

create table famous_foods (
  id uuid primary key default gen_random_uuid(),
  city_id uuid not null references cities(id) on delete cascade,
  name varchar(200) not null,
  description text,
  image_url text,
  created_at timestamptz default now()
);

create table users (
  id uuid primary key default gen_random_uuid(),
  email varchar(255) not null unique,
  password_hash text not null,
  reset_token text,
  reset_token_expiry timestamptz,
  created_at timestamptz default now()
);

create table tourist_place_details (
  id uuid primary key default gen_random_uuid(),
  tourist_place_id uuid not null references tourist_places(id) on delete cascade,
  detail_type varchar(50) not null,
  detail text not null,
  created_at timestamptz default now()
);
