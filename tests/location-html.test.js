import { expect, test } from "bun:test";

const baseUrl = process.env.TEST_BASE_URL ?? "http://localhost:3000/";
const get = (path) => fetch(new URL(path, baseUrl));

const pages = [
  {
    path: "/di-yogyakarta",
    title: "Bimbel CPNS di DI Yogyakarta Terbaik Bimbingan Persiapan CPNS PPPK BUMN | Akademi ASN",
    h1: "Bimbel CPNS di DI Yogyakarta Terbaik Bimbingan Persiapan CPNS PPPK BUMN",
  },
  {
    path: "/bimbel-cpns/jawa-barat/kota-bandung",
    title: "Bimbel CPNS di Bandung Bimbingan SKD [TWK, TIU &amp; TKP] | Akademi ASN",
    h1: "Bimbel CPNS di Bandung Bimbingan SKD [TWK, TIU &amp; TKP] CPNS",
  },
  {
    path: "/bimbel-pppk/jawa-barat/kota-bandung/coblong",
    title: "Bimbel PPPK di Coblong Bandung Online &amp; Offline Terbaik - Teknis Guru &amp; Kesehatan | Akademi ASN",
    h1: "Bimbel PPPK di Coblong Bandung untuk Teknis Guru &amp; Tenaga Kesehatan",
  },
  {
    path: "/bimbel-bumn/dki-jakarta/kota-jakarta-pusat/gambir/gambir",
    title: "Bimbel BUMN di Gambir Terbaik - Persiapan Tes RBB TKD &amp; AKHLAK | Akademi ASN",
    h1: "Bimbel BUMN di Gambir untuk Persiapan Tes Rekrutmen Bersama BUMN",
  },
];

for (const { path, title, h1 } of pages) {
  test(`${path} renders a location page`, async () => {
    const response = await get(path);
    expect(response.status).toBe(200);

    const html = await response.text();
    const h1s = [...html.matchAll(/<h1\b[^>]*>(.*?)<\/h1>/gs)];
    expect(h1s).toHaveLength(1);
    expect(h1s[0][1]).toBe(h1);

    const pageTitle = html.match(/<title>(.*?)<\/title>/)[1];
    expect(pageTitle).toBe(title);

    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)[1];
    expect(new URL(canonical).pathname).toBe(path);
    const ogUrl = html.match(/<meta property="og:url" content="([^"]+)"/)[1];
    expect(new URL(ogUrl).pathname).toBe(path);
  });
}

// Issue 02: the owner kept the long "Bimbel CPNS di <X> Terbaik ..." title;
// only the description is short.
test("a home location page has its own title and a short description", async () => {
  const html = await (await get("/jawa-tengah/kota-semarang")).text();
  const title = html.match(/<title>(.*?)<\/title>/)[1];
  expect(title).toBe("Bimbel CPNS di Semarang Terbaik Bimbingan Persiapan CPNS PPPK BUMN | Akademi ASN");

  const cpnsHtml = await (await get("/bimbel-cpns/jawa-tengah/kota-semarang")).text();
  expect(cpnsHtml.match(/<title>(.*?)<\/title>/)[1]).not.toBe(title);

  const description = html.match(/<meta name="description" content="([^"]*)"/)[1].replaceAll("&amp;", "&");
  expect(description.length).toBeLessThanOrEqual(155);
  expect(description.split("Semarang")).toHaveLength(2);
  expect(description.startsWith("Bimbel CPNS PPPK BUMN")).toBe(false);
});

test("a district page links to its city page from the intro", async () => {
  for (const [path, link] of [
    ["/bimbel-cpns/jawa-tengah/kota-semarang/pedurungan", '<a href="/bimbel-cpns/jawa-tengah/kota-semarang" class="text-primary hover:underline">Bimbel CPNS di Semarang</a>'],
    ["/jawa-tengah/kota-semarang/pedurungan", '<a href="/jawa-tengah/kota-semarang" class="text-primary hover:underline">Bimbel CPNS PPPK BUMN di Semarang</a>'],
  ]) {
    const html = await (await get(path)).text();
    const intro = html.slice(html.indexOf('id="intro"'), html.indexOf('id="keunggulan-title"'));
    expect(intro).toContain(link);
  }
});

test("a regency page that was not prerendered is cached after its first visit", async () => {
  const path = "/bimbel-cpns/jawa-tengah/kota-semarang";
  expect((await get(path)).status).toBe(200);

  const second = await get(path);
  expect(second.status).toBe(200);
  expect(second.headers.get("x-nextjs-cache")).toBe("HIT");
});

test("paths outside the page set return 404", async () => {
  for (const path of ["/aceh/kabupaten-aceh-selatan/bakongan", "/not-a-province"]) {
    expect((await get(path)).status).toBe(404);
  }
});

// The HTML of the <section> (or <nav>) that carries `marker`, or undefined.
const block = (html, marker, tag = "section") => {
  const at = html.indexOf(marker);
  if (at === -1) return undefined;
  const start = html.lastIndexOf(`<${tag}`, at);
  return html.slice(start, html.indexOf(`</${tag}>`, at));
};

const breadcrumbJsonLd = (html) => {
  const match = html.match(/<script type="application\/ld\+json">(\{[^<]*"@type":"BreadcrumbList".*?\})<\/script>/);
  return match && JSON.parse(match[1]);
};

test("a district page links up through the breadcrumb and sideways through Lokasi Lain", async () => {
  const html = await (await get("/jawa-barat/kota-bandung/coblong")).text();

  const breadcrumb = block(html, 'aria-label="breadcrumb"', "nav");
  expect(breadcrumb).toContain('href="/"');
  expect(breadcrumb).toContain('href="/jawa-barat"');
  expect(breadcrumb).toContain('href="/jawa-barat/kota-bandung"');
  expect(html.indexOf('aria-label="breadcrumb"')).toBeLessThan(html.indexOf("<h1"));

  const jsonLd = breadcrumbJsonLd(html);
  expect(jsonLd).not.toBeNull();
  const urls = jsonLd.itemListElement.map((item) => new URL(item.item).pathname);
  expect(urls).toEqual(["/", "/jawa-barat", "/jawa-barat/kota-bandung", "/jawa-barat/kota-bandung/coblong"]);
  expect(jsonLd.itemListElement.map((item) => item.position)).toEqual([1, 2, 3, 4]);

  expect(html).not.toContain('id="jangkauan"');

  const lokasiLain = block(html, 'id="lokasi-lain"');
  expect(lokasiLain).toContain("Lokasi lain di Bandung");
  expect(lokasiLain).toContain('href="/jawa-barat/kota-bandung/sukajadi"');
  expect(lokasiLain).not.toContain('href="/jawa-barat/kota-bandung/coblong"');
});

test("an exam-track location page roots its breadcrumb at the track page", async () => {
  const html = await (await get("/bimbel-cpns/jawa-barat")).text();

  const breadcrumb = block(html, 'aria-label="breadcrumb"', "nav");
  expect(breadcrumb).toContain('href="/bimbel-cpns"');
  const urls = breadcrumbJsonLd(html).itemListElement.map((item) => new URL(item.item).pathname);
  expect(urls).toEqual(["/", "/bimbel-cpns", "/bimbel-cpns/jawa-barat"]);

  expect(block(html, 'id="jangkauan"')).toContain('href="/bimbel-cpns/jawa-barat/kota-bandung"');
  const lokasiLain = block(html, 'id="lokasi-lain"');
  expect(lokasiLain).toContain("Provinsi lain");
  expect(lokasiLain).toContain('href="/bimbel-cpns/di-yogyakarta"');
});

test("landing pages list the provinces in Jangkauan before CTA Footer", async () => {
  for (const [path, prefix] of [["/", ""], ["/bimbel-pppk", "/bimbel-pppk"]]) {
    const html = await (await get(path)).text();
    const jangkauan = block(html, 'id="jangkauan"');
    expect(jangkauan).toContain(`href="${prefix}/di-yogyakarta"`);
    expect([...jangkauan.matchAll(/<a\b/g)]).toHaveLength(38);
    expect(html.indexOf('id="jangkauan"')).toBeLessThan(html.indexOf('id="cta-footer-title"'));
    expect(html).not.toContain('id="lokasi-lain"');
  }
});

test("landing pages link straight to the Kabupaten Besar pages of their own family", async () => {
  for (const prefix of ["", "/bimbel-cpns", "/bimbel-pppk", "/bimbel-bumn"]) {
    const html = await (await get(prefix || "/")).text();
    const kotaPopuler = block(html, 'id="kota-populer"');
    const hrefs = [...kotaPopuler.matchAll(/<a href="([^"]+)"/g)].map(([, href]) => href);
    expect(hrefs).toContain(`${prefix}/jawa-tengah/kota-semarang`);
    expect(hrefs).toHaveLength(34);
    expect(hrefs.every((href) => new RegExp(`^${prefix}/[^/]+/(kota|kabupaten)-[^/]+$`).test(href))).toBe(true);
  }
  expect(await (await get("/bimbel-cpns/jawa-barat")).text()).not.toContain('id="kota-populer"');
});

test("a location page names the location in the intro and section variants", async () => {
  const html = await (await get("/bimbel-cpns/jawa-barat/kota-bandung")).text();
  const label = "Bandung Jawa Barat";

  const intro = block(html, 'id="intro"');
  expect(intro).toMatch(/<h2\b[^>]*>Bimbel CPNS di Bandung<\/h2>/);
  expect(intro).toContain("Peserta CPNS dari Bandung menghadapi SKD");
  expect(html.indexOf('id="intro"')).toBeGreaterThan(html.indexOf("<h1"));
  expect(html.indexOf('id="intro"')).toBeLessThan(html.indexOf('id="keunggulan-title"'));

  expect(block(html, 'id="keunggulan-title"')).toContain(label);
  expect(block(html, 'id="paket-program"')).toContain(`Program Bimbel Privat di ${label}`);
  expect(block(html, 'id="cta-footer-title"')).toContain(label);

  // Issue 05: the Materi h2 names the location; "Bimbel ASN" stays on /bimbel-cpns only.
  expect(html).toMatch(
    /<h2\b[^>]*>Program Bimbel CPNS di Bandung Jawa Barat untuk Persiapan SKD dan SKB<\/h2>/,
  );
  expect(html).not.toContain("Bimbel ASN");
});

test("/bimbel-cpns targets bimbel ASN with a short title and an unchanged h1", async () => {
  const html = await (await get("/bimbel-cpns")).text();
  const title = html.match(/<title>(.*?)<\/title>/)[1];
  expect(title).toBe("Bimbel CPNS Online &amp; Offline Terbaik | Akademi ASN");
  expect(title.replaceAll("&amp;", "&").length).toBeLessThanOrEqual(60);
  expect(html).toMatch(
    /<h1\b[^>]*>Bimbel CPNS Online &amp; Offline Terbaik untuk Persiapan SKD &amp; SKB<\/h1>/,
  );
  expect(html).toContain("Bimbel ASN jalur CPNS dengan kelas intensif persiapan SKD dan SKB.");
  expect(html).toMatch(/<h2\b[^>]*>Program Bimbel ASN Jalur CPNS untuk Persiapan SKD dan SKB<\/h2>/);
});

test("/bimbel-bumn has a short title, an unchanged h1, and a lead that names online and les", async () => {
  const html = await (await get("/bimbel-bumn")).text();
  const title = html.match(/<title>(.*?)<\/title>/)[1];
  expect(title).toBe("Bimbel BUMN Online &amp; Offline Terbaik | Akademi ASN");
  expect(title.replaceAll("&amp;", "&").length).toBeLessThanOrEqual(60);
  expect(html).toMatch(/<h1\b[^>]*>Bimbel BUMN untuk Persiapan Tes Rekrutmen Bersama BUMN<\/h1>/);
  expect(html).toContain("Bimbel BUMN online dan les BUMN privat untuk persiapan Rekrutmen Bersama BUMN.");
});

test("PPPK and BUMN location pages name the location in the Materi h2", async () => {
  for (const [path, h2] of [
    [
      "/bimbel-pppk/jawa-barat/kota-bandung/coblong",
      "Program Bimbel PPPK di Coblong Bandung untuk Guru, Tenaga Kesehatan, dan Teknis",
    ],
    [
      "/bimbel-bumn/dki-jakarta/kota-jakarta-pusat/gambir/gambir",
      "Program Bimbel BUMN di Gambir untuk Rekrutmen Bersama BUMN",
    ],
  ]) {
    const html = await (await get(path)).text();
    expect(html).toContain(`>${h2}</h2>`);
  }
});

test("Seleksi sections match the page exam tracks", async () => {
  const homeHtml = await (await get("/di-yogyakarta")).text();
  expect([...homeHtml.matchAll(/<section aria-labelledby="(pahami-tahapan-seleksi[^"]+)"/g)].map((match) => match[1]))
    .toEqual([
      "pahami-tahapan-seleksi-sistem-penilaian-resmi-cpns",
      "pahami-tahapan-seleksi-sistem-penilaian-resmi-pppk",
      "pahami-tahapan-seleksi-sistem-penilaian-rekrutmen-bersama-bumn",
    ]);

  const cpnsHtml = await (await get("/bimbel-cpns/jawa-barat/kota-bandung")).text();
  expect([...cpnsHtml.matchAll(/<section aria-labelledby="(pahami-tahapan-seleksi[^"]+)"/g)].map((match) => match[1]))
    .toEqual(["pahami-tahapan-seleksi-sistem-penilaian-resmi-cpns"]);
  expect(cpnsHtml).toContain("Pahami Tahapan Seleksi &amp; Sistem Penilaian Resmi CPNS");
  expect(cpnsHtml).not.toContain("Pahami Tahapan Seleksi &amp; Sistem Penilaian Resmi PPPK");
});

test("only DI Yogyakarta location pages show the Kelas Offline office content", async () => {
  const sleman = await (await get("/di-yogyakarta/kabupaten-sleman")).text();
  const kelasOffline = block(sleman, 'id="kelas-offline"');
  expect(kelasOffline).toContain("<address");
  expect(kelasOffline).toContain("Jalan Monjali No 3");

  const jawaBarat = await (await get("/jawa-barat")).text();
  expect(jawaBarat).not.toContain('id="kelas-offline"');
});

test("the sitemap lists every location page with absolute URLs", async () => {
  const response = await get("/sitemap.xml");
  expect(response.status).toBe(200);
  const locs = new Set([...(await response.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]));
  const origin = new URL(baseUrl).origin;

  for (const path of [
    "/bimbel-cpns",
    "/di-yogyakarta",
    "/bimbel-cpns/jawa-barat/kota-bandung/coblong",
    "/bimbel-bumn/dki-jakarta/kota-jakarta-pusat/gambir/gambir",
  ]) {
    expect(locs).toContain(`${origin}${path}`);
  }
  expect(locs).not.toContain(`${origin}/aceh/kabupaten-aceh-selatan/bakongan`);
  expect(locs.size).toBeGreaterThan(10_000);
});

test("location page Konsultasi links name the offer, page, and location", async () => {
  const html = await (await get("/bimbel-pppk/jawa-barat/kota-bandung/coblong")).text();
  const topics = new Set(
    [...html.matchAll(/href="(\/konsultasi\?[^"]+)"/g)].map((match) =>
      new URL(match[1].replaceAll("&amp;", "&"), "http://localhost").searchParams.get("topik"),
    ),
  );
  for (const topic of [
    "Bimbel Akademi ASN",
    "Bimbel PPPK Akademi ASN wilayah Coblong Bandung",
    "Program Optima Bimbel PPPK Akademi ASN wilayah Coblong Bandung",
    "kelas trial gratis Bimbel PPPK Akademi ASN wilayah Coblong Bandung",
  ]) {
    expect(topics).toContain(topic);
  }
});
