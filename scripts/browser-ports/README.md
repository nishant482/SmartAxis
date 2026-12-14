# Browser editions

Thirteen browser games are listed in the site catalogue. MAGNET SHIFT is retired; legacy links redirect to /play. The shared Flutter renderer lives at /playable/engine/canvaskit/.

Each manifest entry records the original owner repository and revision. Adapter patches remove native ad, notification and purchase initialization. Rewarded benefits are not granted without an ad. Source clones stay private.

For Fruit Rush and Emoji Quiz, copy assets/browser-emoji from the corresponding public runtime's assets/assets directory into the source assets directory. These bundled Noto Emoji v2.047 PNGs include their Apache license. Emoji Quiz also requires assets/browser_levels.json (30 local puzzles per mode), available in its public runtime. Include those assets in pubspec.yaml as shown by the patch. Cloud progress and production Firebase are not used by the browser edition.

Apply a patch in an isolated source checkout, add a minimal Flutter web entry and build with Flutter 3.50.2: flutter build web --release --no-wasm-dry-run --no-web-resources-cdn --base-href /playable/SLUG/. Import build/web using node scripts/import-browser-game.mjs SLUG PATH_TO_BUILD_WEB. This adds isolated browser saves, startup feedback and noindex directives.

Block Blast, Color Dots Match and Knife Hit use the original mobile game logic and artwork. Their patches remove native notifications, ads and purchases without granting ad rewards. Color Dots keeps the original bundled campaign and deterministic generator, scheduled on the browser event queue instead of unsupported Dart isolates. Sound preloading has a timeout so browser autoplay restrictions cannot block the game menu.

Blockade maps to com.blockade.board.game. The original rules, bot logic, pass-and-play modes and local match saves are preserved. Its adapter replaces native ad, notification and review services; ad rewards are not granted. The portrait player fits the full original 390×780 viewport, and the bundled Lilita One font retains its OFL license.
