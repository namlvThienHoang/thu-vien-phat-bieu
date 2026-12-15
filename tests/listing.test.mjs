import { describe, expect, it } from "vitest";
import { durationGroup, featuredSpeech, listSpeeches } from "../lib/content/listing";

const filters = { role: "dai-dien-nha-gai", duration: "medium" };
const path = "/dip/dam-cuoi?role=dai-dien-nha-gai&duration=medium";
const matching = Array.from({ length: 13 }, (_, index) => ({
  slug: "mau-" + String(index + 1).padStart(2, "0"),
  role: filters.role, roleLabel: "Đại diện nhà gái", occasion: "dam-cuoi",
  durationMinutes: index % 2 ? 3 : 5, publishedAt: "2025-02-01",
}));
const otherRole = { ...matching[0], slug: "nha-trai", role: "dai-dien-nha-trai", roleLabel: "Đại diện nhà trai" };
const short = { ...matching[0], slug: "ngan", durationMinutes: 2 };
const otherOccasion = { ...matching[0], slug: "hop", occasion: "cuoc-hop", role: "nguoi-chu-tri" };
const speeches = [...matching, otherRole, short, otherOccasion];
const search = query => listSpeeches(speeches, query, "dam-cuoi");

describe("Bộ lọc bài mẫu", () => {
  it.each([[1,"short"], [2,"short"], [3,"medium"], [5,"medium"], [6,"long"], [10,"long"]])(
    "F01 · %i phút thuộc %s", (minutes, expected) => expect(durationGroup(minutes)).toBe(expected)
  );
  it("F02 · vai trò lấy trước khi lọc và kết hợp hai điều kiện trong đúng dịp", () => {
    const result = search(filters);
    expect([...result.roles.keys()]).toEqual([filters.role, otherRole.role]);
    expect(result.count).toBe(13);
    expect(search({ role: filters.role, duration: "short" }).items).toEqual([short]);
    expect(search({ role: "nguoi-chu-tri" }).redirectTo).toBe("/dip/dam-cuoi");
  });
  it("F03–F04 · phân trang sau lọc, giữ thứ tự chỉ mục và điều kiện", () => {
    const first = search(filters);
    const last = search({ ...filters, page: "2" });
    expect(first.items).toHaveLength(12);
    expect(last.items).toHaveLength(1);
    expect(first.items.concat(last.items)).toEqual(matching);
    expect(first.href(2)).toBe(path + "&page=2");
    expect(last.href(1)).toBe(path);
    expect(last.redirectTo).toBeNull();
  });
  it.each(["0","1","-1","1.5","2e1","abc"])("F05 · trang sai %j", page => {
    expect(search({ ...filters, page }).redirectTo).toBe(path);
  });
  it("F05 · chuẩn hoá trang quá lớn, query lặp, giá trị lạ và Tất cả", () => {
    expect(search({ ...filters, page: ["2","1"] }).redirectTo).toBe(path);
    expect(search({ ...filters, page: "999" }).redirectTo).toBe(path + "&page=2");
    expect(search({ role: ["a","b"], duration: ["short","long"], x:"1" }).redirectTo).toBe("/dip/dam-cuoi");
    expect(search({ role: "", duration: "" }).redirectTo).toBe("/dip/dam-cuoi");
    expect(search({ role: filters.role, duration: "foo" }).redirectTo).toBe("/dip/dam-cuoi?role=" + filters.role);
    expect(search({ duration: "medium", role: filters.role }).redirectTo).toBe(path);
  });
  it("F06 · giữ phạm vi khi không khớp, bỏ page khi rỗng", () => {
    const empty = search({ duration: "long", page: "2" });
    expect(empty.hasSpeeches).toBe(true);
    expect(empty.items).toHaveLength(0);
    expect(empty.redirectTo).toBe("/dip/dam-cuoi?duration=long");
    expect(listSpeeches(speeches, {}, "buoi-tiec").hasSpeeches).toBe(false);
  });
});

it("R01 · ưu tiên nổi bật, sau đó bài đầu chỉ mục đã sắp xếp, ẩn khi rỗng", () => {
  const featured = { ...otherRole, featured: true };
  expect(featuredSpeech([...matching, featured])).toBe(featured);
  expect(featuredSpeech(matching)).toBe(matching[0]);
  expect(featuredSpeech([])).toBeUndefined();
});
