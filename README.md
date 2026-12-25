# WANDER.

_Beyond the Ordinary._

A photography-led travel discovery and itinerary planning demo. Explore twelve destinations, choose a route from a world map, save places and build a printable day-by-day itinerary. The app works without a database, accounts, API keys or a booking provider.

![WANDER homepage with the waterfall at Seljalandsfoss](docs/screenshots/desktop.jpg)

<p>
<img width="22%" alt="Phone layout of the destination slider" src="docs/screenshots/mobile.jpg">
<img width="75%" alt="Explore page with destination markers and a list" src="docs/screenshots/explore.jpg">
</p>

## Local development

Use Node.js 22 LTS and npm. The project was tested with Node 22.17.1. From the directory containing this README, run

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). In Windows PowerShell, use `npm.cmd` if script execution is restricted. No environment file is needed for development.

| Command             | Purpose                                                      |
| ------------------- | ------------------------------------------------------------ |
| `npm run dev`       | Start the Next.js development server                         |
| `npm run typecheck` | Generate Next route types and run strict TypeScript          |
| `npm run lint`      | Check source and tests with ESLint                           |
| `npm test`          | Run data, media and planner checks with the Node test runner |
| `npm run build`     | Build the production app                                     |
| `npm start`         | Serve a completed production build                           |
| `npm run test:e2e`  | Run Playwright against a completed build on port 3091        |

The browser suite uses installed Chrome by default. To use Playwright Chromium, install it with `npx playwright install chromium` and set `PW_CHANNEL=chromium` in the shell. Keep 3091 free. A failed browser test retains its screenshot and trace under `test-results`.

See [verification notes](docs/QA.md) for test coverage, the viewport matrix and the Lighthouse command.

## What to explore

- **Home** has a six-place slider with direct navigation, captioned photo films, local search, four swipeable collections, an experience gallery, a five-stop Swiss rail itinerary and field notes.
- **Destinations** keeps country, region, dates, travelers, trip style and budget filters in the URL. Try [a beach search in Europe](http://localhost:3000/destinations?category=Beaches&continent=Europe). Date and party selections carry through to individual guides. Filters use the advertised sample route price per person. Dates do not imply availability.
- **Experiences and Explore** connect six travel themes with a MapLibre atlas. Use the list to browse without interacting with the map. Natural Earth outlines are loaded from this application.
- **Destination guides** include a gallery, suggested months, day plans, a local map and a live cost estimate. Each guide links to a tourism reference. The selection of months, suggested routes, durations, activities and prices are editorial estimates.
- **Wishlist and Plan a Trip** support multiple destinations, drafts, a separate saved journey, clipboard export and printing. Choose Save as PDF in the system print dialog.
- **Journal** includes six original short reads with contents links, reading progress, related stories and sharing. **About** and **Contact** describe the project and demonstrate validation.

## Architecture

Next.js App Router with React, strict TypeScript and Tailwind CSS. Pages use Server Components with client components for interactive controls. The project uses Zustand, Lucide, React Hook Form, Zod, GSAP, Motion, Lenis and MapLibre GL JS. See [package.json](package.json) and the lockfile for exact versions.

| Location                 | Responsibilities                                                                           |
| ------------------------ | ------------------------------------------------------------------------------------------ |
| `src/app`                | Routes, error states, metadata, sitemap and responsive CSS                                 |
| `src/components`         | Navigation, hero, editorial sections, maps, guides, planner, journal and reusable controls |
| `src/data`               | Destination records, image references, itineraries and articles                            |
| `src/lib/trip.ts`        | Date arithmetic, normalized search and deterministic cost model                            |
| `src/hooks`, `src/store` | Swipe handling and shared browser state                                                    |
| `src/config/site.ts`     | Navigation, canonical site origin and optional social URLs                                 |
| `public`                 | Local WebP media, basemap and license notices                                              |
| `tests`                  | Unit and Playwright suites                                                                 |

### Interaction and motion

The opening text uses CSS line masks. GSAP coordinates photo changes and text exits. The next full image is requested on demand and the previous image stays in place until decoding completes. Session storage suppresses repeat preloaders. The carousel pauses for pointer hover, keyboard focus, hidden tabs and dialogs. The silent photo stories support arrow keys and swiping. Use the segmented timeline to jump to any featured place.

ScrollTrigger handles editorial reveals, landscape parallax and the pinned desktop experience strip. Lenis is synchronized to the GSAP ticker on supported fine pointers. Route changes clean up triggers and animations. The route template uses CSS reveals without holding up browser navigation. Motion handles list, form and accordion transitions.

![Popular destinations and the Highlands collection](docs/screenshots/collections.jpg)

![Swiss feature](docs/screenshots/story.jpg)

### Responsive design and accessibility

Fluid Cormorant Garamond headings, Manrope body text, IBM Plex Mono labels, image focal points, CSS Grid and viewport-relative spacing adapt to 320–2560px layouts. Compact screens use a full menu, collapsible filters, a trip summary sheet and a draggable destination list. Smaller and reduced-motion layouts use native horizontal scrolling for the adventure strip.

The application includes skip navigation, keyboard controls, native modal focus management, live confirmations, visible focus, a map list alternative and reduced-motion rules. Test with your target devices and assistive technologies before public release.

### Budget model

Dates include both endpoints. Fixed trips divide days evenly in selection order and give leftover days to the first destinations. Flexible trips use each place’s suggested duration. A shorter visit uses the opening portion of that itinerary. Additional days beyond each guide are free days. The planner supports up to 365 days. Interest choices supply optional activity ideas.

The estimated total is the sum of daily USD rates multiplied by the travel style factor and by the number of adults plus 0.6 per child. Budget, Comfort, Premium and Luxury use factors of 1, 1.35, 1.9 and 2.7. Accommodation receives 45%, food 22% and activities 20%. Local transport receives the remainder after rounding.

These examples exclude flights and inter-destination transfers. They do not check availability or produce reservations. Review actual travel times and local guidance before using an itinerary.

### Performance and assets

The initial photo is preloaded. Next Image supplies responsive variants, other photography is lazy where practical and the interactive map is dynamically imported. Next Font loads local variable and mono fonts. [ASSETS.md](ASSETS.md) contains individual image credits, license sources and map provenance.

## Deployment on Vercel

1. Push the project to a Git repository and import it in Vercel. For a parent repository, set the root directory to `wander_travel`.
2. Choose the Next.js preset, Node 22 and the standard install and build commands. Keep the default output directory.
3. Set `NEXT_PUBLIC_SITE_URL` to the public HTTPS origin without a trailing slash. Otherwise the app uses the Vercel project production domain when available, then localhost. Set `NEXT_PUBLIC_INSTAGRAM` and `NEXT_PUBLIC_PINTEREST` only for configured profiles.
4. Deploy and check the homepage, a direct guide link, the map, social preview, `/sitemap.xml` and `/robots.txt`. Redeploy after changing public environment variables.

## Limitations

- The contact and newsletter forms validate locally. No email or subscription is sent or retained.
- Wishlist, slideshow preference and planner draft use browser storage. Saving a trip writes one separate snapshot. Clearing site data removes both. Private browsing or storage restrictions may prevent persistence.
- Map boundaries are generalized and may omit small islands. Locations are representative points. This overview is unsuitable for turn-by-turn navigation. A searchable list remains available without WebGL.
- Browser sharing, clipboard support, printing, native date controls and PDF export vary by device. Use HTTPS or localhost for clipboard features.
- Local automated measurements are snapshots of one environment. They do not predict field performance or establish WCAG conformance.
