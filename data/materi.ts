import type { MateriProps } from "@/components/sections/materi";
import type { KonsultasiUrl } from "@/data/contact";

export const materiHome = (konsultasiUrl: KonsultasiUrl) =>
  ({
    title: "Program Persiapan Siap Lulus CPNS, PPPK, dan BUMN",
    description:
      "Akademi ASN mendampingi persiapan seleksi CPNS, PPPK, dan Rekrutmen Bersama BUMN melalui bimbingan pengajar berpengalaman, pembelajaran terarah, dan simulasi ujian untuk setiap tahap seleksi.",
    listTitle: "Materi yang Dipelajari",
    items: [
      "Pengetahuan Umum",
      "Bahasa Indonesia",
      "Tes Kemampuan Dasar (TKD)",
      "Tes Bidang Studi",
      "Teknik Menjawab Soal",
      "Simulasi Ujian",
      "Psikotes & Wawancara",
      "Bimbingan & Konsultasi",
    ],
    ctaLabel: "Daftarkan Sekarang",
    ctaHref: konsultasiUrl(),
  }) satisfies MateriProps;

export const materiCpns = (konsultasiUrl: KonsultasiUrl) =>
  ({
    ...materiHome(konsultasiUrl),
    title: "Program Bimbel ASN Jalur CPNS untuk Persiapan SKD dan SKB",
    description:
      "Akademi ASN mendampingi persiapan seleksi CPNS dari SKD hingga SKB, dengan materi sesuai kisi-kisi resmi KemenPANRB, latihan soal, dan tryout CAT bersama tutor berpengalaman.",
    items: [
      "Tes Wawasan Kebangsaan (TWK)",
      "Tes Intelegensia Umum (TIU)",
      "Tes Karakteristik Pribadi (TKP)",
      "SKB Sesuai Formasi",
      "Tryout CAT SKD",
      "Teknik Menjawab Soal",
      "Psikotes & Wawancara",
      "Bimbingan & Konsultasi",
    ],
  }) satisfies MateriProps;

export const materiPppk = (konsultasiUrl: KonsultasiUrl) =>
  ({
    ...materiHome(konsultasiUrl),
    title: "Program Bimbel PPPK Guru, Tenaga Kesehatan, dan Teknis",
    description:
      "Kursus PPPK Akademi ASN mendampingi persiapan seleksi kompetensi dengan materi kompetensi teknis sesuai formasi yang Anda lamar, latihan soal, dan simulasi CAT bersama tutor berpengalaman.",
    items: [
      "Kompetensi Teknis PPPK Guru",
      "Kompetensi Teknis PPPK Tenaga Kesehatan",
      "Kompetensi Teknis PPPK Tenaga Teknis",
      "Kompetensi Manajerial",
      "Kompetensi Sosial Kultural",
      "Wawancara Berbasis Komputer",
      "Tryout CAT PPPK",
      "Bimbingan & Konsultasi",
    ],
  }) satisfies MateriProps;

export const materiBumn = (konsultasiUrl: KonsultasiUrl) =>
  ({
    ...materiHome(konsultasiUrl),
    title: "Program Bimbel BUMN untuk Rekrutmen Bersama BUMN",
    description:
      "Akademi ASN mendampingi persiapan Rekrutmen Bersama BUMN, mulai dari tes online tahap 1 dan tahap 2 hingga psikotes, melalui kelas online maupun les privat bersama tutor.",
    items: [
      "Tes Kemampuan Dasar (TKD)",
      "Core Values AKHLAK",
      "Wawasan Kebangsaan",
      "Bahasa Inggris",
      "Learning Agility",
      "Psikotes",
      "Tryout & Latihan Soal BUMN",
      "Bimbingan & Konsultasi",
    ],
  }) satisfies MateriProps;

export const materiCpnsLocation = (konsultasiUrl: KonsultasiUrl, location: string) =>
  ({
    ...materiCpns(konsultasiUrl),
    title: `Program Bimbel CPNS di ${location} untuk Persiapan SKD dan SKB`,
  }) satisfies MateriProps;

export const materiPppkLocation = (konsultasiUrl: KonsultasiUrl, location: string) =>
  ({
    ...materiPppk(konsultasiUrl),
    title: `Program Bimbel PPPK di ${location} untuk Guru, Tenaga Kesehatan, dan Teknis`,
  }) satisfies MateriProps;

export const materiBumnLocation = (konsultasiUrl: KonsultasiUrl, location: string) =>
  ({
    ...materiBumn(konsultasiUrl),
    title: `Program Bimbel BUMN di ${location} untuk Rekrutmen Bersama BUMN`,
  }) satisfies MateriProps;
