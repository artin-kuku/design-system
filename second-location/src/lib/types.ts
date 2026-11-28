export type Listing = {
  id: string;
  property_id: string;
  address: string;
  unit: string;
  city: string;
  neighborhood: string;
  zip: string;
  tier: string;
  status: string;
  rank: number | null;
  headline: string;
  summary: string;
  watchouts: string;
  sqft: string;
  rent_monthly: number | null;
  rent_label: string;
  rent_note: string;
  rent_all_in: boolean;
  prior_use: string;
  evidence_stage: string;
  geography: string;
  next_action: string;
  updated_at: string;
};

export type DocLink = {
  id: number;
  listing_id: string;
  kind: string;
  label: string;
  url: string;
  sort: number;
};

export type Broker = {
  id: number;
  listing_id: string;
  name: string;
  firm: string;
  email: string;
  phone: string;
  state: string;
  sent_on: string;
  question: string;
  thread_url: string;
};

export type CheckItem = {
  id: number;
  listing_id: string;
  label: string;
  state: string;
  detail: string;
  sort: number;
};

export type Comment = {
  id: number;
  listing_id: string;
  author_name: string;
  author_sub: string;
  body: string;
  created_at: string;
};

export type Vote = {
  listing_id: string;
  author_sub: string;
  author_name: string;
  stance: string;
};

export type ActivityItem = {
  actor_name: string;
  body: string;
  listing_id: string | null;
  address: string;
  created_at: string;
  kind: string;
};

export type Tallies = Record<string, { pursue: number; maybe: number; pass: number }>;
