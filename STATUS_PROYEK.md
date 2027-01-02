# STATUS PROYEK: LIMA KATA PRODUCTION (sewaperalatanacara.my.id)

## Baseline Saat Ini (Update: 30 Desember 2026)
- **Status Website:** Aktif di Cloudflare Pages via GitHub (`kujangputera-droid/sewaperalatanacara`).
- **Masalah Utama:** Internal link dangkal — 17 dari 21 artikel hanya ditaut dari `/artikel/`, dan 15 halaman wilayah tidak ditaut dari beranda. Sitemap sudah dikonsolidasi menjadi satu `sitemap.xml` per 30 Des 2026. `AGENTS.md` dan `STATUS_PROYEK.md` di-gitignore agar tidak ter-deploy.
- **Aset Utama:** 5 Kategori Sewa (LED Videotron, Proyektor, Layar Proyektor, TV LED & Touchscreen, Digital Signage) + Kalkulator Harga Mandiri.

## Antrean Tugas Prioritas
- [x] **TUGAS 1 (DARURAT - AUDIT & PERBAIKAN INDEKS):** SELESAI 30 Des 2026.
  1. Scan seluruh file `.html`, `robots.txt`, `sitemap.xml`, `sitemap2.xml`, dan `sitemap.txt` selesai.
  2. Penyebab kegagalan indeks teridentifikasi: multi-sitemap konflik (`sitemap.xml`, `sitemap2.xml`, `sitemap.txt`).
  3. Konsolidasikan menjadi satu `sitemap.xml` standar `https://` bersih; `sitemap2.xml` + `sitemap.txt` dihapus; `robots.txt` dirapikan mengarah ke satu sitemap; `git push` selesai.
- [x] **TUGAS 2 (PILAR & SILO DKI JAKARTA - KATEGORI LED VIDEOTRON):** SELESAI 30 Des 2026.
  6 halaman diperbarui: title 55–57 karakter, meta description 152–155 dengan CTA kalkulator/WhatsApp, JSON-LD BreadcrumbList + FAQPage ditambah, minimal 2 venue nyata per silo, opsi 5 kecamatan LED Rp0 ditambah ke kalkulator, link artikel spesifik ditambah, sitemap lastmod diperbarui ke 2026-12-30.
- [x] **TUGAS 3 (PILAR & SILO DKI JAKARTA - KATEGORI PROYEKTOR & LAYAR):** SELESAI 30 Des 2026.
  7 halaman diperbarui: pillar, Jakarta, Jakarta Pusat/Selatan/Barat/Timur/Utara. Title 57–59 karakter, meta description 151–154 dengan kalkulator + WhatsApp. BreadcrumbList + FAQPage JSON-LD ditambah tanpa menghapus LocalBusiness/Service. 2 venue nyata per halaman cabang lengkap dengan alamat dan simulasi paket A1/transport Rp0. Link artikel proyektor ditambah; aset proyektor dibuat sebagai WebP 1600×1108. Kalkulator proyektor menambah 5 wilayah Jakarta dengan transport Rp0; format WhatsApp tetap utuh. Sitemap lastmod diperbarui ke 2026-12-30 untuk URL yang dimodifikasi. QA statis 602 pemeriksaan, runtime kalkulator 73 pemeriksaan, dan audit 1.968 link lokal lulus; commit dan push dilakukan.
- [x] **TUGAS 4 (PILAR & SILO DKI JAKARTA - TV LED & DIGITAL SIGNAGE):** SELESAI 31 Des 2026.
  Pilar TV dan Digital Signage serta 10 silo Jakarta diperbarui: metadata, schema FAQ/breadcrumb, venue, link artikel, gambar WebP, dan mapping transport 5 wilayah Rp260.000. Sitemap diperbarui; QA statis dan 12 skenario runtime kalkulator lulus.
- [x] **TUGAS 5 (SILO INFORMASIONAL & FOTO ASLI):** SELESAI 31 Des 2026.
  87 JPG/PNG dikonversi ke WebP (file asli dipertahankan), `<img>` dirujuk ke .webp, 10 halaman layanan mendapat JSON-LD BreadcrumbList + FAQPage, lastmod sitemap diperbarui. QA statis 7.112 pemeriksaan, 2.438 link lokal, 199 tag img, 83 blok JSON-LD lulus tanpa kegagalan.
  Rencana artikel Tahap Lanjutan — 10 kandidat kata kunci allintitle dengan taksiran persaingan rendah (validasi awal Google Suggest; kompetisi aktual belum diukur):
  1. ukuran layar proyektor untuk nobar
  2. kebutuhan listrik led videotron
  3. jenis panel led videotron
  4. harga sewa led videotron per meter
  5. harga sewa proyektor per hari
  6. daya listrik led videotron
  7. jenis led videotron
  8. ukuran layar untuk proyektor
  9. ukuran layar proyektor dalam cm
  10. ukuran layar proyektor gantung

- [x] **TUGAS 6 (GSC AUTH & LAPORAN PERFORMA):** SELESAI 31 Des 2026.
  1. Pasang google-api-python-client + google-auth-oauthlib ke ~/.hermes/venv (pip3).
  2. Buat dan jalankan InstalledAppFlow scope webmasters.readonly; browser Chrome terbuka untuk klik izin.
  3. Simpan token ke ~/.hermes/gsc-token.json (token, refresh_token, scopes webmasters.readonly) dan amankan dengan chmod 600.
  4. List site GSC: sc-domain:sewaperalatanacara.my.id terdaftar sebagai siteOwner.
  5. Laporan performa 28 hari terakhir: klik=3, tayangan=43, CTR=6.98%, posisi=48.91; 15 kueri & 15 halaman teratas dicatat.
  6. Skrip GSC disimpan ke skill permanen sewaperalatanacara-gsc (dibuat via subagent).
  7. STATUS_PROYEK.md diperbarui.
- [x] **TUGAS 7 (KANDIDAT FOTO KURSI ACARA):** SELESAI 31 Des 2026 — 6 foto JPEG diunduh ke `aset/pratinjau-kursi/`; sumber Wikimedia Commons (Futura FTR-405, Chiavari/Tiffany, kursi susun) dan Pexels (kursi susun venue & seminar). Metadata URL sumber/fotografer/lisensi: `aset/pratinjau-kursi/metadata.json`. Belum dipasang ke HTML/live dan belum commit/push; review visual, kecocokan model, dan watermark perlu dilakukan user.
- [x] **TUGAS 8 (PEROMBAKAN POSITIONING PARTNER TEKNIS & PRODUKSI ACARA DI BERANDA):** SELESAI 2 Jan 2027.
  1. Hero `index.html`: H1 menjadi "Partner Teknis & Sewa Peralatan Acara Satu Pintu", paragraf pembuka diganti narasi tim teknis (konsultasi layar, listrik, jadwal loading gedung), 4 poin checklist hero diganti (konsultasi gratis, anti over-spec, satu pintu antar-instalasi-standby-bongkar, koordinasi ballroom hotel & technical riders), eyebrow menjadi "Jabodetabek · Partner Teknis & Produksi Acara".
  2. Section baru tepat setelah strip/4 keunggulan utama dan sebelum "Kategori Sewa": kicker "Bukan Sekadar Antar Barang", H2 "Kami jaga kelancaran teknis acara Anda dari awal", subjudul kendala teknis acara, dan 3 kartu (`.grid-cat` + `.card.third`): Rekomendasi Jujur (Anti Over-Spec), Paham Teknis Venue & Riders, Koordinasi Satu Pintu.
  3. Section "Empat langkah cara pesan": 4 langkah diganti (Konsultasi Spek & Jadwal; Hitung Perkiraan Biaya; Sinkronisasi Teknis Gedung; Antar, Instalasi & Standby).
  4. CSS/class/id, aset WebP, link internal, dan teks copywriting kalkulator (commit db0badc) tidak diubah.
- [x] **TUGAS 7A (REDIRECT CLOUDFLARE www → apex 301):** SELESAI 31 Des 2026 — Redirect www ke root (301) sudah aktif di dashboard Cloudflare. Tidak ada perubahan file repo untuk tugas ini; API Cloudflare tidak dijalankan lagi.
- [x] **TUGAS 9 (PERKUAT ALUR CARA PESAN TEKNIS & TAMBAH TOMBOL SALIN RINCIAN RAB):** SELESAI 2 Jan 2027.
  1. `cara-pesan/index.html`: Narasi & 4 langkah diperbarui memantulkan posisi Partner Teknis & Produksi Acara Satu Pintu — "tim teknis kami" (bukan perantara), konsultasi gratis tanpa wajib order, RAB efisien/anti over-spec, koordinasi listrik/loading/riders, pengiriman-instalasi-standby-bongkar. Ditambah section "Yang Perlu Disiapkan Saat Konsultasi (Opsional)" 5 poin.
  2. `harga/index.html` + `aset/app.js`: Tombol "Salin Rincian RAB" ditambahkan di sebelah tombol WhatsApp kalkulator. Menyalin item, qty, kota, transport, total perkiraan tarif satuan ke clipboard via `navigator.clipboard.writeText` (fallback textarea), teks tombol berubah "Rincian RAB Tersalin ✓" 2,5 detik. Fungsi WhatsApp tetap 100%.
  3. QA: `node --check aset/app.js` lulus, HTML tag seimbang, canonical https, 0 `http://`. Commit & push.

- [x] **TUGAS 10 (GELOMBANG 1 ARTIKEL EDUKASI SEO):** SELESAI 2 Jan 2027.
  3 artikel baru diterbitkan di `artikel/` dengan template konsisten (Article + BreadcrumbList JSON-LD, canonical https, CTA WhatsApp/kalkulator, internal link pilar + silo DKI + /harga/ + /cara-pesan/):
  1. https://sewaperalatanacara.my.id/artikel/ukuran-layar-proyektor-untuk-nobar/
  2. https://sewaperalatanacara.my.id/artikel/kebutuhan-listrik-led-videotron/
  3. https://sewaperalatanacara.my.id/artikel/ukuran-layar-untuk-proyektor/
  Indeks `artikel/index.html` ditambah 3 kartu artikel (total 24 panduan), beranda `index.html` blok "Panduan yang paling dicari" ditambah 3 link baru, `sitemap.xml` ditambah 3 URL dengan lastmod 2027-01-02. QA HTML: tag seimbang, canonical https, 0 `http://`, semua gambar WebP ada di disk, 0 link lokal mati, semua JSON-LD valid.

- [x] **TUGAS 11A (ARTIKEL PERSIAPAN TEKNIS ACARA BALLROOM HOTEL):** SELESAI & LIVE 2 Jan 2027.
  URL: https://sewaperalatanacara.my.id/artikel/persiapan-teknis-acara-ballroom-hotel/
  QA: gaya bahasa "tim teknis kami" + "koordinasi satu pintu" terpasang, tanpa kesan makelar/vendor; link layanan (/sewa-led-videotron/, /sewa-proyektor/, /sewa-tv/, /harga/, /cara-pesan/) valid; tag HTML seimbang; canonical https; 0 `http://`; 2 JSON-LD (Article + BreadcrumbList) valid; 0 link lokal mati; gambar WebP ber-alt.
  Kartu artikel tampil di `artikel/index.html` (25 panduan) dan beranda `index.html`; `sitemap.xml` total 64 URL unik (lastmod artikel 2027-01-02). `aset/pratinjau-kursi*` dan `.DS_Store` tidak ikut di-commit.
- [x] **TUGAS 11B (ARTIKEL CARA MEMBACA TECHNICAL RIDER PENGISI ACARA):** SELESAI & LIVE 2 Jan 2027.
  URL: https://sewaperalatanacara.my.id/artikel/cara-membaca-technical-riders-pengisi-acara/
  QA: tag HTML seimbang, canonical https, 0 `http://`, 0 link lokal mati, gambar ada di disk, 2 JSON-LD (Article + BreadcrumbList) valid, title 57 karakter / meta description 154 karakter, `sitemap.xml` 65 URL unik tanpa duplikat.
  Kartu artikel tampil di `artikel/index.html` (26 panduan) dan beranda `index.html` blok "Panduan yang paling dicari"; `sitemap.xml` + entri baru dan lastmod `/artikel/` ke 2027-01-02. `aset/pratinjau-kursi*` dan `.DS_Store` tidak ikut di-commit.
  Deploy: commit `9c4ed6c` di-push ke `origin main` (2 Jan 2027). Live dicek: artikel HTTP 200, sitemap HTTP 200.
  GSC: token write `webmasters` dibuat ulang via `gsc_auth_full.py`; `sitemaps.submit` sukses — `lastSubmitted 2027-01-02T12:25:38Z`, `isPending true`, `errors 0`, `warnings 0`, 65 URL.

## Log Sesi Terakhir
- **2 Jan 2027:** Tugas 10 selesai — 3 artikel edukasi SEO gelombang 1 diterbitkan (ukuran-layar-proyektor-untuk-nobar, kebutuhan-listrik-led-videotron, ukuran-layar-untuk-proyektor), indeks artikel, beranda, dan sitemap diperbarui. QA HTML lulus. Commit dan push ke `origin main`.

## Log Sesi Terakhir
- **2 Jan 2027:** Tugas 8 selesai — beranda `index.html` dirombak ke positioning Partner Teknis & Produksi Acara Satu Pintu: hero (H1, lead, 4 checklist) diperbarui, section nilai tambah 3 kartu ditambahkan antara keunggulan utama dan Kategori Sewa, section 4 langkah cara pesan diperbarui. QA HTML: tag berimbang, canonical `https://sewaperalatanacara.my.id/`, 0 `http://`, script kalkulator (`aset/app.js`) tetap utuh. Commit dan push ke `origin main`.
- **30 Des 2026:** Tugas 1 selesai — `sitemap2.xml` dan `sitemap.txt` dihapus, `robots.txt` dirapikan ke satu sitemap, `.gitignore` ditambahkan untuk `AGENTS.md` dan `STATUS_PROYEK.md`, semua telah di-commit dan di-push ke origin main.
- **30 Des 2026:** Tugas 2 selesai — 6 halaman LED Videotron Jakarta diperbaiki (title/meta, BreadcrumbList + FAQPage, venue, link artikel), kalkulator ditambah opsi 5 wilayah Jakarta, sitemap lastmod diperbarui, QA lulus, commit dan push selesai.
- **30 Des 2026:** Tugas 3 selesai — 7 halaman Proyektor DKI Jakarta diperbaiki (title/meta, BreadcrumbList + FAQPage, venue, link artikel, gambar WebP), kalkulator proyektor ditambah 5 wilayah Jakarta dengan transport Rp0, sitemap lastmod diperbarui, QA dan audit link lulus, commit `691534c` di-push ke `origin main`.
- **31 Des 2026:** Tugas 4 selesai — pilar TV/Digital Signage dan 10 silo Jakarta diperbaiki; kalkulator TV/signage menambahkan 5 wilayah Rp260.000; artikel ditaut balik; sitemap diperbarui. QA statis, audit link/schema, dan 12 skenario runtime kalkulator lulus.
- **31 Des 2026:** Tugas 6 selesai — GSC auth (InstalledAppFlow webmasters.readonly) token disimpan ke ~/.hermes/gsc-token.json & di-chmod 600, list site & laporan performa 28 hari diambil (klik=3, tayangan=43, CTR=6.98%, posisi=48.91), skrip disimpan ke skill sewaperalatanacara-gsc, STATUS diperbarui.
- **31 Des 2026:** Caption foto ilustrasi dihapus dari 85 elemen di 58 halaman HTML (atribut `alt` pada tag `<img>` dipertahankan penuh). QA: `git diff --check` bersih, node/xmllint lulus, 199 tag img alt+dimensi, 83 blok JSON-LD valid, tanpa frasa "Foto ilustrasi" di luar tag `img`, link lokal & `http://` bersih (kecuali pre-existing di 404.html). Commit dan push selesai.

## Log Sesi Terakhir
- **2 Jan 2027:** Tugas 10B selesai — internal link diperkuat (pilar kategori + panduan teknis lapangan, 24 artikel tercantum di artikel/index, 5 wilayah Jakarta LED/TV/digital signage), konten pilar diperkaya, sitemap.xml disubmit ulang ke GSC (lastSubmitted 2027-01-02, pending, 0 error). QA HTML/tag seimbang, canonical https, 0 http://, 0 broken link lulus.
