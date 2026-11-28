export const SCHEMA_SQL = `
create table if not exists listings (
  id text primary key,
  property_id text not null default '',
  address text not null,
  unit text not null default '',
  city text not null default '',
  neighborhood text not null default '',
  zip text not null default '',
  tier text not null default 'archive',
  status text not null default 'reviewed',
  rank integer,
  headline text not null default '',
  summary text not null default '',
  watchouts text not null default '',
  sqft text not null default '',
  rent_monthly integer,
  rent_label text not null default '',
  rent_note text not null default '',
  rent_all_in boolean not null default false,
  prior_use text not null default '',
  evidence_stage text not null default '',
  geography text not null default '',
  next_action text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists links (
  id serial primary key,
  listing_id text not null references listings (id) on delete cascade,
  kind text not null,
  label text not null,
  url text not null,
  sort integer not null default 0
);

create table if not exists brokers (
  id serial primary key,
  listing_id text not null unique references listings (id) on delete cascade,
  name text not null default '',
  firm text not null default '',
  email text not null default '',
  phone text not null default '',
  state text not null default '',
  sent_on text not null default '',
  question text not null default '',
  thread_url text not null default ''
);

create table if not exists checks (
  id serial primary key,
  listing_id text not null references listings (id) on delete cascade,
  label text not null,
  state text not null default 'open',
  detail text not null default '',
  sort integer not null default 0
);

create table if not exists comments (
  id serial primary key,
  listing_id text not null references listings (id) on delete cascade,
  author_name text not null,
  author_sub text not null,
  body text not null,
  created_at timestamptz not null default now()
);

create table if not exists votes (
  listing_id text not null references listings (id) on delete cascade,
  author_sub text not null,
  author_name text not null,
  stance text not null,
  updated_at timestamptz not null default now(),
  primary key (listing_id, author_sub)
);

create table if not exists activity (
  id serial primary key,
  listing_id text references listings (id) on delete set null,
  actor_name text not null,
  body text not null,
  created_at timestamptz not null default now()
);

create index if not exists listings_tier_idx on listings (tier, status);
create index if not exists listings_neighborhood_idx on listings (neighborhood);
create index if not exists links_listing_idx on links (listing_id);
create index if not exists checks_listing_idx on checks (listing_id);
create index if not exists comments_listing_idx on comments (listing_id, created_at);
create index if not exists activity_created_idx on activity (created_at desc);
`;
