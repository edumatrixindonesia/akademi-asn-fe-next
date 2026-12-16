# 03. City queries spread across district and village pages

Status: done

## Evidence

Search Console, 2026-09-13 to 2026-12-13, query "bimbel cpns jakarta":

- 26 URLs show impressions: district and village pages on both hosts, positions 4 to 90.
- The province page `/bimbel-cpns/dki-jakarta` does not appear. The best city pages: `/bimbel-cpns/dki-jakarta/kota-jakarta-utara` (6.7), `/bimbel-cpns/dki-jakarta/kota-jakarta-selatan/jagakarsa` (8.7).

Same pattern for "bimbel cpns semarang" (district pages `pedurungan` 3, `tugu` 4, `kabupaten-semarang/pabelan` 5) and "bimbel cpns bandung" (district pages 4 to 46). No city or regency page is the clear target.

## Question for the owner

Which page should rank for "bimbel cpns <city>": the city/regency page or the province page? ADR 0001 sets page depth but not which level owns the city query.

Options to evaluate once decided (no change before then):

- Link from each district and village page to its city page with the anchor "Bimbel CPNS <city>" (Breadcrumb and Lokasi Lain may already do part of this).
- Write a hand-written intro for the city pages that already get impressions (Jakarta's five cities, Semarang, Bandung, Pekanbaru), outside the 72 intro regions.

## Verification

- [ ] Search Console, query plus page, for each target query: one main URL holds most impressions, and its average position goes up over 6 to 8 weeks.

## Comments

2026-12-16, owner decisions:

- The city/regency page owns "bimbel cpns <city>" (e.g. `/bimbel-cpns/jawa-tengah/kota-semarang`), not the province page.
- Add one contextual link from every district and village page to its city/regency page in the same family (home, CPNS, PPPK, BUMN). The anchor follows the family, e.g. "Bimbel CPNS di Semarang" on CPNS, "Bimbel CPNS PPPK BUMN di Semarang" on home (match issue 02 wording). The agent picks the placement (below the intro or Jangkauan). Today the only link is the breadcrumb, anchor "Semarang".
- Correction to the draft: the five Jakarta cities, Kota Semarang, and Kota Bandung already have hand-written intros in `data/intro.ts`; they are inside the 72 intro regions.
- No intro for Kota Pekanbaru: it is outside the 72 regions (ADR 0001) and has 3 impressions.

2026-12-16, implementation:

- The Intro on every district and village page ends with "Lihat juga <a>{track} di {city}</a>.", linking to the city/regency page in the same family (`cityLink` in `components/sections/intro.tsx`, built in `introLocation`, `data/intro.ts`). Province and regency pages get no link.
- Checked on a local dev server (production region-service): CPNS, home, PPPK, and BUMN district and village pages link to the right city page. Links always resolve inside the page set: ancestors come from the location tree, and every regency has a page (ADR 0001).
- The verification checkbox stays open: it needs 6 to 8 weeks of Search Console data after deploy.
