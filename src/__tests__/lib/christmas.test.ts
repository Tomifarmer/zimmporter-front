import { isChristmasSeason, seededShuffle } from "@/lib/christmas";

describe("isChristmasSeason", () => {
  it("is active during December", () => {
    expect(isChristmasSeason(new Date(2026, 11, 1))).toBe(true);
    expect(isChristmasSeason(new Date(2026, 11, 25))).toBe(true);
    expect(isChristmasSeason(new Date(2026, 11, 31))).toBe(true);
  });

  it("stays active through January 6", () => {
    expect(isChristmasSeason(new Date(2027, 0, 1))).toBe(true);
    expect(isChristmasSeason(new Date(2027, 0, 6))).toBe(true);
  });

  it("is inactive outside the Christmas season", () => {
    expect(isChristmasSeason(new Date(2027, 0, 7))).toBe(false);
    expect(isChristmasSeason(new Date(2026, 10, 30))).toBe(false);
    expect(isChristmasSeason(new Date(2026, 6, 25))).toBe(false);
  });
});

describe("seededShuffle", () => {
  it("is deterministic and keeps every item", () => {
    const items = [0, 1, 2, 3, 4, 5, 6];
    const first = seededShuffle(items, "aurora|albums");
    const second = seededShuffle(items, "aurora|albums");
    expect(first).toEqual(second);
    expect([...first].sort()).toEqual(items);
  });

  it("produces different orders for different searches", () => {
    const items = [0, 1, 2, 3, 4, 5, 6];
    const searches = [
      "aurora|albums",
      "daft punk|albums",
      "the flood|songs",
      "jazz|featured_playlists",
    ];
    const orders = new Set(searches.map((seed) => seededShuffle(items, seed).join(",")));
    expect(orders.size).toBeGreaterThan(1);
  });
});
