import type { UpdateSeleksiProps } from "@/components/sections/update-seleksi";

// Every claim is checked against primary sources: BKN, SSCASN, KemenPANRB,
// Kemendikdasmen, FHCI, Kementerian BUMN, or regulation text.
// Sources and quotes: docs/klaim/cpns-2026.md and cpns-2027.md for CPNS,
// docs/klaim/bukti/2026-12-24/update-seleksi-pppk.md for PPPK, .scratch/update-seleksi-bumn/research.md
// for BUMN. Re-check them and
// move `updatedAt` whenever an entry changes.
export const updateSeleksiCpns = {
  title: "Update Informasi Seleksi CPNS 2026",
  description:
    "Ringkasan informasi administratif seleksi CPNS dari kanal resmi BKN, SSCASN, Kementerian PANRB, dan Kemendikdasmen.",
  updatedAt: "2026-12-24",
  updates: [
    {
      title: "Jadwal Seleksi CPNS 2026",
      description:
        "Pendaftaran berlangsung 27 November–27 Desember 2026 lewat SSCASN. Batasnya semula 21 Desember 2026, lalu diperpanjang bagi 23 instansi pusat. SKD dijadwalkan 2–21 Februari 2027, SKB dengan CAT 30 Maret–6 April 2027, dan pengumuman hasil akhir sebelum masa sanggah 15–20 April 2027.",
      sourceLabel:
        "Surat Kepala BKN No. 9002/B-KS.04.01/SD/K/2026, 21 Desember 2026",
      sourceHref:
        "https://casn.pertanian.go.id/berkas/01a29924-7f1e-7231-90a9-2855887ae8e3/s-penyesuaian-jadwal-seleksi-cpns-2026-instansi.pdf",
      artikel: "cpns-2026",
    },
    {
      title: "Formasi CPNS 2026",
      description:
        "Pemerintah menyiapkan 154.052 formasi. Sebanyak 118.208 formasi mendukung Program Hasil Terbaik Cepat dan Program Prioritas Presiden, termasuk 70.000 formasi bidang kehutanan. Sisanya, 35.844 formasi, mengisi sektor prioritas nasional lainnya.",
      sourceLabel: "Kementerian PANRB, 25 November 2026",
      sourceHref:
        "https://menpan.go.id/media/2026/11/25/siaran-pers-seleksi-cpns-2026-segera-dibuka-total-kebutuhan-sebesar-154052.pdf",
    },
    {
      title: "Passing Grade dan Format SKD CPNS 2026",
      description:
        "Nilai ambang batas kebutuhan umum adalah 65 untuk TWK, 80 untuk TIU, dan 166 untuk TKP. SKD berisi 110 soal: TWK 30, TIU 35, dan TKP 45, dikerjakan dengan CAT BKN dalam 100 menit (130 menit bagi pelamar disabilitas netra pada kebutuhan khusus disabilitas).",
      sourceLabel: "KepmenPANRB No. 674 Tahun 2026, JDIH Kementerian PANRB",
      sourceHref:
        "https://data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf",
    },
    {
      title: "Nilai SKD CPNS 2024 Bisa Dipakai",
      description:
        "Pelamar CPNS 2026 dapat memakai nilai SKD 2024 jika NIK dan jenjang pendidikannya sama, nilainya memenuhi ambang batas 2026, dan lulus seleksi administrasi. Pelamar yang memakai nilai 2024 tidak dapat mengikuti SKD 2026.",
      sourceLabel: "KepmenPANRB No. 674 Tahun 2026, JDIH Kementerian PANRB",
      sourceHref:
        "https://data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf",
    },
    {
      title: "Syarat Umum dan Dasar Hukum",
      description:
        "PermenPANRB Nomor 18 Tahun 2026 mencabut PermenPANRB Nomor 6 Tahun 2024. Syaratnya antara lain berusia 18–35 tahun saat melamar (dapat dikecualikan untuk jabatan tertentu), tidak berstatus CPNS, PNS, prajurit TNI, atau anggota Polri, dan berpendidikan sesuai persyaratan jabatan. Nilai akhir dihitung dari 40% nilai SKD dan 60% nilai SKB.",
      sourceLabel:
        "PermenPANRB No. 18 Tahun 2026 Pasal 20, 40, dan 67, JDIH Kementerian PANRB",
      sourceHref:
        "https://data-jdih.menpan.go.id/dokumen/2026permenpanrb018.pdf",
    },
    {
      title: "Rencana CPNS 2027",
      description:
        "Kemendikdasmen menyebut guru PPPK penuh waktu diberi kesempatan mengikuti seleksi CPNS yang pendaftarannya mulai dibuka pada awal 2027, sesuai persyaratan dan kebutuhan formasi. Kemendikdasmen meminta masyarakat memantau jadwal, formasi, dan tahapan seleksi CPNS 2027 lewat kanal resmi Kementerian PANRB dan kanal resmi pemerintah terkait.",
      sourceLabel: "Kemendikdasmen, 19 Agustus 2026",
      sourceHref:
        "https://www.kemendikdasmen.go.id/siaran-pers/16055-mulai-2027-pemerintah-buka-jalan-lebih-jelas-bagi-karier-guru-pppk",
      artikel: "cpns-2027",
    },
    {
      title: "Pendaftaran Gratis, Hanya Lewat SSCASN",
      description:
        "Sesuai PermenPANRB 18/2026, pengadaan ASN tidak dipungut biaya. BKN menegaskan seluruh pendaftaran ASN hanya dilakukan melalui portal resmi SSCASN (sscasn.bkn.go.id), bukan melalui tautan pribadi atau situs tidak dikenal.",
      sourceLabel: "PermenPANRB 18/2026 Pasal 3; BKN, 22 Januari 2026",
      sourceHref:
        "https://www.bkn.go.id/beredar-informasi-seleksi-kemenkes-2026-prof-zudan-itu-hoaks-rekrutmen-asn-terintegrasi-dan-diawasi-bkn/",
    },
  ],
} satisfies UpdateSeleksiProps;

export const updateSeleksiPppk = {
  title: "Update Informasi Seleksi PPPK 2026",
  description:
    "Ringkasan informasi administratif seleksi PPPK dari kanal resmi BKN, SSCASN, dan Kementerian PANRB.",
  updatedAt: "2026-12-24",
  updates: [
    {
      title: "Status Seleksi PPPK 2026",
      description:
        "Per 24 Desember 2026, beranda SSCASN tidak menampilkan linimasa khusus seleksi PPPK nasional. Tanggal di linimasa Seleksi CASN Nasional 2026 sesuai dengan jadwal seleksi CPNS 2026 dalam surat Kepala BKN.",
      sourceLabel:
        "SSCASN, dicek 24 Desember 2026; Surat Kepala BKN No. 9002/B-KS.04.01/SD/K/2026",
      sourceHref: "https://sscasn.bkn.go.id/",
    },
    {
      title: "PPPK Boleh Melamar CPNS 2026",
      description:
        "Kepala BKN menyatakan seluruh PPPK pada prinsipnya boleh melamar CPNS 2026, sepanjang memenuhi persyaratan dan ketentuan yang berlaku. Menurut BKN, 1,47 juta dari sekitar 3,3 juta PPPK memenuhi syarat. Pendaftaran berlangsung sampai 27 Desember 2026 bagi 23 instansi pusat. Jika lulus, PPPK mengundurkan diri sebelum PPK menetapkan pengangkatannya sebagai calon PNS.",
      sourceLabel:
        "BKN, 23 November dan 21 Desember 2026; PermenPANRB 18/2026 Pasal 52",
      sourceHref:
        "https://www.bkn.go.id/pemerintah-matangkan-kesiapan-seleksi-casn-2026-2027-prof-zudan-portal-bkn-sudah-dibuka-dan-pppk-bisa-ikut-daftar-cpns/",
      artikel: "cpns-2026",
    },
    {
      title: "PPPK Paruh Waktu",
      description:
        "Pada 6 November 2026, pemerintah dan DPR menyepakati pengangkatan seluruh PPPK paruh waktu menjadi PPPK penuh waktu secara bertahap. Menurut PermenPANRB 9/2026, PPPK paruh waktu juga dapat melamar pada pengadaan PNS dan/atau PPPK, tetapi wajib mendapat persetujuan PPK atau pejabat yang berwenang.",
      sourceLabel:
        "Siaran pers Kementerian PANRB No. 378, 6 November 2026; PermenPANRB 9/2026 Pasal 26",
      sourceHref:
        "https://menpan.go.id/file-media/2026/11/08/final-press-release-penataan-dan-pengadaan-cpns.pdf",
      artikel: "pppk-paruh-waktu-jadi-penuh-waktu",
    },
    {
      title: "PPPK Sekolah Rakyat 2026",
      description:
        "Seleksi kompetensi dengan CAT BKN yang dimulai serentak pada 17 Juli 2026 diikuti 118.432 peserta untuk 8.180 formasi: 3.053 guru dan 5.127 tenaga kependidikan. Seleksi kompetensi terpisah untuk Guru Agama dan Guru Budi Pekerti dimulai pada 6 November 2026.",
      sourceLabel: "BKN Kanreg XII Pekanbaru, 20 Juli dan 6 November 2026",
      sourceHref:
        "https://pekanbaru.bkn.go.id/home/seleksi-pppk-sekolah-rakyat-kanreg-xii-bkn/",
    },
    {
      title: "Syarat Usia dan Tahapan Seleksi",
      description:
        "Pelamar PPPK berusia paling rendah 20 tahun dan paling tinggi 1 tahun sebelum batas usia jabatan yang dilamar, serta memiliki pengalaman terkait bidang tugas jabatan itu. Seleksinya terdiri atas seleksi administrasi dan seleksi kompetensi (teknis, manajerial, sosial kultural), ditambah wawancara. Seleksi kompetensi dan wawancara memakai CAT BKN. Pada pengadaan tingkat instansi, seleksi kompetensi dapat memakai metode selain CAT BKN dengan pedoman yang disetujui Menteri PANRB.",
      sourceLabel:
        "PermenPANRB No. 18 Tahun 2026 Pasal 20, 21, 24, 34, 35, dan 38, JDIH Kementerian PANRB",
      sourceHref:
        "https://data-jdih.menpan.go.id/dokumen/2026permenpanrb018.pdf",
    },
    {
      title: "Penentuan Kelulusan PPPK",
      description:
        "Menurut PermenPANRB 18/2026, pelamar lulus jika memenuhi nilai ambang batas dan/atau berperingkat terbaik. Ketentuan kelulusan PPPK ditetapkan dengan Keputusan Menteri, sedangkan untuk pengadaan tingkat instansi lewat pedoman seleksi yang disetujui Menteri PANRB. Pada seleksi PPPK 2024, kelulusan ditentukan oleh peringkat terbaik, tanpa nilai ambang batas.",
      sourceLabel:
        "PermenPANRB 18/2026 Pasal 45; Kementerian PANRB, 23 Agustus 2024",
      sourceHref:
        "https://data-jdih.menpan.go.id/dokumen/2026permenpanrb018.pdf",
    },
    {
      title: "Pendaftaran Gratis, Hanya Lewat SSCASN",
      description:
        "Sesuai PermenPANRB 18/2026, pengadaan ASN tidak dipungut biaya. BKN menegaskan rekrutmen ASN, baik CPNS maupun PPPK, diawasi BKN dan pendaftarannya hanya melalui portal resmi SSCASN (sscasn.bkn.go.id).",
      sourceLabel: "PermenPANRB 18/2026 Pasal 3; BKN, 22 Januari 2026",
      sourceHref:
        "https://www.bkn.go.id/beredar-informasi-seleksi-kemenkes-2026-prof-zudan-itu-hoaks-rekrutmen-asn-terintegrasi-dan-diawasi-bkn/",
    },
  ],
} satisfies UpdateSeleksiProps;

export const updateSeleksiBumn = {
  title: "Update Informasi Rekrutmen Bersama BUMN 2026",
  description:
    "Ringkasan informasi Rekrutmen Bersama BUMN (RBB) dari kanal resmi FHCI, Kementerian BUMN, dan regulasi BUMN.",
  updatedAt: "2026-10-10",
  updates: [
    {
      title: "Status RBB 2026",
      description:
        "Sampai 10 Oktober 2026, FHCI belum mengumumkan Rekrutmen Bersama BUMN 2026. Pengumuman RBB terakhir dari FHCI adalah penutupan seluruh proses seleksi RBB 2025 pada 9 September 2025.",
      sourceLabel: "FHCI (@fhci.bumn), 9 September 2025",
      sourceHref: "https://www.instagram.com/fhci.bumn/p/DOaJszXkdC6/",
    },
    {
      title: "Rekap RBB 2025",
      description:
        "RBB 2025 dimulai 7 Maret 2025 dengan lebih dari 2.000 lowongan di 107 perusahaan BUMN dan anak usahanya. Rekrutmen ini terbuka bagi lulusan SMA/SMK, D3, D4, S1, dan S2.",
      sourceLabel: "Kementerian BUMN, 5 Maret 2025",
      sourceHref:
        "https://bumn.go.id/publikasi/berita/rilis/detail/67f5f71ed5c0d",
    },
    {
      title: "Jalur Pendaftaran RBB 2025",
      description:
        "RBB 2025 membuka tiga jalur: Reguler, Disabilitas, serta Putra dan Putri Papua. Setiap pelamar hanya boleh memilih satu posisi.",
      sourceLabel: "FHCI (@fhcibumn), 6–7 Maret 2025",
      sourceHref: "https://x.com/fhcibumn/status/1897522359122452860",
    },
    {
      title: "Tes Online Tahap 2 RBB 2025",
      description:
        "Pada jalur reguler, Tes Bahasa Inggris berisi 85 soal dalam 80 menit dengan ambang batas 450. Learning Agility berisi 100 soal dalam 35 menit dengan ambang batas 16.",
      sourceLabel: "FHCI (@fhcibumn), 19 Mei 2025",
      sourceHref: "https://x.com/fhcibumn/status/1924399209673073056",
    },
    {
      title: "Perubahan Tata Kelola BUMN",
      description:
        "UU Nomor 16 Tahun 2025 menjadi dasar pembentukan Badan Pengaturan BUMN (BP BUMN). Perpres Nomor 105 Tahun 2025, yang berlaku 7 Oktober 2025, mengatur pembentukan BP BUMN dan mencabut Perpres tentang Kementerian BUMN.",
      sourceLabel: "Perpres No. 105 Tahun 2025, JDIH BPK",
      sourceHref:
        "https://peraturan.bpk.go.id/Details/334645/perpres-no-105-tahun-2025",
    },
    {
      title: "Waspada Penipuan",
      description:
        "Kementerian BUMN dan FHCI mengingatkan pelamar agar waspada penipuan. Untuk RBB 2025, informasi resmi hanya dari situs FHCI (fhcibumn.com) serta Instagram @kementerianbumn dan @fhci.bumn.",
      sourceLabel: "Kementerian BUMN, 5 Maret 2025",
      sourceHref:
        "https://bumn.go.id/publikasi/berita/rilis/detail/67f5f71ed5c0d",
    },
  ],
} satisfies UpdateSeleksiProps;
