# Bukti verifikasi Tabel Klaim

Each dated folder holds the copies of the Sumber Resmi that the Tabel Klaim in `docs/klaim/` were checked against on that day. If a source page changes or disappears later, these copies show what it said when the Klaim was approved.

The build reads only the `.md` files directly inside `docs/klaim/`, so nothing in this folder is validated or rendered.

## 2026-11-16

Covers `docs/klaim/cpns-2026.md` and `docs/klaim/cpns-2027.md`, both approved by the owner on 16 November 2026. News sources that the owner dropped are not kept.

- `sumber/`: each cited source. PDFs are kept byte for byte. Web pages are kept as extracted text, with navigation menus included.
- `sscasn/`: the SSCASN pages, which load their content by script. `beranda-tanpa-javascript.txt` is the homepage without its script ("Data tahapan belum tersedia"); that placeholder is why the 5 November SSCASN Klaim in `cpns-2027` was replaced. `beranda-render.txt` and `beranda-2026-11-16.jpg` are the homepage rendered in headless Chrome. `linimasa-tiga-tab.txt` holds each "TIMELINE PENGADAAN" tab after it was clicked. `daftar-formasi.txt` is the rendered Daftar Formasi page.
- `gambar/`: page images for figures that a PDF text layer gets wrong. KepmenPANRB 321/2024 is a scan, so its quotes were checked against `kepmenpanrb-321-2024-ocr.txt` and the page images. In PP 2/2024, the text layer reads "100.ooo"; the page image shows "100.000".
- `cek-kutipan.txt`: output of the quote check. Every quote in both Tabel Klaim was matched word for word against these copies. For `cpns-2027`, two results need a person to read them:
  - "pendaftaran" is the word that an absence Klaim says the KemenPANRB press release does not contain. The check confirmed the word is absent.
  - "1. Seleksi calon mahasiswa sekolah kedinasan ikatan dinas" comes from PP 2/2024. The PDF text layer drops the period after "1". The page image `gambar/pp-2-2024-lampiran-hlm-13.jpg` shows the full line.
- `SHA256SUMS`: run `sha256sum -c SHA256SUMS` inside the dated folder to confirm no file has changed since it was saved.

### Source URLs

| File in `sumber/` | URL |
| --- | --- |
| `kemenpanrb-siaran-pers-378-2026.pdf` | menpan.go.id/file-media/2026/11/08/final-press-release-penataan-dan-pengadaan-cpns.pdf |
| `permenpanrb-6-2024.pdf` | peraturan.bpk.go.id/Download/353562/2024permenpanrb006.pdf (byte-identical to data-jdih.menpan.go.id/dokumen/2024permenpanrb006.pdf) |
| `kepmenpanrb-321-2024.pdf` | data-jdih.menpan.go.id/dokumen/2024kepmenpanrb321.pdf |
| `pp-2-2024.pdf` | peraturan.bpk.go.id/Download/333081/PP Nomor 2 Tahun 2024.pdf |
| `jdih-bpk-permenpanrb-6-2024.txt` | peraturan.bpk.go.id/Details/294203/permen-panrb-no-6-tahun-2024 |
| `jdih-bpk-pp-2-2024.txt` | peraturan.bpk.go.id/Details/274668/pp-no-2-tahun-2024 |
| `jdih-kemenpanrb-permenpanrb-6-2024.txt` | jdih.menpan.go.id/dokumen-hukum/peraturan-menteri-pendayagunaan-aparatur-negara-dan-reformasi-birokrasi-nomor-6-tahun-2024-tentang-p-1849 |
| `jdih-kemenpanrb-kepmenpanrb-321-2024.txt` | jdih.menpan.go.id/dokumen-hukum/keputusan-menteri-pendayagunaan-aparatur-negara-dan-reformasi-birokrasi-nomor-321-tahun-2024-tentang-1851 |
| `setneg-pppk-paruh-waktu-2027.txt` | setneg.go.id/baca/index/pemerintah_dan_dpr_sepakat_tingkatkan_status_pppk_paruh_waktu_menjadi_penuh_waktu_mulai_2027 |
| `bkn-poster-hoaks-cpns-2026.txt` | www.bkn.go.id/karo-komlik-bkn-wisudo-putro-nugroho-poster-pembukaan-cpns-2026-yang-beredar-dipastikan-hoaks/ |
| `bkn-jadwal-sekolah-kedinasan-2026.txt` | www.bkn.go.id/kepala-bkn-pantau-jadwalnya-pendaftaran-seleksi-sekolah-kedinasan-tahun-2026-dimulai-18-agustus/ |
| `bkn-hoaks-seleksi-kemenkes-2026.txt` | www.bkn.go.id/beredar-informasi-seleksi-kemenkes-2026-prof-zudan-itu-hoaks-rekrutmen-asn-terintegrasi-dan-diawasi-bkn/ |
| `kemendikdasmen-735-sipers-2026.txt` | www.kemendikdasmen.go.id/siaran-pers/16055-mulai-2027-pemerintah-buka-jalan-lebih-jelas-bagi-karier-guru-pppk |
| `kemendikdasmen-858-sipers-2026.txt` | www.kemendikdasmen.go.id/siaran-pers/16271-penataan-guru-jadi-fokus-pemerintah-kepastian-status-disiapkan-mulai-2027 |
| `kemenpanrb-4770-kebutuhan-sekolah-kedinasan-render.txt` | www.menpan.go.id/site/berita-terkini/pemerintah-siapkan-4-770-kebutuhan-cpns-sekolah-kedinasan-2026 (rendered in headless Chrome) |
| `cat-bkn-faq-hlm-25.txt` | cat.bkn.go.id/faq?page=25 |

The URLs are written without `https://` so the Tabel Klaim URL check does not pick them up if this text is ever copied into a Tabel Klaim.

## 2026-12-24

Covers `docs/klaim/cpns-2026.md` and `docs/klaim/cpns-2027.md` after the CPNS 2026 update. Sources that did not change since 16 November (KemenPANRB press release 378, PP 2/2024, KepmenPANRB 321/2024) stay in `2026-11-16/`; the PDFs were downloaded again and are byte-identical.

- `sumber/`: the sources new to this update. PDFs are kept byte for byte, web pages as extracted text.
- `sscasn/`: the homepage rendered in headless Chrome, its screenshot, and `linimasa-23-instansi.txt`, the result of opening the timeline of every agency.
- `cek-kutipan.txt`: output of the quote check. `SHA256SUMS` works as in the earlier folder.

| File in `sumber/` | URL |
| --- | --- |
| `permenpanrb-18-2026.pdf` | data-jdih.menpan.go.id/dokumen/2026permenpanrb018.pdf |
| `kepmenpanrb-674-2026.pdf` | data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf |
| `kemenpanrb-siaran-pers-409-2026.pdf` | menpan.go.id/media/2026/11/25/siaran-pers-seleksi-cpns-2026-segera-dibuka-total-kebutuhan-sebesar-154052.pdf |
| `bkn-surat-9002-2026.pdf` | casn.pertanian.go.id/berkas/01a29924-7f1e-7231-90a9-2855887ae8e3/s-penyesuaian-jadwal-seleksi-cpns-2026-instansi.pdf |
| `bkn-perpanjangan-pendaftaran-cpns-2026.txt` | www.bkn.go.id/prof-zudan-bkn-bersama-panselnas-perpanjang-pendaftaran-seleksi-cpns-hingga-27-desember-2026-tampung-animo-pelamar-dan-kebutuhan-instansi/ |
| `bkn-pppk-bisa-daftar-cpns.txt` | www.bkn.go.id/pemerintah-matangkan-kesiapan-seleksi-casn-2026-2027-prof-zudan-portal-bkn-sudah-dibuka-dan-pppk-bisa-ikut-daftar-cpns/ |
| `kemenkes-faq-cpns-2026.txt` | casn.kemkes.go.id/Faq.rpd |
| `permenpanrb-9-2026.pdf` | data-jdih.menpan.go.id/dokumen/2026permenpanrb009.pdf |
| `kepmenpanrb-406-2026.pdf` | data-jdih.menpan.go.id/dokumen/2026kepmenpanrb406.pdf |
| `bkn-pekanbaru-pppk-sekolah-rakyat.txt` | pekanbaru.bkn.go.id/home/seleksi-pppk-sekolah-rakyat-kanreg-xii-bkn/ |
| `bkn-pekanbaru-pppk-guru-agama.txt` | pekanbaru.bkn.go.id/home/seleksi-guru-agama-guru-bp-sekolah-rakyat-bkn/ |
| `bkn-hoaks-seleksi-kemenkes.txt` | www.bkn.go.id/beredar-informasi-seleksi-kemenkes-2026-prof-zudan-itu-hoaks-rekrutmen-asn-terintegrasi-dan-diawasi-bkn/ |
| `kemenpanrb-pengadaan-pppk-2024.txt` | www.menpan.go.id/site/berita-terkini/akan-segera-digelar-cermati-pedoman-kebijakan-pengadaan-pppk-teknis-pppk-guru-dan-pppk-nakes |

`docs/klaim/materi-tkp-cpns.md` also rests on this folder. `update-seleksi-pppk.md` holds the quotes behind the PPPK block in `data/update-seleksi.ts`.

## 2026-12-28

Covers `docs/klaim/cara-cek-hasil-seleksi-administrasi-cpns-2026.md`. The BKN letter, PermenPANRB 18/2026, and KepmenPANRB 674/2026 were downloaded again from the URLs below and are byte-identical to `bkn-surat-9002-2026.pdf`, `permenpanrb-18-2026.pdf`, and `kepmenpanrb-674-2026.pdf` in `2026-12-24/sumber/`, so they are not stored twice.

- `sumber/`: the SSCASN guide, kept byte for byte.
- `gambar/`: two screenshots from that guide whose text the PDF text layer does not hold, with `teks-gambar.txt` as the transcript that the quote check reads.
- `sscasn/`: the homepage text rendered in a browser, followed by the administrative-selection dates of every agency in the timeline.
- `cek-kutipan.txt`: output of the quote check. `SHA256SUMS` works as in the earlier folders.

| File | URL |
| --- | --- |
| `sumber/bkn-buku-panduan-sscasn-v1-1.pdf` | sscasn.bkn.go.id/assets/dokumen/buku_panduan_pendaftaran_sscasn_v1_1.pdf |
| `2026-12-24/sumber/bkn-surat-9002-2026.pdf` | cdn3.kemenham.go.id/S-Penyesuaian%20Jadwal%20Seleksi%20CPNS%202026%20Instansi.pdf |
| `2026-12-24/sumber/permenpanrb-18-2026.pdf` | jdih.kemenkoinfra.go.id/dokumen/file/permenpanrb/2026/2026permenpanrb018.pdf |
| `2026-12-24/sumber/kepmenpanrb-674-2026.pdf` | casn.pertanian.go.id/berkas/01a217a8-9b51-7758-9154-2bc118959bc9/2026kepmenpanrb674.pdf |
