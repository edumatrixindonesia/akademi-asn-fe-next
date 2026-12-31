# 02. Re-measure production after the deploy

Status: done
Blocked by: 01, and the owner-approved push and deploy

## Steps

1. Confirm that production serves the reporter: one of the homepage's `/_next/static/chunks/*.js` files contains `metric_navigation_type`.
2. In a browser on production, click something and hide the tab. Confirm that `window.dataLayer` holds `web_vitals` events with `metric_page`, and that a request to `/g/collect` carries `en=web_vitals`.
3. Run Lighthouse 13.5.0 mobile three times on the five pages in `../PERFORMANCE-AUDIT-REPORT.md`. Block `*/g/collect*`, `*doubleclick.net*` and `*/ccm/collect*` so the runs do not reach GA4 or Google Ads.
4. Compare the medians with "Production before" and append them to the report. The change adds reporting only, so no improvement is expected; look for a regression.

## Acceptance

- [x] `web_vitals` reaches GA4 from production with all six parameters.
- [x] The report has a "Production after" table.
- [x] The deploy date is recorded here: live 2026-12-31 14:05 WIB. Ticket 03 starts 2027-01-30.

## Comments

2026-12-31: Production sends LCP, INP and CLS to `G-DXRHYGJP1B` with all six parameters and the right `metric_page`, also after a client navigation. The first checkbox stays empty: the test requests were intercepted to keep test data out of GA4, so arrival in GA4 is confirmed with the first BigQuery table (ticket 01).

2026-12-31, later: The owner saw `web_vitals` in the GA4 Realtime report, so the first checkbox is now met. The six parameters were checked in the production request, not in GA4. The first BigQuery table is still open in ticket 01.
