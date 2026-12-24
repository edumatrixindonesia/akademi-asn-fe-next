import type { FaqProps } from "@/components/sections/faq";
import { hargaPaketHematKomplit } from "@/data/paket-hemat-komplit";
import {
  hargaBukuFisikBumn,
  hargaEModulLolosCpnsPppk,
  hargaModulLolosCpnsPppk,
  hargaPaketTryoutSkd,
} from "@/data/daftar-produk";
import { hargaEbookModulCpns, hargaTryoutCpns } from "@/data/produk-unggulan";
import { officeAddress, officeHoursText } from "@/data/contact";
import { menitPerSesiPrivat, paketPrivat } from "@/data/paket-program";
import { tahunSeleksi } from "@/data/tahun-seleksi";
import { formatRupiah } from "@/lib/utils";

const [optima, maxima, ultima] = paketPrivat;
const hargaPaket = ({ name, sessions, onlinePrice, offlinePrice }: (typeof paketPrivat)[number]) =>
  `${name} (${sessions} sesi) online ${onlinePrice}, offline ${offlinePrice}`;
const hargaPaketPrivat = `${hargaPaket(optima)}; ${hargaPaket(maxima)}; dan ${hargaPaket(ultima)}`;
const lamaPaketPrivat = `${optima.name} ${optima.sessions} sesi, ${maxima.name} ${maxima.sessions} sesi, ${ultima.name} ${ultima.sessions} sesi`;

export const faqHome = {
  title: "Pertanyaan yang Sering Diajukan",
  icon: "/img/logo/faq-question-icon-bimbel-cpns-ppk-bumn.webp",
  items: [
    {
      question: "Apa Kelebihan Bimbel Akademi ASN by Edumatrix?",
      answer:
        "Dibimbing tutor berpengalaman dan mendapat drilling soal serta Try Out yang akurat, untuk pembelajaran online akan mendapatkan E-book soal dan pembahasan serta recording selama proses pembelajaran.",
    },
    {
      question: "Bagaimana cara mendaftar Bimbel CPNS, PPPK & BUMN?",
      answer:
        "Bisa langsung menghubungi kontak Admin kami yang tertera di Website, maupun datang langsung ke kantor Edumatrix Indonesia untuk konfirmasi pendaftaran.",
    },
    {
      question: "Apa Saja Urutan nilai dari materi SKD?",
      answer:
        "Tes Karakteristik Pribadi (TKP) passing grade 166 dari nilai maksimal 225 (45 soal, setiap jawaban bernilai 1 sampai 5), Tes Intelegensia Umum (TIU) passing grade 80 (minimal 16 dari 35 soal benar), dan Tes Wawasan Kebangsaan (TWK) passing grade 65 (minimal 13 dari 30 soal benar).",
    },
  ],
} satisfies FaqProps;

export const faqCpns = {
  ...faqHome,
  title: "Pertanyaan Seputar Bimbel CPNS",
  items: [
    {
      question: "Apakah tersedia bimbel CPNS online?",
      answer:
        "Ya. Akademi ASN menyediakan Bootcamp Online berisi 24 sesi intensif lewat Zoom, lengkap dengan tryout mingguan, grup diskusi, e-book soal dan pembahasan, serta rekaman pembelajaran yang bisa diputar ulang. Jika ingin didampingi satu tutor secara personal, tersedia juga les privat online.",
    },
    {
      question: "Apa saja materi SKD CPNS yang dipelajari?",
      answer:
        "SKD CPNS terdiri dari 110 soal berbasis CAT yang dikerjakan dalam 100 menit. Tes Wawasan Kebangsaan (TWK, 30 soal) menguji nasionalisme, integritas, bela negara, empat konsensus kebangsaan, dan Bahasa Indonesia. Tes Intelegensia Umum (TIU, 35 soal) menguji kemampuan verbal, numerik, dan figural. Tes Karakteristik Pribadi (TKP, 45 soal) menguji pelayanan publik, jejaring kerja, sosial budaya, teknologi informasi dan komunikasi, profesionalisme, dan anti-radikalisme. Ketentuan ini mengacu pada Keputusan Menteri PANRB Nomor 674 Tahun 2026, dan semua materinya dipelajari di Akademi ASN lengkap dengan latihan soal dan pembahasan.",
    },
    {
      question: "Apakah tersedia bimbel SKB CPNS?",
      answer:
        "Ya. Selain SKD, Akademi ASN juga mendampingi persiapan SKB. SKB menguji kompetensi bidang sesuai jabatan yang dilamar, sehingga materinya berbeda di setiap formasi. Materi SKB tersedia untuk semua formasi dan disesuaikan dengan formasi yang Anda lamar, jadi sampaikan formasi Anda saat konsultasi.",
    },
    {
      question: "Apakah tersedia tryout CAT CPNS?",
      answer:
        "Ya. Tryout Akademi ASN berbasis CAT, sehingga Anda terbiasa dengan format dan batas waktu tes yang sebenarnya. Tersedia Paket Tryout 1 dan Paket Tryout 5. Paket Optima, Maxima, dan Ultima juga sudah termasuk tryout gratis 1x, 2x, dan 3x, sedangkan Bootcamp Online dilengkapi tryout setiap minggu.",
    },
    {
      question: "Berapa biaya bimbel CPNS?",
      answer: `Biaya les privat CPNS di Akademi ASN adalah ${hargaPaketPrivat}. Setiap paket sudah termasuk e-book soal dan pembahasan, free assessment, progress report, dan tryout gratis. Untuk biaya Bootcamp Online dan Paket Tryout, hubungi admin Akademi ASN lewat WhatsApp.`,
    },
    {
      question: "Apakah kelas bisa diikuti sambil bekerja?",
      answer:
        "Bisa. Jadwal belajar di Akademi ASN fleksibel, jadi persiapan seleksi bisa berjalan tanpa mengganggu pekerjaan Anda. Pada les privat, tutor datang ke rumah atau kantor Anda. Pada kelas online, rekaman pembelajaran bisa diputar ulang kapan saja.",
    },
    {
      question: "Berapa lama program bimbel CPNS?",
      answer: `Lama program bergantung pada paket yang dipilih: ${lamaPaketPrivat}, dan Bootcamp Online 24 sesi intensif. Pada les privat, setiap sesi berdurasi ${menitPerSesiPrivat} menit dan jadwalnya bisa diatur sesuai waktu luang Anda.`,
    },
    {
      question: "Apa perbedaan kelas SKD dan SKB?",
      answer:
        "SKD menguji kemampuan dasar yang sama untuk semua pelamar, yaitu TWK, TIU, dan TKP, dengan nilai ambang batas 65, 80, dan 166. SKB diikuti peserta yang lolos SKD dan menguji kompetensi sesuai jabatan yang dilamar, menggunakan CAT BKN dan dapat ditambah tes lain dari instansi, misalnya psikotes, tes praktik kerja, atau wawancara. Nilai akhir CPNS menggabungkan SKD (40%) dan SKB (60%). Karena itu, kelas SKD berfokus pada TWK, TIU, dan TKP, sedangkan kelas SKB berfokus pada materi bidang sesuai formasi Anda.",
    },
  ],
} satisfies FaqProps;

export const faqPppk = {
  ...faqHome,
  title: "Pertanyaan Seputar Bimbel PPPK",
  items: [
    {
      question: "Apa itu bimbel PPPK dan siapa yang cocok mengikutinya?",
      answer:
        "PPPK (Pegawai Pemerintah dengan Perjanjian Kerja) adalah ASN yang diangkat berdasarkan perjanjian kerja. Seleksinya tidak memakai SKD dan SKB seperti CPNS, melainkan seleksi kompetensi teknis, manajerial, sosial kultural, dan wawancara berbasis komputer. Bimbel PPPK menyiapkan Anda untuk seleksi tersebut, dan cocok bagi pelamar formasi guru, tenaga kesehatan, maupun tenaga teknis. Syarat pelamar ditetapkan setiap periode seleksi; pada PPPK 2024, misalnya, seleksi ditujukan bagi eks tenaga honorer kategori II dan tenaga non-ASN.",
    },
    {
      question:
        "Apa perbedaan bimbel PPPK Teknis, PPPK Guru, dan PPPK Tenaga Kesehatan?",
      answer:
        "Komponen seleksinya sama, yaitu kompetensi teknis, manajerial, sosial kultural, dan wawancara, tetapi materi kompetensi teknis mengikuti jabatan yang dilamar. Pada 2024, aturannya dipisah dalam Keputusan Menteri PANRB Nomor 347 (PPPK secara umum, termasuk tenaga teknis), Nomor 348 (guru), dan Nomor 349 (tenaga kesehatan). PPPK Teknis menguji pengetahuan bidang jabatan fungsional atau pelaksana yang dilamar. PPPK Guru mensyaratkan kualifikasi akademik paling rendah S-1 atau D-IV dan/atau sertifikat pendidik. PPPK Tenaga Kesehatan mensyaratkan Surat Tanda Registrasi (STR) yang masih berlaku untuk jabatan yang memerlukannya. Karena itu, materi kompetensi teknis di bimbel disiapkan sesuai formasi Anda.",
    },
    {
      question: `Apakah tersedia bimbel PPPK Teknis ${tahunSeleksi} secara online?`,
      answer:
        "Ya. Bimbel PPPK Teknis bisa diikuti secara online, baik lewat Bootcamp Online berisi 24 sesi intensif via Zoom maupun les privat online bersama tutor. Materi kompetensi teknis disesuaikan dengan jabatan yang Anda lamar, dan kurikulumnya mengacu pada kisi-kisi resmi terbaru dari KemenPANRB dan BKN. Jadwal resmi seleksi PPPK diumumkan melalui portal sscasn.bkn.go.id.",
    },
    {
      question: "Apa saja materi yang dipelajari dalam bimbel PPPK?",
      answer:
        "Materinya mengikuti seleksi kompetensi PPPK: kompetensi teknis sesuai jabatan, kompetensi manajerial (antara lain integritas, kerja sama, dan orientasi pada hasil), kompetensi sosial kultural (interaksi dalam masyarakat yang beragam dan wawasan kebangsaan), serta wawancara yang menilai kejujuran, komitmen, keadilan, etika, dan kepatuhan. Pada seleksi 2024, jumlah soalnya 145 butir: 90 soal teknis, 25 manajerial, 20 sosial kultural, dan 10 wawancara. Seleksi kompetensi teknis, manajerial, dan sosial kultural dikerjakan dalam 120 menit.",
    },
    {
      question: "Apakah tersedia bimbel PPPK Guru secara online?",
      answer:
        "Ya. Bimbel PPPK Guru bisa diikuti secara online, baik lewat Bootcamp Online berisi 24 sesi intensif via Zoom maupun les privat online bersama tutor. Materi kompetensi teknis disesuaikan dengan jabatan guru yang Anda lamar, ditambah persiapan kompetensi manajerial, sosial kultural, dan wawancara.",
    },
    {
      question:
        "Apakah tersedia bimbel PPPK Kesehatan untuk perawat dan bidan?",
      answer:
        "Ya. Akademi ASN menyediakan bimbel PPPK Tenaga Kesehatan dengan modul dan latihan soal kompetensi teknis sesuai jabatan yang dilamar, termasuk perawat dan bidan. Pastikan juga STR Anda masih berlaku saat mendaftar, karena STR menjadi syarat untuk jabatan kesehatan yang memerlukannya.",
    },
    {
      question:
        "Apakah ada kelas atau tryout PPPK gratis sebelum mengikuti bimbel?",
      answer:
        "Ada. Anda bisa mengikuti kelas trial gratis untuk merasakan langsung metode belajar privat 1-on-1 bersama master teacher Akademi ASN sebelum memutuskan bergabung. Setelah bergabung, paket Optima, Maxima, dan Ultima sudah termasuk tryout gratis 1x, 2x, atau 3x.",
    },
    {
      question: "Apa itu try out PPPK dan bagaimana simulasi CAT-nya?",
      answer:
        "Try out PPPK adalah simulasi seleksi kompetensi PPPK dengan sistem CAT (Computer Assisted Test), seperti tes resmi BKN. Anda mengerjakan soal kompetensi teknis, manajerial, sosial kultural, dan wawancara di komputer dengan batas waktu, lalu melihat analisis nilai Anda. Pada tes resmi, jawaban benar soal teknis bernilai 5, sedangkan soal manajerial, sosial kultural, dan wawancara bernilai 1 sampai 4. Latihan ini membantu Anda mengatur waktu dan mengenali pola soal.",
    },
    {
      question:
        "Apakah materi bimbel PPPK disesuaikan dengan formasi yang dilamar?",
      answer:
        "Ya. Modul dan latihan soal kompetensi teknis disesuaikan dengan formasi yang Anda lamar, baik guru, tenaga kesehatan, maupun tenaga teknis. Sampaikan formasi Anda saat konsultasi. Sebagai acuan, Panselnas menerbitkan materi pokok soal kompetensi teknis untuk setiap jabatan.",
    },
    {
      question: "Berapa biaya bimbel PPPK dan bagaimana cara mendaftarnya?",
      answer: `Biaya les privat di Akademi ASN adalah ${hargaPaketPrivat}. Untuk mendaftar, hubungi admin Akademi ASN lewat tombol WhatsApp di halaman ini, atau datang langsung ke kantor kami di ${officeAddress} (${officeHoursText}).`,
    },
  ],
} satisfies FaqProps;

export const faqBumn = {
  ...faqHome,
  title: "Pertanyaan Seputar Bimbel BUMN",
  items: [
    {
      question: "Apa saja tes BUMN?",
      answer:
        "Pada Rekrutmen Bersama BUMN (RBB) 2025, tesnya terdiri dari Tes Online Tahap 1 (Tes Kemampuan Dasar, Tes AKHLAK, dan Wawasan Kebangsaan), Tes Online Tahap 2 (Bahasa Inggris dan Learning Agility), lalu Tes Kemampuan Bidang di masing-masing BUMN yang mencakup wawancara dan tes kesehatan.",
    },
    {
      question: "Apa saja materi TKD BUMN?",
      answer:
        "Pada Rekrutmen Bersama BUMN 2025, Tes Kemampuan Dasar (TKD) berisi 100 soal yang dikerjakan dalam 73 menit, dengan nilai ambang batas 58. Di Akademi ASN, Anda berlatih soal TKD beserta pembahasan dan tips mengatur waktu.",
    },
    {
      question: "Apa itu tes AKHLAK BUMN?",
      answer:
        "AKHLAK adalah Nilai-Nilai Utama (Core Values) SDM BUMN yang ditetapkan lewat Surat Edaran Menteri BUMN Nomor SE-7/MBU/07/2020: Amanah, Kompeten, Harmonis, Loyal, Adaptif, dan Kolaboratif. Pada Rekrutmen Bersama BUMN 2025, Tes AKHLAK berisi 90 soal yang dikerjakan dalam 30 menit, dengan nilai ambang batas 65.",
    },
    {
      question: "Apa saja tahapan Rekrutmen Bersama BUMN?",
      answer:
        "Tahapan RBB 2025 adalah registrasi dan pengajuan lamaran, seleksi administrasi, Tes Online Tahap 1 (TKD, AKHLAK, Wawasan Kebangsaan), Tes Online Tahap 2 (Bahasa Inggris dan Learning Agility), Tes Kemampuan Bidang oleh masing-masing BUMN, lalu pengumuman akhir. Pada RBB 2025, informasi resmi hanya diumumkan lewat situs FHCI (fhcibumn.com) serta akun Instagram @kementerianbumn dan @fhci.bumn.",
    },
    {
      question: "Bagaimana cara mempersiapkan tes BUMN?",
      answer:
        "Latih setiap materi tes RBB: soal verbal, numerik, dan logika untuk TKD; nilai AKHLAK dan penerapannya di situasi kerja; Pancasila, UUD 1945, sejarah bangsa, dan Bhinneka Tunggal Ika untuk Wawasan Kebangsaan; serta bahasa Inggris, kecuali Anda melamar dengan ijazah SMA/sederajat. Kerjakan tryout dengan batas waktu untuk melatih kecepatan. Siapkan dokumen pendaftaran lebih awal, dan pantau pengumuman hanya dari kanal resmi FHCI BUMN.",
    },
    {
      question: "Apakah tersedia bimbel BUMN online?",
      answer:
        "Ya. Bimbel BUMN di Akademi ASN bisa diikuti secara online bersama tutor, dengan materi TKD, AKHLAK, Wawasan Kebangsaan, Bahasa Inggris, dan Learning Agility.",
    },
    {
      question: "Apakah tersedia les privat persiapan BUMN?",
      answer:
        "Ya. Anda bisa mengikuti les privat BUMN 1-on-1, baik secara online maupun dengan tutor yang datang ke rumah atau kantor Anda. Materi dan jadwalnya disesuaikan dengan kebutuhan belajar Anda.",
    },
    {
      question: "Apakah tersedia tryout dan latihan soal BUMN?",
      answer:
        "Ya. Akademi ASN menyediakan tryout BUMN untuk mengukur kesiapan Anda, serta latihan soal lewat e-book soal dan pembahasan. Paket Optima, Maxima, dan Ultima juga sudah termasuk tryout gratis 1x, 2x, dan 3x.",
    },
    {
      question: "Apakah materi bimbel disesuaikan dengan RBB terbaru?",
      answer:
        "Ya. Materi disusun mengikuti rangkaian tes RBB terbaru, yaitu TKD, AKHLAK, Wawasan Kebangsaan, Bahasa Inggris, dan Learning Agility. Bahan ajar Akademi ASN juga diperbarui mengikuti perubahan ketentuan seleksi.",
    },
  ],
} satisfies FaqProps;

export const faqTryout = {
  ...faqHome,
  title: "Pertanyaan Seputar Tryout",
  items: [
    {
      question: "Apa itu Tryout CPNS Akademi ASN?",
      answer: `Simulasi CAT CPNS ${tahunSeleksi} dengan 500+ soal terbaru, pembahasan lengkap, dan ranking nasional. Akses berlaku 30 hari dengan harga ${formatRupiah(hargaTryoutCpns)}.`,
    },
    {
      question: "Berapa harga tryout CPNS di Akademi ASN?",
      answer: `Tryout CPNS ${formatRupiah(hargaTryoutCpns)} dan E-Book Modul CPNS ${formatRupiah(hargaEbookModulCpns)}. Paket Hemat Komplit berisi keduanya seharga ${formatRupiah(hargaPaketHematKomplit)}, lebih hemat ${formatRupiah(hargaTryoutCpns + hargaEbookModulCpns - hargaPaketHematKomplit)} dibanding membeli terpisah.`,
    },
    {
      question: "Apa isi E-Book Modul CPNS?",
      answer: `Materi SKD lengkap dalam 300+ halaman PDF, ringkasan materi, tips & trik mengerjakan soal, dan materi terbaru ${tahunSeleksi}.`,
    },
    {
      question: "Apa beda Tryout CPNS dengan Paket Tryout?",
      answer:
        "Tryout CPNS adalah akses mandiri ke platform simulasi CAT selama 30 hari. Paket Tryout 1 dan Paket Tryout 5 adalah sesi tryout terjadwal bersama tutor dan termasuk dalam Paket Program.",
    },
    {
      question: "Apakah tersedia tryout PPPK dan BUMN?",
      answer:
        "Ya. Hubungi admin Akademi ASN lewat WhatsApp untuk info paket dan harga Tryout PPPK dan Tryout BUMN.",
    },
    {
      question: "Bagaimana cara mendaftar tryout?",
      answer:
        "Klik tombol daftar pada produk pilihan. Anda akan terhubung ke admin Akademi ASN di WhatsApp untuk menyelesaikan pendaftaran.",
    },
    {
      question: "Apakah paket bimbel sudah termasuk tryout?",
      answer:
        "Ya. Optima termasuk tryout gratis 1x, Maxima 2x, dan Ultima 3x. Bootcamp Online dilengkapi tryout mingguan.",
    },
  ],
} satisfies FaqProps;

export const faqProduk = {
  ...faqHome,
  title: "Pertanyaan Seputar Produk",
  items: [
    {
      question: "Bagaimana cara memesan produk Akademi ASN?",
      answer:
        "Klik tombol pada produk pilihan. Anda akan terhubung ke admin Akademi ASN di WhatsApp untuk menyelesaikan pemesanan.",
    },
    {
      question: "Berapa harga modul, buku, dan tryout di Akademi ASN?",
      answer: `E-Modul Lolos CPNS & PPPK ${formatRupiah(hargaEModulLolosCpnsPppk)}, Modul Lolos CPNS & PPPK ${formatRupiah(hargaModulLolosCpnsPppk)}, Paket Tryout SKD ${tahunSeleksi} ${formatRupiah(hargaPaketTryoutSkd)}, dan Buku Fisik BUMN Lengkap ${formatRupiah(hargaBukuFisikBumn)}.`,
    },
    {
      question: "Apa beda produk belajar mandiri dengan Paket Program?",
      answer:
        "Produk belajar mandiri (modul, buku fisik, dan paket tryout SKD) dipelajari sendiri tanpa tutor. Paket Program adalah bimbel bersama tutor, dari Bootcamp Online sampai les privat Optima, Maxima, dan Ultima.",
    },
  ],
} satisfies FaqProps;
