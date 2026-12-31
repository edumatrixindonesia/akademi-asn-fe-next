# Mobile performance optimization

Deployment: pending owner push and Dokploy deployment on the Hostinger VPS.

The production build at commit `7a11690` reaches 100 in one local Lighthouse run. Three fresh-browser runs score 100, 99, and 99, with a median of 99. Those measurements precede the restored animation frames described below. Performance of the current assets and Google PageSpeed performance 100 for the deployed revision remain unverified.

## Evidence

The [supplied Google PageSpeed report](https://pagespeed.web.dev/analysis/https-www-akademi-asn-com/pmlc78yoov?form_factor=mobile) scores 86, with FCP 1.71 s, LCP 3.75 s, TBT 61 ms, CLS 0, and Speed Index 4.00 s. It has no CrUX field data. An earlier production CLI run already scored 100 before these changes, showing why one run cannot prove consistent production performance.

Local runs for `7a11690` use Lighthouse 13.5.0, a fresh Chrome profile, a 412×823 viewport at DPR 1.75, default simulated Slow 4G (150 ms RTT, 1,638.4 kb/s), and CPU slowdown 4×. A temporary HTTPS/HTTP2 proxy forwards the unchanged local production responses. Only its self-signed certificate is ignored. No assets are blocked and no requests fail. Direct Next.js HTTP/1.1 measurements were kept separate because production serves HTTP/2.

| Run | Performance | FCP | LCP | TBT | CLS |
| --- | --- | --- | --- | --- | --- |
| 1 | 100 | 1.08 s | 1.75 s | 23.5 ms | 0.000 |
| 2 | 99 | 1.11 s | 1.97 s | 83.0 ms | 0.000 |
| 3 | 99 | 1.06 s | 2.26 s | 25.5 ms | 0.000 |

These are lab results, not real-user CWV or a verification of the deployed revision. Google uses a different host and CPU calibration. INP is unavailable; TBT is not reported as INP.

## Changes

- Reduce five animated Keunggulan WebPs from 524,400 bytes (512.1 KiB) to 389,186 bytes (380.1 KiB), a 25.8% reduction.
- Restore every original source frame and its exact delay after the owner reported visibly choppy playback from frame reduction. Frame counts are 33, 61, 24, 25, and 53; loop counts and durations match the original assets. Images remain 112 CSS px and use 196×196 source pixels, matching the mobile DPR.
- Keep Poppins self-hosted, request it through CSS instead of preloading four weights, and use `font-display: optional` with explicit Arial/sans-serif fallback. A slow first visit can retain that fallback for the page, preventing a late font swap.
- Keep page content, metadata, heading hierarchy, image alt text, and the existing hero image priorities. Add a production HTML assertion that fonts are not preloaded.

CSS inlining and lowering foreground hero priority were measured and reverted; they did not justify their costs in the final configuration. No dependency or client JavaScript was added.

## Validation

At `7a11690`, lint, typecheck, production build (177 prerendered pages), 25 related development HTML tests, and the production homepage test pass. Browser checks at that revision pass at 412 px and 1280 px: one h1, canonical and description, all image alt attributes, no horizontal overflow, complete hero images, working mobile menu and Escape close, styled client navigation, and no page errors or HTTP failures.

For the restored-FPS assets, assertions verify all five animations against the original Git assets: exact frame counts, every frame delay, loop counts, and total duration, with animated WebP encoding and 196×196 dimensions. Lint, typecheck, Graphify, and diff checks pass. Component code, paths, and rendered dimensions are unchanged. Build, browser playback, and Lighthouse were not rerun for this asset-only correction.

Raw reports and screenshots remain in ignored `.seo-cache/pages/homepage/final-verified-*.report.*` and `.seo-cache/pages/homepage/*-after*.png`. `SUMMARY.json` preserves the numeric evidence.

## After manual deployment

1. Push and deploy this commit through the existing Dokploy workflow and production environment.
2. Confirm the updated public image sizes, especially Jadwal Belajar (148,868 bytes). The observed production image header is `Cache-Control: public, max-age=0`, so normal revalidation can deliver the updated files.
3. Notify the agent that deployment is complete. Re-run mobile Google PageSpeed multiple times and compare FCP, LCP, TBT, CLS, and the LCP resource breakdown. Continue only from the remaining measured bottleneck.

## Core Web Vitals audit, 2026-12-31

Targets: median mobile TBT under 200 ms and LCP under 2.0 s on five page types, CLS 0, no visual change. Lighthouse 13.5.0, default simulated throttling.

### Production before (median of 3)

| Page | Score | LCP | TBT | CLS |
| --- | --- | --- | --- | --- |
| `/` | 93 | 2.31 s | 258 ms | 0 |
| `/bimbel-cpns` | 96 | 2.16 s | 196 ms | 0 |
| `/bimbel-cpns/aceh/kabupaten-aceh-selatan` | 98 | 2.25 s | 141 ms | 0 |
| `/blog/cara-cek-hasil-seleksi-administrasi-cpns-2026` | 97 | 1.62 s | 182 ms | 0 |
| `/tryout` | 96 | 2.22 s | 171 ms | 0 |

### Local production build over an HTTP/2 proxy (median of 5, analytics hits blocked)

| Page | LCP before | LCP after | TBT before | TBT after |
| --- | --- | --- | --- | --- |
| `/` | 2.48 s | 2.41 s | 90 ms | 88 ms |
| `/bimbel-cpns` | 2.41 s | 2.40 s | 89 ms | 75 ms |
| Location page | 2.41 s | 2.40 s | 87 ms | 96 ms |
| Artikel | 2.10 s | 2.10 s | 112 ms | 93 ms |
| `/tryout` | 2.33 s | 2.40 s | 84 ms | 83 ms |

The differences are run-to-run noise. The only shipped change adds field reporting.

### Production after (live 2026-12-31 14:05 WIB, analytics hits blocked)

| Page | Runs | Score | LCP before | LCP after | TBT before | TBT after | CLS |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 6 | 94 | 2.31 s | 2.40 s | 258 ms | 207 ms | 0 |
| `/bimbel-cpns` | 5 | 98 | 2.16 s | 2.30 s | 196 ms | 134 ms | 0 |
| Location page | 3 | 98 | 2.25 s | 2.24 s | 141 ms | 98 ms | 0 |
| Artikel | 3 | 98 | 1.62 s | 1.69 s | 182 ms | 129 ms | 0 |
| `/tryout` | 3 | 97 | 2.22 s | 2.25 s | 171 ms | 138 ms | 0 |

- No clear regression: the LCP differences are smaller than the spread between runs. Do not read the lower TBT as an improvement, because these runs blocked analytics requests and the runs before did not.
- One homepage run had LCP 5.54 s. The hero image took 932 ms instead of 45 to 76 ms, which fits an empty image cache after the deploy. A direct check confirmed the cost: the first request for a size is an `x-nextjs-cache: MISS` of 1.0 to 1.7 s, and the repeat is a `HIT` of 0.1 to 0.2 s. So the first visitors after a deploy can see a slow LCP. Nothing was changed for this.

### Result against the targets

| Target | Result |
| --- | --- |
| TBT under 200 ms | Met locally on all five pages (75 to 96 ms). In production, met on four pages before and after the change; `/` was 258 ms before and 207 ms after. |
| LCP under 2.0 s | Met only on the Artikel in production (1.62 s before, 1.69 s after). The other four were 2.16 to 2.31 s before and 2.24 to 2.40 s after; locally all five were 2.10 to 2.41 s. |
| CLS 0 | Met in every simulated run. Under DevTools throttling `/` had 0.044, see Findings. |
| No visual change | The shipped component renders nothing. No screenshot comparison was made. |

The owner accepted this result on 2026-12-31. Lab tuning stops here. Reopen it only when real visitors exceed one of these p75 limits: LCP 2.5 s, INP 200 ms, CLS 0.1 (`issues/03-read-field-p75.md`).

### Findings

Per-run values are in `SUMMARY-2026-12-31.json`. The blocking experiments ran three times each on `/` in the local setup, with their own baseline (LCP 2.33 s, TBT 110 ms), so they are not comparable with the five-run table above.

- On `/` in this local setup, simulated LCP stayed above 2.0 s unless framework JavaScript was removed. Blocking all JavaScript gives 1.59 s. Blocking only the non-framework chunks gives 2.25 s. Both also stop GTM from loading, because it loads after hydration. This does not hold for every page or setup: the Artikel reached 1.62 s in production, and an October build of `/` had a median of 1.97 s (`SUMMARY.json`).
- Under applied (DevTools) throttling, LCP on `/` equals FCP at about 2.0 s, so the hero image is not the bottleneck there.
- Under the same DevTools throttling, `/` had CLS 0.044 in all three runs. Lighthouse names the web fonts as the cause; the hero foreground image moves. It is below the 0.1 limit and was left as is.
- GTM causes most of the TBT: blocking it takes `/` from 110 ms to 34 ms.
- Loading GTM with `next/script` `lazyOnload` was measured and reverted. Its long tasks keep the same length and only move later (TBT on `/` 90 ms to 116 ms, five runs each).
- The published container has no unused tag to remove. On 2026-12-31 `GTM-5BKQMCMW` held only GA4, the `Click to Chat` GA4 event, the Google Ads conversion, the conversion linker, and the Google Ads tag.
- Lab interaction latency at 4x CPU slowdown (menu, carousel, FAQ on `/`, a location page, `/tryout`): 56 to 168 ms, all under the 200 ms INP limit. This is not field INP.

### Field reporting

- `components/shared/web-vitals-reporter.tsx` sends a `web_vitals` event with `metric_name`, `metric_value`, `metric_id`, `metric_rating`, `metric_navigation_type`, and `metric_page`.
- `metric_page` is needed because Next.js reports soft navigations: a browser test showed the INP of `/` arriving when the URL was already `/bimbel-cpns`.
- CLS and INP can be sent several times with the same `metric_id`. Keep only the last value per `metric_id`.
- p75 is read from the GA4 export in BigQuery with `field-cwv-p75.sql`, because GA4 reports can neither compute p75 nor keep the last value per `metric_id`.

Follow-up work is in `issues/`.
