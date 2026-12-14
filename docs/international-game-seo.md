# International English game search

The active catalogue contains 13 browser editions and 29 owner-selected Google Play listings. Blockade is the browser edition from `Ayush-Garg-1/blockade`, matched to `com.blockade.board.game`. Its `/play/blockade` page must return 200 after production deployment; a local build alone does not publish it.

The browser collection remains labelled **Offline Games** at the owner's request. Search titles and English guides describe it as browser/online play accurately: a connection is required to load the game files. The Google Play collection keeps direct store links. Android listings are not automatically playable browser ports.

## Search intent and pages

These are content targets, not measured search-volume or ranking estimates.

| Page | Main English search intent |
| --- | --- |
| `/` | free online games, no-download browser games |
| `/play/puzzle-games` | free online puzzle games, browser puzzle games |
| `/play/board-games` | free online board games, computer and local board games |
| `/play/fruit-games` | fruit merge games, fruit matching games, fruit slicing games |
| `/play/emoji-games` | emoji matching games, English emoji word puzzles |
| `/play/arcade-games` | free online arcade games, timing and slicing games |
| `/play/blockade` | Blockade online, strategy board game, wall strategy game |
| `/play/block-blast` | Block Blast online, 8x8 block puzzle |
| `/play/chess` | free browser chess, chess against a computer, local two-player chess |
| `/play/water-sort` | water sort puzzle online, bottle sorting game |
| `/play/fruit-merge` | fruit drop-and-merge box game |
| `/play/fruit-merge-drop` | Fruit Drop matching puzzle, fruit group merge puzzle |
| `/play/emoji-quiz` | emoji word puzzle online, English emoji quiz |
| `/play/emoji-match` | emoji matching game, related emoji pairs |
| `/play/color-dots` | color dots sorting puzzle, tap dots into rings |
| `/play/knife-hit` | knife throwing game online, spinning target arcade game |
| `/play/fruit-rush` | fruit slicing game online |
| `/play/hole-in` | city eater hole game online |
| `/play/roll-dice` | online dice roller, roll one to six dice |

Every playable page has its own title, description, artwork, original game guide, tips and visible questions. Collection links are crawlable HTML anchors. Related collections and game cards form internal links. Collection structured data uses the same ordering and membership as the displayed catalogue. English game entities declare `inLanguage: en`; the same canonical URLs serve international visitors without invented regional copies or translated pages.

The XML sitemap includes game pages, topic collections and relevant images. Verification files, canonical tags, robots directives and admin/runtime noindex handling remain in place. No fake ratings, traffic figures, keyword-density targets or country-specific business addresses are added.

## Verification and measurement

The homepage now has its own editorial introduction rather than duplicating the `/play` catalogue text. The identical Android catalogue routes `/apps` and `/apps/games` consistently declare `/games` as canonical in initial HTML and client metadata; they remain accessible for old links and are not separate sitemap entries. The `/games` page includes a compact expandable directory linking to all 29 on-site Android game information pages. Matching browser and Android pages link to each other, and related Android games remain within the games catalogue. Game-specific Twitter artwork now stays consistent with Open Graph after hydration. Admin pages retain noindex/nofollow directives both in their initial HTML and after client navigation.

After `npm run build`, run `npm run test:seo`. The checks cover prerendered public routes, canonical tags, one H1 per page, unique titles, sitemap membership, structured data, original game guides, catalogue aliases and internal edition links. Keyword targets in this document are not claims of current ranking.

Check production HTML, every browser runtime and `/sitemap-pages.xml` after deployment. Use Search Console's Pages and Sitemaps reports to inspect crawl/indexing status. Compare real queries, clicks, impressions, CTR and countries over time before changing content targets. Indexing requests and an account verification file do not establish that Google has indexed or ranked a URL.

Google's [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) supports useful original content, clear titles and internal linking. Its [international sites guidance](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites) explains language and regional targeting. Existing Google Analytics remains the measurement setup until the owner's Google Tag Manager legal acceptance and container setup are complete.
