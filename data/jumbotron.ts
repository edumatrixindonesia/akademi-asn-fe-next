import type { JumbotronProps } from "@/components/sections/jumbotron";
import type { KonsultasiUrl } from "@/data/contact";
import { hargaPaketTryoutSkd } from "@/data/daftar-produk";
import { tahunSeleksi } from "@/data/tahun-seleksi";
import { formatRupiah } from "@/lib/utils";

// Meta title and description of Home and Home location pages. Home location
// pages also use them as h1 and lead; Home keeps its longer h1, which it ranks
// with. Owner decision (2026-12-16): Home location titles stay "Bimbel CPNS di
// <X> Terbaik ..." even though they run past 60 characters and share
// "bimbel cpns <X>" with /bimbel-cpns/<X>; do not shorten them.
export const jumbotronHomeMeta = (wilayah?: string) => ({
  title: wilayah
    ? `Bimbel CPNS di ${wilayah} Terbaik Bimbingan Persiapan CPNS PPPK BUMN`
    : "Bimbel CPNS PPPK BUMN Terbaik",
  description: `Persiapan CPNS, PPPK, dan BUMN${wilayah ? ` di ${wilayah}` : ""}: kelas online & les privat, latihan soal, tryout CAT, dan materi SKD & SKB.`,
});

export const jumbotronHome = (konsultasiUrl: KonsultasiUrl) =>
  ({
    title: "Bimbel CPNS Terbaik Bimbingan Persiapan CPNS PPPK BUMN",
    description:
      "Bimbel CPNS Terbaik Bimbingan Persiapan CPNS PPPK BUMN. Tersedia kelas online & les privat, materi terarah, latihan soal, tryout CAT, TWK, TIU, TKP, dan SKB lengkap.",
    backgroundImage: "/img/section/bg-bimbel-cpns-pppk-bumn.webp",
    heroImage: "/img/section/bimbel-cpns-pppk-bumn-terbaik.webp",
    heroImageAlt: "Bimbel CPNS PPPK BUMN Terbaik",
    ctas: [{ label: "Daftar Sekarang", href: konsultasiUrl() }],
  }) satisfies JumbotronProps;

export const jumbotronCpns = (konsultasiUrl: KonsultasiUrl) =>
  ({
    ...jumbotronHome(konsultasiUrl),
    title: "Bimbel CPNS Online & Offline Terbaik untuk Persiapan SKD & SKB",
    description:
      "Bimbel ASN jalur CPNS dengan kelas intensif persiapan SKD dan SKB. Materi TWK, TIU, TKP, latihan soal, tryout CAT, serta pendampingan tutor.",
    heroImageAlt: "Bimbel CPNS Online & Offline Terbaik",
  }) satisfies JumbotronProps;

export const jumbotronPppk = (konsultasiUrl: KonsultasiUrl) =>
  ({
    ...jumbotronHome(konsultasiUrl),
    title: "Bimbel PPPK untuk Teknis Guru & Tenaga Kesehatan",
    description:
      "Bimbingan belajar PPPK untuk formasi guru, tenaga kesehatan, dan teknis. Ikuti Bootcamp Online bersama mentor atau les PPPK privat 1 on 1, lengkap dengan latihan soal dan simulasi Tryout CAT sesuai formasi yang Anda pilih.",
    heroImageAlt: "Bimbel PPPK Online & Offline Terbaik",
  }) satisfies JumbotronProps;

export const jumbotronBumn = (konsultasiUrl: KonsultasiUrl) =>
  ({
    ...jumbotronHome(konsultasiUrl),
    title: "Bimbel BUMN untuk Persiapan Tes Rekrutmen Bersama BUMN",
    description:
      "Bimbel BUMN online dan les BUMN privat untuk persiapan Rekrutmen Bersama BUMN. Pelajari TKD, AKHLAK, Wawasan Kebangsaan, Bahasa Inggris, dan Learning Agility bersama tutor, lengkap dengan latihan soal dan tryout.",
    heroImageAlt: "Bimbel BUMN Terbaik",
  }) satisfies JumbotronProps;

// One button per exam track, each opening Konsultasi about that track's tryout.
export const jumbotronTryout = (konsultasiUrl: KonsultasiUrl) =>
  ({
    ...jumbotronHome(konsultasiUrl),
    title: `Tryout CPNS PPPK BUMN ${tahunSeleksi} Simulasi CAT Online`,
    description:
      "Bergabung dengan 15.000+ alumni yang sudah lolos CPNS & PPPK. Latih kecepatan dan ketepatan menjawab dengan simulasi CAT, pembahasan lengkap, dan ranking nasional.",
    heroImageAlt: "Tryout CPNS PPPK BUMN Akademi ASN",
    ctas: ["Tryout CPNS", "Tryout PPPK", "Tryout BUMN"].map((topic) => ({
      label: topic,
      href: konsultasiUrl(topic),
    })),
  }) satisfies JumbotronProps;

export const jumbotronProduk = (konsultasiUrl: KonsultasiUrl) =>
  ({
    ...jumbotronHome(konsultasiUrl),
    title: `Modul Buku & Tryout CPNS PPPK BUMN ${tahunSeleksi}`,
    description: `Belajar mandiri untuk seleksi CPNS, PPPK, dan BUMN dengan E-Modul, buku fisik, dan paket tryout SKD. Mulai ${formatRupiah(hargaPaketTryoutSkd)}.`,
    heroImageAlt: "Modul, buku, dan tryout CPNS PPPK BUMN Akademi ASN",
    ctas: [
      { label: "Lihat Produk", href: "#daftar-produk" },
      { label: "Konsultasi Gratis", href: konsultasiUrl() },
    ],
  }) satisfies JumbotronProps;

// Location entries take the headline location (`headlineLabel`).
export const jumbotronHomeLocation = (
  konsultasiUrl: KonsultasiUrl,
  location: string,
) =>
  ({
    ...jumbotronHome(konsultasiUrl),
    ...jumbotronHomeMeta(location),
    heroImageAlt: `Bimbel CPNS PPPK BUMN Terbaik di ${location}`,
  }) satisfies JumbotronProps;

export const jumbotronCpnsLocation = (
  konsultasiUrl: KonsultasiUrl,
  location: string,
) =>
  ({
    ...jumbotronCpns(konsultasiUrl),
    title: `Bimbel CPNS di ${location} Bimbingan SKD [TWK, TIU & TKP] CPNS`,
    description: `Bimbel CPNS di ${location} Terbaik. Bimbingan SKD [TWK, TIU & TKP] CPNS siap membantu lolos CPNS dengan metode Online dan ke Rumah sesuai kebutuhan Anda`,
    heroImageAlt: `Bimbel CPNS di ${location}`,
  }) satisfies JumbotronProps;

export const jumbotronPppkLocation = (
  konsultasiUrl: KonsultasiUrl,
  location: string,
) =>
  ({
    ...jumbotronPppk(konsultasiUrl),
    title: `Bimbel PPPK di ${location} untuk Teknis Guru & Tenaga Kesehatan`,
    description: `Persiapkan seleksi PPPK di ${location} dengan program belajar terarah, kelas bersama mentor, latihan soal, dan simulasi Tryout CAT sesuai kebutuhan formasi yang Anda pilih.`,
    heroImageAlt: `Bimbel PPPK Online & Offline Terbaik di ${location}`,
  }) satisfies JumbotronProps;

export const jumbotronBumnLocation = (
  konsultasiUrl: KonsultasiUrl,
  location: string,
) =>
  ({
    ...jumbotronBumn(konsultasiUrl),
    title: `Bimbel BUMN di ${location} untuk Persiapan Tes Rekrutmen Bersama BUMN`,
    description: `Bimbingan persiapkan seleksi BUMN di ${location}, TKD, AKHLAK, Wawasan Kebangsaan, Bahasa Inggris, dan Learning Agility bersama tutor melalui kelas online maupun les privat yang disesuaikan dengan kebutuhan belajar Anda.`,
    heroImageAlt: `Bimbel BUMN Terbaik di ${location}`,
  }) satisfies JumbotronProps;
