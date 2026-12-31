-- Field p75 of LCP, INP and CLS for mobile visitors, per page type, last 28 full days.
-- BigQuery Standard SQL. Replace PROJECT_ID and PROPERTY_ID before running.
-- Limits (p75): LCP 2500 ms, INP 200 ms, CLS 0.1. Fewer than 100 samples: not enough data.
WITH events AS (
  SELECT
    event_timestamp,
    (SELECT value.string_value FROM UNNEST(event_params) WHERE key = 'metric_name') AS metric_name,
    (SELECT value.string_value FROM UNNEST(event_params) WHERE key = 'metric_id') AS metric_id,
    (SELECT value.string_value FROM UNNEST(event_params) WHERE key = 'metric_page') AS metric_page,
    (SELECT value.string_value FROM UNNEST(event_params) WHERE key = 'metric_navigation_type') AS navigation_type,
    (
      SELECT COALESCE(
        value.double_value,
        value.float_value,
        CAST(value.int_value AS FLOAT64),
        SAFE_CAST(value.string_value AS FLOAT64)
      )
      FROM UNNEST(event_params) WHERE key = 'metric_value'
    ) AS metric_value
  FROM `PROJECT_ID.analytics_PROPERTY_ID.events_*`
  WHERE _TABLE_SUFFIX BETWEEN
      FORMAT_DATE('%Y%m%d', DATE_SUB(CURRENT_DATE('Asia/Jakarta'), INTERVAL 28 DAY))
      AND FORMAT_DATE('%Y%m%d', DATE_SUB(CURRENT_DATE('Asia/Jakarta'), INTERVAL 1 DAY))
    AND event_name = 'web_vitals'
    AND device.category = 'mobile'
    AND device.web_info.hostname = 'www.akademi-asn.com'
),
-- CLS and INP are sent again with the same metric_id when the value changes.
last_values AS (
  SELECT *
  FROM events
  WHERE metric_id IS NOT NULL AND metric_value IS NOT NULL
  QUALIFY ROW_NUMBER() OVER (
    PARTITION BY metric_id ORDER BY event_timestamp DESC, metric_value DESC
  ) = 1
)
SELECT
  metric_name,
  CASE
    WHEN metric_page = '/' THEN 'home'
    WHEN REGEXP_CONTAINS(metric_page, r'^/bimbel-(cpns|pppk|bumn)$') THEN 'exam track'
    WHEN REGEXP_CONTAINS(metric_page, r'^/blog/[^/]+$')
      AND metric_page NOT IN ('/blog/cari') THEN 'artikel'
    WHEN REGEXP_CONTAINS(metric_page, r'^/(blog|links|produk|tryout)(/|$)') THEN 'other'
    -- Everything left is a location page; a 404 URL also lands here.
    ELSE 'location'
  END AS page_type,
  COUNT(*) AS samples,
  ROUND(APPROX_QUANTILES(metric_value, 100)[OFFSET(75)], 3) AS p75
FROM last_values
-- A soft-navigation LCP is much faster and would hide a slow first load.
WHERE NOT (metric_name = 'LCP' AND navigation_type = 'soft-navigation')
GROUP BY metric_name, page_type
ORDER BY metric_name, page_type;
