# Circle P — Creative Direction, Sitemap & WordPress Architecture Blueprint

Dokumen ini disusun sebagai landasan bagi calon partner (**Tim Desainer + Developer**) untuk mempresentasikan **Konsep Arah Visual, Sitemap, dan Rekomendasi Arsitektur WordPress + WooCommerce** kepada tim Circle P berdasarkan *Creative Direction & Website Development Brief* Circle P.

---

## 1. Creative Direction: *"Contemporary Editorial with Independent Roots"* (Adaptasi Referensi Visual `shop.breaverstudios.com`)

Menggabungkan arah editorial independen dari brief Circle P dengan pendekatan visual yang terinspirasi dari **Breaver Studios Shop** (`shop.breaverstudios.com`) — menghasilkan karakter yang **tegas, kontemporer, *art-driven*, dan memancarkan akar *Penahitam* (tinta hitam)**.

### A. Konsep Dasar & Metafora Visual
- **Matte Ink Canvas × Warm Paper Pills:** Menggunakan kanvas utama bernuansa arang/tinta hangat gelap (`#141210`) yang selaras secara filosofis dengan akar **Penahitam**, dipadukan dengan permukaan *cream paper* hangat (`#FFF3D6`) dan aksen merah api tajam (`#EA3B2A`).
- **Floating Pill Navigation:** Header berbentuk *pill* mengambang berwarna *cream* hangat (`border-radius: 80px`) menampilkan logo resmi **Circle P** (gotik P & tengkorak ular dalam lingkaran), terpisah dari tepi layar—langsung memberi identitas butik independen tanpa terlihat seperti template korporat atau toko standar.
- **Borderless 3:4 Visual Cards & Typographic Contrast:** Karya, sampul zine, dan foto produk tampil bersih dengan sudut membulat lembut (`14px`) dan metadata satu baris yang rapi (*judul di kiri, harga/status di kanan*), ditopang tipografi display geometris tebal (`Georama 800` uppercase) + tulisan tangan *zine script* (`Caveat`) yang hemat.
- **Signature Red Flames Bleed Footer:** Bagian bawah halaman ditutup dengan ilustrasi SVG **lidah api merah bertingkat** (*crimson back layer*, *vivid red main flames*, dan *hot ember core*) yang membingkai medali logo resmi **Circle P** dan menyatu mulus (*bleed*) ke dalam footer penuh berwarna merah api (`#D6241C`) bertinta *cream* (`#FFF3D6`).

### B. Sistem Desain & Visual Tokens

| Elemen | Spesifikasi | Rasional Desain |
| :--- | :--- | :--- |
| **Canvas Utama (Charcoal Ink)** | `#141210` (Matte Warm Black) | Menciptakan panggung gelap hangat agar sampul zine, art print, dan fotografi karya menonjol. |
| **Permukaan Sekunder (Dark Card)** | `#1E1B18` / `#26221E` | Lapisan halus untuk panel detail, ringkasan arsip, dan kartu editorial. |
| **Permukaan Cream Pill** | `#FFF3D6` (Warm Butter Cream) | Warna *floating header*, tombol CTA utama (*pill*), dan kontainer baca yang lembut di mata. |
| **Teks Utama & Sekunder** | `#FFF3D6` & `#B8AFA0` | Kontras tinggi namun tidak menyilaukan pada latar `#141210`. |
| **Aksen Primer** | `#EA3B2A` (Fiery Red) | Energi utama brand pada kanvas gelap: hover judul kartu, outline thumbnail aktif, aksen *hand-script*, dan badge keranjang. |
| **Footer Api Merah** | `#D6241C` (Flame Crimson) | Blok footer penuh serta lapisan utama siluet api merah (dengan layer kedalaman `#8C130E` & inti `#F24924`). |
| **Aksen Arsip Sekunder** | `#6B93D6` (Soft Archival Blue) | Penanda *Penahitam Archive* / *Out of Print* agar tetap terbaca jelas di atas kanvas gelap. |
| **Display Blocky Sans** | `Georama` (`800` Uppercase) | Judul hero, judul halaman, dan heading produk/publikasi yang kokoh dan tegas. |
| **Body & UI Sans** | `Plus Jakarta Sans` (`400–700`) | Keterbacaan tinggi untuk deskripsi panjang, navigasi, dan variasi produk di desktop & *smartphone*. |
| **Zine Script Accent** | `Caveat` (`600`) | Aksen tulisan tangan selektif (*marginalia* & sampul editorial) merujuk akar *zine & handwriting* di brief. |
| **Archival Mono** | `IBM Plex Mono` (`400/500`) | Penomoran kode arsip (`CP-PUB-01`), tahun terbit (`2012—2026`), dan format harga IDR. |

### C. Prinsip Layout, Mekanisme & Animasi (Adaptasi Referensi `breaverstudios.com` & `jiro.build/velto`)
1. **3D Curved Card Cylinder → Scroll Unroll + Draggable Showcase (Velto Hero):** Bagian hero menampilkan 12 kartu fotografi Circle P yang dibentuk melengkung mengikuti silinder 3D melalui teknik *11-slice vertical projection* (`perspective: 1700px; preserve-3d`), berputar otomatis perlahan, miring halus mengikuti kursor, dan dapat diputar langsung dengan *drag* mouse/sentuhan. Saat di-*scroll*, silinder meluncur ke bawah dan meluruskan lengkungannya menjadi baris kartu datar di tepi bawah layar.
2. **Staggered Blur-Reveal + Cursor-Reactive 3D Extruded Headline & Rolling CTA:** Bersamaan dengan turunnya silinder saat di-*scroll*, judul **`CIRCLE P`** (`Anton`), subjudul, dan tombol CTA muncul bertahap (*opacity + translateY + unblur*). Judul besar `CIRCLE P` miring dalam ruang 3D mengikuti posisi kursor dengan proyeksi *14-layer crimson text-shadow extrusion*, dipadukan tombol CTA bersapuan isi merah kiri-ke-kanan + teks menggulung vertikal (`btn-velto-sweep`).
3. **Corner Emblem Glide & Dual Marquee Banner:** Di bawah *sticky hero*, emblem medali **Circle P** beroda api merah (`hero-corner-mover`) meluncur dari kanan ke kiri menyusuri batas atas pita *dual marquee* saat halaman digulir.
4. **Natural-Scroll Floating Pill Header & Opacity Hover:** Header berbentuk *pill* mengambang berwarna *cream* bergulir natural 1:1 mengikuti dokumen, dilengkapi dropdown mata uang (`IDR`, `USD`, `EUR`, `SGD`, `JPY`), overlay pencarian melintang penuh (`#search`), dan lencana merah melingkar pada ikon *Bag*.
5. **Card Dual-Layer Hover Swap & 8:4 Detail Slider:** Kartu *Shop* & *Publishing* melakukan *cross-fade* ke foto *inside spread* + mengubah warna judul ke `#EA3B2A` saat *hover*, sementara halaman detail memakai 3 thumbnail vertikal kiri (atau *pagination dots* di mobile), akordeon `max-height`, serta alur 2-tahap keranjang (`✓ ADDED TO BAG` drawer → `#cart`).

---

## 2. Sitemap & Alur Informasi (Phase 1)

```text
CIRCLE P WEBSITE (Phase 1 Core)
├── 01. HOME (/)
│   ├── Hero Editorial Statement + Issue Sorotan
│   ├── Curated Shop & New Releases (Cross-feed)
│   ├── Featured Projects (Index + Preview)
│   ├── Editorial / Journal Notes (Termasuk "Penahitam → Circle P")
│   └── Community Open Call & Collaboration Banner
│
├── 02. SHOP (/shop)
│   ├── Filter 5 Kategori:
│   │   ├── Publications & Zines
│   │   ├── Art Prints & Posters
│   │   ├── Apparel & Merchandise
│   │   ├── Objects & Creative Goods
│   │   └── Limited Editions & Collaborations
│   ├── Product Detail (/shop/[slug])
│   │   ├── Variasi (Ukuran/Edisi), Stok, Info Pengiriman
│   │   └── Link ke Arsip Publikasi (jika item merupakan rilisan penerbitan)
│   └── Cart Drawer & Order Flow (Opsi Phase 1: WhatsApp Order / Direct WooCommerce)
│
├── 03. PUBLISHING (/publishing)
│   ├── Filter Imprint: Circle P | Penahitam Archive [2012+]
│   ├── Filter Format: Artzine, Zine, Books & Artbooks, Editorial, Special Editions
│   └── Publication Detail (/publishing/[slug])
│       ├── Galeri Spread, Tahun, Kolofon Edisi, Kontributor, Status Ketersediaan
│       └── Cross-Link CTA: "Beli di Shop →" (otomatis tampil bila stok tersedia)
│
├── 04. PROJECTS (/projects)
│   ├── Filter: Exhibition, Workshop, Creative Events, Collaborations, Residency, Visual & Design
│   ├── Mode Tampilan: Visual Grid & Chronological Index
│   └── Project Detail (/projects/[slug])
│       └── Narasi, Tahun & Lokasi, Kolaborator, Dokumentasi Visual, Rilisan Terkait
│
├── 05. COMMUNITY (/community)
│   ├── Prinsip & Kultur Praktik Independen
│   ├── Program Berjalan & Open Call Aktif
│   └── Formulir Pengajuan Kolaborasi / Keterlibatan (Tanpa forum/login di Phase 1)
│
├── 06. ABOUT (/about)
│   ├── Narasi "From Penahitam (2012) to Circle P" + Timeline Perkembangan
│   ├── 5 Pilar Aktivitas Circle P (A–E)
│   ├── Tim / Pengelola & Jaringan Kolaborator
│   └── Tautan ke Kontak Resmi
│
└── 07. CONTACT (/contact)
    ├── Routing Topik (General, Partnership, Project Proposal, Order, Media/Press)
    ├── Email Resmi (cygnuslab.arts@gmail.com) & Akses Cepat WhatsApp
    └── Formulir Terstruktur sesuai Topik
```

### Solusi User Journey Kunci: Menyatukan *Publishing Archive* & *Shop*
Berdasarkan Bagian 8 brief (*Publishing & Archive Visitors* → menuju *Shop* bila masih tersedia):
- **Arsitektur Relasi Satu Arah Tanpa Input Dobel:** Sebuah publikasi tidak perlu diunggah terpisah dari awal. Entri di **Publishing** menyimpan narasi kuratorial, kolofon, dan galeri arsip; sementara jika publikasi tersebut dijual, admin cukup menautkannya ke **Produk WooCommerce** yang aktif.
- Di halaman *Publishing Detail*, website otomatis membaca status stok WooCommerce:
  - Jika tersedia → tampil badge `Tersedia` + tombol langsung `Beli Edisi Ini di Shop`.
  - Jika habis / rilisan lama → otomatis berubah menjadi `Arsip / Out of Print`.

---

## 3. Rekomendasi Teknis: WordPress + WooCommerce (Tanpa Bloat)

Menjawab preferensi awal Circle P di Bagian 9 brief, **WordPress + WooCommerce** adalah pilihan paling tepat untuk Phase 1–3 dengan syarat dibangun sebagai **Custom Editorial Theme** (bukan menumpuk *page builder* berat atau puluhan plugin).

### A. Struktur Konten di WordPress Admin
1. **Pages (Halaman Statis Terstruktur):** `Home`, `About`, `Community`, `Contact` dikelola lewat Gutenberg Block Editor / custom editorial blocks sehingga tata letak tetap rapi dan konsisten meski diedit oleh tim non-teknis.
2. **WooCommerce (`product`):** Mengelola seluruh item `Shop` (5 kategori awal, variasi ukuran/edisi, manajemen stok, harga, dan catatan pengiriman).
3. **Custom Post Types (CPT):**
   - `publishing` — Taxonomi: `imprint` (`Circle P`, `Penahitam`), `pub_format` (`Artzine`, `Zine`, `Books & Artbooks`, `Editorial`, `Special Editions`), `pub_year`. Menyimpan custom fields: nomor edisi, jumlah cetak, ukuran/kertas, kontributor, dan **Relasi Produk Shop (`linked_product_id`)**.
   - `project` — Taxonomi: `project_category` (`Exhibition`, `Workshop`, `Events`, `Collaborations`, `Residency`, `Visual & Design`), `project_year`. Menyimpan custom fields: lokasi, daftar kolaborator, galeri dokumentasi, dan tautan publikasi terkait.
   - **Posts (`post`):** Digunakan sebagai **Editorial / Journal** (tulisan, esai proses, liputan kegiatan).

### B. Stack Plugin yang Terukur & Ringan (Prinsip Minimal Plugin)
- **Theme:** Custom WordPress Theme (Block Theme / *lightweight starter* tanpa page-builder berat seperti Elementor agar skor performa mobile tinggi).
- **Commerce:** `WooCommerce` inti saja + *addon* ringan sesuai skema order yang dipilih.
- **Structured Content:** `ACF (Advanced Custom Fields)` / `Meta Box` untuk kolom arsip Publishing & Projects agar tim internal cukup mengisi form rapi tanpa takut merusak desain.
- **Form & Routing:** `Fluent Forms` / `WPForms` ringan dengan notifikasi email & *conditional routing* untuk `Community` dan `Contact`.
- **SEO, Keamanan & Backup:** `The SEO Framework` / `Rank Math` (modul dasar), `Wordfence` (atau hardening + 2FA), `UpdraftPlus` (backup terjadwal otomatis ke cloud milik Circle P), serta integrasi `Google Analytics 4`.

### C. Rekomendasi Skema Pemesanan Phase 1 (WooCommerce + WhatsApp vs Direct)
Kami merekomendasikan pendekatan **bertahap yang bisa dipilih tim Circle P**:
- **Opsi 1 — WooCommerce Lean + Order via WhatsApp / Transfer Manual (Disarankan untuk peluncuran cepat Phase 1):** Pengunjung memilih produk, variasi, dan melihat ringkasan keranjang di website, lalu mengirim order terformat langsung ke WhatsApp admin atau konfirmasi invoice manual. **Keunggulan:** Nol biaya admin payment gateway di awal, mudah menangani pesanan internasional/kombinasi barang unik, dan lebih personal.
- **Opsi 2 — Direct Checkout dengan Payment Gateway Lokal (Midtrans / Xendit):** Cocok jika volume pesanan harian sudah tinggi dan butuh otomatisasi resi/pembayaran instan (dapat diaktifkan kapan saja di Phase 2 tanpa merombak website).

### D. Kepemilikan & Keberlanjutan
- Seluruh akun **Domain, Cloud/Managed Hosting, Database, dan Repository Source Code Custom Theme** dibuat atas nama/email resmi Circle P.
- Disertai **Dokumentasi Panduan Admin** (PDF/video singkat cara tambah publikasi, proyek, dan produk) serta sesi *training handover* untuk tim internal.

---

## 4. Strategi Pengajuan Opsi Kemitraan (Untuk Proposal Tim Anda)

Mengacu pada Bagian 12 brief, Anda dapat menyajikan **2 opsi transparan** dalam dokumen proposal:

### Opsi A — Professional Service Partnership (Komersial Penuh)
- Seluruh ruang lingkup Phase 1 (Discovery, UI/UX Design, Custom WordPress Theme + WooCommerce, Migrasi Konten Awal, Testing, Handover & Garansi) dibiayai secara profesional.
- Cocok jika Circle P memprioritaskan SLA komersial penuh dan jadwal rilis ketat.

### Opsi B — Hybrid Creative Partnership (Recommended untuk Pitch Circle P)
- **Porsi Berbayar:** Mencakup biaya infrastruktur inti, pengembangan teknis inti WordPress/WooCommerce, integrasi keamanan/backup, dan *quality assurance*.
- **Porsi Kontribusi Kreatif / Subsidi Kemitraan:** Tim Anda memberikan pengurangan biaya jasa (mis. potongan porsi UI/UX direction atau *creative direction* sebesar persentase tertentu) sebagai dukungan terhadap ekosistem penerbitan independen Circle P.
- **Apresiasi Timbal Balik yang Wajar:** Kredit resmi *"Design & Digital Platform Partner"* di footer/colophon halaman About, dokumentasi proses bersama sebagai studi kasus di portofolio kedua pihak, dan kesempatan kolaborasi di rilis/proyek mendatang (sesuai batasan brief yang tidak menjanjikan metrik trafik tertentu).

---

## 5. Cara Menggunakan Prototipe Interaktif di Folder Ini

Buka file [`prototype/index.html`](./prototype/index.html) langsung di browser (atau jalankan lewat live server) untuk mencoba dan mempresentasikan:
1. Navigasi penuh **7 halaman inti** (`Home`, `Shop`, `Publishing`, `Projects`, `Community`, `About`, `Contact`) plus halaman `#search` dan `#cart` di Desktop maupun Smartphone.
2. **Efek Hover Kartu `3:4`:** Arahkan kursor pada kartu Shop atau Publishing untuk melihat *cross-fade* ke *inside spread* + perubahan warna judul ke merah api `#EA3B2A`.
3. **Galeri Slider & Akordeon Detail:** Klik thumbnail vertikal di sisi kiri (atau *dots* di mobile) untuk menggeser slide galeri, serta uji animasi `max-height` akordeon `+` / `−`.
4. **Alur Belanja Lengkap:** Klik `ADD TO BAG` untuk melihat lencana oranye + *slide-over confirmation drawer*, lalu klik `VIEW CART` / ikon Bag di header untuk masuk ke `#cart` (dropdown `<select>` jumlah, modal konfirmasi hapus, dan toggle *WhatsApp Order* vs *Direct Checkout*).
5. **Search Overlay & Pemilih Mata Uang:** Coba ganti `IDR v` ke `USD` dan klik ikon cari di header lalu tekan `Enter` untuk menelusuri `#search`.
