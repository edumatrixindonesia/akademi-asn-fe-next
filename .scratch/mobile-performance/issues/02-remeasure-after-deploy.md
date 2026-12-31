# 02. Re-measure production after the deploy

Status: ready-for-agent
Blocked by: 01, and the owner-approved push and deploy

## Steps

1. Confirm that production serves the reporter: one of the homepage's `/_next/static/chunks/*.js` files contains `metric_navigation_type`.
2. In a browser on production, click something and hide the tab. Confirm that `window.dataLayer` holds `web_vitals` events with `metric_page`, and that a request to `/g/collect` carries `en=web_vitals`.
3. Run Lighthouse 13.5.0 mobile three times on the five pages in `../PERFORMANCE-AUDIT-REPORT.md`. Block `*/g/collect*`, `*doubleclick.net*` and `*/ccm/collect*` so the runs do not reach GA4 or Google Ads.
4. Compare the medians with "Production before" and append them to the report. The change adds reporting only, so no improvement is expected; look for a regression.

## Acceptance

- [ ] `web_vitals` reaches GA4 from production with all six parameters.
- [ ] The report has a "Production after" table.
- [ ] The deploy date is recorded here, because ticket 03 starts 29 days later.
