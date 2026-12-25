# Verification notes

The project was exercised locally with Node 22.17.1, Next.js 16.5.3 and headless Chrome on Windows. The browser tests target the production server. The development server was also checked with a delayed hero photograph to exercise first-visit recovery, repeat visits and hydration.

## Coverage

- The unit suite checks leap-day arithmetic, weighted travelers, expense reconciliation, order-independent flexible stays, local media references and accent-insensitive place matching.
- The browser suite checks hero controls, reversing in-flight transitions, fitting each title and action at 320px, keyboard navigation, photographic playback, all four collections and their wishlist controls, folded mobile filters, synthetic touch gestures, reduced motion, menu navigation, date and destination search, result filters, empty states, galleries, day expansion, saved places, planner persistence and reset, map selection and filtering, local form validation and the phone summary sheet.
- The homepage layout check covers 320×568, 375×812, 390×844, 430×932, 768×1024, 1024×768, 1280×720, 1440×900, 1920×1080 and 2560×1440. Each guide and article also has a 320px render check. Screenshots were inspected for the home slider, navigation, discovery panels, map, guide, planner and journal.
- The browser suite records script failures, console errors and failed image responses. The unit tests check on-disk photo references. An additional local check of prerendered markup found no missing destinations for internal route links or image paths.

## Scope

Viewport simulation uses the Chrome engine. Native iOS and Android hardware, Safari, Firefox, live Vercel infrastructure and assistive technology sessions were not part of this run. Automated accessibility scores are a starting point for manual review.

Reproduce the browser checks after a build with `npm run test:e2e`. For an independent mobile audit, start the production server and run the following in a second terminal.

```sh
npx lighthouse@12.8.2 http://localhost:3000/ --only-categories=performance,accessibility,seo --chrome-flags="--headless=new"
```

## Local mobile audit

Lighthouse 12.8.2, mobile simulation, production homepage on localhost, December 23, 2026. The final local run produced the following measurements.

| Metric | Result |
| --- | ---: |
| Performance | 81 / 100 |
| Accessibility | 100 / 100 |
| SEO | 100 / 100 |
| First Contentful Paint | 1.2 s |
| Largest Contentful Paint | 3.7 s |
| Total Blocking Time | 350 ms |
| Cumulative Layout Shift | 0 |

The performance score and Largest Contentful Paint missed the goals of 90+ and under 2.5 seconds. Device speed, the image optimization cache, network and parallel workloads affect these results. Retest against a deployed preview and profile JavaScript evaluation on representative phones. No field INP data was collected.

