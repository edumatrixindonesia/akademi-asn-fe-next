# 03. Read the field p75 after 28 days

Status: ready-for-agent
Blocked by: 02, plus 28 full days of data after the deploy

## Steps

1. The owner fills in `PROJECT_ID` and `PROPERTY_ID` in `../field-cwv-p75.sql`, runs it in BigQuery, and pastes the result here. Run it before day 60 after the deploy, because sandbox tables expire then.
2. The agent compares each row with the limits: LCP 2500 ms, INP 200 ms, CLS 0.1.
3. A row with fewer than 100 samples is not enough data. This number is our choice, not a Google rule.

## Decision rule

- Every row with enough data is within the limits: close, no more lab tuning.
- A row is over a limit: open a new ticket for that page type and metric, starting from a new measurement.

## Reading limits

- The numbers will not match CrUX. Next.js reports CLS and INP per soft navigation, while the stable CrUX metrics cover the whole page visit. Google plans to make its soft-navigation metrics stable in May 2027.
- Safari and Firefox do not support soft navigations, so there CLS and INP cover the whole visit and are recorded under the landing page.
- The query has not been run yet. Only its page-type rules were checked, against the sitemap.

## Acceptance

- [ ] The result table is in this file.
- [ ] Each page type has a verdict: within limits, over a limit, or not enough data.
