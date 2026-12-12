# Browser editions

Nine browser games are listed in the site catalogue. MAGNET SHIFT is retired; legacy links redirect to /play. The shared Flutter renderer lives at /playable/engine/canvaskit/.

Each manifest entry records the original owner repository and revision. Adapter patches remove native ad, notification and purchase initialization. Rewarded benefits are not granted without an ad. Source clones stay private.

For Fruit Rush and Emoji Quiz, copy assets/browser-emoji from the corresponding public runtime's assets/assets directory into the source assets directory. These bundled Noto Emoji v2.047 PNGs include their Apache license. Emoji Quiz also requires assets/browser_levels.json (30 local puzzles per mode), available in its public runtime. Include those assets in pubspec.yaml as shown by the patch. Cloud progress and production Firebase are not used by the browser edition.

Apply a patch in an isolated source checkout, add a minimal Flutter web entry and build with Flutter 3.50.2: flutter build web --release --no-wasm-dry-run --no-web-resources-cdn --base-href /playable/SLUG/. Import build/web using node scripts/import-browser-game.mjs SLUG PATH_TO_BUILD_WEB. This adds isolated browser saves, startup feedback and noindex directives.
