# 10. Google Ads Lead Source travels in a cookie to the Konsultasi route

Date: 2026-12-03

## Status

Accepted.

## Context

The ads team wants every Konsultasi chat from a Google Ads visitor to carry the Penanda Google Ads, and every chat click to reach Google Tag Manager as a `Click to Chat` dataLayer event. They supplied a script written for another site. It finds `wa.me` / `whatsapp.com` links, rewrites their `text` parameter in the browser, and polls the DOM every 500 ms for 20 s plus a MutationObserver to catch new links.

That script does not fit this site. Konsultasi links point to `/konsultasi?topik=…`, and the route builds the WhatsApp URL at click time (`docs/adr/0004-konsultasi-redirect-route.md`). The script would find no Konsultasi link, and rewriting hrefs in the browser is the option ADR 0004 rejected.

## Decision

- A client leaf, `components/shared/lead-source-tracker.tsx`, rendered once in the root layout, detects the Lead Source on landing with the agency script's rules and keeps the full record in `sessionStorage`.
- When the landing URL is a Google Ads click, it also writes the session cookie `aasn_lead_source` with only what the Penanda needs: campaign ID, network, match type, device. Later non-Ads visits never overwrite or clear it, so Ads attribution wins until the browser closes.
- The `/konsultasi` route reads that cookie, validates each value (`[\w-]{1,40}`), and appends the Penanda Google Ads to the chat (`lib/lead-source.ts`).
- The tracker listens for clicks on `/konsultasi` links and on direct WhatsApp links (the Nomor Call Center) and pushes `Click to Chat` with the agency's field names unchanged, `brand: "Akademi ASN"`. It never changes an href.
- GTM loads through `@next/third-parties` when `NEXT_PUBLIC_GTM_ID` is set. GA4 then runs inside GTM; the direct `GoogleAnalytics` tag loads only while `NEXT_PUBLIC_GTM_ID` is empty, so no pageview is lost or counted twice.

## Considered options

- **Paste the agency script verbatim**: rejected. It matches no Konsultasi link and polls the DOM on every page.
- **Port it, rewriting `/konsultasi` hrefs in the browser**: rejected for the same Core Web Vitals reasons as in ADR 0004, and the message would then be built in two places.
- **Server only, `proxy.ts` sets the cookie from the landing query**: rejected. It needs no client code, but GTM would get no `Click to Chat` event, so Google Ads and GA4 could not count the conversion.

## Consequences

- A visitor who clicks Konsultasi before the tracker hydrates on the Ads landing page gets a chat without the Penanda. The conversion is still counted through `gclid`. This was accepted.
- `whatsapp_number` in the event comes from `getKonsultasiAdmin()` in the browser and can differ from the route's pick on a click at a Giliran boundary. This was accepted.
- The dataLayer contract must stay as is: GTM triggers and variables read these field names.
- Before setting `NEXT_PUBLIC_GTM_ID`, check that the container is ours: `curl -s "https://www.googletagmanager.com/gtm.js?id=<id>"` must list our own `G-` and `AW-` IDs. The ID first supplied, `GTM-N5ZZT3`, belongs to another party.
