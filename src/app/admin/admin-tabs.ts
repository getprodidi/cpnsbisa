export type AdminTabKey =
  | "traffic"
  | "inbox"
  | "users"
  | "reviews"
  | "skb-requests"
  | "pengumuman"
  | "sertifikat"
  | "videos"
  | "ip-log";

const VALID_TABS = new Set<AdminTabKey>([
  "traffic",
  "inbox",
  "users",
  "reviews",
  "skb-requests",
  "pengumuman",
  "sertifikat",
  "videos",
  "ip-log",
]);

export function normalizeAdminTab(raw?: string | null): AdminTabKey {
  if (raw && VALID_TABS.has(raw as AdminTabKey)) {
    return raw as AdminTabKey;
  }
  return "traffic";
}
