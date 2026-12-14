# Visitor and game dashboard

Sign in at `/admin`. Overview now shows first-party guest activity and Google reporting connection status. Existing projects, blogs, inquiries and account controls remain available; the old content summary is under Content management.

The first cards show **Total users (guest IDs)** across all currently stored guest records, **New users today**, **Visitors today**, and returning guests for the selected period. The guest table lists all retained guest IDs independently of the date filter. Today means UTC. Counts reflect retained, non-deleted browser IDs, not lifetime registered people; the retention policy still applies.

The light admin interface has dedicated Overview, Offline Games, Guest users and Google reports pages. Game performance always includes the complete catalogue, with zeros for games without recorded activity. Offline-game visitors are distinct browsers that opened that specific game page or started it; players are distinct browsers with a successful embedded start. Card clicks and Play Store clicks stay separate. Historic page-view events are attributed from their game-page path, so older direct visits are included even when they lacked a game ID. Each Offline Game has a paginated visitor detail report. Game tables support search, sorting and CSV export; overview refreshes every 30 seconds without clearing current game filters.

## First-party activity

On a production visit, `/api/traffic/guest` issues a random, HMAC-signed, HTTP-only, Secure, SameSite=Lax cookie scoped to `/api/traffic`. MongoDB stores the guest under a UUID. Subsequent visits from that browser keep the same ID; clearing cookies or changing browsers creates another guest. This is not a real-name account or a count of verified people.

The client records public page views, browser game link clicks, games which finish loading in the embedded player, and Google Play outbound clicks. Game starts count once per player-page mount, not once per restart or game round. Direct Open game runtime links are not claimed as successfully loaded embedded starts. Outbound clicks are not installations. A session rolls after 30 minutes of inactivity. Event UUIDs make network retries idempotent. Admin and contact paths, known bot user agents, Do Not Track, Global Privacy Control and local opt-out are excluded. Counts can differ from GA4 because of privacy controls, blocking and different session/identity methods. Tracking starts on deployment; it does not recreate historical traffic.

The API accepts only catalogue game IDs and four event types. It ignores supplied guest IDs; signed cookies determine ownership. Existing origin/custom-header checks, request limits and admin session authentication apply. No raw IP, full user agent, query string, search term, email or name is stored in these collections. Rate limiting can hold IP keys transiently in memory. Referrers are reduced to hostnames.

MongoDB TTL indexes expire activity events after 90 days and guest records after 180 days of inactivity. TTL removal is asynchronous. `/privacy` provides opt-out and deletion for the current browser guest record and events, with separate clarification about Google Analytics. IDs/counters are private to authenticated admin APIs; no public visitor directory exists.

Set a stable server-only `GUEST_COOKIE_SECRET` for independent cookie signing. Without it the MongoDB connection string is the signing secret. Rotating either invalidates prior guest cookies, so counts can change.

## Automatic Google reports

Being signed in to Google in Chrome does not authenticate a Vercel server. Automatic reports use read-only Google APIs and require provider access:

1. Create or select a Google Cloud project and enable **Google Analytics Data API** and **Google Search Console API**.
2. Create a service account, then a JSON key for it. Keep that key out of source control, frontend variables, screenshots and chat.
3. Google Analytics → Admin → Property access management: add the service account email with **Viewer** permission on property **555038237**. This numeric ID comes from the owner's existing property link; it is not the G- measurement ID.
4. Search Console → Settings → Users and permissions: grant the same service account access to **https://smartxapp-studio.vercel.app/**.
5. Add the complete JSON as Vercel's server-only `GOOGLE_SERVICE_ACCOUNT_JSON` environment variable. Set `GA4_PROPERTY_ID=555038237` and `SEARCH_CONSOLE_SITE_URL=https://smartxapp-studio.vercel.app/` if overriding defaults. Redeploy.
6. Open `/admin`. Google report panels show GA4 users/sessions/page views, countries/channels and Search Console clicks/impressions/query positions/landing pages/countries. Each service can report an access failure independently.

Service account keys and access tokens are never returned to the browser. Reports cache for five minutes within a server instance; missing credentials are shown as **not connected**, not as zero traffic. Google data covers complete UTC dates through yesterday; Search Console finalized data may lag. Query rows are limited to the top 20, and Google may omit anonymized queries. Average positions are not fixed SERP ranks.

Official references: [GA4 reporting](https://developers.google.com/analytics/devguides/reporting/data/v1/basics), [GA4 authorization setup](https://developers.google.com/analytics/devguides/reporting/data/v1/quickstart), [Search Console API](https://developers.google.com/webmaster-tools/v1/searchanalytics/query).

## Administrator password recovery

If the current password is lost, the deployment owner can set server-only `ADMIN_PASSWORD_RESET_HASH` (the existing salted scrypt format) and a new unique `ADMIN_PASSWORD_RESET_VERSION`, then redeploy. Database initialization updates the configured administrator once per version and revokes that administrator's sessions. It records the completed version so subsequent Account password changes are preserved across cold starts. Recovery has no public HTTP endpoint. Never put a plaintext password or the recovery hash in Git or a frontend environment variable.
