# 04. Legacy WordPress URLs on the apex host take two redirect hops

Status: wontfix

Low priority. Google follows up to 10 hops, but each hop delays consolidation.

## Evidence

Search Console still shows `https://akademi-asn.com/bimbel-les-privat-cpns-di-makassar/` for "bimbel cpns makassar" (position 12).

```
https://akademi-asn.com/bimbel-les-privat-cpns-di-makassar/
  308 -> https://www.akademi-asn.com/bimbel-les-privat-cpns-di-makassar/   (hosting layer)
  308 -> https://www.akademi-asn.com/bimbel-cpns/sulawesi-selatan/kota-makassar   (proxy.ts, lib/legacy-redirects.ts)
```

## Proposed fix

Hop 1 happens at the hosting layer, before Next.js runs, so the repo cannot shorten it alone. Options:

- At the hosting layer, forward apex requests to the app (instead of redirecting) so `proxy.ts` redirects apex legacy paths straight to the final www URL, and keeps the host redirect for every other path. This moves the host rule into the app; weigh that against keeping it at the hosting layer.
- Or accept the two hops. Google consolidates them in time.

## Verification

- [ ] `curl -sIL https://akademi-asn.com/bimbel-les-privat-cpns-di-makassar/ | grep -c '^HTTP'` returns 2 (one redirect, one 200).
- [ ] `curl -sI https://akademi-asn.com/bimbel-cpns` still returns `308` to the www host.

## Comments

2026-12-16, owner decision: `wontfix`. Two hops are accepted. The host redirect stays at the hosting layer and is not moved into `proxy.ts`; the risk outweighs the small gain.
