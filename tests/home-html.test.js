import { expect, test } from "bun:test";

test("home HTML declares Indonesian and absolute canonical and Open Graph URLs", async () => {
  const response = await fetch(process.env.TEST_BASE_URL ?? "http://localhost:3000/");
  expect(response.ok).toBe(true);

  const html = await response.text();
  if (process.env.NODE_ENV === "production") {
    expect(html).not.toMatch(/<link\b[^>]*rel="preload"[^>]*as="font"/i);
  }
  expect(html).toMatch(/<html\b[^>]*\blang="id"/);
  expect([...html.matchAll(/<h1\b/g)]).toHaveLength(1);
  // Issue 02: short meta title; the h1 keeps the text the homepage ranks with.
  expect(html.match(/<title>(.*?)<\/title>/)[1]).toBe("Bimbel CPNS PPPK BUMN Terbaik | Akademi ASN");
  expect(html).toMatch(/<h1\b[^>]*>Bimbel CPNS Terbaik Bimbingan Persiapan CPNS PPPK BUMN<\/h1>/);
  const description = html.match(/<meta name="description" content="([^"]*)"/)[1].replaceAll("&amp;", "&");
  expect(description.length).toBeLessThanOrEqual(155);
  expect(html).toContain("Keunggulan Bimbel Akademi ASN");
  expect(html).toContain("Program Persiapan Siap Lulus CPNS");
  expect(html).toContain('id="paket-program"');
  expect(html).toContain('id="testimoni"');
  expect(html).toContain("SKD (Seleksi Kompetensi Dasar)");
  for (const [id, title] of [
    ["pahami-tahapan-seleksi-sistem-penilaian-resmi-cpns", "Pahami Tahapan Seleksi &amp; Sistem Penilaian Resmi CPNS"],
    ["pahami-tahapan-seleksi-sistem-penilaian-resmi-pppk", "Pahami Tahapan Seleksi &amp; Sistem Penilaian Resmi PPPK"],
    ["pahami-tahapan-seleksi-sistem-penilaian-rekrutmen-bersama-bumn", "Pahami Tahapan Seleksi &amp; Sistem Penilaian Rekrutmen Bersama BUMN"],
  ]) {
    expect(html).toContain(`<h2 id="${id}"`);
    expect(html).toContain(title);
  }
  expect([...html.matchAll(/aria-labelledby="pahami-tahapan-seleksi/g)]).toHaveLength(3);
  for (const score of ["65", "80", "166"]) {
    expect(html).toMatch(new RegExp(`<strong[^>]*>${score}</strong>`));
  }
  expect(html).toContain("3 kali jumlah formasi");
  expect(html.indexOf("Paket Program Akademi ASN")).toBeLessThan(html.indexOf("SKD (Seleksi Kompetensi Dasar)"));
  expect(html.indexOf("SKD (Seleksi Kompetensi Dasar)")).toBeLessThan(html.indexOf("Passing Grade SKD CPNS"));
  expect(html.indexOf("Passing Grade SKD CPNS")).toBeLessThan(html.indexOf("Kenapa Banyak Peserta Gagal?"));
  expect(html).toContain("Terlalu Fokus pada Satu Sub-Tes");
  expect(html).toContain("Gagal Manajemen Waktu");
  expect(html).toContain('alt="Pria berseragam cokelat menulis pada papan catatan"');
  expect(html).toContain("Konsultasi Pola Soal");
  expect(html).toMatch(/<h2\b[^>]*>Paket Program Akademi ASN<\/h2>/);
  expect(html).toContain("Program Bimbel Privat");
  expect(html).toContain("Program Bimbel Online &amp; Tryout");
  for (const price of [
    "Online Rp2.200.000", "Offline Rp2.500.000", "Online Rp3.080.000",
    "Offline Rp3.430.000", "Online Rp4.180.000", "Offline Rp4.650.000",
  ]) {
    expect(html.replaceAll("<!-- -->", "")).toContain(price);
  }
  expect(html).not.toContain("<del");
  expect(html).toContain("10x Sesi Belajar");
  expect(html).toContain("Kelas Online atau Kelas Offline");
  expect(html).toContain("Tutor Datang ke Rumah/Office");
  expect([...html.matchAll(/>Tanyakan Kelas<\/a>/g)]).toHaveLength(6);
  expect(html.indexOf("Keunggulan Bimbel Akademi ASN")).toBeLessThan(
    html.indexOf("Program Persiapan Siap Lulus CPNS"),
  );
  expect(html.indexOf("Program Persiapan Siap Lulus CPNS")).toBeLessThan(
    html.indexOf("Program Bimbel Privat"),
  );
  for (const item of [
    "Pengetahuan Umum", "Bahasa Indonesia", "Tes Kemampuan Dasar (TKD)",
    "Tes Bidang Studi", "Teknik Menjawab Soal", "Simulasi Ujian",
    "Psikotes &amp; Wawancara", "Bimbingan &amp; Konsultasi",
  ]) {
    expect(html).toContain(item);
  }
  expect([...html.matchAll(/>Daftarkan Sekarang<\/a>/g)]).toHaveLength(1);
  expect(html).not.toMatch(/\.gif(?:["?])/i);

  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/);
  expect(canonical).not.toBeNull();
  expect(new URL(canonical[1]).protocol).toMatch(/^https?:$/);

  const ogUrl = html.match(/<meta property="og:url" content="([^"]+)"/);
  expect(ogUrl).not.toBeNull();
  expect(new URL(ogUrl[1]).protocol).toMatch(/^https?:$/);

  // Konsultasi links go through /konsultasi; no admin number is baked into the page.
  const konsultasiLinks = [...html.matchAll(/<a\b[^>]*href="(\/konsultasi\?[^"]*)"[^>]*>/g)];
  expect(konsultasiLinks.length).toBeGreaterThanOrEqual(2);
  expect(html).not.toContain("api.whatsapp.com/send?phone=");

  const jsonLdMatch = html.match(
    /<script type="application\/ld\+json">(\{"@context":"https:\/\/schema\.org","@type":"FAQPage".*?\})<\/script>/,
  );
  expect(jsonLdMatch).not.toBeNull();
  const faqJsonLd = JSON.parse(jsonLdMatch[1]);
  expect(faqJsonLd["@type"]).toBe("FAQPage");
  expect(faqJsonLd.mainEntity.length).toBeGreaterThan(0);
  for (const question of faqJsonLd.mainEntity) {
    expect(html).toContain(question.name);
    expect(question.acceptedAnswer["@type"]).toBe("Answer");
  }
});
