# Business facts

Business numbers shown on the site. Code cannot verify that they stay true, so each one has an owner. Change a value in its source; copies derive from it where marked.

| Fact | Value | Appears in | Source | Approved | Owner |
| --- | --- | --- | --- | --- | --- |
| Alumni count | 15.000+ alumni | `data/jumbotron.ts` | Akademi ASN | 2026-10-05 | Dimas Maulana |
| Tryout questions | 500+ soal | `data/produk-unggulan.ts`, `data/faq.ts`, `app/tryout/page.tsx` | Akademi ASN | 2026-10-05 | Dimas Maulana |
| E-Book pages | 300+ halaman | `data/produk-unggulan.ts`, `data/faq.ts` | Akademi ASN | 2026-10-05 | Dimas Maulana |
| Sold: E-Modul Lolos CPNS & PPPK | 240 | `data/daftar-produk.ts` | Akademi ASN | 2026-10-08 | Dimas Maulana |
| Sold: Modul Lolos CPNS & PPPK | 160 | `data/daftar-produk.ts` | Akademi ASN | 2026-10-08 | Dimas Maulana |
| Sold: Paket Tryout SKD | 400 | `data/daftar-produk.ts` | Akademi ASN | 2026-10-08 | Dimas Maulana |
| Sold: Buku Fisik BUMN Lengkap | 80 | `data/daftar-produk.ts` | Akademi ASN | 2026-10-08 | Dimas Maulana |
| Paket Optima | Online Rp2.200.000, Offline Rp2.500.000, 10 sesi x 90 menit | `paketPrivat` in `data/paket-program.ts`; FAQ derives from it | Akademi ASN | 2026-11-07 | Dimas Maulana |
| Paket Maxima | Online Rp3.080.000, Offline Rp3.430.000, 14 sesi x 90 menit | `paketPrivat` in `data/paket-program.ts`; FAQ derives from it | Akademi ASN | 2026-11-07 | Dimas Maulana |
| Paket Ultima | Online Rp4.180.000, Offline Rp4.650.000, 20 sesi x 90 menit | `paketPrivat` in `data/paket-program.ts`; FAQ derives from it | Akademi ASN | 2026-11-07 | Dimas Maulana |

Other single sources: office address and opening hours in `data/contact.ts` (`officeAddress`, `officeHours`), selection year in `data/tahun-seleksi.ts`.

## Product catalog approval: 2026-10-08

The figures approved on 2026-10-06 had more ratings than sales for three products. On 2026-10-08 the site owner supplied corrected sales and rating counts, both totalled across the same sales channels (listed below), and stated they are real data. The internal sales and review records were not accessed by the agent. Every rating count must stay at or below the sales count, and every written review count at or below the rating count. Do not derive one figure from another. Source: `data/daftar-produk.ts`.

| Product | Average rating (1–5) | Rating count | Written review count | Channels | Format and access |
| --- | --- | --- | --- | --- | --- |
| E-Modul Lolos CPNS & PPPK | 4.8 | 160 | 45 | WhatsApp, Instagram, Threads | PDF, approximately 250 pages, lifetime access |
| Modul Lolos CPNS & PPPK | 4.9 | 132 | 30 | WhatsApp, Instagram, Threads | Printed book, approximately 400 pages |
| Paket Tryout SKD | 4.7 | 320 | 110 | WhatsApp, TikTok | Five CAT practice packages, one year from activation |
| Buku Fisik BUMN Lengkap | 4.9 | 64 | 25 | Instagram, Threads | Printed book, approximately 350 pages |

Individual review author names for these four catalog products are not yet available, so no individual Review schema is published for them. The example support phone number in the supplied text is not added as an official support number; existing consultation links remain the contact route.

## Tryout page reviews: 2026-10-08

The three products on the Tryout page (Tryout CPNS, E-Book Modul CPNS, Paket Hemat Komplit) publish real customer reviews with initials as author names. Consent is on file; sources are kept in `docs/private/ulasan-sumber.md` (gitignored). Source: `data/product-details.ts`. These products are separate from the four catalog products above, whose individual reviews remain unpublished. The Tryout page `aggregateRating` is computed from the visible reviews, because no full rating totals exist for those three products.

## Shipping and returns withdrawn: 2026-10-08

After discussion with management, the owner withdrew the shipping and return terms approved earlier (2026-10-06 and 2026-10-08). Akademi ASN currently has no shipping policy and does not accept returns. The `/kebijakan-pengiriman-dan-pengembalian` page, its footer link and sitemap entry, and every delivery and return term were removed. Product JSON-LD publishes no `shippingDetails` or offer-level `hasMerchantReturnPolicy`; tests assert their absence. The no-returns fact is published once, as an organization-level `MerchantReturnNotPermitted` policy in `organizationJsonLd` (`app/shared-metadata.ts`). Do not add shipping terms until management approves a shipping policy.

The support email `edumatrix.id@gmail.com` (`supportEmail` in `data/contact.ts`) stays approved but is not shown on any page.

## Profil Google decisions: 2026-12-26

Akademi ASN had no Google Business Profile on this date. The owner agreed on the points below; the manager creates the profile.

- **Name:** `Akademi ASN`, with no added keywords, tagline or city. [Google's name rules](https://support.google.com/business/answer/3038177) forbid them and can suspend the profile.
- **Type:** service-area business with the address hidden. The only permanent sign at the office says "Edumatrix Indonesia", and Google allows a visible address only with a sign that matches the profile name. The address can be shown once an Akademi ASN sign is up.
- **Separate from Edumatrix:** Edumatrix already has a profile at the same address, with the phone number `0812-1552-3902`, which Akademi ASN also used until this date. The owner confirmed that Akademi ASN has its own programs, admins and enrolment.
- **Phone:** `0857-1221-7876` (Ista), because Edumatrix publishes the old number. It must stay equal to `callCenterPhone` in `data/contact.ts`.
- **Service areas:** Kota Yogyakarta, Sleman, Bantul, Kulon Progo, Gunungkidul, Magelang, Klaten, Wonogiri, Boyolali, Surakarta.
- **Status:** created and verified on 2026-12-26 (reported by the owner). No address is set. The map centres on Klaten, most likely because Klaten lies in the middle of the ten service areas; it is not an input error.
- **Links:** the profile is `https://www.google.com/maps?cid=17170285847649807950` (in `sameAs`, `app/shared-metadata.ts`). Students leave a review at `https://g.page/r/CU5uFaEBHEnuEBI/review`.
