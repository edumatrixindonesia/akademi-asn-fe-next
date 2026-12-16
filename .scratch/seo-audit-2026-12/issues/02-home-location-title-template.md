# 02. Home location title template: over length and competing with /bimbel-cpns

Status: done

Covers audit findings 2 and 3. Both come from one line: `jumbotronHomeText` in `data/jumbotron.ts:10`. The same text is the `h1`, the meta title (`app/(site)/[...locations]/page.tsx:19`), and the start of the meta description.

## Evidence

Over length (OpenSEO audit `3d6fe370-dcbe-4022-8835-a2d9980f8c5b`):

- 50 of 50 crawled titles are over 60 characters: 68 on `/`, 76 to 97 on location pages (`/kepulauan-bangka-belitung` = 97).
- 50 of 50 meta descriptions are over 160 characters: 165 on `/`, 173 to 194 on location pages. The description repeats the full title, so the unique location text is cut early.

Competing pages:

- `/aceh` title: "Bimbel CPNS di Aceh Terbaik Bimbingan Persiapan CPNS PPPK BUMN | Akademi ASN".
- `/bimbel-cpns/aceh` title: "Bimbel CPNS di Aceh Bimbingan SKD [TWK, TIU & TKP] | Akademi ASN".
- Search Console, last 3 months: several queries show a home-family page and a `/bimbel-cpns` page together, both ranking low:
  - "bimbel cpns pekanbaru": `/riau` (38), `/riau/kota-pekanbaru` (82), `/bimbel-cpns/riau/kota-pekanbaru` (53).
  - "bimbel cpns banda aceh": `/aceh` (56), `/bimbel-cpns/aceh/kota-banda-aceh` (38).
  - "bimbel cpns semarang": `/jawa-tengah/kota-semarang` (41), CPNS district pages (3 to 5).

## Proposed fix (owner decides the wording)

Make the home family target the combined term and leave "Bimbel CPNS di <X>" to the CPNS family:

- Meta title, home location: `Bimbel CPNS PPPK BUMN di <X> | Akademi ASN` (about 40 + name length).
- Meta title, home: `Bimbel CPNS PPPK BUMN Terbaik | Akademi ASN` (43).
- Meta description: its own sentence, not the title plus a suffix, at most 155 characters. Mention `<X>` once.
- Decide whether the `h1` changes as well or keeps the current long text. If it keeps it, split `jumbotronHomeText` into separate `h1` and meta fields. The homepage ranks at position 10 for its current text, so a change to the home `h1` needs a before/after check.

## Verification

- [x] `bun run lint` and `bun run typecheck` pass.
- [ ] On staging: `curl -s <staging>/aceh | grep -o '<title>[^<]*'` returns a title of 60 characters or fewer that differs from `/bimbel-cpns/aceh`.
- [ ] New OpenSEO audit (no credits) reports 0 `title-too-long` and 0 `meta-description-too-long` on the home family.
- [ ] After production deploy, 4 to 6 weeks: in Search Console, "bimbel cpns pekanbaru" and "bimbel cpns banda aceh" show one main page each, and its position improves.

## Comments

2026-12-16, owner decisions:

- Meta title, home location: `Bimbel CPNS PPPK BUMN di <X> | Akademi ASN`.
- Meta title, home: `Bimbel CPNS PPPK BUMN Terbaik | Akademi ASN`.
- Meta description: its own sentence, at most 155 characters, names `<X>` once.
- Split `jumbotronHomeText` (`data/jumbotron.ts`) into separate `h1` and meta fields. The home `h1` stays unchanged (the homepage ranks at position 10 with it). The home location `h1` becomes `Bimbel CPNS PPPK BUMN di <X>`.
- Verify on staging before production.

2026-12-16, implementation:

- `jumbotronHomeText` became `jumbotronHomeMeta` (`data/jumbotron.ts`). `jumbotronHome` keeps the old `h1` and lead as literals.
- Checked on a local dev server (production region-service): `/` title 43, `/kepulauan-bangka-belitung` 64, `/dki-jakarta/kota-jakarta-selatan/kebayoran-baru/kramat-pela` 65; every description is 155 characters or fewer. Titles for long location names stay over 60, as accepted.
- Staging, the new OpenSEO audit, and the Search Console check are still open: they need a deploy.
- `tests/location-html.test.js` has three failures from before this change: the `/bimbel-cpns`, `/bimbel-pppk`, and `/bimbel-bumn` title expectations no longer match the live titles.

2026-12-16, owner decision (reverses part of the decision above):

- The Home location meta title and `h1` go back to `Bimbel CPNS di <X> Terbaik Bimbingan Persiapan CPNS PPPK BUMN` (title adds ` | Akademi ASN`). Do not shorten them or change them to `Bimbel CPNS PPPK BUMN di <X>` again, even though audits flag `title-too-long` and the phrase overlaps `/bimbel-cpns/<X>`.
- Unchanged: the homepage `/` title (`Bimbel CPNS PPPK BUMN Terbaik | Akademi ASN`) and `h1`, the short meta description (at most 155 characters), and the Intro link anchors from issue 03.
- The comment on `jumbotronHomeMeta` in `data/jumbotron.ts` records this decision where the title is built.
