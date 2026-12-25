import { destinations, type Destination } from "@/data/destinations";
export const initialTrip = {
  places: [] as string[],
  step: 0,
  start: "",
  end: "",
  flexible: false,
  adults: 1,
  children: 0,
  group: "Solo",
  level: 1,
  interests: [] as string[],
};
export type Trip = typeof initialTrip;
export const levels = ["Budget", "Comfort", "Premium", "Luxury"];
export const factors = [1, 1.35, 1.9, 2.7];
export const interests = [
  "Mountains",
  "Beaches",
  "Photography",
  "Food",
  "Adventure",
  "Culture",
  "Wildlife",
  "Relaxation",
  "Nightlife",
  "Road Trips",
];
export function today() {
  const d = new Date();
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
}
export function duration(start: string, end: string) {
  return start && end
    ? Math.max(0, 1 + (Date.parse(end) - Date.parse(start)) / 86400000)
    : 0;
}
export function match(d: Destination, q: string) {
  return [d.name, d.country, d.region, d.continent, ...d.attractions]
    .join(" ")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .includes(q.normalize("NFD").replace(/\p{M}/gu, "").trim().toLowerCase());
}
export function plan(t: Trip) {
  const places = t.places.flatMap((s) =>
    destinations.filter((d) => d.slug === s),
  );
  const suggested = places.reduce((sum, d) => sum + d.suggestedDuration, 0);
  const count = t.flexible ? suggested : duration(t.start, t.end) || suggested;
  // Avoid allocating a schedule while the user is still entering a year.
  if (count > 365)
    return { places, schedule: [], total: 0, costs: [0, 0, 0, 0], count };
  const schedule = places.flatMap((d, i) => {
    const n = t.flexible
      ? d.suggestedDuration
      : Math.floor(count / places.length) + (i < count % places.length ? 1 : 0);
    return Array.from({ length: n }, (_, j) => {
      const stop = d.itinerary[j % d.itinerary.length];
      const options: Record<string, string> = {
        Photography: "Photograph the changing light",
        Food: "Try a local speciality",
        Relaxation: "Plan a slow afternoon",
        Nightlife: "Look for a live music venue",
        Adventure: "Ask about a guided outing",
        Culture: "Visit a local workshop",
        Wildlife: "Look for native birds",
        Mountains: "Scout a viewpoint",
        Beaches: "Explore the shoreline",
        "Road Trips": "Plan a scenic detour",
      };
      const picks = t.interests.filter(
        (x) =>
          !["Mountains", "Beaches", "Road Trips"].includes(x) ||
          d.categories.some((c) => c === x),
      );
      const interest = picks[j];
      return {
        place: d.name,
        price: d.dailyBudget,
        location: stop.location,
        activity:
          j < d.itinerary.length
            ? stop.activity
            : "Free day to explore at your own pace.",
        extra: options[interest] || "",
      };
    });
  });
  const total = Math.round(
    schedule.reduce((sum, x) => sum + x.price, 0) *
      (t.adults + t.children * 0.6) *
      factors[t.level],
  );
  const costs = [0.45, 0.22, 0.2].map((x) => Math.round(total * x));
  costs.push(total - costs.reduce((a, b) => a + b, 0));
  return { places, schedule, total, costs, count };
}
