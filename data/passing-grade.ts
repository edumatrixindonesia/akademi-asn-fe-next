import type { PassingGradeProps } from "@/components/sections/passing-grade";

export const passingGradeCpns = {
  title: "Passing Grade SKD CPNS",
  description: "Nilai ambang batas SKD CPNS 2026 untuk pelamar kebutuhan umum:",
  note: "Memenuhi passing grade tidak menjamin lanjut ke tahap berikutnya. Peserta juga harus masuk peringkat tertinggi dalam kuota 3 kali jumlah formasi.",
  sourceLabel: "Sumber: KepmenPANRB No. 674 Tahun 2026",
  sourceHref: "https://data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf",
  scores: [
    {
      title: "Tes Wawasan Kebangsaan (TWK)",
      score: "65",
      description:
        "Menguji nasionalisme, integritas, bela negara, empat konsensus kebangsaan, dan Bahasa Indonesia.",
    },
    {
      title: "Tes Intelegensia Umum (TIU)",
      score: "80",
      description: "Menguji kemampuan verbal, numerik, dan figural.",
    },
    {
      title: "Tes Karakteristik Pribadi (TKP)",
      score: "166",
      description:
        "Menguji pelayanan publik, jejaring kerja, sosial budaya, teknologi informasi dan komunikasi, profesionalisme, dan anti radikalisme.",
    },
  ],
} satisfies PassingGradeProps;

export const passingGradePppk = {
  title: "Sistem Penilaian Seleksi PPPK",
  description:
    "Nilai maksimal seleksi kompetensi PPPK 2024 adalah 670 (445 untuk jabatan Pengelola Umum Operasional). Jawaban benar soal teknis bernilai 5, kecuali untuk guru di instansi daerah yang bernilai 1 sampai 5. Setiap pilihan jawaban soal manajerial, sosial kultural, dan wawancara bernilai 1 sampai 4.",
  note: "Seleksi PPPK 2024 tidak memakai nilai ambang batas (passing grade). Pelamar dinyatakan lulus jika berperingkat terbaik.",
  sourceLabel: "Sumber: KepmenPANRB No. 347 dan 348 Tahun 2024",
  sourceHref: "https://data-jdih.menpan.go.id/dokumen/2024kepmenpanrb347.pdf",
  scores: [
    {
      title: "Kompetensi Teknis",
      score: "450",
      description: "Nilai maksimal dari 90 soal, paling tinggi 5 per soal.",
    },
    {
      title: "Manajerial & Sosial Kultural",
      score: "180",
      description: "Nilai maksimal dari 45 soal, masing-masing bernilai 1–4.",
    },
    {
      title: "Wawancara",
      score: "40",
      description: "Nilai maksimal dari 10 soal, masing-masing bernilai 1–4.",
    },
  ],
} satisfies PassingGradeProps;

export const passingGradeBumn = {
  title: "Passing Grade Rekrutmen Bersama BUMN",
  description:
    "Nilai ambang batas Tes Online Tahap 1 Rekrutmen Bersama BUMN 2025 yang diumumkan FHCI:",
  note: "Ambang batas Tes Online Tahap 2 jalur reguler: 450 untuk Tes Bahasa Inggris dan 16 untuk Learning Agility.",
  sourceLabel: "Sumber: FHCI (@fhcibumn), 18 April dan 19 Mei 2025",
  sourceHref: "https://x.com/fhcibumn/status/1913070090242953322",
  scores: [
    {
      title: "Tes Kemampuan Dasar (TKD)",
      score: "58",
      description: "100 soal; 73 menit.",
    },
    {
      title: "Tes AKHLAK",
      score: "65",
      description: "90 soal; 30 menit.",
    },
    {
      title: "Tes Wawasan Kebangsaan",
      score: "50",
      description: "10 soal; 10 menit.",
    },
  ],
} satisfies PassingGradeProps;
