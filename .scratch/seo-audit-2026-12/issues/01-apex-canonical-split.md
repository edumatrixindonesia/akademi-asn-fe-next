# 01. Google keeps apex URLs as canonical for some location pages

Status: done

## Evidence

- URL Inspection, `https://akademi-asn.com/bimbel-cpns/jawa-tengah/kabupaten-klaten`: "Submitted and indexed", `googleCanonical` = the apex URL, `userCanonical` = the www URL, last crawl 2026-11-10.
- Same result for `https://akademi-asn.com/bimbel-cpns/dki-jakarta/kota-jakarta-selatan/jagakarsa` (last crawl 2026-11-11).
- Today both apex URLs return `308` to the www URL. The apex was therefore still answering `200` when Google last crawled it, and the redirect came later.
- Search Console, 2026-11-16 to 2026-12-13: apex URLs still collect clicks, e.g. `akademi-asn.com/bimbel-cpns/jawa-tengah/kabupaten-klaten` (2 clicks, 7 impressions), `…/kota-jakarta-timur/pasar-rebo/cijantung` (1 click, position 2.3).
- Query "bimbel cpns jakarta" (last 3 months): 12 apex URLs and 14 www URLs show impressions, so signals split across two hosts.
- The apex redirect is not in this repo (`proxy.ts` has no host rule); it lives at the hosting layer.

## Proposed fix

No code change. The redirect and the www-only sitemap are already correct; Google has not recrawled the apex URLs since.

1. In Search Console, resubmit `https://www.akademi-asn.com/sitemap.xml`.
2. Export the apex URLs from the Performance report (Pages, filter `https://akademi-asn.com/`). Request indexing for the www version of the top 10 by clicks.
3. Keep the apex `308` permanent. Never serve the apex with `200` again, including on staging hosts that Google can reach.

## Verification

- [ ] `inspect_urls` on the two apex URLs above reports "Page with redirect" and no apex `googleCanonical`.
- [ ] Search Console Pages report, filter `https://akademi-asn.com/`: impressions trend to 0 over 4 to 8 weeks.
- [ ] `curl -sI https://akademi-asn.com/<path>` still returns `308` to `https://www.akademi-asn.com/<path>`.

## Comments

2026-12-16, owner:

- Done: resubmitted `https://www.akademi-asn.com/sitemap.xml` and requested indexing for the www version of the top 10 apex URLs by clicks.
- Verification checkboxes stay open: Google needs 4 to 8 weeks to recrawl. Re-check around 2027-01-27 with `inspect_urls` on the two apex URLs and the Pages report filtered to `https://akademi-asn.com/`.
