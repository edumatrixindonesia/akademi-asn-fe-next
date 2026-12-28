# 01: 404 pages ship an empty server-rendered body

**Parent:** none (found while checking the floating Konsultasi button on 404 pages, 2026-12-12)

**What to build:** Every 404 response carries its not-found UI (Navbar, `h1`, Footer, floating Konsultasi button) in the server HTML, not only after JavaScript runs.

**Blocked by:** owner approval to upgrade `next` (AGENTS.md: never install or upgrade a dependency without asking)

**Status:** wontfix

**Category:** bug (low priority)

## Symptom

On production (`https://www.akademi-asn.com`) and in `next dev`, every 404 returns the Next.js recovery shell instead of the rendered page:

```html
<html id="__next_error__"><head>…</head><body><div hidden=""><!--$--><!--/$--></div><script …>
```

The body has no `<header>`, `<h1>`, `<main>` or `<footer>`, and none of the root layout output (`lang="id"`, font class, Organization JSON-LD). The browser then renders the full page from the RSC payload, so with JavaScript the 404 looks correct. Normal pages (e.g. `/blog`) are fully server-rendered.

Status and robots are already right: HTTP `404` and `<meta name="robots" content="noindex"/>`.

## Reproduce

```bash
curl -s https://www.akademi-asn.com/blog/x/y/z | grep -o '<html[^>]*>'
# <html id="__next_error__">   (expected: <html lang="id" class="…">)
curl -s https://www.akademi-asn.com/blog | grep -o '<html[^>]*>'
# <html lang="id" class="…">
```

Same result for `/tidak-ada`, `/blog/tidak-ada`, `/blog/page/999`, `/bimbel-cpns/a/b/c/d/e/f`, `/links/foo`.

## Findings so far (Next 16.3.5)

- Rendered in a browser, all 15 tested 404 URLs (including deep ones such as `/blog/kategori/x/y/z`, `/tryout/x/y`, `/konsultasi/x`, `/blog/rss.xml/x`) show the Navbar, Footer, floating Konsultasi button and exactly one `h1`. The `(site)` layout is applied everywhere, as ADR 0008 says.
- The shell comes from the SSR error recovery in `node_modules/next/dist/server/app-render/app-render.js` (`getErrorRSCPayload`, around line 1326): when the `NEXT_HTTP_ERROR_FALLBACK;404` error reaches the SSR shell, Next sends an empty `<html id="__next_error__">` and lets the client render the original Flight data.
- Ruled out, by temporary local edits that were reverted:
  - The not-found content: `app/not-found.tsx` reduced to `<h1>` still gives the empty shell.
  - `notFound()` thrown from `generateMetadata` in `app/(site)/[...locations]/page.tsx`: making it return `{}` instead still gives the empty shell.
- Not ruled out: Next.js framework behavior in 16.3.x. 16.3.8 and 16.4.0 are published.

## Impact

- SEO: none expected. The status is 404 and the page is `noindex`.
- Visitors from broken links see a blank page until JS loads, and nothing without JS.

## Do not

- Wrap the page in `<Suspense>` to force streaming: the status would become `200` (soft 404), which is worse for search.

## Acceptance

- [ ] After a `next` upgrade (with owner approval), `curl <404 url> | grep -o '<html[^>]*>'` returns `<html lang="id" …>` and the HTML contains the `h1` "Halaman Tidak Ditemukan", the Navbar and the floating Konsultasi button.
- [ ] The status stays `404` and the page stays `noindex`.
- [ ] If the upgrade does not fix it, record the result under `## Comments` and decide with the owner whether to report it upstream or close as `wontfix`.

## Comments

- 2026-12-28: after the upgrade to Next 16.5.3, production still returns `<html id="__next_error__">` on a 404. The owner chose `wontfix`: the response is `404` and `noindex`, so search ranking is not affected. Not reported upstream.
