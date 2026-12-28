import { expect, setSystemTime, test } from "bun:test";
import { GET } from "../app/konsultasi/route";
import {
  getKonsultasiUrl,
  getKonsultasiWhatsappUrl,
  konsultasiPage,
  pageKonsultasiUrl,
} from "../data/contact";
import {
  leadSourceCookie,
  penandaGoogleAds,
  serializeAdsClick,
} from "../lib/lead-source";
import { siteUrl } from "../lib/site-url";

// WIB is UTC+7. Nevita holds the 00.00 WIB Giliran on 2026-10-22.
const wib = (day, hour, minute = 0) =>
  Date.UTC(2026, 9, day, hour - 7, minute);

// The Giliran schedule itself is tested in data/contact.test.ts.

test("Konsultasi links point to the internal redirect route", () => {
  expect(getKonsultasiUrl()).toBe("/konsultasi?topik=Bimbel+Akademi+ASN");
  expect(getKonsultasiUrl('artikel "Passing Grade SKD"')).toBe(
    "/konsultasi?topik=artikel+%22Passing+Grade+SKD%22",
  );
});

test("Topik Konsultasi puts the offer before the page and the location last", () => {
  const topik = (url) => new URLSearchParams(url.split("?")[1]).get("topik");

  expect(topik(pageKonsultasiUrl(konsultasiPage.cpns)())).toBe(
    "Bimbel CPNS Akademi ASN",
  );
  expect(
    topik(
      pageKonsultasiUrl(konsultasiPage.cpns, "Coblong Bandung")(
        "Program Optima",
      ),
    ),
  ).toBe("Program Optima Bimbel CPNS Akademi ASN wilayah Coblong Bandung");
});

test(
  "WhatsApp URL greets the admin on duty and names the topic",
  () => {
    const url = new URL(getKonsultasiWhatsappUrl("Tryout CPNS", wib(22, 0)));

    expect(url.origin + url.pathname).toBe("https://api.whatsapp.com/send");
    expect(url.searchParams.get("phone")).toBe("6285815095359");
    expect(url.searchParams.get("text")).toBe(
      `Halo Kak Nevita ${siteUrl}, Saya ingin bertanya tentang Tryout CPNS. Mohon info selengkapnya...`,
    );
  },
);

test(
  "/konsultasi redirects to WhatsApp without caching",
  () => {
    setSystemTime(new Date(wib(22, 0)));
    try {
      const response = GET(
        new Request("https://akademi-asn.test/konsultasi?topik=Tryout+PPPK"),
      );
      const location = new URL(response.headers.get("location"));

      expect(response.status).toBe(302);
      expect(response.headers.get("cache-control")).toBe("no-store");
      expect(location.hostname).toBe("api.whatsapp.com");
      expect(location.searchParams.get("phone")).toBe("6285815095359");
      expect(location.searchParams.get("text")).toContain(
        "Halo Kak Nevita",
      );
      expect(location.searchParams.get("text")).toContain(
        "tentang Tryout PPPK.",
      );
    } finally {
      setSystemTime();
    }

    // An emoji on the 200-character cut is dropped whole, not split.
    const longTopic = `${"a".repeat(199)}😀`;
    expect(
      GET(
        new Request(
          `https://akademi-asn.test/konsultasi?topik=${encodeURIComponent(longTopic)}`,
        ),
      ).status,
    ).toBe(302);

    const fallback = new URL(
      GET(new Request("https://akademi-asn.test/konsultasi")).headers.get(
        "location",
      ),
    );
    expect(fallback.searchParams.get("text")).toContain(
      "tentang Bimbel Akademi ASN.",
    );
  },
);

test("/konsultasi adds the Penanda Google Ads for a Google Ads visitor", () => {
  const text = (cookie) => {
    const headers = cookie ? { cookie } : {};
    const response = GET(
      new Request("https://akademi-asn.test/konsultasi?topik=Tryout+CPNS", {
        headers,
      }),
    );
    return new URL(response.headers.get("location")).searchParams.get("text");
  };

  expect(text()).toEndWith("Mohon info selengkapnya...");
  expect(text("other=1")).toEndWith("Mohon info selengkapnya...");

  const cookie = `x=1; ${leadSourceCookie}=${serializeAdsClick({
    campaignId: "123",
    network: "g",
    matchType: "e",
    device: "m",
  })}`;
  expect(text(cookie)).toEndWith(
    "Mohon info selengkapnya... Saya menemukan Akademi ASN melalui Google.\n\n(Campaign ID: 123 | Network: Google Search | Match: Exact | Device: Mobile)",
  );

  // Ads without ValueTrack params (gclid only) still get the sentence.
  expect(
    penandaGoogleAds(
      `${leadSourceCookie}=${serializeAdsClick({ campaignId: "", network: "", matchType: "", device: "" })}`,
    ),
  ).toBe(" Saya menemukan Akademi ASN melalui Google.");

  // A crafted cookie cannot inject text: invalid values are dropped.
  expect(
    penandaGoogleAds(`${leadSourceCookie}=ads=1&c=1%0AHack&n=zz&d=${"x".repeat(41)}`),
  ).toBe(" Saya menemukan Akademi ASN melalui Google.\n\n(Network: zz)");
});

// Google indexed /konsultasi variants from these links even though robots.txt
// blocks them (docs/adr/0004-konsultasi-redirect-route.md).
const baseUrl = process.env.TEST_BASE_URL ?? "http://localhost:3000/";

test("every Konsultasi link on every page type is nofollow", async () => {
  const paths = [
    "/",
    "/bimbel-cpns",
    "/bimbel-pppk/jawa-barat/kota-bandung/coblong",
    "/tryout",
    "/produk",
    "/links",
    "/blog/cpns-2026",
  ];

  for (const path of paths) {
    const html = await (await fetch(new URL(path, baseUrl))).text();
    const links = [...html.matchAll(/<a\b[^>]*href="\/konsultasi[^"]*"[^>]*>/g)].map(
      ([tag]) => tag,
    );

    expect(links.length, path).toBeGreaterThan(0);
    for (const tag of links) expect(tag, path).toMatch(/\brel="nofollow noopener noreferrer"/);
  }
});
