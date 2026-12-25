import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { initialTrip, plan, duration, match } from "../src/lib/trip";
import { destinations, bySlug } from "../src/data/destinations";
import { articles, cover } from "../src/data/articles";
test("Inclusive dates cross leap days", () =>
  assert.equal(duration("2028-02-28", "2028-03-01"), 3));
test("Children, comfort and expenses reconcile", () => {
  const { total, schedule, costs } = plan({
    ...initialTrip,
    places: ["bali", "iceland"],
    adults: 2,
    children: 1,
    start: "2028-01-01",
    end: "2028-01-05",
    interests: ["Food"],
  });
  assert.equal(total, Math.round((3 * 95 + 2 * 235) * 2.6 * 1.35));
  assert.equal(
    costs.reduce((a, b) => a + b),
    total,
  );
  assert.equal(schedule.length, 5);
  assert.match(schedule[0].extra, /speciality/);
});
test("Flexible dates use the recommended stays", () => {
  const result = plan({
    ...initialTrip,
    places: ["iceland", "japan"],
    level: 0,
    flexible: true,
  });
  assert.equal(result.count, 9);
  assert.equal(result.total, 5 * 235 + 4 * 165);
});
test("Destination media, relationships and articles resolve", () => {
  for (const d of destinations) {
    for (const p of d.gallery) assert.ok(existsSync("public" + p), p);
    assert.ok(d.relatedDestinations.length);
    for (const slug of d.relatedDestinations) assert.ok(bySlug(slug));
  }
  for (const a of articles) assert.ok(existsSync("public" + cover(a)));
  assert.ok(match(destinations[0], "REYKJAVIK"));
});
test("Flexible schedules preserve each stay regardless of order", () => {
  const { schedule } = plan({
    ...initialTrip,
    places: ["japan", "iceland"],
    flexible: true,
  });
  assert.equal(schedule.filter((day) => day.place === "Kyoto").length, 4);
  assert.equal(schedule.filter((day) => day.place === "Iceland").length, 5);
});
