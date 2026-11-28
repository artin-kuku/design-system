export const BOARD_STATUSES = ["replied", "sent", "watch", "hold", "new", "pass"] as const;
export const ARCHIVE_STATUSES = ["reviewed", "directory", "off_market", "logged", "unavailable"] as const;
export const CHECK_STATES = ["open", "clear", "concern", "blocked"] as const;
export const LINK_KINDS = ["listing", "flyer", "plan", "map", "news", "terms", "email", "other"] as const;
export const STANCES = ["pursue", "maybe", "pass"] as const;

export type BoardStatus = (typeof BOARD_STATUSES)[number];
export type CheckState = (typeof CHECK_STATES)[number];
export type LinkKind = (typeof LINK_KINDS)[number];
export type Stance = (typeof STANCES)[number];

const STATUS_LABEL: Record<string, string> = {
  replied: "Broker replied",
  sent: "Inquiry sent",
  watch: "Watching",
  hold: "On hold",
  new: "Just added",
  pass: "Pass",
  reviewed: "Listing reviewed",
  directory: "Directory only",
  off_market: "Off market",
  logged: "Source logged",
  unavailable: "Page unavailable",
};

const KIND_LABEL: Record<string, string> = {
  listing: "Listing",
  flyer: "Flyer",
  plan: "Plan",
  map: "Map",
  news: "Reporting",
  terms: "Terms",
  email: "Email",
  other: "Source",
};

const CHECK_LABEL: Record<string, string> = {
  open: "Open",
  clear: "Clear",
  concern: "Concern",
  blocked: "Blocked",
};

const STANCE_LABEL: Record<string, string> = {
  pursue: "Pursue",
  maybe: "Maybe",
  pass: "Pass",
};

export function statusLabel(status: string): string {
  return STATUS_LABEL[status] ?? "On the board";
}

export function kindLabel(kind: string): string {
  return KIND_LABEL[kind] ?? "Source";
}

export function checkLabel(state: string): string {
  return CHECK_LABEL[state] ?? "Open";
}

export function stanceLabel(stance: string): string {
  return STANCE_LABEL[stance] ?? stance;
}

export function money(value: number | null | undefined): string {
  if (value == null || Number.isNaN(value)) return "";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function when(value: string | Date): string {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return (
    new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    }).format(date) + " ET"
  );
}

export function hostOf(url: string): string {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return "";
  }
}

export function httpUrl(input: string): string | null {
  const raw = input.trim();
  if (raw.length === 0 || raw.length > 600) return null;
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") return null;
  if (url.username || url.password) return null;
  return url.toString();
}

export function slugify(address: string): string {
  const text = address
    .toLowerCase()
    .replace(/[–—#]/g, " ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 72);
  return text || "site";
}

export function ordersAtRent(rent: number): number {
  return Math.max(1, Math.round(135 + ((rent - 10000) / 1000) * 1.5));
}

export function clip(value: string, max: number): string {
  return value.replace(/\u0000/g, "").trim().slice(0, max);
}

export function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length < 120;
}

export function telHref(phone: string): string | null {
  if (!/^[0-9+().\-\s]+(?:ext\.?\s*[0-9]+)?$/i.test(phone)) return null;
  const digits = phone.replace(/[^\d+]/g, "");
  if (digits.replace(/\D/g, "").length < 7) return null;
  return `tel:${digits}`;
}

export function qs(params: Record<string, string | undefined>): string {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value) search.set(key, value);
  }
  const text = search.toString();
  return text ? `/?${text}` : "/";
}
