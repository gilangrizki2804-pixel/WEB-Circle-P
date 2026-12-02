# Circle P — Interactive Web Prototype & Creative Direction

Prototipe UI interaktif dan cetak biru arsitektur web (**WordPress + WooCommerce Custom Editorial Theme**) untuk **Circle P** — platform penerbitan independen, seni visual, desain, produk kreatif, dan kolaborasi lintas disiplin yang berakar dari **Penahitam** sejak 2012.

## Sorotan Desain & Fitur Interaktif

- **3D Curved Card Cylinder → Scroll Unroll:** 12 kartu karya Circle P & Penahitam dibentuk melengkung dalam ruang 3D (`perspective` + *11-slice vertical projection*), dapat diputar dengan *drag* mouse/sentuhan, dan melurus mulus ke baris datar di bagian bawah saat halaman di-*scroll*.
- **Cursor-Reactive 3D Extruded Headline & Rolling Sweep CTAs:** Judul besar `CIRCLE P` miring mengikuti posisi kursor dengan *14-layer crimson text-shadow extrusion*, dipadukan tombol CTA bersapuan isi merah dan teks menggulung vertikal.
- **Floating Pill Header & Dual Marquee:** Header *pill* berwarna *cream* dengan logo resmi Circle P, pemilih mata uang (`IDR`, `USD`, `EUR`, `SGD`, `JPY`), *overlay* pencarian penuh (`#search`), lencana keranjang, serta emblem Circle P beroda api merah yang meluncur mengikuti *scroll* di atas pita *dual marquee*.
- **7 Halaman Inti + Alur Phase 1 Complete:**
  - `Home`, `Shop` (5 kategori + halaman detail `8:4` dengan galeri *3-slide* & akordeon `max-height`), `Publishing` (terhubung langsung ke produk `Shop`), `Projects` (tampilan `Grid` / `Index`), `Community`, `About`, dan `Contact`.
  - Alur keranjang 2 tahap: *slide-over confirmation drawer* (`✓ ADDED TO BAG`) dan halaman `#cart` lengkap dengan simulasi *WhatsApp Order* vs *Direct Checkout*.
- **Windswept Dry-Brush Red Flames Footer:** Ilustrasi SVG kobaran api merah bergaya sapuan kuas kering yang membingkai medali logo resmi Circle P dan menyatu ke footer solid `#D6241C`.

## Struktur Repository

```text
├── index.html                           # Redirect entry point untuk GitHub Pages
├── .nojekyll                            # Menonaktifkan pemrosesan Jekyll di GitHub Pages
├── CIRCLE_P_CONCEPT_AND_ARCHITECTURE.md # Konsep visual, sitemap, & arsitektur WordPress + WooCommerce
└── prototype/
    ├── index.html                       # Shell HTML prototipe interaktif
    ├── styles.css                       # Sistem desain & animasi CSS
    ├── app.js                           # State, routing hash, 3D engine, & data kurasi
    └── assets/
        ├── circle-p-logo-dark.png
        ├── circle-p-logo-cream.png
        └── generated/                   # 16 aset foto editorial & dokumentasi proyek
```

## Menjalankan Secara Lokal

Buka langsung [`prototype/index.html`](./prototype/index.html) di browser, atau jalankan server statis lokal:

```bash
python -m http.server 8765 --directory prototype
```

Lalu buka `http://localhost:8765/`.

## Publikasi Live Preview via GitHub Pages

1. Push repository ini ke GitHub (`main` branch).
2. Buka **Settings → Pages** di repository GitHub Anda.
3. Pada **Source**, pilih **Deploy from a branch**, pilih branch `main` dan folder `/ (root)`, lalu **Save**.
4. URL GitHub Pages akan otomatis mengarah ke prototipe interaktif melalui [`index.html`](./index.html).
