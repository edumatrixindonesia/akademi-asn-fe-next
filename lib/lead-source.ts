// The session cookie that tells the /konsultasi route a visitor came from
// Google Ads (docs/adr/0010-google-ads-lead-source-cookie.md). The tracker in
// components/shared/lead-source-tracker.tsx writes it.
export const leadSourceCookie = "aasn_lead_source";

export type AdsClick = {
  campaignId: string;
  network: string;
  matchType: string;
  device: string;
};

// Same labels as the agency script, so admins read the same Penanda on every site.
const networkLabels: Record<string, string> = {
  g: "Google Search",
  s: "Search Partners",
  x: "Performance Max",
  d: "Display",
  ytv: "YouTube",
};
const matchTypeLabels: Record<string, string> = {
  e: "Exact",
  p: "Phrase",
  b: "Broad",
  a: "AI Max",
};
const deviceLabels: Record<string, string> = {
  m: "Mobile",
  c: "Desktop",
  t: "Tablet",
};

// Short keys keep the cookie small; the URLSearchParams form needs no extra
// escaping in a cookie value.
export const serializeAdsClick = ({ campaignId, network, matchType, device }: AdsClick) =>
  new URLSearchParams({ ads: "1", c: campaignId, n: network, m: matchType, d: device }).toString();

// The browser writes the cookie, so it is untrusted: keep only short
// ValueTrack-shaped values.
const clean = (value: string | null) => (value && /^[\w-]{1,40}$/.test(value) ? value : "");

const label = (labels: Record<string, string>, value: string) =>
  labels[value.toLowerCase()] ?? value;

// The Penanda Google Ads (CONTEXT.md) to append to the Konsultasi chat, or ""
// when the request carries no Google Ads cookie.
export const penandaGoogleAds = (cookieHeader: string | null): string => {
  const raw = cookieHeader
    ?.split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${leadSourceCookie}=`))
    ?.slice(leadSourceCookie.length + 1);
  if (!raw) return "";

  const params = new URLSearchParams(raw);
  if (params.get("ads") !== "1") return "";

  const info = [
    ["Campaign ID", clean(params.get("c"))],
    ["Network", label(networkLabels, clean(params.get("n")))],
    ["Match", label(matchTypeLabels, clean(params.get("m")))],
    ["Device", label(deviceLabels, clean(params.get("d")))],
  ]
    .filter(([, value]) => value)
    .map(([name, value]) => `${name}: ${value}`)
    .join(" | ");

  return ` Saya menemukan Akademi ASN melalui Google.${info ? `\n\n(${info})` : ""}`;
};
