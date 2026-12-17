# 05. /bimbel-cpns is not relevant for "bimbel asn"

Status: done

## Problem Statement

"bimbel asn" is the query with the most impressions on `/bimbel-cpns`, but the page ranks far down for it. The word "ASN" appears on the page only inside the brand name "Akademi ASN", so Google has little reason to treat the page as a match. The meta title is also over length (72 characters), and the Materi h2 on exam-track location pages does not name the location, which weakens their local relevance.

Search Console, 2026-09-14 to 2026-12-14:

| Query | Page | Impressions | Position |
| --- | --- | --- | --- |
| bimbel asn | `/bimbel-cpns` | 14 | 81.2 |
| bimbel asn | `/` | 10 | 68.8 |
| bimbel asn | about a dozen CPNS location pages (mostly Bekasi) | 1 to 7 each | 16 to 100 |
| bimbel cpns terbaik | `/bimbel-cpns` | 7 | 84.7 |

No other page shows impressions for "bimbel cpns terbaik", so the homepage h1 ("Bimbel CPNS Terbaik …") is not competing for it yet. The position, not the CTR, is the gap, as on `/bimbel-pppk` (commit `ceab6df`).

## Solution

Make `/bimbel-cpns` the one page that targets "bimbel asn" with accurate copy: ASN is PNS plus PPPK, so the page says "bimbel ASN jalur CPNS" and never treats ASN as a synonym for CPNS (see **ASN** in `CONTEXT.md`). Shorten the meta title to the pattern `/bimbel-pppk` already uses. Separately, name the location in the Materi h2 on every CPNS, PPPK, and BUMN location page.

## User Stories

1. As a candidate searching "bimbel asn", I want to find a page that says it offers ASN tutoring, so that I know it matches what I am looking for.
2. As a candidate who knows CPNS is one route into ASN, I want the page to say "bimbel ASN jalur CPNS", so that I am not misled into thinking it also covers PPPK.
3. As a candidate reading search results, I want a title that is not cut off, so that I can read the whole offer before I click.
4. As a candidate landing on `/bimbel-cpns`, I want the first paragraph under the h1 to say what the tutoring covers (SKD and SKB, TWK, TIU, TKP, tryout CAT, tutor support), so that I can decide quickly whether to stay.
5. As a candidate scanning the page, I want the Materi section heading to name "Bimbel ASN Jalur CPNS", so that the heading matches the term I searched for.
6. As a candidate searching "bimbel cpns <city>", I want the Materi heading on the CPNS location page to name my city, so that I see the program is offered where I live.
7. As a candidate searching "bimbel pppk <city>", I want the Materi heading on the PPPK location page to name my city, so that I see the program is offered where I live.
8. As a candidate searching "bimbel bumn <city>", I want the Materi heading on the BUMN location page to name my city, so that I see the program is offered where I live.
9. As a candidate on a district or village page, I want the Materi heading to name the location the same way the Keunggulan and Paket Program headings do, so that the page reads consistently.
10. As the site owner, I want "ASN" to stay off the location pages, so that they do not compete with `/bimbel-cpns` for "bimbel asn".
11. As the site owner, I want the home location pages left unchanged, so that they do not compete harder with the CPNS family for "bimbel cpns <city>" (issue 02).
12. As the site owner, I want the homepage h1 left unchanged, so that the homepage keeps the position it ranks at today (issue 02).
13. As the site owner, I want the h1 on `/bimbel-cpns` left unchanged, so that only the meta title changes and the visible headline stays stable.
14. As the site owner, I want the FAQ h2 left unchanged, so that the change stays small and measurable.
15. As the site owner, I want the Materi description text left unchanged on location pages, so that only the text that names the location changes.
16. As the site owner, I want the existing "Bimbel CPNS" links in the Artikel `materi-tkp-cpns` and `cpns-2027` left where they are, so that I do not add redundant links.
17. As the site owner, I want a recheck of "bimbel asn" and "bimbel cpns terbaik" in Search Console 4 to 6 weeks after deploy, so that I know whether the change worked and whether the homepage h1 needs another look.
18. As a crawler, I want the new copy in the server-rendered HTML, so that it is indexed without JavaScript.

## Implementation Decisions

- **Meta title, `/bimbel-cpns`**: `Bimbel CPNS Online & Offline Terbaik | Akademi ASN` (51 characters). Meta description unchanged.
- **h1, `/bimbel-cpns`**: unchanged (`Bimbel CPNS Online & Offline Terbaik untuk Persiapan SKD & SKB`).
- **Jumbotron description, `/bimbel-cpns`**: `Bimbel ASN jalur CPNS dengan kelas intensif persiapan SKD dan SKB. Materi TWK, TIU, TKP, latihan soal, tryout CAT, serta pendampingan tutor.` CPNS location pages already override this description, so only `/bimbel-cpns` changes.
- **Materi h2, `/bimbel-cpns`**: `Program Bimbel ASN Jalur CPNS untuk Persiapan SKD dan SKB`, set on the `materiCpns` entry.
- **Materi h2, exam-track location pages**: three new data functions following the `<section><Page>Location` convention, each spreading its landing entry and overriding only `title`:
  - `materiCpnsLocation`: `Program Bimbel CPNS di ${location} untuk Persiapan SKD dan SKB`
  - `materiPppkLocation`: `Program Bimbel PPPK di ${location} untuk Guru, Tenaga Kesehatan, dan Teknis`
  - `materiBumnLocation`: `Program Bimbel BUMN di ${location} untuk Rekrutmen Bersama BUMN`
- `${location}` is the `locationLabel` of the page, the same label the Keunggulan and Paket Program headings use (for example "Bandung Jawa Barat" on `/bimbel-cpns/jawa-barat/kota-bandung`).
- The CPNS, PPPK, and BUMN location pages switch to these functions. Because the CPNS location page stops using `materiCpns`, the "ASN" h2 does not reach any location page.
- `materiPppk`, `materiBumn`, `materiHome`, and the home location page are unchanged on their own pages.
- The FAQ h2 and the homepage h1 are unchanged.
- No ADR: every change is copy and easy to reverse.

## Testing Decisions

- A good test reads the served HTML the way a crawler does and asserts the visible title and headings, not data entries or component internals.
- Seam: the existing served-HTML suite in `tests/location-html.test.js`, run with `bun test` against a running server (`TEST_BASE_URL`). No new seam.
- Extend the test "a location page names the location in the intro and section variants" to assert the Materi h2 on `/bimbel-cpns/jawa-barat/kota-bandung` names the label and does not contain "ASN".
- Add one PPPK and one BUMN location page assertion for the Materi h2 (for example the Coblong and Gambir pages already in the `pages` list).
- Add one `/bimbel-cpns` landing assertion: the `<title>` is 60 characters or fewer, the Materi h2 contains "Bimbel ASN Jalur CPNS", and the h1 is unchanged.
- Prior art: issue 02 added title and description length assertions to the same file and to `tests/home-html.test.js` (commit `f170dd3`).
- `bun run lint` and `bun run typecheck` pass.

## Out of Scope

- Targeting "bimbel asn" on the homepage or on location pages.
- Any change to the homepage h1, the home location pages, the `/bimbel-cpns` h1, or the meta description.
- The FAQ h2.
- New links from the Artikel `materi-tkp-cpns` and `cpns-2027`: both already link to `/bimbel-cpns` with the text "Bimbel CPNS" (since 2026-10-15 and 2026-10-20).
- Meta titles of location pages.

## Further Notes

- Releasing the location Materi h2 now overlaps with the verification window of issue 03 (deployed 2026-12-16, 6 to 8 weeks), which measures "bimbel cpns <city>" on the same pages. The owner accepted that issue 03's result will be less clear.
- Search volume for "bimbel asn" outside Search Console was not checked (it costs OpenSEO credits).

## Verification

- [x] `bun run lint` and `bun run typecheck` pass.
- [x] Served-HTML tests above pass against a local build.
- [ ] On staging: `/bimbel-cpns` title is 51 characters, the Jumbotron description and Materi h2 contain "ASN", and no CPNS location page contains "Bimbel ASN".
- [ ] Around 2027-01-28, Search Console (query plus page): position of "bimbel asn" on `/bimbel-cpns` versus 81.2, and whether the homepage starts to show impressions for "bimbel cpns terbaik".

## Comments

2026-12-17, owner decisions (grilling session):

- Q1: only `/bimbel-cpns` targets "bimbel asn", with copy that does not equate ASN with CPNS.
- Q2: title `Bimbel CPNS Online & Offline Terbaik | Akademi ASN`; h1 unchanged.
- Q3: no new Artikel links; the existing ones stay.
- Q4: homepage h1 unchanged; "bimbel cpns terbaik" is rechecked after 4 to 6 weeks.
- Q5: "ASN" goes in the Jumbotron description and in an h2.
- Q6: tracked as issue 05 of the December audit.
- Q7: `/bimbel-cpns` gets the ASN h2; location pages get a Materi h2 that names the location.
- Q8: the Materi h2, not the FAQ h2.
- Q9: Jumbotron description as written above.
- Q10: release everything now, accepting the overlap with issue 03.
- Q11: location Materi h2 for CPNS, PPPK, and BUMN.
- Q12: home location pages unchanged.
- Q13: the three location h2 texts above.

2026-12-17, implementation:

- Done as specified. `materiCpnsLocation`, `materiPppkLocation`, and `materiBumnLocation` take the page's `locationLabel`, the same label as the Keunggulan heading.
- The new served-HTML assertions pass against `next dev` and against a local production build (`next build` + `next start`, region-service read from production, read-only).
- The three "renders a location page" tests in `tests/location-html.test.js` expected the location meta titles from before `a323dbb` (2026-11-20). Their expectations now match the current titles; the titles themselves are unchanged.
- Full suite: 120/120 pass under `bun dev`. Against the production build, the four draft-fixture Artikel tests fail by design (the fixture exists only under `bun dev`).
