export const categories = [
  "Mountains",
  "Beaches",
  "Wildlife",
  "Culture",
  "Road Trips",
  "Luxury Escapes",
] as const;
export const themes = [
  ["Follow a ridge from the last village to the snow line.", "norway-2"],
  ["Find the quiet side of the tide.", "maldives-1"],
  ["Watch for guanacos against the Patagonian peaks.", "patagonia-3"],
  ["Read the story of a city in its workshops and markets.", "morocco-2"],
  ["Take the long road between fjords and fishing villages.", "road-0"],
  ["Reserve a whole afternoon for the lagoon.", "maldives-0"],
];
type Seed = {
  slug: string;
  name: string;
  country: string;
  region: string;
  continent: string;
  coordinates: [number, number];
  description: string;
  accent: string;
  focus: number;
  dailyBudget: number;
  currency: string;
  language: string;
  season: string;
  categories: (typeof categories)[number][];
  tip: string;
  source: string;
  days: [string, string, string, number][];
};
const seeds: Seed[] = [
  {
    slug: "iceland",
    name: "Iceland",
    country: "Iceland",
    region: "North Atlantic",
    continent: "Europe",
    coordinates: [63.62, -19.99],
    description:
      "Where volcanic landscapes, endless waterfalls, and ancient glaciers create a world of wonder.",
    accent: "#E87546",
    focus: 75,
    dailyBudget: 235,
    currency: "Icelandic króna",
    language: "Icelandic",
    season: "June – September",
    categories: ["Road Trips", "Mountains", "Wildlife"],
    tip: "Plan two nights near Vík to give the coastal drive some breathing room.",
    source: "https://www.visiticeland.com/article/the-south-coast/",
    days: [
      [
        "Reykjavík",
        "Harbour light",
        "Walk from the old harbour to Harpa and try the catch of the day.",
        3,
      ],
      [
        "Golden Circle",
        "A valley opening up",
        "Trace the rift at Þingvellir before the spray of Gullfoss.",
        7,
      ],
      [
        "Seljalandsfoss",
        "South Coast waterfalls",
        "Follow the line of cliffs east to Skógafoss, with time for a slow picnic.",
        5,
      ],
      [
        "Jökulsárlón",
        "Glacier lagoon",
        "Look for seals between the blue icebergs and visit the black sand across the road.",
        6,
      ],
      [
        "Vík",
        "An Atlantic horizon",
        "Frame the sea stacks from the hill above town before returning west.",
        4,
      ],
    ],
  },
  {
    slug: "bali",
    name: "Bali",
    country: "Indonesia",
    region: "Lesser Sunda Islands",
    continent: "Asia",
    coordinates: [-8.41, 115.19],
    description:
      "Morning mist lifts over rice terraces, temple courtyards and the warm waters of the Indian Ocean.",
    accent: "#ef9863",
    focus: 35,
    dailyBudget: 95,
    currency: "Indonesian rupiah",
    language: "Balinese, Indonesian",
    season: "May – September",
    categories: ["Culture", "Beaches", "Luxury Escapes"],
    tip: "Ask a local guide about the irrigation channels that connect the terraces.",
    source:
      "https://www.indonesia.travel/id/en/destination/bali-nusa-tenggara/bali/pantai-sanur",
    days: [
      [
        "Ubud",
        "An artist’s town",
        "Browse small galleries and finish with a Balinese dance performance.",
        4,
      ],
      [
        "Tegallalang",
        "Rice country",
        "Join a guided morning walk along the terraces.",
        3,
      ],
      [
        "Lake Beratan",
        "A temple on the lake",
        "See Ulun Danu Beratan and explore the highland gardens.",
        5,
      ],
      [
        "Sanur",
        "From market to table",
        "Choose spices in the market for a cooking class.",
        4,
      ],
      [
        "Sanur Beach",
        "First light",
        "Cycle the beachfront path at sunrise and linger over breakfast.",
        2,
      ],
    ],
  },
  {
    slug: "switzerland",
    name: "Switzerland",
    country: "Switzerland",
    region: "Bernese Oberland",
    continent: "Europe",
    coordinates: [46.59, 7.91],
    description:
      "Ride the rails above glacial valleys, through wildflower meadows and into the heart of the Alps.",
    accent: "#eb9367",
    focus: 57,
    dailyBudget: 290,
    currency: "Swiss franc",
    language: "German, French, Italian, Romansh",
    season: "June – September",
    categories: ["Mountains", "Luxury Escapes", "Culture"],
    tip: "Compare individual rail tickets with regional passes once you know your route.",
    source:
      "https://www.myswitzerland.com/de/experiences/route/via-alpina-1_11/",
    days: [
      [
        "Interlaken",
        "Between lakes",
        "Take a boat onto Lake Brienz and walk the shoreline.",
        4,
      ],
      [
        "Lauterbrunnen",
        "The valley floor",
        "Follow the river below Staubbach Falls and the high limestone walls.",
        3,
      ],
      [
        "Wengen",
        "Through the meadows",
        "Take the train to the village and follow a signed panorama path.",
        4,
      ],
      [
        "Kleine Scheidegg",
        "Beneath the Eiger",
        "Ride the mountain railway and pause for lunch in sight of the north face.",
        5,
      ],
      [
        "Grindelwald",
        "Alpine morning",
        "Walk above the chalets before a fondue supper.",
        3,
      ],
    ],
  },
  {
    slug: "japan",
    name: "Kyoto",
    country: "Japan",
    region: "Kansai",
    continent: "Asia",
    coordinates: [35.01, 135.77],
    description:
      "Lanterns glow along timber lanes as the last light slips behind the temple roofs of Kyoto.",
    accent: "#eb8061",
    focus: 71,
    dailyBudget: 165,
    currency: "Japanese yen",
    language: "Japanese",
    season: "March – May, November",
    categories: ["Culture", "Mountains"],
    tip: "Keep to public streets in Gion and respect signs about photography.",
    source:
      "https://www.kyoto.travel/en/travel-inspiration/things-to-keep-in-mind-while-exploring-kyoto-and-its-kiyomizu-arashiyama-and-gion-areas/",
    days: [
      [
        "Higashiyama",
        "Temple roofs",
        "Walk the old slopes around Kiyomizu-dera at opening time.",
        3,
      ],
      [
        "Arashiyama",
        "Bamboo and water",
        "Pair the grove with a riverside walk near Togetsukyo Bridge.",
        4,
      ],
      [
        "Nishiki Market",
        "A Kyoto kitchen",
        "Sample pickles and sweets before a small-group tea class.",
        3,
      ],
      [
        "Fushimi Inari",
        "Through the gates",
        "Choose a section of the vermilion gate trail and finish in Gion.",
        4,
      ],
    ],
  },
  {
    slug: "greece",
    name: "Santorini",
    country: "Greece",
    region: "Cyclades",
    continent: "Europe",
    coordinates: [36.42, 25.43],
    description:
      "Whitewashed villages trace a volcanic rim above a sea that turns from deep blue to burnished gold.",
    accent: "#f29d69",
    focus: 72,
    dailyBudget: 195,
    currency: "Euro",
    language: "Greek",
    season: "May – June, September",
    categories: ["Beaches", "Luxury Escapes", "Culture"],
    tip: "Stay near Fira for easy bus connections to both ends of the island.",
    source:
      "https://www.visitgreece.gr/en/experiences/culture/archaeological-sites-monuments/archaeological-sites-of-santorini",
    days: [
      [
        "Fira",
        "On the rim",
        "Follow the caldera path to the terraces of Imerovigli.",
        3,
      ],
      [
        "Akrotiri",
        "A buried city",
        "Explore the archaeological site with a guide.",
        2,
      ],
      [
        "Perissa",
        "Black sand",
        "Swim and settle into a beachside taverna for grilled fish.",
        4,
      ],
      [
        "Oia",
        "Light on the caldera",
        "Sketch the domes in the morning and take a sunset sail.",
        5,
      ],
    ],
  },
  {
    slug: "norway",
    name: "Lofoten",
    country: "Norway",
    region: "Nordland",
    continent: "Europe",
    coordinates: [67.93, 13.09],
    description:
      "Jagged peaks rise straight from the Norwegian Sea, sheltering tiny harbours and red fishing cabins.",
    accent: "#e68a5c",
    focus: 51,
    dailyBudget: 215,
    currency: "Norwegian krone",
    language: "Norwegian",
    season: "June – August",
    categories: ["Road Trips", "Mountains", "Wildlife", "Beaches"],
    tip: "Sleep in a rorbu, a traditional fishing cabin adapted for guests.",
    source:
      "https://www.visitnorway.com/places-to-go/northern-norway/the-lofoten-islands/",
    days: [
      [
        "Svolvær",
        "Island gateway",
        "Join a wildlife boat trip to look for sea eagles.",
        3,
      ],
      [
        "Henningsvær",
        "On the docks",
        "Walk between galleries and working fishing boats.",
        3,
      ],
      [
        "Haukland",
        "Arctic sands",
        "Pack a picnic for the crescent of white sand.",
        3,
      ],
      [
        "Reine",
        "The road south",
        "Cross the bridges by Hamnøy and kayak with a guide.",
        5,
      ],
      [
        "Å",
        "At the end of the road",
        "Explore the fishing village museum and its wooden buildings.",
        2,
      ],
    ],
  },
  {
    slug: "italy",
    name: "Tuscany",
    country: "Italy",
    region: "Central Italy",
    continent: "Europe",
    coordinates: [43.32, 11.33],
    description:
      "Cypress-lined roads wind past ochre farmhouses to hill towns built for long lunches.",
    accent: "#d7844e",
    focus: 48,
    dailyBudget: 175,
    currency: "Euro",
    language: "Italian",
    season: "April – June, September",
    categories: ["Road Trips", "Culture", "Luxury Escapes"],
    tip: "Leave the car outside historic centres and walk in from the edge.",
    source:
      "https://www.visittuscany.com/export/shared/visittuscany/documenti/Atlas-of-Wines-in-Tuscany.pdf",
    days: [
      [
        "Florence",
        "Along the Arno",
        "Visit an Oltrarno craft workshop and cross Ponte Vecchio.",
        4,
      ],
      [
        "Greve",
        "Into Chianti",
        "Drive the vineyard road and stop for an olive oil tasting.",
        5,
      ],
      [
        "Siena",
        "A shell of brick",
        "Explore Piazza del Campo and the cathedral.",
        3,
      ],
      [
        "Pienza",
        "The cheese trail",
        "Meet a cheesemaker and watch the light change over Val d’Orcia.",
        4,
      ],
    ],
  },
  {
    slug: "new-zealand",
    name: "New Zealand",
    country: "New Zealand",
    region: "Fiordland",
    continent: "Oceania",
    coordinates: [-44.67, 167.93],
    description:
      "Water tumbles from dark cliffs into a still fiord at the far edge of the South Island.",
    accent: "#e87546",
    focus: 58,
    dailyBudget: 185,
    currency: "New Zealand dollar",
    language: "English, Māori, NZ Sign Language",
    season: "December – March",
    categories: ["Mountains", "Road Trips", "Wildlife"],
    tip: "Keep a day free in Te Anau for a second look at the lakes.",
    source: "https://www.newzealand.com/int/milford-sound/",
    days: [
      [
        "Queenstown",
        "Lake Wakatipu",
        "Walk the gardens and follow the lakefront into town.",
        2,
      ],
      [
        "Te Anau",
        "Beyond the lake",
        "Join a guided visit to the glowworm caves.",
        3,
      ],
      [
        "Milford Road",
        "Mirror Lakes",
        "Break the drive with short boardwalk trails through beech forest.",
        4,
      ],
      [
        "Piopiotahi",
        "Beneath Mitre Peak",
        "Cruise Milford Sound and scan the rocks for fur seals.",
        3,
      ],
      [
        "Manapouri",
        "A smaller shore",
        "Paddle a sheltered bay with a local guide.",
        3,
      ],
    ],
  },
  {
    slug: "thailand",
    name: "Krabi",
    country: "Thailand",
    region: "Andaman Coast",
    continent: "Asia",
    coordinates: [8.04, 98.84],
    description:
      "Longtail boats draw white lines through turquoise coves ringed with limestone towers.",
    accent: "#e87546",
    focus: 60,
    dailyBudget: 80,
    currency: "Thai baht",
    language: "Thai",
    season: "November – March",
    categories: ["Beaches", "Wildlife"],
    tip: "Group island visits by boat departure point to spend less time in transit.",
    source: "https://www.tourismthailand.org/attraction/railay-beach",
    days: [
      [
        "Ao Nang",
        "By the sea",
        "Stroll the waterfront and try a southern Thai curry.",
        2,
      ],
      [
        "Railay",
        "Beneath the cliffs",
        "Take a longtail across for a guided climbing lesson.",
        4,
      ],
      [
        "Ao Thalane",
        "Mangrove channels",
        "Kayak the winding channels with a naturalist.",
        3,
      ],
      [
        "Krabi Town",
        "Market evening",
        "Sample grilled seafood beside the river.",
        2,
      ],
    ],
  },
  {
    slug: "maldives",
    name: "Maldives",
    country: "Maldives",
    region: "Malé Atoll",
    continent: "Asia",
    coordinates: [4.18, 73.51],
    description:
      "A string of coral islands, shallow lagoons and long afternoons beneath the palms.",
    accent: "#e87546",
    focus: 50,
    dailyBudget: 320,
    currency: "Maldivian rufiyaa",
    language: "Dhivehi",
    season: "January – April",
    categories: ["Luxury Escapes", "Beaches", "Wildlife"],
    tip: "Include island transfers when comparing accommodation prices.",
    source: "https://old.visitmaldives.com/male-city/",
    days: [
      [
        "Malé",
        "City on an island",
        "Visit the produce market and walk the busy waterfront.",
        2,
      ],
      [
        "Hulhumalé",
        "Lagoon colours",
        "Meet a reef guide for a snorkelling introduction.",
        3,
      ],
      [
        "North Malé Atoll",
        "A reef morning",
        "Float over coral gardens on a guided reef tour.",
        3,
      ],
      [
        "North Malé Atoll",
        "Under sail",
        "Watch for dolphins on a sunset cruise.",
        2,
      ],
    ],
  },
  {
    slug: "morocco",
    name: "Marrakech",
    country: "Morocco",
    region: "Marrakech-Safi",
    continent: "Africa",
    coordinates: [31.63, -7.99],
    description:
      "Pass through a carved doorway from the hum of the souks into a courtyard scented with citrus.",
    accent: "#e87546",
    focus: 49,
    dailyBudget: 105,
    currency: "Moroccan dirham",
    language: "Arabic, Amazigh",
    season: "March – May, October",
    categories: ["Culture", "Luxury Escapes"],
    tip: "Carry a written copy of your riad’s address for the last few turns.",
    source: "https://www.visitmorocco.com/en/node/700",
    days: [
      [
        "Medina",
        "Meet the makers",
        "Join a crafts walk through the workshops of the souks.",
        3,
      ],
      [
        "Bahia Palace",
        "Geometry in colour",
        "Study the painted ceilings and tiled courtyards.",
        2,
      ],
      [
        "Jardin Majorelle",
        "A garden in blue",
        "Pair a garden visit with the Berber museum.",
        3,
      ],
      [
        "Jemaa el-Fna",
        "The evening square",
        "Take a cooking lesson before dusk on the square.",
        4,
      ],
    ],
  },
  {
    slug: "patagonia",
    name: "Patagonia",
    country: "Chile",
    region: "Magallanes",
    continent: "South America",
    coordinates: [-51.01, -73.02],
    description:
      "Wind races across the steppe to granite spires and lakes the colour of glacial ice.",
    accent: "#e87546",
    focus: 51,
    dailyBudget: 210,
    currency: "Chilean peso",
    language: "Spanish",
    season: "November – March",
    categories: ["Mountains", "Wildlife", "Road Trips"],
    tip: "Arrange transport into the park before choosing where to stay.",
    source: "https://chile.travel/destinos/torres-del-paine/",
    days: [
      [
        "Puerto Natales",
        "The waterfront",
        "Trace the fjord and meet a local hiking guide.",
        2,
      ],
      [
        "Laguna Amarga",
        "On the steppe",
        "Look for guanacos on the approach to Torres del Paine.",
        4,
      ],
      [
        "Lake Pehoé",
        "A view of the horns",
        "Follow the path from Salto Grande toward the Cuernos viewpoint.",
        4,
      ],
      [
        "Grey Lake",
        "Ice on the water",
        "Take a guided boat excursion toward Grey Glacier.",
        4,
      ],
      [
        "Milodón Cave",
        "Back to town",
        "Explore the cavern on the return to Puerto Natales.",
        2,
      ],
    ],
  },
];
export function photo(key: string) {
  return "/images/" + key + ".webp";
}
export const destinations = seeds.map((s, i) => {
  const gallery = Array.from(
    { length: [7, 5, 6, 5, 4, 5, 4, 4, 4, 4, 5, 4][i] },
    (_, n) => photo(s.slug + "-" + n),
  );
  const itinerary = s.days.map(([location, title, activity, hours], n) => ({
    location,
    title,
    activity,
    hours,
    image: gallery[(n + 1) % gallery.length],
  }));
  return {
    ...s,
    id: s.slug,
    tagline: s.days[0][1],
    heroImage: gallery[0],
    thumbnail: gallery[1],
    gallery,
    imageFocalPoint: s.focus + "% center",
    estimatedPrice: s.days.length * s.dailyBudget,
    suggestedDuration: s.days.length,
    bestTimeToVisit: s.season,
    attractions: itinerary.map((d) => d.location),
    experiences: itinerary.map((d) => d.title),
    travelTips: [s.tip],
    itinerary,
    relatedDestinations: seeds
      .filter((x) => x !== s && x.categories.includes(s.categories[0]))
      .slice(0, 2)
      .map((x) => x.slug),
  };
});
export type Destination = (typeof destinations)[number];
export const continents = [
  ...new Set(destinations.map((d) => d.continent)),
].sort();
export const bySlug = (slug: string) =>
  destinations.find((d) => d.slug === slug);
export const money = (x: number) =>
  "$" + x.toLocaleString("en-US", { maximumFractionDigits: 0 });
export const pad = (x: number) => String(x).padStart(2, "0");
export const coords = (d: Destination) =>
  d.coordinates
    .map(
      (v, i) =>
        Math.abs(v).toFixed(2) +
        "° " +
        (i ? (v < 0 ? "W" : "E") : v < 0 ? "S" : "N"),
    )
    .join("   ");
