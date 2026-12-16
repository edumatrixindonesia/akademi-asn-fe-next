# Technical SEO audit, 2026-12-16

Status: done

Draft for owner review. Nothing here is implemented. Verify each fix on staging before production.

## Run

- Tool: OpenSEO MCP, 0 credits used (500 before, 500 after).
- Project: `1e60fa99-6ec3-40e9-8585-80ff1ee209a0` (Akademi ASN, market Indonesia / `id`).
- Search Console: `sc-domain:akademi-asn.com`, bound to the project; performance read succeeded.
- Audit: `3d6fe370-dcbe-4022-8835-a2d9980f8c5b`, start `https://www.akademi-asn.com/`, `maxPages: 50`, no JS rendering, no Lighthouse. Status `completed` 2026-12-16 07:08 UTC, stop reason `crawl-page-limit`.

## Coverage

- 50 pages crawled, all HTTP 200, all indexable, all in the sitemap, one `h1` each, 0 images missing `alt`.
- 1,106 discovered URLs not crawled. The sitemap lists 12,057 URLs.
- Crawled set: the homepage, 38 home-family province pages (`/aceh` … `/sumatera-utara`), and 11 Aceh regency pages. No `/bimbel-cpns`, `/bimbel-pppk`, `/bimbel-bumn`, or `/blog` page was in the sample. Findings below about those families come from Search Console, not the crawl.
- Audit issue counts: `title-too-long` 50, `meta-description-too-long` 50, `slow-response` 1, `crawl-page-limit` 1. No critical issue, no canonical, noindex, broken-link, or duplicate-title issue.
- Dropped: `slow-response` on `/riau` (1,599 ms). A re-check returned `x-nextjs-cache: HIT` and a 157 ms TTFB, so it was a one-off.
- Dropped: URL Inspection shows breadcrumb items as "Unnamed item". `components/sections/breadcrumb.tsx` emits `name` on every `ListItem`, so this is a Search Console display quirk.

## Findings (top 5, highest impact first)

1. **Google keeps apex URLs as canonical for some location pages.** See `issues/01-apex-canonical-split.md`.
2. **Home-family location pages compete with `/bimbel-cpns` pages for "bimbel cpns <city>".** See `issues/02-home-location-title-template.md`.
3. **Every crawled title and meta description is over length.** Same template as finding 2; fixed in the same issue.
4. **City queries spread across district and village pages.** See `issues/03-city-query-dilution.md`.
5. **Legacy WordPress URLs on the apex host take two redirect hops.** See `issues/04-legacy-redirect-chain.md`.

## URL Inspection summary (Search Console, 2026-12-16)

| URL | Coverage | Google canonical | Declared canonical |
| --- | --- | --- | --- |
| `https://www.akademi-asn.com/` | Submitted and indexed | same | same |
| `https://akademi-asn.com/bimbel-cpns/jawa-tengah/kabupaten-klaten` | Submitted and indexed | **apex URL** | www URL |
| `https://www.akademi-asn.com/bimbel-cpns/jawa-tengah/kabupaten-klaten` | Submitted and indexed | www URL | www URL |
| `https://akademi-asn.com/bimbel-cpns/dki-jakarta/kota-jakarta-selatan/jagakarsa` | Submitted and indexed | **apex URL** | www URL |
| `https://www.akademi-asn.com/bimbel-cpns` | Submitted and indexed | same | same |
| `https://www.akademi-asn.com/bimbel-pppk` | Submitted and indexed | same | same |
| `https://www.akademi-asn.com/bimbel-bumn` | Submitted and indexed | same | same |
| `https://www.akademi-asn.com/aceh` | Submitted and indexed | same | same |
| `https://www.akademi-asn.com/bimbel-cpns/aceh` | Submitted and indexed | same | same |
| `https://www.akademi-asn.com/jawa-tengah/kabupaten-kebumen` | Submitted and indexed | same | same |

## Next audit

Raise coverage without credits: run again with `excludePaths` for the home-family location pages (for example `/aceh`, `/bali`, …) so the 50-page budget reaches `/bimbel-cpns`, `/bimbel-pppk`, `/bimbel-bumn`, and `/blog`.

## Comments

2026-12-16, owner triage:

- The audit report is complete. Work is tracked in the issues, not here.
- 01: `done`. Owner ran the Search Console actions; verification is due around 2027-01-27.
- 02: `ready-for-agent`. Proposed meta wording accepted; `h1` split from meta.
- 03: `ready-for-agent`. City/regency pages own "bimbel cpns <city>"; add one contextual link from district and village pages.
- 04: `wontfix`. Two hops accepted.
