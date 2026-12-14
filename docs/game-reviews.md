# Moderated Offline Game reviews

The 13 browser player pages now include Player reviews. The form unlocks when the embedded game reports readiness. A player can submit a 1–5 star rating, an optional nickname and 10–1,000 characters of feedback. The form sends to the private moderation queue; it does not publish immediately.

Open `/admin/reviews` → Game reviews. Pending is the default view. Filter by game or status; approve to publish on the matching player page, reject to keep private, or hide an approved review to return it to pending. Delete permanently removes a review. Counts reflect the selected game. All ratings use the same moderation actions, including low star ratings.

Public review queries always filter `status: approved` on the server and return only nickname, rating, text, review ID and publication date. Pending/rejected bodies, reviewer ownership hashes and admin moderation details are not public. The displayed count and average include approved reviews only. No sample/fake reviews or search rating markup is seeded.

A separate signed, HTTP-only, SameSite=Lax review cookie lasts up to 180 days. It is created when the player chooses Write a review and does not depend on analytics consent, guest tracking or Do Not Track. Submissions need a short-lived signed ticket bound to this cookie and game. A database unique index permits one review per game per browser identity. Clearing cookies can create a new identity; this is not a verified-person or completed-round guarantee. Game readiness is a client-side signal, not tamper-proof evidence of a completed play session.

Existing origin/custom-header checks protect mutations. Public endpoints are rate-limited. Ratings and browser-game IDs are validated; client-supplied publication status is ignored. Comments are plain text rendered through React, not HTML. The authenticated moderation API can change publication status but does not rewrite a player's rating or comment.

The privacy page describes review storage and has Delete my game reviews for the current browser's review cookie. This removes that browser's pending, rejected and approved reviews and clears its cookie. It is separate from guest analytics deletion. If the cookie is lost, use the published support contact with identifying review details.

Run `npm run test:reviews` for disposable MongoDB integration tests covering authorization, unpublished privacy, invalid ratings/tickets, duplicate prevention, publication/hide/rejection, ownership and deletion.
