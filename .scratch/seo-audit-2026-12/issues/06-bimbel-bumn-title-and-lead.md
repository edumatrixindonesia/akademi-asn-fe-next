# 06. /bimbel-bumn: shorten the title and name "online" and "les" in the lead

Status: done

## Why this page

- `/bimbel-bumn` is a landing page: every visit can end in Konsultasi ("Daftar Sekarang"). Blog pages with more impressions (`/blog/gaji-pppk`, 164) are informational and convert less.
- Its main query, "bimbel bumn", ranks at 29.3, closer to page 1 than "bimbel pppk" on `/bimbel-pppk` (66.2) or "bimbel cpns" on `/bimbel-cpns` (68.9).
- It was not touched by the 2026-12-17 deploy (`ceab6df`, `d29f844`, `f37bdd4`), so its result can be read on its own. Only the BUMN location pages got a Materi h2 change in `d29f844`.
- Google Analytics is not connected to OpenSEO, so no conversion data was available. The choice rests on query intent and position.

## Baseline (Search Console, `sc-domain:akademi-asn.com`, web, pulled 2026-12-17)

Page `https://www.akademi-asn.com/bimbel-bumn`:

| Window | Clicks | Impressions | CTR | Avg position |
| --- | --- | --- | --- | --- |
| 2026-09-14 to 2026-12-14 (3 months) | 0 | 21 | 0% | 31.7 |
| 2026-11-17 to 2026-12-14 (28 days) | 0 | 17 | 0% | 30.6 |

Queries, 3 months:

| Query | Impressions | Avg position |
| --- | --- | --- |
| bimbel bumn | 9 | 29.8 |
| bimbel bumn online | 3 | 34.3 |
| bimbel bumn terbaik | 2 | 42 |
| bimbel bumn 2025 | 1 | 38 |

Queries, 28 days: "bimbel bumn" 8 at 29.3, "bimbel bumn online" 2 at 33.5, "bimbel bumn terbaik" 1 at 46.

Elsewhere on the site, "les bumn" (1 impression each on a legacy URL and a Konsultasi URL) and "kursus tes bumn" (1 each on `/produk` and `/tryout`) show demand that `/bimbel-bumn` does not answer: neither word is on the page.

## Change (draft)

| Field | Before | After |
| --- | --- | --- |
| Meta title (`app/(site)/bimbel-bumn/page.tsx`) | `Bimbel BUMN Terbaik - Persiapan Tes RBB TKD & AKHLAK \| Akademi ASN` (66 characters) | `Bimbel BUMN Online & Offline Terbaik \| Akademi ASN` (50) |
| h1 | `Bimbel BUMN untuk Persiapan Tes Rekrutmen Bersama BUMN` | unchanged |
| Jumbotron lead (`jumbotronBumn`, `data/jumbotron.ts`) | `Persiapkan TKD, AKHLAK, Wawasan Kebangsaan, Bahasa Inggris, dan Learning Agility bersama tutor melalui kelas online maupun les privat yang disesuaikan dengan kebutuhan belajar Anda.` | `Bimbel BUMN online dan les BUMN privat untuk persiapan Rekrutmen Bersama BUMN. Pelajari TKD, AKHLAK, Wawasan Kebangsaan, Bahasa Inggris, dan Learning Agility bersama tutor, lengkap dengan latihan soal dan tryout.` |
| Meta description | unchanged (already says "bimbel BUMN online & privat") | unchanged |

- The title follows the pattern of `/bimbel-pppk` (`ceab6df`) and `/bimbel-cpns` (`d29f844`). "Offline" is accurate: Paket Privat has offline prices (`docs/business-facts.md`).
- "RBB TKD & AKHLAK" leaves the title: no query on this page uses those words. TKD and AKHLAK stay in the lead, the Materi list, and the meta description.
- The h1 stays, as the owner decided for `/bimbel-cpns`, so only the title and lead change and the result is easier to read.
- BUMN location pages are unaffected: `jumbotronBumnLocation` overrides the lead and the location title is built separately.

## Verification

- [x] `bun run lint` and `bun run typecheck` pass.
- [x] Local production build (`next build` + `next start`, region-service read from production, read-only): `/bimbel-bumn` serves the new title (50 characters), one h1 with the unchanged text, and the new lead. `/bimbel-bumn/dki-jakarta/kota-jakarta-pusat/gambir/gambir` keeps its old title and does not contain the new lead.
- [x] `tests/location-html.test.js` (new test for `/bimbel-bumn`), `tests/home-html.test.js`, `tests/artikel-terbaru-html.test.js`: 28/28 pass against that build.
- [x] Staging: none exists. Check production with `curl -s https://www.akademi-asn.com/bimbel-bumn | grep -o '<title>[^<]*'` after deploy.
- [ ] Day 28 (14 January 2027) and day 56 (11 February 2027) after deploy: page impressions and average position against the 28-day baseline (17 impressions, position 30.6), and the position of "bimbel bumn" against 29.3.

## Evaluation rule (owner approved 30 December 2026)

Same as the pppk paruh waktu title test: roll back only if impressions drop more than 30% and average position worsens by more than 3. Record CTR but do not use it as a trigger: the volume is too low.

## Comments

2026-12-30:

- Commit `0f16457` was pushed on 2026-12-17 at 14:01 WIB. Production serves the new title and the new lead (checked 2026-12-30).
- The day 28 and day 56 checkbox stays open until those evaluations are done.
- `553af08` (pushed 2026-12-26) also added main city links to the exam-track pages, including `/bimbel-bumn`. Read the evaluation with that in mind: the result no longer isolates the title and lead.
