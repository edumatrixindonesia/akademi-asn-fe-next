"use client";

import { useEffect } from "react";
import { getKonsultasiAdmin, getKonsultasiMessage } from "@/data/contact";
import { leadSourceCookie, serializeAdsClick } from "@/lib/lead-source";

// Ported from the agency's lead-source script. The Lead Source rules and the
// "Click to Chat" dataLayer contract stay identical; hrefs are never rewritten,
// the /konsultasi route adds the Penanda Google Ads instead
// (docs/adr/0010-google-ads-lead-source-cookie.md).

const storageKey = "aasn_lead_source";

type LeadSourceData = {
  lead_source: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  utm_term: string;
  google_campaign_name: string;
  google_campaign_id: string;
  google_network: string;
  google_match_type: string;
  google_device: string;
  google_ad_group_name: string;
  google_ad_group_id: string;
  google_ad_name: string;
  google_ad_id: string;
  google_source: string;
  landing_page: string;
  landing_path: string;
  referrer: string;
  first_touch: string;
  gclid: string;
  gbraid: string;
  wbraid: string;
};

const readStored = (): Partial<LeadSourceData> => {
  try {
    const value: unknown = JSON.parse(sessionStorage.getItem(storageKey) ?? "{}");
    return value && typeof value === "object" ? value : {};
  } catch {
    return {};
  }
};

const detectLeadSource = (): Partial<LeadSourceData> => {
  const stored = readStored();
  const params = new URLSearchParams(window.location.search);
  const get = (name: string) => params.get(name) ?? "";

  const utmSource = get("utm_source");
  const utmMedium = get("utm_medium");
  const isAdsClick = Boolean(
    get("gclid") ||
      get("gbraid") ||
      get("wbraid") ||
      params.has("gcn") ||
      params.has("gcid") ||
      ["cpc", "ppc", "paid"].includes(utmMedium.toLowerCase()),
  );

  if (stored.lead_source && !isAdsClick) return stored;

  const referrer = document.referrer;
  const data: LeadSourceData = {
    lead_source: "Direct / Others",
    utm_source: utmSource,
    utm_medium: utmMedium,
    utm_campaign: get("utm_campaign") || get("gcn"),
    utm_content: get("utm_content"),
    utm_term: get("utm_term"),
    google_campaign_name: get("gcn"),
    google_campaign_id: get("campaign_id") || get("gad_campaignid") || get("gcid"),
    google_network: get("network"),
    google_match_type: get("matchtype"),
    google_device: get("device"),
    google_ad_group_name: get("gadsn"),
    google_ad_group_id: get("gadsid"),
    google_ad_name: get("gadcn"),
    google_ad_id: get("gadcid"),
    google_source: get("gs"),
    landing_page: window.location.href,
    landing_path: window.location.pathname,
    referrer,
    first_touch: stored.first_touch || new Date().toISOString(),
    gclid: get("gclid"),
    gbraid: get("gbraid"),
    wbraid: get("wbraid"),
  };

  if (isAdsClick) {
    data.lead_source = "Google Ads";
    data.utm_source = utmSource || data.google_source || "google";
    data.utm_medium = utmMedium || "cpc";
    // Only an Ads click writes the cookie; later visits never clear it.
    document.cookie = `${leadSourceCookie}=${serializeAdsClick({
      campaignId: data.google_campaign_id,
      network: data.google_network,
      matchType: data.google_match_type,
      device: data.google_device,
    })}; Path=/; SameSite=Lax${window.location.protocol === "https:" ? "; Secure" : ""}`;
  } else if (/google\./i.test(referrer)) {
    data.lead_source = "Organic";
    data.utm_source = "google";
    data.utm_medium = "organic";
  } else if (/facebook\.com|instagram\.com/i.test(referrer)) {
    data.lead_source = "Social";
  } else if (/tiktok\.com/i.test(referrer)) {
    data.lead_source = "TikTok";
  } else if (/youtube\.com|youtu\.be/i.test(referrer)) {
    data.lead_source = "YouTube";
  } else if (referrer && new URL(referrer).hostname !== window.location.hostname) {
    data.lead_source = "Referral";
  }

  try {
    sessionStorage.setItem(storageKey, JSON.stringify(data));
  } catch {
    // sessionStorage can be blocked; tracking still works without it.
  }

  return data;
};

const LeadSourceTracker = () => {
  useEffect(() => {
    // Capture the landing URL before client navigation drops its query.
    detectLeadSource();

    let processing = false;

    const onClick = (event: MouseEvent) => {
      if (processing || !(event.target instanceof Element)) return;
      const link = event.target.closest("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;

      const url = new URL(link.href);
      const isKonsultasi =
        url.origin === window.location.origin && url.pathname === "/konsultasi";
      const isWhatsapp =
        /(^|\.)(wa\.me|whatsapp\.com)$/i.test(url.hostname) &&
        !url.pathname.startsWith("/channel");
      if (!isKonsultasi && !isWhatsapp) return;

      processing = true;
      setTimeout(() => (processing = false), 1500);

      const source = detectLeadSource();
      const whatsappNumber = isKonsultasi
        ? getKonsultasiAdmin().phone
        : (url.hostname.toLowerCase() === "wa.me"
            ? url.pathname.slice(1)
            : (url.searchParams.get("phone") ?? "")
          ).replace(/\D/g, "");
      const originalMessage = isKonsultasi
        ? getKonsultasiMessage(url.searchParams.get("topik")?.trim() || undefined)
        : (url.searchParams.get("text") ?? "").trim();

      window.dataLayer = window.dataLayer ?? [];
      window.dataLayer.push({
        event: "Click to Chat",
        brand: "Akademi ASN",
        lead_source: source.lead_source,
        utm_source: source.utm_source,
        utm_medium: source.utm_medium,
        utm_campaign: source.utm_campaign,
        utm_content: source.utm_content,
        utm_term: source.utm_term,
        google_campaign_name: source.google_campaign_name,
        google_campaign_id: source.google_campaign_id,
        google_network: source.google_network,
        google_match_type: source.google_match_type,
        google_device: source.google_device,
        google_ad_group_name: source.google_ad_group_name,
        google_ad_group_id: source.google_ad_group_id,
        google_ad_name: source.google_ad_name,
        google_ad_id: source.google_ad_id,
        google_source: source.google_source,
        gclid: source.gclid,
        gbraid: source.gbraid,
        wbraid: source.wbraid,
        landing_page: source.landing_page,
        landing_path: source.landing_path,
        first_touch: source.first_touch,
        click_page: window.location.href,
        click_path: window.location.pathname,
        whatsapp_number: whatsappNumber,
        cta_type: source.lead_source === "Google Ads" ? "Google Ads CTA" : "Organic CTA",
        whatsapp_button: (link.innerText || link.textContent || link.getAttribute("aria-label") || "")
          .trim()
          .replace(/\s+/g, " ")
          .slice(0, 200),
        original_message: originalMessage,
        referrer: source.referrer,
      });
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
};

export default LeadSourceTracker;
