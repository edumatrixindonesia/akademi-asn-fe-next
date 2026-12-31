# 01. Connect BigQuery and publish the web_vitals tag in GTM

Status: ready-for-human

## Why

The site pushes a `web_vitals` event, but the GTM container `GTM-5BKQMCMW` has no tag for it, so nothing reaches GA4. The BigQuery export has no data from before the link, so connect it before the reporter goes live. The tag can be published first: its trigger stays silent until the reporter is deployed.

Order: this ticket, then push and deploy (needs owner approval), then ticket 02.

## BigQuery

Needs Editor on the GA4 property and Owner on the Google Cloud project.

1. In Google Cloud, create a project only for Akademi ASN. Do not add billing; this keeps it in the free BigQuery sandbox.
2. Enable the BigQuery API in that project.
3. In GA4, open the property that owns `G-DXRHYGJP1B`: Admin, Product links, BigQuery links, Link.
4. Choose the project and the location Jakarta (`asia-southeast2`). Check it twice: changing the location later means unlinking or replicating the dataset.
5. Choose the Daily export only. Streaming does not work in the sandbox. Leave advertising identifiers off.

Sandbox limits: tables expire after 60 days, and storage has a lifetime limit of 10 GiB. Google's help page also mentions a valid form of payment without saying whether that covers the sandbox; if the link or the export asks for one, stop and decide about billing first.

## GTM

1. Variables: create six Data Layer Variables, version 2, with these exact names: `metric_name`, `metric_value`, `metric_id`, `metric_rating`, `metric_navigation_type`, `metric_page`.
2. Triggers: create a Custom Event trigger with event name `web_vitals`.
3. Tags: create a Google Analytics: GA4 Event tag with measurement ID `G-DXRHYGJP1B` and event name `web_vitals`. Add the six variables as event parameters with the same names, and use the trigger from step 2.
4. Submit and publish. Do not change the `Click to Chat` tags or any Google Ads tag.

GA4 custom dimensions are not needed: BigQuery receives every event parameter.

## Acceptance

- [x] The GA4 property shows an active BigQuery link with the daily export in `asia-southeast2`.
- [ ] The dataset `analytics_559911960` exists in the project `akademi-asn-analytics`, with at least one `events_YYYYMMDD` table that contains `web_vitals` events.
- [x] `curl -s "https://www.googletagmanager.com/gtm.js?id=GTM-5BKQMCMW" | grep -c web_vitals` prints a number above 0.

## Comments

2026-12-31: The owner published the GTM tag. The live container gained only the `web_vitals` tag, its trigger and six variables; the existing tags are unchanged. A local production build sent each event once to `G-DXRHYGJP1B` with all six parameters (requests were intercepted, so no test data reached GA4). The owner confirmed that the BigQuery link shows in GA4; the first table is still to be confirmed.
