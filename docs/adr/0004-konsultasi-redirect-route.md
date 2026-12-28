# 4. Konsultasi links go through a redirect route

Date: 2026-10-14

## Status

Accepted. Amended 2026-10-21, 2026-12-03 and 2026-12-28: see the amendments below.

## Context

The Admin Konsultasi now rotates per Giliran Konsultasi (08.00, 13.00, 17.00 WIB) instead of per day. Before this change, pages embedded the WhatsApp URL of the current admin and used ISR with `revalidate = 86400`. Under that setup, a page only changes admin when it is regenerated, so a switch at a fixed hour cannot be exact, and two pages can show different admins at the same time. Issue 05 (`.scratch/jangkauan-lokasi/issues/05-daily-konsultasi-rotation.md`) accepted that drift for a daily rotation. It is not acceptable for three Giliran a day.

## Decision

- Every Konsultasi link points to the internal route `/konsultasi?topik=<topic>`. The route picks the Admin Konsultasi at click time and redirects to WhatsApp.
- Pages render no client JS for Konsultasi. Since the rotation no longer depends on regeneration, `revalidate` goes from 86400 to 604800, matching the region-service cache.
- `robots.txt` disallows `/konsultasi`.
- The rotation is anchored to a fixed point: the 08.00 WIB Giliran on 2026-10-15 belongs to Asyah. From there, the order continues across days (Asyah, Nevita, Putri, Ista, ...).

## Considered options

- **Keep WhatsApp URLs in the HTML, set `revalidate = 14400`**: rejected. The switch would still be late by up to the revalidate period, pages would still disagree, and ~12,000 location pages would regenerate six times more often on the server that serves the site. Slower responses can lower Google's crawl rate.
- **Client component that swaps the `href`**: rejected. It adds client JS to every landing page, which works against Core Web Vitals.

## Consequences

- SEO is neutral: the old links pointed to `api.whatsapp.com` and passed no ranking value either. The `Disallow` keeps Googlebot from spending crawl budget on `/konsultasi` variants. Search Console will list them as "Blocked by robots.txt", which is expected.
- Do not lower `revalidate` to make the rotation faster. The redirect route already makes it exact.
- An edit to a location page's region data can take up to 7 days to show.
- The Nomor Call Center is unchanged and still links straight to its own WhatsApp number.

## Amendment (2026-10-21)

The Giliran Konsultasi changed from three a day (08.00, 13.00, 17.00 WIB) to two 12-hour Giliran starting at 00.00 and 12.00 WIB. The redirect route itself is unchanged.

- New anchor: the 00.00 WIB Giliran on 2026-10-22 belongs to Nevita. Nevita follows Asyah, who held the last 17.00 WIB Giliran of the old schedule (2026-10-21), so the order continues.
- Each day skips one admin: the order advances by 3 per day, not 2. With 4 admins and 2 Giliran a day, a plain cycle would pin Asyah and Putri to 00.00 and Nevita and Ista to 12.00 forever. A step of 1 per day was rejected because the same admin would hold two Giliran in a row (24 hours). With the skip, every admin holds one 00.00 and one 12.00 Giliran every 4 days.
- Between deploy and 2026-10-22 00.00 WIB, the admin may jump by one compared with the old schedule. This was accepted.

## Amendment (2026-12-03)

Pages now ship one small client leaf for Konsultasi tracking: it records the Lead Source and pushes a `Click to Chat` dataLayer event. It still never rewrites an href; the route adds the Penanda Google Ads from a cookie. See `docs/adr/0010-google-ads-lead-source-cookie.md`.

## Amendment (2026-12-28)

The `Disallow` alone did not keep `/konsultasi` variants out of Google. Googlebot does not fetch them (server log, 2026-12-28), but from 2026-11-27 Google indexed more than 100 of them from the links alone, as "Indexed, though blocked by robots.txt". They showed without a snippet for queries such as "bimbel asn" and "les cpns terdekat", in place of the real pages.

- Every Konsultasi link now carries `rel="nofollow"`, so Google stops discovering new variants.
- The `Disallow` stays. Removing it was rejected: Googlebot would then fetch one variant per offer and location, tens of thousands of URLs, while thousands of location pages still wait to be crawled.
- The variants already indexed are removed with a Search Console prefix removal for `https://www.akademi-asn.com/konsultasi`.
