import type { Speech, OccasionSlug } from "./types";

export type Query = Record<string, string | string[] | undefined>;
const pageSize = 12;
export const durations = new Map([
  ["short", "1–2 phút"],
  ["medium", "3–5 phút"],
  ["long", "Từ 6 phút"],
]);

export function durationGroup(minutes: number) {
  if (minutes <= 2) return "short";
  if (minutes <= 5) return "medium";
  return "long";
}

// Chỉ mục công khai đã xếp ngày giảm dần, slug tăng dần khi trùng ngày.
export function featuredSpeech(speeches: Speech[]) {
  return speeches.find(speech => speech.featured) ?? speeches[0];
}

export function listSpeeches(speeches: Speech[], query: Query, occasion?: OccasionSlug) {
  const scope = speeches.filter(item => !occasion || item.occasion === occasion);
  const roles = new Map(scope.map(item => [item.role, item.roleLabel]));
  const role = typeof query.role === "string" && roles.has(query.role) ? query.role : "";
  const duration = typeof query.duration === "string" && durations.has(query.duration) ? query.duration : "";
  const filtered = scope.filter(item =>
    (!role || item.role === role) && (!duration || durationGroup(item.durationMinutes) === duration)
  );
  const pages = Math.ceil(filtered.length / pageSize);
  const requested = typeof query.page === "string" && /^\d+$/.test(query.page) ? Number(query.page) : 1;
  const page = Math.max(1, Math.min(requested, pages));
  const path = occasion ? "/dip/" + occasion : "/bai-phat-bieu";

  function href(number: number) {
    const params = new URLSearchParams();
    if (role) params.set("role", role);
    if (duration) params.set("duration", duration);
    if (number > 1) params.set("page", String(number));
    return params.size ? path + "?" + params : path;
  }

  const normalized = href(page);
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (typeof value === "string") params.append(key, value);
    else if (value) for (const item of value) params.append(key, item);
  }
  const current = params.size ? path + "?" + params : path;
  return {
    path, roles, role, duration, page, pages, href,
    redirectTo: current === normalized ? null : normalized,
    hasSpeeches: scope.length > 0,
    count: filtered.length,
    items: filtered.slice((page - 1) * pageSize, page * pageSize),
  };
}
