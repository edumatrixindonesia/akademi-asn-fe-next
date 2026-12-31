import type { Artikel } from "@/lib/artikel-schema";

// Newest first once there are published Artikel; each slug needs a body at
// data/artikel/{slug}.mdx (lib/artikel.ts fails the build otherwise).
export const artikel = [
  {
    slug: "contoh-soal-twk-cpns",
    title: "Contoh Soal TWK CPNS 2026 dengan Pembahasan dan Ringkasan Materi",
    description:
      "10 contoh soal TWK CPNS 2026 dengan kunci dan pembahasan, ringkasan 5 materi resmi, jumlah soal, serta nilai ambang batas 65 untuk kebutuhan umum.",
    excerpt:
      "Berlatih dengan 10 contoh soal TWK CPNS beserta kunci dan pembahasannya. Ringkasan materinya mengikuti Kepmen PANRB Nomor 674 Tahun 2026.",
    kategori: ["latihan-soal", "materi"],
    examTrack: ["cpns"],
    cover: {
      src: "/img/blog/cover-contoh-soal-twk-cpns.jpg",
      alt: "Contoh Soal TWK CPNS: pembahasan dan ringkasan 5 materi dari Akademi ASN",
    },
    penulis: "dimas-maulana",
    status: "published",
    publishedAt: "2026-12-31",
    focusKeyword: "contoh soal twk cpns",
    related: ["materi-tkp-cpns", "cpns-2026", "cara-cek-hasil-seleksi-administrasi-cpns-2026"],
    references: [
      {
        title:
          "Keputusan Menteri PANRB Nomor 674 Tahun 2026 tentang Mekanisme Seleksi Pengadaan PNS dan Nilai Ambang Batas SKD Tahun Anggaran 2026",
        url: "https://data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf",
        publisher: "JDIH Kementerian PANRB",
        accessedAt: "2026-12-31",
      },
      {
        title: "Pemerintah Perpanjang Pendaftaran CPNS 2026 hingga 27 Desember, Simak Lini Masanya",
        url: "https://www.setneg.go.id/baca/index/pemerintah_perpanjang_pendaftaran_cpns_2026_hingga_27_desember_simak_lini_masanya",
        publisher: "Kementerian Sekretariat Negara",
        accessedAt: "2026-12-31",
      },
      {
        title: "Undang-Undang Nomor 20 Tahun 2023 tentang Aparatur Sipil Negara",
        url: "https://peraturan.bpk.go.id/Download/326904/UU%20Nomor%2020%20Tahun%202023.pdf",
        publisher: "JDIH BPK",
        accessedAt: "2026-12-31",
      },
      {
        title:
          "Undang-Undang Nomor 24 Tahun 2009 tentang Bendera, Bahasa, dan Lambang Negara, serta Lagu Kebangsaan",
        url: "https://peraturan.bpk.go.id/Download/27970/UU%20Nomor%2024%20Tahun%202009.pdf",
        publisher: "JDIH BPK",
        accessedAt: "2026-12-31",
      },
      {
        title:
          "Undang-Undang Nomor 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara",
        url: "https://peraturan.bpk.go.id/Home/Download/114482/UU%20Nomor%2023%20Tahun%202019.pdf",
        publisher: "JDIH BPK",
        accessedAt: "2026-12-31",
      },
      {
        title:
          "Peraturan KPK Nomor 1 Tahun 2026 tentang Perubahan atas Peraturan KPK Nomor 2 Tahun 2019 tentang Pelaporan Gratifikasi",
        url: "https://peraturan.go.id/files/peraturan-kpk-no-1-tahun-2026.pdf",
        publisher: "Peraturan.go.id",
        accessedAt: "2026-12-31",
      },
      {
        title: "Peraturan KPK Nomor 2 Tahun 2019 tentang Pelaporan Gratifikasi",
        url: "https://peraturan.go.id/files/bn1438-2019.pdf",
        publisher: "Peraturan.go.id",
        accessedAt: "2026-12-31",
      },
      {
        title: "Undang-Undang Dasar Negara Republik Indonesia Tahun 1945 dalam Satu Naskah",
        url: "https://jdih.bkn.go.id/common/dokumen/UUD%20NEGARA%20RI%201945.pdf",
        publisher: "JDIH BKN",
        accessedAt: "2026-12-31",
      },
      {
        title: "EYD V: Kata Depan",
        url: "https://ejaan.kemendikdasmen.go.id/eyd/penulisan-kata/kata-depan/",
        publisher: "Badan Bahasa, Kemendikdasmen",
        accessedAt: "2026-12-31",
      },
      {
        title: "EYD V: Tanda Koma",
        url: "https://ejaan.kemendikdasmen.go.id/eyd/penggunaan-tanda-baca/tanda-koma/",
        publisher: "Badan Bahasa, Kemendikdasmen",
        accessedAt: "2026-12-31",
      },
    ],
  },
  {
    slug: "cara-cek-hasil-seleksi-administrasi-cpns-2026",
    title: "Cara Cek Hasil Seleksi Administrasi CPNS 2026 di SSCASN",
    description:
      "Panduan cek hasil seleksi administrasi CPNS 2026 di SSCASN: jadwal 5–8 Januari 2027, langkah login, arti status LULUS dan TMS, serta cara sanggah.",
    excerpt:
      "Hasil seleksi administrasi CPNS 2026 dijadwalkan diumumkan pada 5–8 Januari 2027. Cek statusmu di halaman Resume Pendaftaran pada akun SSCASN.",
    kategori: ["informasi", "tips"],
    examTrack: ["cpns"],
    cover: {
      src: "/img/blog/cover-cara-cek-hasil-seleksi-administrasi-cpns-2026.jpg",
      alt: "Hasil Administrasi CPNS 2026: cara cek status dan ajukan sanggah di SSCASN dari Akademi ASN",
    },
    penulis: "dimas-maulana",
    status: "published",
    publishedAt: "2026-12-28",
    focusKeyword: "hasil seleksi administrasi cpns 2026",
    related: ["cpns-2026", "materi-tkp-cpns", "perbedaan-cpns-dan-pppk"],
    references: [
      {
        title:
          "Surat Kepala BKN Nomor 9002/B-KS.04.01/SD/K/2026 tentang Penyesuaian Jadwal Seleksi Pengadaan CPNS Tahun Anggaran 2026",
        url: "https://cdn3.kemenham.go.id/S-Penyesuaian%20Jadwal%20Seleksi%20CPNS%202026%20Instansi.pdf",
        publisher: "Badan Kepegawaian Negara, dimuat Kementerian HAM",
        accessedAt: "2026-12-28",
      },
      {
        title: "Buku Panduan Aplikasi Pendaftaran Seleksi Calon ASN (SSCASN) Versi 1.1",
        url: "https://sscasn.bkn.go.id/assets/dokumen/buku_panduan_pendaftaran_sscasn_v1_1.pdf",
        publisher: "Badan Kepegawaian Negara",
        accessedAt: "2026-12-28",
      },
      {
        title: "SSCASN - Sistem Seleksi Calon Aparatur Sipil Negara",
        url: "https://sscasn.bkn.go.id/",
        publisher: "Badan Kepegawaian Negara",
        accessedAt: "2026-12-28",
      },
      {
        title:
          "Peraturan Menteri PANRB Nomor 18 Tahun 2026 tentang Pengadaan Pegawai Aparatur Sipil Negara",
        url: "https://jdih.kemenkoinfra.go.id/dokumen/file/permenpanrb/2026/2026permenpanrb018.pdf",
        publisher: "Kementerian PANRB, dimuat JDIH Kemenko Infrastruktur",
        accessedAt: "2026-12-28",
      },
      {
        title:
          "Keputusan Menteri PANRB Nomor 674 Tahun 2026 tentang Mekanisme Seleksi Pengadaan PNS dan Nilai Ambang Batas SKD Tahun Anggaran 2026",
        url: "https://casn.pertanian.go.id/berkas/01a217a8-9b51-7758-9154-2bc118959bc9/2026kepmenpanrb674.pdf",
        publisher: "Kementerian PANRB, dimuat Kementerian Pertanian",
        accessedAt: "2026-12-28",
      },
    ],
  },
  {
    slug: "cpns-2026",
    title: "Jadwal CPNS 2026 dari Pendaftaran hingga Pengumuman Hasil Akhir",
    description:
      "Jadwal CPNS 2026: pendaftaran 27 November–27 Desember 2026, SKD Februari 2027. Cek 154.052 formasi, passing grade, dan syaratnya dari sumber resmi.",
    excerpt:
      "Pendaftaran CPNS 2026 berlangsung 27 November–27 Desember 2026 dengan 154.052 formasi. SKD dijadwalkan 2–21 Februari 2027 dan hasil akhir sebelum masa sanggah 15–20 April 2027.",
    kategori: ["informasi"],
    examTrack: ["cpns"],
    cover: {
      src: "/img/blog/cover-cpns-2026.jpg",
      alt: "CPNS 2026: formasi prioritas, syarat, dan tahapan seleksi dari Akademi ASN",
    },
    penulis: "dimas-maulana",
    status: "published",
    publishedAt: "2026-11-16",
    updatedAt: "2026-12-24",
    focusKeyword: "cpns 2026",
    related: [
      "perbedaan-cpns-dan-pppk",
      "pppk-paruh-waktu-jadi-penuh-waktu",
      "materi-tkp-cpns",
    ],
    references: [
      {
        title:
          "Surat Kepala BKN Nomor 9002/B-KS.04.01/SD/K/2026 tentang Penyesuaian Jadwal Seleksi Pengadaan CPNS Tahun Anggaran 2026",
        url: "https://casn.pertanian.go.id/berkas/01a29924-7f1e-7231-90a9-2855887ae8e3/s-penyesuaian-jadwal-seleksi-cpns-2026-instansi.pdf",
        publisher: "Badan Kepegawaian Negara, dimuat Kementerian Pertanian",
        accessedAt: "2026-12-24",
      },
      {
        title:
          "Prof. Zudan: BKN Bersama Panselnas Perpanjang Pendaftaran Seleksi CPNS hingga 27 Desember 2026, Tampung Animo Pelamar dan Kebutuhan Instansi",
        url: "https://www.bkn.go.id/prof-zudan-bkn-bersama-panselnas-perpanjang-pendaftaran-seleksi-cpns-hingga-27-desember-2026-tampung-animo-pelamar-dan-kebutuhan-instansi/",
        publisher: "Badan Kepegawaian Negara",
        accessedAt: "2026-12-24",
      },
      {
        title:
          "Siaran Pers Nomor 409/HUMAS-MENPANRB/2026: Seleksi CPNS 2026 Segera Dibuka, Total Kebutuhan Sebesar 154.052",
        url: "https://menpan.go.id/media/2026/11/25/siaran-pers-seleksi-cpns-2026-segera-dibuka-total-kebutuhan-sebesar-154052.pdf",
        publisher: "Kementerian PANRB",
        accessedAt: "2026-12-24",
      },
      {
        title:
          "Keputusan Menteri PANRB Nomor 674 Tahun 2026 tentang Mekanisme Seleksi Pengadaan PNS dan Nilai Ambang Batas SKD Tahun Anggaran 2026",
        url: "https://data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf",
        publisher: "JDIH Kementerian PANRB",
        accessedAt: "2026-12-24",
      },
      {
        title:
          "Peraturan Menteri PANRB Nomor 18 Tahun 2026 tentang Pengadaan Pegawai Aparatur Sipil Negara",
        url: "https://data-jdih.menpan.go.id/dokumen/2026permenpanrb018.pdf",
        publisher: "JDIH Kementerian PANRB",
        accessedAt: "2026-12-24",
      },
      {
        title:
          "Pemerintah Matangkan Kesiapan Seleksi CASN 2026–2027, Prof. Zudan: Portal BKN sudah Dibuka dan PPPK Bisa Ikut Daftar CPNS",
        url: "https://www.bkn.go.id/pemerintah-matangkan-kesiapan-seleksi-casn-2026-2027-prof-zudan-portal-bkn-sudah-dibuka-dan-pppk-bisa-ikut-daftar-cpns/",
        publisher: "Badan Kepegawaian Negara",
        accessedAt: "2026-12-24",
      },
      {
        title:
          "Peraturan Menteri PANRB Nomor 9 Tahun 2026 tentang Pegawai Pemerintah dengan Perjanjian Kerja Paruh Waktu",
        url: "https://data-jdih.menpan.go.id/dokumen/2026permenpanrb009.pdf",
        publisher: "JDIH Kementerian PANRB",
        accessedAt: "2026-12-24",
      },
      {
        title: "FAQ Seleksi CPNS Kementerian Kesehatan",
        url: "https://casn.kemkes.go.id/Faq.rpd",
        publisher: "Kementerian Kesehatan",
        accessedAt: "2026-12-24",
      },
      {
        title:
          "Siaran Pers Nomor 378/HUMAS-MENPANRB/2026: Pemerintah dan DPR Sepakati Pengangkatan PPPK Paruh Waktu Menjadi Penuh Waktu, Rekrutmen CPNS Dibuka Tahun 2026",
        url: "https://menpan.go.id/file-media/2026/11/08/final-press-release-penataan-dan-pengadaan-cpns.pdf",
        publisher: "Kementerian PANRB",
        accessedAt: "2026-12-24",
      },
      {
        title: "SSCASN - Sistem Seleksi Calon Aparatur Sipil Negara",
        url: "https://sscasn.bkn.go.id/",
        publisher: "Badan Kepegawaian Negara",
        accessedAt: "2026-12-24",
      },
      {
        title:
          "Pemerintah dan DPR Sepakat Tingkatkan Status PPPK Paruh Waktu Menjadi Penuh Waktu Mulai 2027",
        url: "https://setneg.go.id/baca/index/pemerintah_dan_dpr_sepakat_tingkatkan_status_pppk_paruh_waktu_menjadi_penuh_waktu_mulai_2027",
        publisher: "Kementerian Sekretariat Negara",
        accessedAt: "2026-12-24",
      },
      {
        title:
          "Karo Komlik BKN: Wisudo Putro Nugroho: Poster Pembukaan CPNS 2026 yang Beredar Dipastikan HOAKS",
        url: "https://www.bkn.go.id/karo-komlik-bkn-wisudo-putro-nugroho-poster-pembukaan-cpns-2026-yang-beredar-dipastikan-hoaks/",
        publisher: "Badan Kepegawaian Negara",
        accessedAt: "2026-12-24",
      },
    ],
  },
  {
    slug: "gaji-pppk",
    title: "Rincian Gaji PPPK Golongan I hingga XVII beserta Tunjangannya",
    description:
      "Gaji PPPK menurut Perpres 11/2024 berkisar Rp1.938.500 hingga Rp7.329.000 sebelum tunjangan. Cek tabel golongan, tunjangan, THR, dan gaji ke-13.",
    excerpt:
      "Gaji PPPK ditentukan oleh golongan dan masa kerja golongan. Besarannya mulai Rp1.938.500 di golongan I hingga Rp7.329.000 di golongan XVII, belum termasuk tunjangan.",
    kategori: ["karier"],
    examTrack: ["pppk"],
    cover: {
      src: "/img/blog/cover-gaji-pppk.jpg",
      alt: "Gaji PPPK: gaji per golongan dan tunjangan dari Akademi ASN",
    },
    penulis: "dimas-maulana",
    status: "published",
    publishedAt: "2026-11-05",
    focusKeyword: "gaji pppk",
    related: ["pppk-paruh-waktu-jadi-penuh-waktu", "perbedaan-cpns-dan-pppk"],
    references: [
      {
        title:
          "Peraturan Presiden Nomor 98 Tahun 2020 tentang Gaji dan Tunjangan Pegawai Pemerintah dengan Perjanjian Kerja",
        url: "https://peraturan.bpk.go.id/Details/147306/perpres-no-98-tahun-2020",
        publisher: "JDIH BPK",
        accessedAt: "2026-11-05",
      },
      {
        title:
          "Peraturan Presiden Nomor 11 Tahun 2024 tentang Perubahan atas Peraturan Presiden Nomor 98 Tahun 2020 tentang Gaji dan Tunjangan Pegawai Pemerintah dengan Perjanjian Kerja",
        url: "https://peraturan.bpk.go.id/Details/276756/perpres-no-11-tahun-2024",
        publisher: "JDIH BPK",
        accessedAt: "2026-11-05",
      },
      {
        title:
          "Golongan Gaji Pegawai Pemerintah dengan Perjanjian Kerja (PPPK) Berdasarkan Kep Menpan RB Nomor 94 Tahun 2025",
        url: "https://bkpsdm.madiunkota.go.id/list/45",
        publisher: "BKPSDM Kota Madiun",
        accessedAt: "2026-11-05",
      },
      {
        title:
          "Peraturan Pemerintah Nomor 9 Tahun 2026 tentang Pemberian Tunjangan Hari Raya dan Gaji Ketiga Belas kepada Aparatur Negara, Pensiunan, Penerima Pensiun, dan Penerima Tunjangan Tahun 2026",
        url: "https://peraturan.bpk.go.id/Details/345732/pp-no-9-tahun-2026",
        publisher: "JDIH BPK",
        accessedAt: "2026-11-05",
      },
      {
        title:
          "Undang-Undang Nomor 20 Tahun 2023 tentang Aparatur Sipil Negara",
        url: "https://peraturan.bpk.go.id/Details/269470/uu-no-20-tahun-2023",
        publisher: "JDIH BPK",
        accessedAt: "2026-11-05",
      },
      {
        title:
          "Peraturan Menteri PANRB Nomor 9 Tahun 2026 tentang Pegawai Pemerintah dengan Perjanjian Kerja Paruh Waktu",
        url: "https://peraturan.bpk.go.id/Details/351339/permen-panrb-no-9-tahun-2026",
        publisher: "JDIH BPK",
        accessedAt: "2026-11-05",
      },
      {
        title:
          "Keputusan Menteri PANRB Nomor 16 Tahun 2025 tentang Pegawai Pemerintah dengan Perjanjian Kerja Paruh Waktu",
        url: "https://jdih.menpan.go.id/dokumen-hukum/keputusan-menteri-pendayagunaan-aparatur-negara-dan-reformasi-birokrasi-nomor-16-tahun-2025-tentang-1990",
        publisher: "JDIH Kementerian PANRB",
        accessedAt: "2026-11-05",
      },
    ],
  },
  {
    slug: "cpns-2027",
    title: "Seputar CPNS 2027 dari Jadwal Pendaftaran hingga Syarat Pelamar",
    description:
      "CPNS 2027 kapan dibuka? Per 24 Desember 2026, jadwalnya belum ada di beranda SSCASN. Cek siapa yang diberi kesempatan, bedanya dengan CPNS 2026, dan syaratnya.",
    excerpt:
      "Per 24 Desember 2026, jadwal pendaftaran CPNS 2027 belum ada di beranda SSCASN. SKD pada 2–21 Februari 2027 adalah bagian dari CPNS 2026.",
    kategori: ["informasi"],
    examTrack: ["cpns"],
    cover: {
      src: "/img/blog/cover-cpns-2027.jpg",
      alt: "CPNS 2027: jadwal pendaftaran dan syarat pelamar dari Akademi ASN",
    },
    penulis: "dimas-maulana",
    status: "published",
    publishedAt: "2026-10-20",
    updatedAt: "2026-12-24",
    focusKeyword: "cpns 2027",
    related: [
      "cpns-2026",
      "pppk-paruh-waktu-jadi-penuh-waktu",
      "perbedaan-cpns-dan-pppk",
    ],
    references: [
      {
        title:
          "Surat Kepala BKN Nomor 9002/B-KS.04.01/SD/K/2026 tentang Penyesuaian Jadwal Seleksi Pengadaan CPNS Tahun Anggaran 2026",
        url: "https://casn.pertanian.go.id/berkas/01a29924-7f1e-7231-90a9-2855887ae8e3/s-penyesuaian-jadwal-seleksi-cpns-2026-instansi.pdf",
        publisher: "Badan Kepegawaian Negara, dimuat Kementerian Pertanian",
        accessedAt: "2026-12-24",
      },
      {
        title:
          "Prof. Zudan: BKN Bersama Panselnas Perpanjang Pendaftaran Seleksi CPNS hingga 27 Desember 2026, Tampung Animo Pelamar dan Kebutuhan Instansi",
        url: "https://www.bkn.go.id/prof-zudan-bkn-bersama-panselnas-perpanjang-pendaftaran-seleksi-cpns-hingga-27-desember-2026-tampung-animo-pelamar-dan-kebutuhan-instansi/",
        publisher: "Badan Kepegawaian Negara",
        accessedAt: "2026-12-24",
      },
      {
        title:
          "Siaran Pers Nomor 409/HUMAS-MENPANRB/2026: Seleksi CPNS 2026 Segera Dibuka, Total Kebutuhan Sebesar 154.052",
        url: "https://menpan.go.id/media/2026/11/25/siaran-pers-seleksi-cpns-2026-segera-dibuka-total-kebutuhan-sebesar-154052.pdf",
        publisher: "Kementerian PANRB",
        accessedAt: "2026-12-24",
      },
      {
        title:
          "Keputusan Menteri PANRB Nomor 674 Tahun 2026 tentang Mekanisme Seleksi Pengadaan PNS dan Nilai Ambang Batas SKD Tahun Anggaran 2026",
        url: "https://data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf",
        publisher: "JDIH Kementerian PANRB",
        accessedAt: "2026-12-24",
      },
      {
        title:
          "Peraturan Menteri PANRB Nomor 18 Tahun 2026 tentang Pengadaan Pegawai Aparatur Sipil Negara",
        url: "https://data-jdih.menpan.go.id/dokumen/2026permenpanrb018.pdf",
        publisher: "JDIH Kementerian PANRB",
        accessedAt: "2026-12-24",
      },
      {
        title:
          "Siaran Pers Nomor 378/HUMAS-MENPANRB/2026: Pemerintah dan DPR Sepakati Pengangkatan PPPK Paruh Waktu Menjadi Penuh Waktu, Rekrutmen CPNS Dibuka Tahun 2026",
        url: "https://menpan.go.id/file-media/2026/11/08/final-press-release-penataan-dan-pengadaan-cpns.pdf",
        publisher: "Kementerian PANRB",
        accessedAt: "2026-12-24",
      },
      {
        title:
          "Press Release: Mulai 2027, Pemerintah Buka Jalan Lebih Jelas bagi Karier Guru PPPK",
        url: "https://www.kemendikdasmen.go.id/siaran-pers/16055-mulai-2027-pemerintah-buka-jalan-lebih-jelas-bagi-karier-guru-pppk",
        publisher: "Kemendikdasmen",
        accessedAt: "2026-12-24",
      },
      {
        title: "SSCASN - Sistem Seleksi Calon Aparatur Sipil Negara",
        url: "https://sscasn.bkn.go.id/",
        publisher: "BKN",
        accessedAt: "2026-12-24",
      },
      {
        title:
          "Penataan Guru Jadi Fokus Pemerintah, Kepastian Status Disiapkan Mulai 2027",
        url: "https://www.kemendikdasmen.go.id/siaran-pers/16271-penataan-guru-jadi-fokus-pemerintah-kepastian-status-disiapkan-mulai-2027",
        publisher: "Kemendikdasmen",
        accessedAt: "2026-12-24",
      },
      {
        title:
          "Karo Komlik BKN: Wisudo Putro Nugroho: Poster Pembukaan CPNS 2026 yang Beredar Dipastikan HOAKS",
        url: "https://www.bkn.go.id/karo-komlik-bkn-wisudo-putro-nugroho-poster-pembukaan-cpns-2026-yang-beredar-dipastikan-hoaks/",
        publisher: "BKN",
        accessedAt: "2026-12-24",
      },
      {
        title: "Pemerintah Siapkan 4.770 Kebutuhan CPNS Sekolah Kedinasan 2026",
        url: "https://www.menpan.go.id/site/berita-terkini/pemerintah-siapkan-4-770-kebutuhan-cpns-sekolah-kedinasan-2026",
        publisher: "Kementerian PANRB",
        accessedAt: "2026-12-24",
      },
      {
        title:
          "Kepala BKN: Pantau Jadwalnya, Pendaftaran Seleksi Sekolah Kedinasan Tahun 2026 Dimulai 18 Agustus",
        url: "https://www.bkn.go.id/kepala-bkn-pantau-jadwalnya-pendaftaran-seleksi-sekolah-kedinasan-tahun-2026-dimulai-18-agustus/",
        publisher: "BKN",
        accessedAt: "2026-12-24",
      },
      {
        title:
          "Beredar Informasi Seleksi Kemenkes 2026, Prof. Zudan: Itu Hoaks, Rekrutmen ASN Terintegrasi dan Diawasi BKN",
        url: "https://www.bkn.go.id/beredar-informasi-seleksi-kemenkes-2026-prof-zudan-itu-hoaks-rekrutmen-asn-terintegrasi-dan-diawasi-bkn/",
        publisher: "BKN",
        accessedAt: "2026-12-24",
      },
      {
        title:
          "Peraturan Pemerintah (PP) Nomor 2 Tahun 2024 tentang Jenis dan Tarif atas Jenis Penerimaan Negara Bukan Pajak yang Berlaku pada Badan Kepegawaian Negara",
        url: "https://peraturan.bpk.go.id/Details/274668/pp-no-2-tahun-2024",
        publisher: "JDIH BPK",
        accessedAt: "2026-12-24",
      },
      {
        title: "Portal CAT BKN",
        url: "https://cat.bkn.go.id/faq?page=25",
        publisher: "BKN",
        accessedAt: "2026-12-24",
      },
    ],
  },
  {
    slug: "pppk-paruh-waktu-jadi-penuh-waktu",
    title: "Syarat PPPK Paruh Waktu Jadi Penuh Waktu dan Jadwalnya",
    description:
      "Syarat PPPK paruh waktu jadi penuh waktu menurut Permen PANRB 9/2026 dan pedoman teknis guru, serta rencana pengangkatan bertahap mulai 1 Januari 2027.",
    excerpt:
      "Syarat PPPK paruh waktu jadi penuh waktu diatur Permen PANRB 9/2026 dan dirinci untuk guru pemerintah daerah dalam pedoman teknis Kemendikdasmen. Menurut Tanya Jawab Kementerian PANRB 9 November 2026, pengangkatan berlaku bertahap mulai 1 Januari 2027.",
    kategori: ["karier"],
    examTrack: ["pppk"],
    cover: {
      src: "/img/blog/cover-pppk-paruh-waktu-jadi-penuh-waktu.jpg",
      alt: "PPPK paruh waktu: syarat dan jadwal jadi PPPK penuh waktu dari Akademi ASN",
    },
    penulis: "dimas-maulana",
    status: "published",
    publishedAt: "2026-10-16",
    updatedAt: "2026-12-28",
    focusKeyword: "pppk paruh waktu jadi penuh waktu",
    related: ["perbedaan-cpns-dan-pppk", "gaji-pppk", "cpns-2027"],
    references: [
      {
        title:
          "Peraturan Menteri PANRB Nomor 9 Tahun 2026 tentang Pegawai Pemerintah dengan Perjanjian Kerja Paruh Waktu",
        url: "https://peraturan.bpk.go.id/Details/351339/permen-panrb-no-9-tahun-2026",
        publisher: "JDIH BPK",
        accessedAt: "2026-12-28",
      },
      {
        title:
          "Peraturan Presiden Nomor 98 Tahun 2020 tentang Gaji dan Tunjangan Pegawai Pemerintah dengan Perjanjian Kerja",
        url: "https://peraturan.bpk.go.id/Details/147306/perpres-no-98-tahun-2020",
        publisher: "JDIH BPK",
        accessedAt: "2026-12-28",
      },
      {
        title:
          "Kemendikdasmen Tetapkan Pedoman Pengalihan Status Guru PPPK Paruh Waktu Daerah Menjadi PPPK Kementerian",
        url: "https://disdik.lebakkab.go.id/berita/detail/kemendikdasmen-tetapkan-pedoman-pengalihan-status-guru-pppk-paruh-waktu-daerah-menjadi-pppk-kementerian",
        publisher: "Dinas Pendidikan Kabupaten Lebak",
        accessedAt: "2026-12-17",
      },
      {
        title:
          "Siaran Pers Nomor 378/HUMAS-MENPANRB/2026: Pemerintah dan DPR Sepakati Pengangkatan PPPK Paruh Waktu Menjadi Penuh Waktu, Rekrutmen CPNS Dibuka Tahun 2026",
        url: "https://menpan.go.id/file-media/2026/11/08/final-press-release-penataan-dan-pengadaan-cpns.pdf",
        publisher: "Kementerian PANRB",
        accessedAt: "2026-12-17",
      },
      {
        title:
          "Tanya Jawab: Siaran Pers Penataan PPPK dan Rekrutmen CPNS 2026",
        url: "https://menpan.go.id/posts/tanya-jawab-penataan-pppk-paruh-waktu-guru-non-asn-tenaga-kesehatan-dan-rekrutmen-cpns-2026",
        publisher: "Kementerian PANRB",
        accessedAt: "2026-12-17",
      },
      {
        title: "Kemendikdasmen Siapkan Pengalihan Guru PPPK Paruh Waktu",
        url: "https://gurupaudpnf.kemendikdasmen.go.id/artikel/berita/kemendikdasmen-siapkan-pengalihan-guru-pppk-paruh-waktu",
        publisher: "Direktorat Guru PAUD dan PNF Kemendikdasmen",
        accessedAt: "2026-12-17",
      },
      {
        title:
          "Penataan Guru Jadi Fokus Pemerintah, Kepastian Status Disiapkan Mulai 2027",
        url: "https://www.kemendikdasmen.go.id/siaran-pers/16271-penataan-guru-jadi-fokus-pemerintah-kepastian-status-disiapkan-mulai-2027",
        publisher: "Kemendikdasmen",
        accessedAt: "2026-11-05",
      },
      {
        title:
          "Kepala BKN: Dari 2.722, hanya 384 yang Keluar Dari ASN, Mayoritas Beralih Status dari PPPK Paruh Waktu menjadi PPPK",
        url: "https://www.bkn.go.id/kepala-bkn-dari-2-722-hanya-384-yang-keluar-dari-asn-mayoritas-beralih-status-dari-pppk-paruh-waktu-menjadi-pppk/",
        publisher: "BKN",
        accessedAt: "2026-11-05",
      },
    ],
  },
  {
    slug: "materi-tkp-cpns",
    title: "Memahami 6 Aspek Materi TKP CPNS dan Cara Penilaiannya",
    description:
      "Materi TKP CPNS mencakup enam aspek, dari pelayanan publik hingga anti-radikalisme. Pahami sistem nilai 1–5 dan ambang batas TKP CPNS 2026.",
    excerpt:
      "Materi TKP CPNS menguji enam aspek, dari pelayanan publik hingga anti-radikalisme. Pelajari isi tiap aspek, cara penilaian, dan ambang batasnya.",
    kategori: ["materi", "latihan-soal"],
    examTrack: ["cpns"],
    cover: {
      src: "/img/blog/cover-materi-tkp-cpns.jpg",
      alt: "Materi TKP CPNS: 6 aspek dan sistem penilaian dari Akademi ASN",
    },
    penulis: "dimas-maulana",
    status: "published",
    publishedAt: "2026-10-15",
    updatedAt: "2026-12-24",
    focusKeyword: "materi tkp cpns",
    related: ["cpns-2026", "perbedaan-cpns-dan-pppk"],
    references: [
      {
        title:
          "Keputusan Menteri PANRB Nomor 674 Tahun 2026 tentang Mekanisme Seleksi Pengadaan Pegawai Negeri Sipil dan Nilai Ambang Batas Seleksi Kompetensi Dasar Tahun Anggaran 2026",
        url: "https://data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf",
        publisher: "JDIH Kementerian PANRB",
        accessedAt: "2026-12-24",
      },
      {
        title:
          "Keputusan Menteri PANRB Nomor 321 Tahun 2024 tentang Nilai Ambang Batas Seleksi Kompetensi Dasar Pengadaan Pegawai Negeri Sipil Tahun Anggaran 2024",
        url: "https://jdih.menpan.go.id/dokumen-hukum/keputusan-menteri-pendayagunaan-aparatur-negara-dan-reformasi-birokrasi-nomor-321-tahun-2024-tentang-1851",
        publisher: "JDIH Kementerian PANRB",
        accessedAt: "2026-12-24",
      },
      {
        title:
          "Keputusan Menteri PANRB Nomor 406 Tahun 2026 tentang Nilai Ambang Batas Seleksi Kompetensi Dasar Seleksi Penerimaan Peserta Didik Sekolah Kedinasan Tahun 2026",
        url: "https://jdih.menpan.go.id/dokumen-hukum/keputusan-menteri-pendayagunaan-aparatur-negara-dan-reformasi-birokrasi-nomor-406-tahun-2026-tentang-2121",
        publisher: "JDIH Kementerian PANRB",
        accessedAt: "2026-12-24",
      },
    ],
  },
  {
    slug: "rekrutmen-bersama-bumn-2026",
    title: "Menanti Rekrutmen Bersama BUMN 2026 dan Cara Mempersiapkannya",
    description:
      "Rekrutmen Bersama BUMN 2026 belum diumumkan BP BUMN per November 2026. Cek alur seleksi RBB 2025 dan cara mengenali link pendaftaran palsu.",
    excerpt:
      "Rekrutmen Bersama BUMN 2026 belum diumumkan Badan Pengaturan BUMN (BP BUMN) per 5 November 2026. Pelajari alur Rekrutmen Bersama BUMN 2025 sebagai acuan dan kenali tautan pendaftaran palsu.",
    kategori: ["informasi", "tips"],
    examTrack: ["bumn"],
    cover: {
      src: "/img/blog/cover-rekrutmen-bersama-bumn-2026.jpg",
      alt: "Rekrutmen Bersama BUMN 2026: status pendaftaran dan cara bersiap dari Akademi ASN",
    },
    penulis: "dimas-maulana",
    status: "published",
    publishedAt: "2026-10-13",
    updatedAt: "2026-12-28",
    focusKeyword: "rekrutmen bersama bumn 2026",
    references: [
      {
        title: "Rilis dan Pernyataan",
        url: "https://bumn.go.id/publikasi/berita/rilis",
        publisher: "Badan Pengaturan BUMN",
        accessedAt: "2026-11-05",
      },
      {
        title: "Karir dan Magang BUMN",
        url: "https://bumn.go.id/peluang/karir/karir-bumn",
        publisher: "Badan Pengaturan BUMN",
        accessedAt: "2026-11-05",
      },
      {
        title: "Rekrutmen Bersama BUMN (RBB)",
        url: "https://fhcibumn.com/program/rekrutmen-bersama-bumn-rbb-vPteSd",
        publisher: "Forum Human Capital Indonesia",
        accessedAt: "2026-12-28",
      },
      {
        title: "Berita FHCI",
        url: "https://fhcibumn.com/gallery/news",
        publisher: "Forum Human Capital Indonesia",
        accessedAt: "2026-12-28",
      },
      {
        title:
          "Pengumuman penutupan seluruh proses seleksi Rekrutmen Bersama BUMN 2025",
        url: "https://www.instagram.com/fhci.bumn/p/DOaJszXkdC6/",
        publisher: "Forum Human Capital Indonesia (Instagram @fhci.bumn)",
        accessedAt: "2026-11-05",
      },
      {
        title:
          "Rekrutmen Bersama BUMN 2025 Resmi Dibuka, Lebih Inklusif Merangkul Disabilitas Hingga Semua Suku di Nusantara",
        url: "https://bumn.go.id/publikasi/berita/rilis/detail/67f5f71ed5c0d",
        publisher: "Badan Pengaturan BUMN",
        accessedAt: "2026-11-05",
      },
      {
        title:
          "Kabar Gembira, Rekrutmen Bersama BUMN (RBB) Tahun 2024, akan Segera Dibuka",
        url: "https://bumn.go.id/index.php/publikasi/berita/rilis/detail/65cd8686b397c",
        publisher: "Badan Pengaturan BUMN",
        accessedAt: "2026-11-05",
      },
      {
        title:
          "Undang-Undang Nomor 16 Tahun 2025 tentang Perubahan Keempat atas Undang-Undang Nomor 19 Tahun 2003 tentang BUMN",
        url: "https://peraturan.bpk.go.id/Details/330668/uu-no-16-tahun-2025",
        publisher: "JDIH BPK",
        accessedAt: "2026-11-05",
      },
      {
        title:
          "Peraturan Presiden Nomor 105 Tahun 2025 tentang Badan Pengaturan Badan Usaha Milik Negara",
        url: "https://peraturan.bpk.go.id/Details/334645/perpres-no-105-tahun-2025",
        publisher: "JDIH BPK",
        accessedAt: "2026-11-05",
      },
      {
        title:
          "Danantara Indonesia in Numbers: State-Owned Enterprises Transformation",
        url: "https://www.danantaraindonesia.co.id/",
        publisher: "Danantara Indonesia",
        accessedAt: "2026-11-05",
      },
      {
        title:
          "Pendaftaran dan Job Apply Rekrutmen Bersama BUMN (RBB) 2025 resmi ditutup",
        url: "https://www.instagram.com/fhci.bumn/p/DHZLQL6TGyL/",
        publisher: "Forum Human Capital Indonesia (Instagram @fhci.bumn)",
        accessedAt: "2026-11-05",
      },
      {
        title: "[HOAKS] Tautan Rekrutmen Bersama BUMN 2026",
        url: "https://diskominfo.lamongankab.go.id/posting/50183",
        publisher: "Diskominfo Kabupaten Lamongan",
        accessedAt: "2026-11-05",
      },
      {
        title: "[HOAKS] Lowongan Pekerjaan BUMN 2026",
        url: "https://jalahoaks.jakarta.go.id/detail/Hoaks-Lowongan-Pekerjaan-BUMN-2026",
        publisher: "Jala Hoaks Jakarta",
        accessedAt: "2026-11-05",
      },
      {
        title: "RDAP domain fhcibumn.id",
        url: "https://rdap.pandi.id/rdap/domain/fhcibumn.id",
        publisher: "PANDI",
        accessedAt: "2026-11-05",
      },
      {
        title: "ParkingCrew: domain monetization platform",
        url: "https://www.parkingcrew.com/",
        publisher: "ParkingCrew",
        accessedAt: "2026-11-05",
      },
    ],
  },
  {
    slug: "perbedaan-cpns-dan-pppk",
    title: "Mengenal Perbedaan CPNS dan PPPK dari Status hingga Hak Kerja",
    description:
      "Apa perbedaan CPNS dan PPPK? Bandingkan status, masa kerja, batas usia melamar, jaminan pensiun, dan jenis seleksinya menurut sumber resmi.",
    excerpt:
      "Perbedaan CPNS dan PPPK ada pada status, masa kerja, dan syarat usia melamar. Pahami juga aturan jaminan pensiun PPPK sebelum memilih jalur seleksi.",
    kategori: ["informasi"],
    examTrack: ["cpns", "pppk"],
    cover: {
      src: "/img/blog/cover-perbedaan-cpns-dan-pppk.jpg",
      alt: "Perbedaan CPNS dan PPPK: status, masa kerja, dan syarat usia melamar dari Akademi ASN",
    },
    penulis: "dimas-maulana",
    status: "published",
    publishedAt: "2026-10-02",
    updatedAt: "2026-11-05",
    focusKeyword: "perbedaan cpns dan pppk",
    references: [
      {
        title:
          "Undang-Undang Nomor 20 Tahun 2023 tentang Aparatur Sipil Negara",
        url: "https://peraturan.bpk.go.id/Details/269470/uu-no-20-tahun-2023",
        publisher: "JDIH BPK",
        accessedAt: "2026-11-05",
      },
      {
        title:
          "Peraturan Pemerintah Nomor 11 Tahun 2017 tentang Manajemen Pegawai Negeri Sipil",
        url: "https://peraturan.go.id/id/pp-no-11-tahun-2017",
        publisher: "Peraturan.go.id",
        accessedAt: "2026-11-05",
      },
      {
        title:
          "Peraturan Pemerintah Nomor 17 Tahun 2020 tentang Perubahan atas Peraturan Pemerintah Nomor 11 Tahun 2017 tentang Manajemen Pegawai Negeri Sipil",
        url: "https://peraturan.go.id/id/pp-no-17-tahun-2020",
        publisher: "Peraturan.go.id",
        accessedAt: "2026-11-05",
      },
      {
        title:
          "Peraturan Pemerintah Nomor 49 Tahun 2018 tentang Manajemen PPPK",
        url: "https://peraturan.bpk.go.id/Details/99181/pp-no-49-tahun-2018",
        publisher: "JDIH BPK",
        accessedAt: "2026-11-05",
      },
      {
        title:
          "Peraturan Pemerintah Nomor 7 Tahun 1977 tentang Peraturan Gaji Pegawai Negeri Sipil",
        url: "https://jdih.kemenkeu.go.id/dok/pp-7-tahun-1977",
        publisher: "JDIH Kemenkeu",
        accessedAt: "2026-11-05",
      },
      {
        title: "3 Juta Pelamar CPNS 2024 Berkompetisi di Tahap SKD",
        url: "https://www.bkn.go.id/3-juta-pelamar-cpns-2024-berkompetisi-di-tahap-skd/",
        publisher: "BKN",
        accessedAt: "2026-11-05",
      },
      {
        title:
          "Hasil Akhir Seleksi PPPK Tahap II, Pelamar Dapat Cek Pengumuman Instansi Secara Berkala",
        url: "https://www.bkn.go.id/storage/2025/06/SIARAN-PERS-022_RILIS_BKN_VI_2025-17-Juni-2025.pdf",
        publisher: "BKN",
        accessedAt: "2026-11-05",
      },
      {
        title:
          "TASPEN Desak Regulasi Jaminan Pensiun bagi PPPK Segera Diterbitkan",
        url: "https://rri.co.id/info-parlemen/2553397/taspen-desak-regulasi-jaminan-pensiun-bagi-pppk-segera-diterbitkan",
        publisher: "RRI",
        accessedAt: "2026-11-05",
      },
      {
        title: "DPR Dorong Regulasi Jaminan Pensiun untuk PPPK",
        url: "https://www.pantau.com/nasional/352358/dpr-dorong-regulasi-jaminan-pensiun-untuk-pppk",
        publisher: "Pantau",
        accessedAt: "2026-11-05",
      },
    ],
  },
  // Permanent fixture: renders under `bun dev` only and exercises the page
  // for tests and review. It holds no real claims.
  {
    slug: "draft-artikel-contoh",
    title: "Draft Artikel Contoh",
    description:
      "Artikel contoh berstatus draft untuk menguji tampilan halaman Artikel Akademi ASN. Isinya tidak memuat data seleksi dan tidak pernah terbit di situs.",
    excerpt:
      "Artikel contoh untuk menguji halaman Artikel; isinya bukan informasi seleksi.",
    kategori: ["tips"],
    examTrack: ["cpns"],
    penulis: "tim-akademi-asn",
    status: "draft",
    focusKeyword: "draft artikel contoh",
    cover: {
      src: "/img/section/og-bimbel-cpns-pppk-bumn-terbaik-akademi-asn.jpeg",
      alt: "Gambar sampul contoh Artikel Akademi ASN",
    },
    references: [
      {
        title: "Badan Kepegawaian Negara",
        url: "https://www.bkn.go.id/",
        publisher: "BKN",
        accessedAt: "2026-10-01",
      },
    ],
  },
] satisfies Artikel[];
