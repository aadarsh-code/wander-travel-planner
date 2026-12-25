import { destinations } from "./destinations";
type Article = {
  slug: string;
  place: number;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  quote: string;
  sections: [string, string][];
};
export const articles: Article[] = [
  {
    slug: "iceland-after-dark",
    place: 0,
    title: "A week beneath Iceland’s northern lights",
    category: "Field guide",
    date: "2026-03-08",
    excerpt:
      "A slow route along the south coast, with an open invitation to the night sky.",
    quote:
      "The most useful thing to pack for the northern lights is an empty evening.",
    sections: [
      [
        "Begin with the daylight",
        "Give the first two days to Reykjavík. Look for the colours the city borrows from the water, a streak of silver on a wall or green glass against a bank of cloud. Let the harbour walk be the day’s only appointment. When darkness comes early, even a short day can feel full.",
      ],
      [
        "Make a home on the coast",
        "For the middle three nights, settle near Vík. Spend one morning with the waterfalls and another watching the black line of the shore from above town. Leave the third day blank. Cloud cover can hide an aurora even when activity is high, and a fixed date is a poor bargain with the sky.",
      ],
      [
        "Wait for a little colour",
        "On the return west, choose a base away from bright lights for the final two nights. Ask your hosts about a dark viewing spot and check the Icelandic Met Office cloud forecast. Start by looking up without the camera. The sky may stay quiet. The shape of the land in the dark is worth remembering too.",
      ],
    ],
  },
  {
    slug: "quiet-kyoto",
    place: 3,
    title: "Finding quiet in Kyoto",
    category: "Culture",
    date: "2026-02-19",
    excerpt: "Three ways to notice the space between Kyoto’s famous sights.",
    quote: "Choose one garden. Give it the time you set aside for three.",
    sections: [
      [
        "Follow a single street",
        "Pick a public lane in Higashiyama and walk it twice. On the first pass, the roofline leads the eye uphill. Returning, notice the small things at street level. A curtain shifts in a doorway, a bicycle leans against slatted wood, a bucket holds a single branch.",
      ],
      [
        "Sit at the edge",
        "At a temple garden, take a seat where sitting is welcome. Watch how the view is framed by posts and eaves. Stay until a patch of sun moves over the gravel. On a wet day the contrast between the moss and the stones grows sharper, and the sound of the garden changes entirely.",
      ],
      [
        "Leave room for the river",
        "In Arashiyama the bamboo paths attract an understandable crowd. Carry on towards the river. From the bank you can watch the boats turn beneath the hills. Keep private lanes private and step clear of busy paths whenever you stop for a picture.",
      ],
    ],
  },
  {
    slug: "swiss-rail",
    place: 2,
    title: "Switzerland through a train window",
    category: "Rail journeys",
    date: "2026-02-03",
    excerpt:
      "A valley, a mountain pass and the pleasure of watching a landscape change in real time.",
    quote:
      "A window seat turns the distance between villages into the day’s main event.",
    sections: [
      [
        "Start low",
        "Leave Interlaken for Lauterbrunnen with time to step outside at the end of the line. Walk far enough along the valley floor to feel the scale of its walls. A waterfall seen from below is a good measure of how far the next train will climb.",
      ],
      [
        "Change the angle",
        "Take the mountain railway towards Wengen. Keep an eye on the valley as the train turns. Fields flatten into a patchwork and the line of the river sharpens. Break the journey in the village for bread and cheese, then walk away from the station until the last carriages disappear.",
      ],
      [
        "Go over the pass",
        "Continue to Kleine Scheidegg and descend towards Grindelwald. Cloud can erase the peaks and reveal them a few minutes later. Leave space around connections, look up the day’s service before setting out, and keep one leg of the journey entirely free of photographs.",
      ],
    ],
  },
  {
    slug: "inland-bali",
    place: 1,
    title: "Beyond Bali’s beaches",
    category: "Slow travel",
    date: "2026-01-21",
    excerpt:
      "Follow the water uphill from the coast to the island’s green interior.",
    quote:
      "Listen at the edge of a rice field and the whole hillside seems to be running with water.",
    sections: [
      [
        "An early start",
        "Leave the coast while breakfast stalls are opening. In Ubud, begin with a short visit to the produce market. Pick one ingredient you can’t name and ask a cook how they use it. A cooking class later in the day gives that small discovery a place at the table.",
      ],
      [
        "Trace the channels",
        "At the terraces near Tegallalang, the high viewpoint shows the pattern. A walk with a local guide explains how water reaches the individual fields. Ask about the work of maintaining the channels and the rhythm of planting. Keep to permitted paths, even where the edges of a field look like a shortcut.",
      ],
      [
        "Finish by the lake",
        "Set aside another morning for Lake Beratan. The temple roofs at the water’s edge seem to change height as the mist moves behind them. Follow local guidance about where visitors can stand, and take a few minutes away from the lakeside to look at the gardens.",
      ],
    ],
  },
  {
    slug: "lofoten-road",
    place: 5,
    title: "The road to the end of Lofoten",
    category: "Road trips",
    date: "2026-01-09",
    excerpt:
      "A drive measured in small harbours, short walks and the changing light on the sea.",
    quote: "A short line on the map can hold an entire day of detours.",
    sections: [
      [
        "A working harbour",
        "Begin in Svolvær and follow the coast towards Henningsvær. The water beside the road alternates between polished metal and deep green. Park before you explore the harbour on foot. Allow time to look into a gallery and to watch the small choreography of boats coming alongside.",
      ],
      [
        "A beach in the north",
        "Give the next afternoon to Haukland. Pack a flask and something from a bakery. The beach is remarkably pale against the darker hills behind it. From the far side of the curve, the houses seem very small and the rest of the islands almost disappear.",
      ],
      [
        "One last village",
        "Beyond the bridges at Hamnøy, continue past Reine to Å. The last stop is a place to spend time in. Visit the fishing village museum, look for the timber buildings along the water and plan an unhurried return. The same road in the opposite direction offers a different sequence of mountain profiles.",
      ],
    ],
  },
  {
    slug: "marrakech-palette",
    place: 10,
    title: "A colour walk through Marrakech",
    category: "Photography",
    date: "2025-12-12",
    excerpt:
      "Follow terracotta, green and cobalt through the city’s courtyards and gardens.",
    quote:
      "Build a small collection of colours and let the city supply the compositions.",
    sections: [
      [
        "Terracotta in shade",
        "Begin at the edge of the medina before the light grows hard. Look for a wall that turns a corner. A single surface can hold two entirely different reds, one almost pink and the other closer to brown. Frame the join and leave the rest of the street outside the picture.",
      ],
      [
        "A line of green",
        "In the courtyards of Bahia Palace, follow one colour through the tilework. Start with a wide frame to show the geometry. Move closer for a second view that catches the small variations in glaze. Check the photography rules and leave space for others to pass.",
      ],
      [
        "Blue against leaves",
        "Save Jardin Majorelle for a separate outing. The vivid blue walls have a way of pulling the eye past everything in front of them. Try focusing on the nearest leaf instead. A small triangle of blue behind it may be enough to carry the colour of the whole garden.",
      ],
    ],
  },
];
export function cover(a: Article) {
  return destinations[a.place].gallery[4];
}
export function minutes(a: Article) {
  return Math.ceil(
    a.sections
      .map((s) => s.join(" "))
      .join(" ")
      .split(" ").length / 160,
  );
}
