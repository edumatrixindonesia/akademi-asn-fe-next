"use client";

import { useReportWebVitals } from "next/web-vitals";

// Module level: a new function reference would report the same metrics again.
const report: Parameters<typeof useReportWebVitals>[0] = ({ name, value, id, rating }) => {
  if (name !== "LCP" && name !== "INP" && name !== "CLS") return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({
    event: "web_vitals",
    metric_name: name,
    metric_value: value,
    metric_id: id,
    metric_rating: rating,
  });
};

// Field data for Core Web Vitals; GTM forwards the event to GA4.
const WebVitalsReporter = () => {
  useReportWebVitals(report);
  return null;
};

export default WebVitalsReporter;
