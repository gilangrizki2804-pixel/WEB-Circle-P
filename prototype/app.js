(function () {
  'use strict';

  /* ==========================================================================
     1. CURATED DATA (Mapped to WordPress CPTs + WooCommerce Architecture)
     ========================================================================== */

  const CURRENCIES = {
    IDR: { symbol: 'Rp ', rate: 1, decimals: 0 },
    USD: { symbol: '$', rate: 1 / 15800, decimals: 2 },
    EUR: { symbol: '€', rate: 1 / 17200, decimals: 2 },
    SGD: { symbol: 'S$', rate: 1 / 11800, decimals: 2 },
    JPY: { symbol: '¥', rate: 1 / 104, decimals: 0 }
  };

  const SHOP_CATEGORIES = [
    'All',
    'Publications & Zines',
    'Art Prints & Posters',
    'Apparel & Merchandise',
    'Objects & Creative Goods',
    'Limited Editions & Collaborations'
  ];

  const PUB_IMPRINTS = ['All', 'Circle P', 'Penahitam Archive'];
  const PUB_FORMATS = [
    'All',
    'Artzine',
    'Zine',
    'Books & Artbooks',
    'Editorial',
    'Special Editions'
  ];

  const PROJECT_CATEGORIES = [
    'All',
    'Exhibition',
    'Workshop',
    'Creative Events',
    'Collaborations',
    'Residency & Cultural Projects',
    'Visual & Design Projects'
  ];

  const SHOP_ITEMS = [
    {
      id: 'cp-shop-01',
      code: 'CP-PUB-01',
      title: 'Antologi Garis & Ruang #01',
      category: 'Publications & Zines',
      imprint: 'Circle P × Penahitam',
      price: 145000,
      stock: 28,
      stockLabel: 'Tersedia',
      variants: ['Edisi Reguler', 'Edisi Signed + Sisipan Riso'],
      year: '2026',
      material: '148 halaman · Bookpaper 90gsm & Cover Fedrigoni 260gsm · Cetak Risograph + Offset',
      shipping: 'Dikirim dalam 2–3 hari kerja menggunakan kemasan karton pelindung bebas plastik.',
      excerpt: 'Kompilasi karya cetak, esai praktik independen, dan arsip visual perjalanan lintas disiplin dari 2012 hingga ruang baru Circle P.',
      details: [
        'Menghimpun arsip pilihan satu dekade Penahitam dan bab pembuka praktik Circle P dalam satu jilid antologi berformat portabel.',
        'Disertai indeks kontributor lengkap, reproduksi halaman zine lawas, serta sisipan lembar cetak dua warna.'
      ],
      linkedPubId: 'pub-01',
      artVariant: 'anthology'
    },
    {
      id: 'cp-shop-02',
      code: 'CP-PUB-02',
      title: 'Catatan Lapangan: Zine Culture',
      category: 'Publications & Zines',
      imprint: 'Penahitam Archive',
      price: 95000,
      stock: 14,
      stockLabel: 'Tersedia',
      variants: ['Cetakan Kedua (2025)'],
      year: '2025',
      material: '76 halaman · Saddle-stitched · HVS daur ulang 100gsm · 2-color Riso',
      shipping: 'Siap kirim dari studio dalam 1–2 hari kerja.',
      excerpt: 'Dokumentasi catatan proses, percakapan ruang cetak mandiri, dan refleksi satu dekade penerbitan DIY.',
      details: [
        'Berisi transkrip obrolan meja kerja bersama penggiat zine lintas kota dan catatan teknis mencetak secara mandiri dengan biaya terukur.'
      ],
      linkedPubId: 'pub-02',
      artVariant: 'zine'
    },
    {
      id: 'cp-shop-03',
      code: 'CP-PRT-01',
      title: 'Nocturne Press Riso Print (Ed. 50)',
      category: 'Art Prints & Posters',
      imprint: 'Circle P',
      price: 185000,
      stock: 11,
      stockLabel: 'Edisi 50 · Tersedia',
      variants: ['A3 Tanpa Bingkai', 'A3 + Bingkai Kayu Jati Muda'],
      year: '2026',
      material: 'Munken Polar Rough 300gsm · Tinta Kedelai Vermilion & Carbon Black · Bernomor & Bertanda Tangan',
      shipping: 'Digulung dalam tabung karton tebal (atau boks pelindung untuk opsi berbingkai).',
      excerpt: 'Cetakan risograph dua lapis yang mengeksplorasi ketegangan antara raster mekanik dan tarikan tinta tangan.',
      details: [
        'Dicetak terbatas hanya 50 lembar di studio mitra tanpa cetak ulang setelah seluruh nomor seri habis.'
      ],
      linkedPubId: null,
      artVariant: 'print'
    },
    {
      id: 'cp-shop-04',
      code: 'CP-APP-01',
      title: 'Heavyweight Tee: Print Guild',
      category: 'Apparel & Merchandise',
      imprint: 'Circle P',
      price: 235000,
      stock: 19,
      stockLabel: 'Tersedia',
      variants: ['Size M', 'Size L', 'Size XL'],
      year: '2026',
      material: 'Cotton Combed 20s 240gsm · Sablon Waterbased Discharge · Charcoal / Bone',
      shipping: 'Dikirim dalam 2 hari kerja dengan label kolofon tenun.',
      excerpt: 'Kaus berat berpotongan rileks dengan grafis stempel tipografi dan penomoran edisi di bagian punggung.',
      details: [
        'Dirancang nyaman dipakai harian di studio maupun lapangan dengan tinta sablon yang menyerap rata ke serat kain.'
      ],
      linkedPubId: null,
      artVariant: 'apparel'
    },
    {
      id: 'cp-shop-05',
      code: 'CP-OBJ-01',
      title: 'Kanvas Book Tote & Zine Sleeve',
      category: 'Objects & Creative Goods',
      imprint: 'Circle P',
      price: 165000,
      stock: 22,
      stockLabel: 'Tersedia',
      variants: ['Natural Cream', 'Carbon Black'],
      year: '2026',
      material: 'Kanvas Marsoto 14oz · Saku khusus zine ukuran A5 · Jahitan ganda bartack',
      shipping: 'Siap kirim dari studio.',
      excerpt: 'Tas jinjing harian yang dirancang khusus membawa buku seni, zine, dan perlengkapan gambar lapangan.',
      details: [
        'Dilengkapi kompartemen dalam berlapis untuk menjaga sampul buku dan zine tetap rapi selama perjalanan.'
      ],
      linkedPubId: null,
      artVariant: 'object'
    },
    {
      id: 'cp-shop-06',
      code: 'CP-LIM-01',
      title: 'Kotak Arsip: Circle P × Ruang Cetak',
      category: 'Limited Editions & Collaborations',
      imprint: 'Circle P',
      price: 420000,
      stock: 4,
      stockLabel: 'Sisa 4 Kotak',
      variants: ['Boxed Edition #01–#30'],
      year: '2026',
      material: 'Boks arsip linen · Berisi 2 artzine, 3 kartu pos cetak huruf, dan buku sketsa jahit benang',
      shipping: 'Pengiriman berasuransi dengan nomor seri khusus.',
      excerpt: 'Edisi kotak kolektor hasil kerja kolaboratif antara desainer grafis, ilustrator, dan bengkel cetak independen.',
      details: [
        'Setiap boks dirakit dengan tangan dalam edisi bernomor 1 hingga 30 sebagai dokumentasi fisik pertemuan lintas medium.'
      ],
      linkedPubId: 'pub-03',
      artVariant: 'boxset'
    }
  ];

  const PUBLICATIONS = [
    {
      id: 'pub-01',
      code: 'CP-ARCHIVE-014',
      title: 'Penahitam × Circle P: Antologi Garis & Ruang #01',
      imprint: 'Circle P',
      format: 'Books & Artbooks',
      year: '2026',
      editionInfo: 'Cetakan Pertama · 300 Eksemplar · 148 Halaman',
      contributors: '18 Seniman, Desainer & Penulis Lintas Kolektif',
      status: 'available',
      linkedProductId: 'cp-shop-01',
      artVariant: 'anthology',
      summary: 'Terbitan pembuka yang menjembatani arsip satu dekade Penahitam dengan ruang praktik baru Circle P.',
      body: [
        'Antologi Garis & Ruang #01 merekam percakapan panjang tentang bagaimana praktik menggambar, membuat zine, dan mencetak secara mandiri terus berubah mengikuti zaman tanpa kehilangan otonominya.',
        'Disusun dalam tiga babak—Arsip Jalanan & Studio (2012–2018), Eksperimen Kertas & Media (2019–2023), serta Ruang Terbuka Circle P—buku ini menggabungkan reproduksi halaman zine lawas, esai visual, dan catatan proses produksi.'
      ]
    },
    {
      id: 'pub-02',
      code: 'CP-ARCHIVE-011',
      title: 'Catatan Lapangan: Zine Culture & Kerja Kolektif',
      imprint: 'Penahitam Archive',
      format: 'Zine',
      year: '2025',
      editionInfo: 'Cetakan Kedua · 200 Eksemplar · 76 Halaman',
      contributors: 'Penahitam Editorial Circle',
      status: 'available',
      linkedProductId: 'cp-shop-02',
      artVariant: 'zine',
      summary: 'Kumpulan transkrip diskusi, catatan teknis cetak manual, dan peta distribusi zine antar-kota.',
      body: [
        'Berangkat dari kebutuhan dokumentasi lisan di lingkaran komunitas gambar dan zine, terbitan kecil ini merangkum cara kolektif-kolektif independen menjaga keberlanjutan produksi tanpa dukungan sponsor besar.',
        'Setiap eksemplar dicetak dua warna menggunakan mesin risograph dan dijilid kawat di bengkel mitra.'
      ]
    },
    {
      id: 'pub-03',
      code: 'CP-ARCHIVE-015',
      title: 'Edisi Khusus: Cetak Huruf & Sisipan Eksperimental',
      imprint: 'Circle P',
      format: 'Special Editions',
      year: '2026',
      editionInfo: 'Edisi Bernomor 30 Kotak · Kolaborasi Ruang Cetak',
      contributors: 'Circle P × Bengkel Cetak Lokal',
      status: 'available',
      linkedProductId: 'cp-shop-06',
      artVariant: 'boxset',
      summary: 'Publikasi berbentuk kotak arsip yang menguji batas antara buku, cetakan seni, dan objek dokumentasi.',
      body: [
        'Edisi khusus ini tidak mengikuti format buku konvensional. Pembaca diajak menyusun sendiri urutan lembaran cetak huruf (letterpress), zine lipat akordeon, dan catatan kuratorial di dalamnya.'
      ]
    },
    {
      id: 'pub-04',
      code: 'PN-ARCHIVE-007',
      title: 'Penahitam Artzine Vol. VII — Tinta & Fotokopi',
      imprint: 'Penahitam Archive',
      format: 'Artzine',
      year: '2018',
      editionInfo: 'Cetakan Tunggal · 250 Eksemplar · Out of Print',
      contributors: '24 Ilustrator & Komikus Independen',
      status: 'archive',
      linkedProductId: null,
      artVariant: 'archive18',
      summary: 'Salah satu rilisan paling penting dari masa awal ekspansi komunitas gambar Penahitam lintas kota.',
      body: [
        'Dicetak dengan teknik fotokopi kontras tinggi dan sampul sablon manual satu warna, Vol. VII mendokumentasikan eksplorasi teknik arsir tinta Cina dan narasi visual eksperimental.',
        'Saat ini tersedia sebagai entri arsip digital dan referensi koleksi di perpustakaan fisik Circle P.'
      ]
    },
    {
      id: 'pub-05',
      code: 'CP-EDITORIAL-003',
      title: 'Jurnal Praktik #03: Melampaui Feed Media Sosial',
      imprint: 'Circle P',
      format: 'Editorial',
      year: '2026',
      editionInfo: 'Publikasi Editorial Digital & Booklet Cetak Terbatas',
      contributors: 'Tim Editorial Circle P',
      status: 'archive',
      linkedProductId: null,
      artVariant: 'editorial',
      summary: 'Esai pengantar mengapa kerja pengarsipan mandiri dan website independen menjadi kebutuhan mendesak bagi pekerja kreatif.',
      body: [
        'Algoritma media sosial dirancang untuk kecepatan dan keterlupaan, bukan kedalaman arsip. Jurnal ini membedah strategi membangun rumah digital permanen sebagai perpanjangan studio dan penerbitan.'
      ]
    },
    {
      id: 'pub-06',
      code: 'PN-ARCHIVE-002',
      title: 'Penahitam Artzine Vol. II — Ruang Kecil (2014)',
      imprint: 'Penahitam Archive',
      format: 'Artzine',
      year: '2014',
      editionInfo: 'Cetakan Perdana · 100 Eksemplar · Out of Print',
      contributors: 'Pendiri & Lingkar Awal Penahitam',
      status: 'archive',
      linkedProductId: null,
      artVariant: 'archive14',
      summary: 'Arsip awal perjalanan Penahitam dari ruang kumpul teman sebaya menjadi gerakan penerbitan artzine independen.',
      body: [
        'Dibuat dari gabungan kliping gambar tangan, lirik musik, dan pengantar singkat tentang semangat DIY. Menjadi bukti awal sebelum ruang ini berkembang menjadi ekosistem Circle P.'
      ]
    }
  ];

  const PROJECTS = [
    {
      id: 'prj-01',
      code: 'PRJ-2026-01',
      year: '2026',
      title: 'Ruang Baca & Pameran Zine: Garis yang Terus Bergerak',
      category: 'Exhibition',
      location: 'Yogyakarta & Jakarta',
      collaborators: 'Circle P, Penahitam, 14 Penerbit Independen',
      linkedPubId: 'pub-01',
      artVariant: 'exhibition',
      summary: 'Pameran retrospektif lintas dekade yang memajang lebih dari 120 zine, sketsa asli, dan meja baca terbuka bagi pengunjung.',
      narrative: [
        'Pameran ini dirancang tidak hanya sebagai dinding pajang, melainkan ruang duduk dan baca yang memperlakukan publikasi independen sebagai karya seni sekaligus arsip sosial.',
        'Pengunjung dapat menelusuri langsung lini masa rilisan Penahitam sejak 2012 hingga eksperimen format baru di bawah Circle P, lengkap dengan sesi bedah buku dan diskusi malam.'
      ]
    },
    {
      id: 'prj-02',
      code: 'PRJ-2025-04',
      year: '2025',
      title: 'Lokakarya Penjilidan & Penerbitan Zine 48 Jam',
      category: 'Workshop',
      location: 'Studio Kolektif, Bandung',
      collaborators: 'Circle P × Komunitas Cetak Mandiri',
      linkedPubId: 'pub-02',
      artVariant: 'workshop',
      summary: 'Workshop intensif bagi ilustrator, penulis, dan mahasiswa desain untuk melahirkan satu edisi zine utuh dari konsep hingga jilid akhir.',
      narrative: [
        'Selama dua hari penuh, 20 peserta diajak merancang tata letak tanpa bergantung pada standar percetakan komersial, menguji lipatan kertas, dan mencetak bersama menggunakan perangkat risograph serta fotokopi.'
      ]
    },
    {
      id: 'prj-03',
      code: 'PRJ-2025-02',
      year: '2025',
      title: 'Program Residensi Silang: Kertas, Bunyi & Kota',
      category: 'Residency & Cultural Projects',
      location: 'Solo — Malang',
      collaborators: '3 Seniman Visual, 2 Musisi Eksperimental',
      linkedPubId: null,
      artVariant: 'residency',
      summary: 'Residensi singkat berdurasi tiga minggu yang mempertemukan perupa grafis dan perancang bunyi dalam satu ruang produksi bersama.',
      narrative: [
        'Hasil residensi diterjemahkan menjadi partitur visual cetak layar serta pertunjukan pembacaan arsip kota yang direkam menjadi dokumentasi terbuka.'
      ]
    },
    {
      id: 'prj-04',
      code: 'PRJ-2024-06',
      year: '2024',
      title: 'Identitas Visual & Sistem Katalog Pasar Seni Independen',
      category: 'Visual & Design Projects',
      location: 'Surabaya',
      collaborators: 'Circle P Design Lab × Kolektif Pasar Seni',
      linkedPubId: null,
      artVariant: 'visual',
      summary: 'Perancangan sistem grafis, penanda ruang pamer, serta katalog cetak-lipat untuk festival seni dan penerbitan independen.',
      narrative: [
        'Menggunakan sistem grid modular dua warna agar seluruh materi promosi hingga papan penanda lokasi tetap ekonomis dicetak secara lokal tanpa kehilangan karakter editorial.'
      ]
    },
    {
      id: 'prj-05',
      code: 'PRJ-2024-03',
      year: '2024',
      title: 'Malam Pertemuan Komunitas & Pertukaran Zine Lintas Kota',
      category: 'Creative Events',
      location: 'Ruang Alternatif, Jakarta Selatan',
      collaborators: 'Penahitam Chapter & Mitra Ruang Kreatif',
      linkedPubId: 'pub-04',
      artVariant: 'event',
      summary: 'Pertemuan terbuka tanpa kurasi ketat: siapa pun boleh membawa karya cetak, bertukar zine, dan memulai percakapan kolaborasi.',
      narrative: [
        'Format acara kembali ke akar awal tahun 2012—santai, intim, dan mengutamakan pertemuan langsung antar-pembuat karya di luar sekat institusi formal.'
      ]
    }
  ];

  const JOURNAL_ESSAYS = [
    {
      id: 'jrn-01',
      tag: 'Identitas & Sejarah',
      date: 'November 2026',
      readTime: '4 Menit Baca',
      title: 'Dari Penahitam 2012 ke Circle P: Memperluas Ruang Tanpa Menghapus Akar',
      excerpt: 'Bagaimana praktik menggambar, zine culture, dan pertemuan kecil berkembang menjadi platform kreatif lintas disiplin.',
      paragraphs: [
        'Ketika Penahitam mulai bergerak sekitar tahun 2012, tidak ada rencana besar selain membuat sesuatu dan membagikannya ke lingkaran terdekat. Dari ruang-ruang kecil, kertas fotokopi, musik, dan pertemanan itulah tumbuh kebiasaan memproduksi karya secara mandiri tanpa menunggu lampu hijau institusi besar.',
        'Lebih dari sepuluh tahun kemudian, jejaring dan eksperimen yang lahir melampaui format artzine semata. Ada proyek pameran, residensi, desain, hingga pengembangan produk kreatif yang membutuhkan rumah bersama yang lebih terbuka.',
        'Circle P hadir bukan untuk menggantikan atau meninggalkan Penahitam, melainkan memperluas mejanya—tempat Penahitam terus hidup sebagai denyut penerbitan dan komunitas, sementara praktik-praktik baru menemukan ruang untuk tumbuh berdampingan.'
      ]
    },
    {
      id: 'jrn-02',
      tag: 'Arsip & Media',
      date: 'Oktober 2026',
      readTime: '3 Menit Baca',
      title: 'Mengapa Kami Membangun Rumah Digital di Luar Media Sosial',
      excerpt: 'Catatan tentang keterbatasan linimasa, pentingnya arsip yang dapat ditelusuri, dan kedaulatan informasi.',
      paragraphs: [
        'Media sosial sangat membantu memperluas jangkauan, tetapi tidak dirancang sebagai perpustakaan. Karya yang diunggah dua tahun lalu hampir mustahil ditelusuri kembali secara kontekstual oleh pembaca atau calon kolaborator baru.',
        'Website resmi Circle P dibangun sebagai pusat dokumentasi permanen: media sosial berfungsi sebagai pintu percakapan cepat, sementara arsip lengkap publikasi, catatan proyek, dan toko independen menetap di ruang yang kami kelola sendiri.'
      ]
    },
    {
      id: 'jrn-03',
      tag: 'Proses Cetak',
      date: 'September 2026',
      readTime: '5 Menit Baca',
      title: 'Di Balik Layar Antologi #01: Memilih Kertas, Tinta, dan Ritme Halaman',
      excerpt: 'Membaca ulang keputusan material dalam memproduksi terbitan cetak independen di era serba cepat.',
      paragraphs: [
        'Dalam pengerjaan Antologi Garis & Ruang #01, keputusan paling penting justru bukan di layar komputer, melainkan saat memegang sampel kertas uncoated dan menguji seberapa jauh tinta risograph meresap tanpa mengaburkan detail arsir tipis.',
        'Nilai fisik tersebut yang coba kami terjemahkan pula ke ruang digital Circle P—berani secara tipografi, memberi ruang napas bagi karya, dan jujur dalam penyajian informasi.'
      ]
    }
  ];

  const OPEN_CALLS = [
    {
      code: 'OC-2026-01',
      status: 'Dibuka s.d. 30 Jan 2027',
      title: 'Open Call Kontributor: Artzine & Zine Eksperimental #15',
      desc: 'Mengundang ilustrator, desainer grafis, fotografer, dan penulis independen mengirimkan karya visual atau esai pendek bertema "Ruang Tumbuh".'
    },
    {
      code: 'OC-2026-02',
      status: 'Berjalan Sepanjang Tahun',
      title: 'Usulan Workshop, Pemutaran & Pertukaran Komunitas',
      desc: 'Terbuka bagi ruang kreatif, kolektif kampus, maupun penggiat seni di berbagai kota untuk merancang sesi berbagi atau peluncuran zine bersama.'
    }
  ];

  /* ==========================================================================
     2. STATE & HELPERS
     ========================================================================== */

  const state = {
    route: 'home',
    detailId: null,
    searchQuery: '',
    currency: 'IDR',
    shopCategory: 'All',
    pubImprint: 'All',
    pubFormat: 'All',
    projectCategory: 'All',
    projectViewMode: 'grid',
    checkoutMode: 'whatsapp',
    selectedVariants: {},
    gallerySlide: 0,
    openAccordions: { spec: true, ship: false, colophon: false },
    lastAddedItem: null,
    pendingRemoveIndex: null,
    cart: [
      {
        productId: 'cp-shop-01',
        variant: 'Edisi Reguler',
        qty: 1
      }
    ],
    communitySubmitted: false,
    contactTopic: 'Partnership & Collaboration',
    contactSubmitted: false
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatPrice(idrAmount) {
    const cur = CURRENCIES[state.currency] || CURRENCIES.IDR;
    const val = Number(idrAmount) * cur.rate;
    if (state.currency === 'IDR') {
      return cur.symbol + Math.round(val).toLocaleString('id-ID');
    }
    return cur.symbol + val.toLocaleString('en-US', {
      minimumFractionDigits: cur.decimals,
      maximumFractionDigits: cur.decimals
    });
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      el.hidden = true;
    }, 3000);
  }

  const MEDIA_GALLERY = {
    anthology: ['anthology.jpg', 'spread-open.jpg', 'colophon-detail.jpg'],
    zine: ['zine.jpg', 'spread-open.jpg', 'colophon-detail.jpg'],
    print: ['print.jpg', 'visual.jpg', 'colophon-detail.jpg'],
    apparel: ['apparel.jpg', 'object.jpg', 'colophon-detail.jpg'],
    object: ['object.jpg', 'zine.jpg', 'colophon-detail.jpg'],
    boxset: ['boxset.jpg', 'colophon-detail.jpg', 'spread-open.jpg'],
    archive18: ['archive18.jpg', 'archive14.jpg', 'colophon-detail.jpg'],
    editorial: ['editorial.jpg', 'spread-open.jpg', 'colophon-detail.jpg'],
    archive14: ['archive14.jpg', 'archive18.jpg', 'spread-open.jpg'],
    exhibition: ['exhibition.jpg', 'event.jpg', 'visual.jpg'],
    workshop: ['workshop.jpg', 'spread-open.jpg', 'editorial.jpg'],
    residency: ['residency.jpg', 'editorial.jpg', 'workshop.jpg'],
    visual: ['visual.jpg', 'print.jpg', 'spread-open.jpg'],
    event: ['event.jpg', 'exhibition.jpg', 'zine.jpg']
  };

  function artworkSVG(variant, title, code, year, slide = 0) {
    const safeTitle = escapeHtml(title || 'Circle P');
    const gallery = MEDIA_GALLERY[variant];
    if (gallery && gallery.length > 0) {
      const file = gallery[slide % gallery.length];
      const suffix = slide === 1 ? ' — Inside / Detail' : slide === 2 ? ' — Colophon / Tekstur' : '';
      return `<img src="assets/generated/${file}" alt="${safeTitle}${suffix}" loading="eager" />`;
    }
    return `
      <svg viewBox="0 0 300 400" role="img" aria-label="${safeTitle}">
        <rect width="300" height="400" fill="#1E1B18"/>
        <text x="24" y="200" font-family="sans-serif" font-size="18" fill="#FFF3D6">${safeTitle}</text>
      </svg>
    `;
  }

  /* ==========================================================================
     3. ROUTING & NAVIGATION
     ========================================================================== */

  function navigate(route, detailId = null) {
    state.route = route;
    state.detailId = detailId;
    state.gallerySlide = 0;
    const hash = detailId ? `#${route}/${detailId}` : `#${route}`;
    if (window.location.hash !== hash) {
      history.pushState(null, '', hash);
    }
    closeMobileNav();
    closeSearchOverlay();
    closeCurrencyMenu();
    renderApp();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function syncFromHash() {
    const raw = (window.location.hash || '#home').replace(/^#/, '');
    const parts = raw.split('/').filter(Boolean);
    const validRoutes = ['home', 'shop', 'publishing', 'projects', 'community', 'about', 'contact', 'cart', 'search'];
    if (parts.length === 0 || !validRoutes.includes(parts[0])) {
      state.route = 'home';
      state.detailId = null;
    } else if (parts[0] === 'search') {
      state.route = 'search';
      state.searchQuery = decodeURIComponent(parts.slice(1).join('/') || '');
      state.detailId = null;
    } else {
      state.route = parts[0];
      state.detailId = parts[1] || null;
    }
  }

  function updateNavHighlight() {
    document.querySelectorAll('[data-nav]').forEach((el) => {
      const target = el.getAttribute('data-nav');
      el.classList.toggle('is-active', target === state.route);
    });
  }

  /* ==========================================================================
     4. SMOOTH GALLERY SLIDER & MAX-HEIGHT ACCORDIONS
     ========================================================================== */

  function setGallerySlide(idx) {
    state.gallerySlide = idx;
    const track = document.getElementById('gallery-track');
    if (track) {
      track.style.transform = `translate3d(-${idx * 100}%, 0, 0)`;
    }
    document.querySelectorAll('[data-pick-slide]').forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.getAttribute('data-pick-slide')) === idx);
    });
  }

  function syncAccordionsDOM() {
    document.querySelectorAll('.accordion-item').forEach((item) => {
      const trigger = item.querySelector('.accordion-trigger');
      const content = item.querySelector('.accordion-content');
      const icon = item.querySelector('.accordion-trigger__icon');
      if (!trigger || !content) return;
      const key = trigger.getAttribute('data-toggle-acc');
      const isOpen = !!state.openAccordions[key];
      trigger.setAttribute('aria-expanded', String(isOpen));
      if (icon) icon.textContent = isOpen ? '−' : '+';
      content.classList.toggle('is-open', isOpen);
      content.style.maxHeight = isOpen ? `${content.scrollHeight}px` : '0px';
    });
  }

  /* ==========================================================================
     5. PAGE RENDERERS
     ========================================================================== */

  function renderShopTile(item) {
    return `
      <article class="tile-card" data-go="shop" data-id="${item.id}">
        <div class="tile-card__media tile-card__media--34">
          <div class="tile-layer tile-layer--primary">
            ${artworkSVG(item.artVariant, item.title, item.code, item.year, 0)}
          </div>
          <div class="tile-layer tile-layer--hover" aria-hidden="true">
            ${artworkSVG(item.artVariant, item.title, item.code, item.year, 1)}
          </div>
          ${item.stock <= 5 ? `<span class="stamp stamp--accent tile-card__badge">${item.stockLabel}</span>` : ''}
        </div>
        <div class="tile-meta-line">
          <h3 class="tile-meta-line__title">${item.title}</h3>
          <span class="tile-meta-line__right">${formatPrice(item.price)}</span>
        </div>
        <p class="tile-sub">${item.category}</p>
      </article>
    `;
  }

  function renderPubTile(pub) {
    return `
      <article class="tile-card" data-go="publishing" data-id="${pub.id}">
        <div class="tile-card__media tile-card__media--34">
          <div class="tile-layer tile-layer--primary">
            ${artworkSVG(pub.artVariant, pub.title, pub.code, pub.year, 0)}
          </div>
          <div class="tile-layer tile-layer--hover" aria-hidden="true">
            ${artworkSVG(pub.artVariant, pub.title, pub.code, pub.year, 1)}
          </div>
          <span class="stamp ${pub.status === 'available' ? 'stamp--accent' : 'stamp--cobalt'} tile-card__badge">
            ${pub.status === 'available' ? 'In Print' : 'Out of Print'}
          </span>
        </div>
        <div class="tile-meta-line">
          <h3 class="tile-meta-line__title">${pub.title}</h3>
          <span class="tile-meta-line__right">${pub.year}</span>
        </div>
        <p class="tile-sub">${pub.imprint} · ${pub.format}</p>
      </article>
    `;
  }

  function renderCornerMoverMarkup() {
    return `
      <div class="hero-corner-mover" id="hero-corner-mover" aria-hidden="true">
        <div style="position:relative;display:flex;flex-direction:column;align-items:center;">
          <!-- Official Circle P Logo Medallion riding the flame skateboard/brayer -->
          <div style="width:52%;aspect-ratio:1/1;border-radius:999px;background:#141210;border:2.5px solid #D6241C;padding:8%;box-shadow:0 0 24px rgba(214,36,28,0.65);margin-bottom:-10px;z-index:2;transform:rotate(-5deg);">
            <img src="assets/circle-p-logo-cream.png" alt="" style="width:100%;height:100%;object-fit:contain;display:block;" />
          </div>
          <!-- Rolling Print-Deck & Fiery Red Flame Trail -->
          <svg viewBox="0 0 260 110" style="width:100%;height:auto;overflow:visible;">
            <defs>
              <filter id="corner-flame-rough" x="-10%" y="-15%" width="130%" height="130%">
                <feTurbulence type="fractalNoise" baseFrequency="0.04 0.08" numOctaves="2" seed="12" result="n"/>
                <feDisplacementMap in="SourceGraphic" in2="n" scale="4.5" xChannelSelector="R" yChannelSelector="G"/>
              </filter>
            </defs>
            <!-- Trailing Dry-Brush Red Flames streaming backward to the right -->
            <g filter="url(#corner-flame-rough)">
              <path d="M135,54 C178,46 218,32 252,14 C232,38 214,50 246,56 C210,64 188,72 224,84 C185,82 155,78 128,74 Z" fill="#D6241C" opacity="0.92"/>
              <path d="M142,58 C176,52 204,42 228,30 C212,48 202,55 224,60 C196,65 182,70 202,77 C174,74 152,70 135,68 Z" fill="#FF4B26" opacity="0.9"/>
            </g>
            <!-- Skateboard / Brayer Deck -->
            <path d="M22,50 Q38,66 64,66 L168,66 Q192,66 206,50 L202,42 Q188,56 168,56 L64,56 Q42,56 28,42 Z" fill="#FFF3D6" stroke="#141210" stroke-width="2"/>
            <!-- Trucks -->
            <rect x="64" y="66" width="14" height="10" fill="#B8AFA0"/>
            <rect x="154" y="66" width="14" height="10" fill="#B8AFA0"/>
            <!-- Spinning Fiery Red Wheels -->
            <g id="corner-wheel-l" style="transform-origin:71px 84px;">
              <circle cx="71" cy="84" r="14" fill="#D6241C" stroke="#FFF3D6" stroke-width="2"/>
              <line x1="71" y1="73" x2="71" y2="95" stroke="#141210" stroke-width="2.5"/>
              <line x1="60" y1="84" x2="82" y2="84" stroke="#141210" stroke-width="2.5"/>
              <circle cx="71" cy="84" r="4" fill="#FFF3D6"/>
            </g>
            <g id="corner-wheel-r" style="transform-origin:161px 84px;">
              <circle cx="161" cy="84" r="14" fill="#D6241C" stroke="#FFF3D6" stroke-width="2"/>
              <line x1="161" y1="73" x2="161" y2="95" stroke="#141210" stroke-width="2.5"/>
              <line x1="150" y1="84" x2="172" y2="84" stroke="#141210" stroke-width="2.5"/>
              <circle cx="161" cy="84" r="4" fill="#FFF3D6"/>
            </g>
          </svg>
        </div>
      </div>
    `;
  }

  const VELTO_SLICE_COUNT = 11;

  const VELTO_CARDS = [
    { route: 'shop', id: 'cp-shop-01', title: 'Antologi Garis & Ruang #01', file: 'anthology.jpg' },
    { route: 'publishing', id: 'pub-02', title: 'Catatan Lapangan: Zine Culture', file: 'zine.jpg' },
    { route: 'shop', id: 'cp-shop-03', title: 'Nocturne Press Riso Print', file: 'print.jpg' },
    { route: 'shop', id: 'cp-shop-04', title: 'Heavyweight Tee: Print Guild', file: 'apparel.jpg' },
    { route: 'shop', id: 'cp-shop-05', title: 'Kanvas Book Tote & Sleeve', file: 'object.jpg' },
    { route: 'shop', id: 'cp-shop-06', title: 'Kotak Arsip Kolaborasi', file: 'boxset.jpg' },
    { route: 'publishing', id: 'pub-04', title: 'Penahitam Artzine Vol. VII', file: 'archive18.jpg' },
    { route: 'publishing', id: 'pub-05', title: 'Jurnal Praktik #03', file: 'editorial.jpg' },
    { route: 'publishing', id: 'pub-06', title: 'Penahitam Artzine Vol. II', file: 'archive14.jpg' },
    { route: 'projects', id: 'prj-01', title: 'Pameran Zine: Garis & Ruang', file: 'exhibition.jpg' },
    { route: 'projects', id: 'prj-02', title: 'Workshop Penjilidan 48 Jam', file: 'workshop.jpg' },
    { route: 'projects', id: 'prj-05', title: 'Pertukaran Zine Lintas Kota', file: 'event.jpg' }
  ];

  const velto = {
    rafId: null,
    lastTs: 0,
    autoAngle: 0,
    dragAngle: 0,
    dragVelocity: 0,
    isDragging: false,
    dragStartX: 0,
    dragMovedPx: 0,
    targetMouseX: 0,
    targetMouseY: 0,
    mouseX: 0,
    mouseY: 0,
    slices: []
  };

  function getVeltoMetrics() {
    const w = window.innerWidth;
    if (w < 640) return { cardW: 148, cardH: 198, radius: 330, flatGap: 14 };
    if (w < 960) return { cardW: 186, cardH: 248, radius: 410, flatGap: 18 };
    return { cardW: 218, cardH: 290, radius: 480, flatGap: 24 };
  }

  function renderHome() {
    const shopPreview = SHOP_ITEMS.slice(0, 4);
    const featuredProjects = PROJECTS.slice(0, 4);
    const marqueeCopy = 'CIRCLE P · INDEPENDENT PUBLISHING & CREATIVE PLATFORM · EST. PENAHITAM 2012 · ZINES, ARTBOOKS & PROJECTS · OPEN FOR COLLABORATION · ';

    return `
      <!-- VELTO-INSPIRED 3D CYLINDRICAL DISPLAY HERO (Unrolls on Scroll) -->
      <section class="velto-hero" id="velto-hero">
        <div class="velto-sticky" id="velto-sticky">
          <!-- Staggered Blur-Revealed Upper Content + 3D Extruded Headline -->
          <div class="velto-reveal-layer">
            <h1 class="velto-headline" id="velto-headline">CIRCLE P</h1>
            <p class="velto-subtitle" id="velto-subtitle">
              Platform penerbitan independen, seni visual, produk kreatif, dan kolaborasi lintas disiplin — tumbuh dari perjalanan Penahitam sejak 2012.
            </p>
            <div class="velto-ctas" id="velto-ctas">
              <button type="button" class="btn-velto-sweep" data-go="shop">
                <span class="btn-velto-sweep__bg" aria-hidden="true"></span>
                <span class="btn-velto-sweep__label">
                  <span class="btn-velto-sweep__track">
                    <span>Jelajahi Shop &amp; Terbitan</span>
                    <span>Jelajahi Shop &amp; Terbitan</span>
                  </span>
                </span>
                <span class="btn-velto-sweep__circle" aria-hidden="true">→</span>
              </button>

              <button type="button" class="btn-velto-underline" data-go="publishing">
                <span>Arsip Publishing</span>
                <span class="btn-velto-underline__arrow" aria-hidden="true">↓</span>
              </button>
            </div>
          </div>

          <!-- 3D Curved Card Carousel (12 Cards x 11 Slices) -->
          <div class="velto-carousel-stage" id="velto-carousel-stage" aria-label="Etalase 3D Circle P — geser untuk memutar">
            <div class="velto-ring" id="velto-ring"></div>
          </div>

          <!-- Initial Hero Bottom Info Bar (Fades out as you scroll) -->
          <div class="velto-bottom-bar" id="velto-bottom-bar">
            <div class="velto-bottom-links">
              <a href="#publishing" class="btn-velto-underline" data-nav="publishing">Archive</a>
              <a href="#projects" class="btn-velto-underline" data-nav="projects">Projects</a>
              <a href="#contact" class="btn-velto-underline" data-nav="contact">Contact</a>
            </div>
            <p class="velto-bottom-bio">
              CIRCLE P ADALAH RUANG DIGITAL INDEPENDEN UNTUK ZINE, ARTBOOK, PAMERAN, DAN PERTUKARAN KREATIF.
            </p>
            <button type="button" class="btn-velto-underline velto-scroll-cue" id="velto-scroll-now">
              <span>Scroll Now</span>
              <span class="btn-velto-underline__arrow" aria-hidden="true">↓</span>
            </button>
          </div>
        </div>
      </section>

      <!-- Dual Marquee Framing Banner + Corner Rolling Emblem -->
      <section class="marquee-banner" id="marquee-section" aria-label="Pernyataan & Ticker Circle P">
        <div class="hero-corner-stage" id="hero-corner-stage" style="margin-top:0;padding-top:1rem;background:var(--bg);">
          ${renderCornerMoverMarkup()}
        </div>

        <div class="marquee-strip">
          <div class="marquee-track">
            <span class="marquee-chunk">${marqueeCopy}</span>
            <span class="marquee-chunk" aria-hidden="true">${marqueeCopy}</span>
          </div>
        </div>

        <div class="marquee-center-statement">
          <p class="marquee-quote">
            MENGEMBANGKAN <span class="tilted-badge tilted-badge--red">PENAHITAM 2012</span> MENJADI EKOSISTEM
            <span class="tilted-badge tilted-badge--cream">CIRCLE P</span> YANG TUMBUH BERSAMA KARYA.
          </p>
        </div>

        <div class="marquee-strip marquee-strip--bottom">
          <div class="marquee-track">
            <span class="marquee-chunk">${marqueeCopy}</span>
            <span class="marquee-chunk" aria-hidden="true">${marqueeCopy}</span>
          </div>
        </div>
      </section>

      <section class="section section--bordered" style="padding-block:2rem;">
        <div class="container">
          <div class="pillar-strip" style="margin-top:0;" aria-label="Lima Area Aktivitas Circle P">
            <a href="#publishing" class="pillar-cell" data-nav="publishing">
              <span class="mono-label">A · Publishing</span>
              <strong class="pillar-cell__title">Zines &amp; Artbooks</strong>
              <p class="pillar-cell__desc">Penerbitan independen Circle P &amp; Penahitam.</p>
            </a>
            <a href="#projects" class="pillar-cell" data-nav="projects">
              <span class="mono-label">B · Creative Works</span>
              <strong class="pillar-cell__title">Projects &amp; Events</strong>
              <p class="pillar-cell__desc">Pameran, workshop, residensi, &amp; dokumentasi.</p>
            </a>
            <a href="#shop" class="pillar-cell" data-nav="shop">
              <span class="mono-label">C · Store</span>
              <strong class="pillar-cell__title">Shop &amp; Editions</strong>
              <p class="pillar-cell__desc">Publikasi, art print, dan edisi terbatas.</p>
            </a>
            <a href="#community" class="pillar-cell" data-nav="community">
              <span class="mono-label">D · Exchange</span>
              <strong class="pillar-cell__title">Community</strong>
              <p class="pillar-cell__desc">Open call, ruang temu, &amp; pertukaran karya.</p>
            </a>
            <a href="#contact" class="pillar-cell" data-nav="contact">
              <span class="mono-label">E · Connect</span>
              <strong class="pillar-cell__title">Collaboration</strong>
              <p class="pillar-cell__desc">Kemitraan &amp; proyek lintas disiplin.</p>
            </a>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <span class="mono-label">01 · Rilisan &amp; Produk Terpilih (Arahkan kursor untuk lihat spread)</span>
              <h2 class="section-header__title">Selamat Datang di Shop &amp; Terbitan!</h2>
            </div>
            <button type="button" class="section-header__link" data-go="shop">Semua Produk →</button>
          </div>

          <div class="cards-grid-4">
            ${shopPreview.map((item) => renderShopTile(item)).join('')}
          </div>
        </div>
      </section>

      <section class="section section--surface">
        <div class="container">
          <div class="section-header">
            <div>
              <span class="mono-label">02 · Arsip Proyek &amp; Inisiatif</span>
              <h2 class="section-header__title">Featured Projects</h2>
            </div>
            <button type="button" class="section-header__link" data-go="projects">Seluruh Proyek →</button>
          </div>

          <div class="index-list">
            ${featuredProjects.map((prj) => `
              <div class="index-row" role="button" tabindex="0" data-go="projects" data-id="${prj.id}">
                <span class="mono-label">${prj.year}</span>
                <strong class="index-row__title">${prj.title}</strong>
                <span class="mono-label index-row__hide-sm">${prj.category}</span>
                <span class="mono-label index-row__hide-sm">${prj.location}</span>
                <span class="index-row__arrow">Detail →</span>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <span class="mono-label">03 · Jurnal &amp; Catatan Proses</span>
              <h2 class="section-header__title">Editorial Notes</h2>
            </div>
            <button type="button" class="section-header__link" data-go="about">Kisah Penahitam → Circle P</button>
          </div>

          <div class="cards-grid-3">
            ${JOURNAL_ESSAYS.map((essay) => `
              <article class="editorial-panel">
                <div style="display:flex;justify-content:space-between;gap:0.5rem;align-items:center;">
                  <span class="stamp stamp--cobalt">${essay.tag}</span>
                  <span class="mono-label">${essay.readTime}</span>
                </div>
                <h3 class="editorial-panel__title">${essay.title}</h3>
                <p class="editorial-panel__excerpt">${essay.excerpt}</p>
                <div class="editorial-panel__foot">
                  <span class="mono-label">${essay.date}</span>
                  <button type="button" class="section-header__link" data-open-journal="${essay.id}">Baca →</button>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </section>

      <section class="section section--bordered">
        <div class="container">
          <div class="page-hero__grid" style="align-items:center;">
            <div>
              <span class="mono-label">04 · Komunitas &amp; Kolaborasi</span>
              <h2 class="section-header__title" style="margin-top:0.5rem;">
                Mari Membangun Ruang Bersama.
              </h2>
              <p style="color:var(--cream-muted);max-width:56ch;margin-top:0.9rem;">
                Terbuka untuk kontributor zine, lokakarya, pameran bersama, hingga kemitraan jangka panjang yang berbagi semangat independen.
              </p>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:0.75rem;">
              <button type="button" class="btn btn--cream" data-go="community">Lihat Open Call</button>
              <button type="button" class="btn btn--accent" data-go="contact">Ajukan Kolaborasi →</button>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderShop() {
    if (state.detailId) {
      const item = SHOP_ITEMS.find((x) => x.id === state.detailId);
      if (item) return renderShopDetail(item);
    }

    const filtered = state.shopCategory === 'All'
      ? SHOP_ITEMS
      : SHOP_ITEMS.filter((x) => x.category === state.shopCategory);

    return `
      <section class="page-hero">
        <div class="container">
          <div class="page-hero__grid">
            <div>
              <span class="mono-label">02 · Independent Store</span>
              <h1 class="page-hero__title">Shop &amp; Editions</h1>
            </div>
            <p class="page-hero__desc">
              Kanal distribusi mandiri untuk publikasi cetak, art print, merchandise, dan edisi kolaborasi terbatas Circle P &amp; Penahitam.
            </p>
          </div>
        </div>
      </section>

      <div class="filter-bar">
        <div class="container filter-bar__inner">
          <div class="filter-pills" role="group" aria-label="Filter kategori produk">
            ${SHOP_CATEGORIES.map((cat) => `
              <button type="button" class="filter-pill ${state.shopCategory === cat ? 'is-active' : ''}" data-shop-filter="${escapeHtml(cat)}">${escapeHtml(cat)}</button>
            `).join('')}
          </div>
          <span class="mono-label">${filtered.length} Item</span>
        </div>
      </div>

      <section class="section">
        <div class="container">
          <div class="cards-grid-4">
            ${filtered.map((item) => renderShopTile(item)).join('')}
          </div>
        </div>
      </section>
    `;
  }

  function renderAccordion(key, title, contentHtml) {
    return `
      <div class="accordion-item">
        <button type="button" class="accordion-trigger" data-toggle-acc="${key}" aria-expanded="false">
          <span>${title}</span>
          <span class="accordion-trigger__icon">+</span>
        </button>
        <div class="accordion-content">
          <div class="accordion-inner">${contentHtml}</div>
        </div>
      </div>
    `;
  }

  function renderGalleryShell(artVariant, title, code, year) {
    return `
      <div class="gallery-shell">
        <!-- Desktop Left Vertical Thumbnails -->
        <div class="thumb-strip" role="group" aria-label="Pilih tampilan galeri">
          ${[0, 1, 2].map((idx) => `
            <button type="button" class="thumb-btn ${state.gallerySlide === idx ? 'is-active' : ''}" data-pick-slide="${idx}" aria-label="Tampilan ${idx + 1}">
              ${artworkSVG(artVariant, title, code, year, idx)}
            </button>
          `).join('')}
        </div>

        <div>
          <div class="gallery-viewport gallery-viewport--34">
            <div class="gallery-track" id="gallery-track" style="transform:translate3d(-${state.gallerySlide * 100}%, 0, 0);">
              ${[0, 1, 2].map((idx) => `
                <div class="gallery-slide">
                  ${artworkSVG(artVariant, title, code, year, idx)}
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Mobile Dots (< 640px) -->
          <div class="gallery-dots" role="group" aria-label="Navigasi galeri">
            ${[0, 1, 2].map((idx) => `
              <button type="button" class="gallery-dot ${state.gallerySlide === idx ? 'is-active' : ''}" data-pick-slide="${idx}" aria-label="Slide ${idx + 1}"></button>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function renderShopDetail(item) {
    const activeVariant = state.selectedVariants[item.id] || item.variants[0];
    const linkedPub = item.linkedPubId ? PUBLICATIONS.find((p) => p.id === item.linkedPubId) : null;

    return `
      <div class="breadcrumb">
        <div class="container breadcrumb-inner">
          <button type="button" data-go="shop">Shop</button>
          <span class="mono-label">/</span>
          <span class="mono-label">${item.category}</span>
          <span class="mono-label">/</span>
          <span class="mono-label" style="color:var(--cream);">${item.code}</span>
        </div>
      </div>

      <section class="section">
        <div class="container">
          <div class="detail-layout">
            ${renderGalleryShell(item.artVariant, item.title, item.code, item.year)}

            <div>
              <div style="display:flex;gap:0.5rem;flex-wrap:wrap;align-items:center;">
                <span class="stamp stamp--cobalt">${item.imprint}</span>
                <span class="stamp ${item.stock <= 5 ? 'stamp--accent' : 'stamp--muted'}">${item.stockLabel}</span>
              </div>
              <h1 class="detail-title">${item.title}</h1>
              <p class="detail-price">${formatPrice(item.price)}</p>

              <div style="margin-top:1.1rem;display:grid;gap:0.75rem;color:var(--cream-muted);">
                <p style="margin:0;color:var(--cream);">${item.excerpt}</p>
                ${item.details.map((d) => `<p style="margin:0;">${d}</p>`).join('')}
              </div>

              <div class="variant-group">
                <span class="mono-label">Pilih Variasi / Edisi</span>
                <div class="variant-pills">
                  ${item.variants.map((v) => `
                    <button type="button" class="variant-pill ${activeVariant === v ? 'is-active' : ''}" data-pick-variant="${item.id}" data-variant="${escapeHtml(v)}">${escapeHtml(v)}</button>
                  `).join('')}
                </div>
              </div>

              <div style="margin-top:1.65rem;">
                <button type="button" class="btn btn--cream btn--cta-large btn--full" data-add-detail="${item.id}">
                  ADD TO BAG
                </button>
              </div>

              <div class="accordion-group">
                ${renderAccordion('spec', 'Spesifikasi Material &amp; Cetak', `<p style="margin:0;">${item.material}</p><p style="margin:0.5rem 0 0;">Tahun rilis: ${item.year} · Kode: ${item.code}</p>`)}
                ${renderAccordion('ship', 'Pengiriman &amp; Jaminan Kualitas', `<p style="margin:0;">${item.shipping}</p><p style="margin:0.5rem 0 0;">Mendukung Transfer Bank, QRIS, maupun konfirmasi langsung via WhatsApp Admin (Phase 1).</p>`)}
              </div>

              ${linkedPub ? `
                <div class="cross-link-box">
                  <span class="mono-label">Terhubung dengan Publishing Archive</span>
                  <strong>Baca catatan kuratorial, daftar kontributor, dan colophon edisi ini.</strong>
                  <div>
                    <button type="button" class="btn btn--outline btn--sm" data-go="publishing" data-id="${linkedPub.id}">
                      Buka Arsip Publikasi (${linkedPub.code}) →
                    </button>
                  </div>
                </div>
              ` : ''}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderPublishing() {
    if (state.detailId) {
      const pub = PUBLICATIONS.find((p) => p.id === state.detailId);
      if (pub) return renderPublishingDetail(pub);
    }

    const filtered = PUBLICATIONS.filter((p) => {
      const matchImp = state.pubImprint === 'All' || p.imprint === state.pubImprint;
      const matchFmt = state.pubFormat === 'All' || p.format === state.pubFormat;
      return matchImp && matchFmt;
    });

    return `
      <section class="page-hero">
        <div class="container">
          <div class="page-hero__grid">
            <div>
              <span class="mono-label">03 · Publishing &amp; Archive</span>
              <h1 class="page-hero__title">Circle P &amp; Penahitam Archive</h1>
            </div>
            <p class="page-hero__desc">
              Arsip terbuka seluruh artzine, zine, buku seni, dan edisi editorial sejak 2012. Terhubung langsung ke Shop untuk rilisan yang masih dicetak.
            </p>
          </div>
        </div>
      </section>

      <div class="filter-bar">
        <div class="container filter-bar__inner">
          <div style="display:flex;flex-direction:column;gap:0.6rem;">
            <div class="filter-pills">
              ${PUB_IMPRINTS.map((imp) => `
                <button type="button" class="filter-pill ${state.pubImprint === imp ? 'is-active' : ''}" data-pub-imprint="${escapeHtml(imp)}">${escapeHtml(imp)}</button>
              `).join('')}
            </div>
            <div class="filter-pills">
              ${PUB_FORMATS.map((fmt) => `
                <button type="button" class="filter-pill ${state.pubFormat === fmt ? 'is-active' : ''}" data-pub-format="${escapeHtml(fmt)}">${escapeHtml(fmt)}</button>
              `).join('')}
            </div>
          </div>
          <span class="mono-label">${filtered.length} Entri Arsip</span>
        </div>
      </div>

      <section class="section">
        <div class="container">
          <div class="cards-grid-3">
            ${filtered.map((pub) => renderPubTile(pub)).join('')}
          </div>
        </div>
      </section>
    `;
  }

  function renderPublishingDetail(pub) {
    const linkedProduct = pub.linkedProductId ? SHOP_ITEMS.find((s) => s.id === pub.linkedProductId) : null;

    return `
      <div class="breadcrumb">
        <div class="container breadcrumb-inner">
          <button type="button" data-go="publishing">Publishing</button>
          <span class="mono-label">/</span>
          <span class="mono-label">${pub.imprint}</span>
          <span class="mono-label">/</span>
          <span class="mono-label" style="color:var(--cream);">${pub.code}</span>
        </div>
      </div>

      <section class="section">
        <div class="container">
          <div class="detail-layout">
            ${renderGalleryShell(pub.artVariant, pub.title, pub.code, pub.year)}

            <div>
              <div style="display:flex;gap:0.55rem;flex-wrap:wrap;align-items:center;">
                <span class="stamp stamp--cobalt">${pub.imprint}</span>
                <span class="stamp ${pub.status === 'available' ? 'stamp--accent' : 'stamp--muted'}">
                  ${pub.status === 'available' ? 'Tersedia di Shop' : 'Arsip · Out of Print'}
                </span>
              </div>
              <h1 class="detail-title">${pub.title}</h1>
              <p style="margin-top:1rem;font-size:1.05rem;color:var(--cream);">${pub.summary}</p>

              <div style="margin-top:1rem;display:grid;gap:0.85rem;color:var(--cream-muted);">
                ${pub.body.map((p) => `<p style="margin:0;">${p}</p>`).join('')}
              </div>

              ${linkedProduct ? `
                <div style="margin-top:1.65rem;display:grid;gap:0.65rem;">
                  <button type="button" class="btn btn--cream btn--cta-large btn--full" data-add-detail="${linkedProduct.id}">
                    ADD TO BAG — ${formatPrice(linkedProduct.price)}
                  </button>
                  <button type="button" class="btn btn--outline btn--full" data-go="shop" data-id="${linkedProduct.id}">
                    Lihat Halaman Produk di Shop →
                  </button>
                </div>
              ` : `
                <div class="cross-link-box">
                  <span class="mono-label">Catatan Arsip</span>
                  <strong>Edisi cetak fisik telah habis (Out of Print) dan dirawat sebagai arsip dokumentasi Penahitam / Circle P.</strong>
                  <div>
                    <button type="button" class="btn btn--outline btn--sm" data-go="contact">Ajukan Akses Riset / Pameran →</button>
                  </div>
                </div>
              `}

              <div class="accordion-group">
                ${renderAccordion('colophon', 'Colophon &amp; Informasi Edisi', `
                  <p style="margin:0;"><strong>Kode Katalog:</strong> ${pub.code}</p>
                  <p style="margin:0.4rem 0 0;"><strong>Format &amp; Tahun:</strong> ${pub.format} (${pub.year})</p>
                  <p style="margin:0.4rem 0 0;"><strong>Edisi:</strong> ${pub.editionInfo}</p>
                  <p style="margin:0.4rem 0 0;"><strong>Kontributor:</strong> ${pub.contributors}</p>
                `)}
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderProjects() {
    if (state.detailId) {
      const prj = PROJECTS.find((p) => p.id === state.detailId);
      if (prj) return renderProjectDetail(prj);
    }

    const filtered = state.projectCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === state.projectCategory);

    return `
      <section class="page-hero">
        <div class="container">
          <div class="page-hero__grid">
            <div>
              <span class="mono-label">04 · Documentation &amp; Cultural Works</span>
              <h1 class="page-hero__title">Projects &amp; Initiatives</h1>
            </div>
            <p class="page-hero__desc">
              Rekam jejak pameran, lokakarya, residensi seni, proyek visual, dan kolaborasi lintas disiplin yang dijalankan Circle P bersama jejaringnya.
            </p>
          </div>
        </div>
      </section>

      <div class="filter-bar">
        <div class="container filter-bar__inner">
          <div class="filter-pills">
            ${PROJECT_CATEGORIES.map((cat) => `
              <button type="button" class="filter-pill ${state.projectCategory === cat ? 'is-active' : ''}" data-project-filter="${escapeHtml(cat)}">${escapeHtml(cat)}</button>
            `).join('')}
          </div>

          <div class="view-toggle" role="group" aria-label="Mode tampilan proyek">
            <button type="button" class="${state.projectViewMode === 'grid' ? 'is-active' : ''}" data-project-view="grid">Grid</button>
            <button type="button" class="${state.projectViewMode === 'index' ? 'is-active' : ''}" data-project-view="index">Index</button>
          </div>
        </div>
      </div>

      <section class="section">
        <div class="container">
          ${state.projectViewMode === 'grid' ? `
            <div class="cards-grid-2">
              ${filtered.map((prj) => `
                <article class="tile-card" data-go="projects" data-id="${prj.id}">
                  <div class="tile-card__media tile-card__media--43">
                    <div class="tile-layer tile-layer--primary">
                      ${artworkSVG(prj.artVariant, prj.title, prj.code, prj.year)}
                    </div>
                    <span class="stamp stamp--cream tile-card__badge">${prj.year} · ${prj.category}</span>
                  </div>
                  <div class="tile-meta-line">
                    <h3 class="tile-meta-line__title" style="font-size:1.15rem;">${prj.title}</h3>
                    <span class="tile-meta-line__right">${prj.year}</span>
                  </div>
                  <p class="tile-sub">${prj.location} · ${prj.collaborators}</p>
                </article>
              `).join('')}
            </div>
          ` : `
            <div class="index-list">
              ${filtered.map((prj) => `
                <div class="index-row" role="button" tabindex="0" data-go="projects" data-id="${prj.id}">
                  <span class="mono-label">${prj.year}</span>
                  <strong class="index-row__title">${prj.title}</strong>
                  <span class="mono-label index-row__hide-sm">${prj.category}</span>
                  <span class="mono-label index-row__hide-sm">${prj.collaborators}</span>
                  <span class="index-row__arrow">Detail →</span>
                </div>
              `).join('')}
            </div>
          `}
        </div>
      </section>
    `;
  }

  function renderProjectDetail(prj) {
    const linkedPub = prj.linkedPubId ? PUBLICATIONS.find((p) => p.id === prj.linkedPubId) : null;

    return `
      <div class="breadcrumb">
        <div class="container breadcrumb-inner">
          <button type="button" data-go="projects">Projects</button>
          <span class="mono-label">/</span>
          <span class="mono-label">${prj.category}</span>
          <span class="mono-label">/</span>
          <span class="mono-label" style="color:var(--cream);">${prj.code}</span>
        </div>
      </div>

      <section class="section">
        <div class="container">
          <div class="detail-layout">
            <div>
              <div class="gallery-viewport gallery-viewport--43">
                ${artworkSVG(prj.artVariant, prj.title, prj.code, prj.year)}
              </div>
              <p class="mono-label" style="margin:0.85rem 0 0;">Plate Dokumentasi · ${prj.location} (${prj.year})</p>
            </div>

            <div>
              <span class="stamp stamp--accent">${prj.category}</span>
              <h1 class="detail-title">${prj.title}</h1>
              <p style="margin-top:1rem;font-size:1.05rem;color:var(--cream);">${prj.summary}</p>

              <div style="margin-top:1rem;display:grid;gap:0.85rem;color:var(--cream-muted);">
                ${prj.narrative.map((p) => `<p style="margin:0;">${p}</p>`).join('')}
              </div>

              <div class="accordion-group">
                ${renderAccordion('spec', 'Informasi Pelaksanaan &amp; Kolaborator', `
                  <p style="margin:0;"><strong>Tahun:</strong> ${prj.year}</p>
                  <p style="margin:0.4rem 0 0;"><strong>Lokasi:</strong> ${prj.location}</p>
                  <p style="margin:0.4rem 0 0;"><strong>Kolaborator:</strong> ${prj.collaborators}</p>
                `)}
              </div>

              ${linkedPub ? `
                <div class="cross-link-box">
                  <span class="mono-label">Publikasi Terkait Proyek Ini</span>
                  <strong>${linkedPub.title}</strong>
                  <div>
                    <button type="button" class="btn btn--cream btn--sm" data-go="publishing" data-id="${linkedPub.id}">
                      Buka Arsip Publikasi →
                    </button>
                  </div>
                </div>
              ` : ''}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderCommunity() {
    return `
      <section class="page-hero">
        <div class="container">
          <div class="page-hero__grid">
            <div>
              <span class="mono-label">05 · Community &amp; Creative Exchange</span>
              <h1 class="page-hero__title">Kultur Kerja Bersama</h1>
            </div>
            <p class="page-hero__desc">
              Ruang pertemuan terbuka bagi individu, kolektif, seniman, desainer, dan penerbit independen untuk bertukar gagasan, mengikuti open call, dan merancang proyek bersama.
            </p>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="cards-grid-3">
            <div class="editorial-panel">
              <span class="mono-label">Prinsip 01</span>
              <h3 class="editorial-panel__title">Mulai Tanpa Menunggu</h3>
              <p class="editorial-panel__excerpt">Berakar dari kultur DIY Penahitam: kreativitas dapat bergerak dari sumber daya yang ada tanpa harus menunggu pengakuan institusi besar.</p>
            </div>
            <div class="editorial-panel">
              <span class="mono-label">Prinsip 02</span>
              <h3 class="editorial-panel__title">Pertukaran Lintas Disiplin</h3>
              <p class="editorial-panel__excerpt">Menghubungkan seni visual, desain grafis, penerbitan cetak, musik, serta praktik sosial dalam ruang dialog yang setara.</p>
            </div>
            <div class="editorial-panel">
              <span class="mono-label">Prinsip 03</span>
              <h3 class="editorial-panel__title">Terbuka &amp; Berkelanjutan</h3>
              <p class="editorial-panel__excerpt">Fokus pada pertemuan nyata dan proyek bermakna—bukan sekadar forum digital yang pasif.</p>
            </div>
          </div>
        </div>
      </section>

      <section class="section section--surface">
        <div class="container">
          <div class="detail-layout">
            <div>
              <span class="mono-label">Open Call &amp; Program Berjalan</span>
              <h2 class="section-header__title" style="margin-bottom:1.5rem;">Peluang Partisipasi</h2>
              <div style="display:grid;gap:1.15rem;">
                ${OPEN_CALLS.map((oc) => `
                  <div class="editorial-panel" style="background:var(--bg);">
                    <div style="display:flex;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;">
                      <span class="mono-label">${oc.code}</span>
                      <span class="stamp stamp--accent">${oc.status}</span>
                    </div>
                    <h3 class="editorial-panel__title">${oc.title}</h3>
                    <p class="editorial-panel__excerpt">${oc.desc}</p>
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="editorial-panel" style="padding:1.75rem;">
              <span class="mono-label">Ajukan Keterlibatan</span>
              <h2 class="section-header__title" style="font-size:1.65rem;margin-bottom:0.75rem;">Formulir Pertukaran &amp; Open Call</h2>
              ${state.communitySubmitted ? `
                <div class="form-success-box">
                  <strong style="display:block;margin-bottom:0.35rem;">Ajuan Partisipasi Diterima (Simulasi)</strong>
                  <p style="margin:0;font-size:0.92rem;color:var(--cream-soft);">Terima kasih telah berbagi gagasan dengan Circle P. Tim kuratorial akan meninjau pengajuan Anda dan menghubungi kembali melalui email.</p>
                  <button type="button" class="btn btn--outline btn--sm" style="margin-top:1rem;" id="reset-community-form">Kirim Ajuan Lain</button>
                </div>
              ` : `
                <form class="form-stack" id="community-form">
                  <div class="field">
                    <label for="comm-name">Nama / Kolektif</label>
                    <input id="comm-name" type="text" required placeholder="Contoh: Studio Garis / Raka Pratama" />
                  </div>
                  <div class="field">
                    <label for="comm-email">Email Kontak</label>
                    <input id="comm-email" type="email" required placeholder="nama@domain.com" />
                  </div>
                  <div class="field">
                    <label for="comm-type">Jenis Partisipasi</label>
                    <select id="comm-type">
                      <option>Open Call Kontributor Artzine #15</option>
                      <option>Usulan Workshop / Ruang Baca</option>
                      <option>Pertukaran Zine &amp; Arsip</option>
                      <option>Inisiatif Komunitas Lintas Kota</option>
                    </select>
                  </div>
                  <div class="field">
                    <label for="comm-msg">Ringkasan Gagasan / Tautan Portofolio</label>
                    <textarea id="comm-msg" rows="4" required placeholder="Ceritakan singkat gagasan atau karya yang ingin Anda bawa..."></textarea>
                  </div>
                  <button type="submit" class="btn btn--cream btn--full">Kirim Pengajuan →</button>
                </form>
              `}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderAbout() {
    return `
      <section class="page-hero">
        <div class="container">
          <div class="page-hero__grid">
            <div>
              <span class="mono-label">06 · About Circle P</span>
              <h1 class="page-hero__title">From Penahitam to Circle P</h1>
            </div>
            <p class="page-hero__desc">
              Circle P bukan pengganti Penahitam, melainkan perluasan ruang untuk merangkul seni, desain, penerbitan independen, produk kreatif, dan kerja budaya lintas disiplin.
            </p>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <span class="mono-label">Perjalanan Lebih Dari Satu Dekade</span>
              <h2 class="section-header__title">Garis Waktu Ekosistem</h2>
            </div>
            <span class="hand-note">tidak pernah terputus dari akarnya</span>
          </div>

          <div class="timeline-grid">
            <div class="timeline-item">
              <div class="timeline-item__year">2012</div>
              <h3 class="timeline-item__title">Lahirnya Penahitam</h3>
              <p style="margin:0;color:var(--cream-muted);font-size:0.93rem;">Berangkat dari ruang-ruang kecil dan pertemanan: pertemuan antara seni gambar, desain grafis, zine culture, musik, dan etos DIY.</p>
            </div>
            <div class="timeline-item">
              <div class="timeline-item__year">2015–2023</div>
              <h3 class="timeline-item__title">Artzine, Pameran &amp; Jejaring</h3>
              <p style="margin:0;color:var(--cream-muted);font-size:0.93rem;">Berkembang melalui seri Penahitam Artzine, pameran keliling, workshop, dan pertemuan komunitas lintas kota secara independen.</p>
            </div>
            <div class="timeline-item">
              <div class="timeline-item__year">Kini</div>
              <h3 class="timeline-item__title">Perluasan Ruang Circle P</h3>
              <p style="margin:0;color:var(--cream-muted);font-size:0.93rem;">Penahitam terus hidup di ranah penerbitan &amp; komunitas, sementara Circle P membuka wadah lebih luas untuk karya, produk, residensi, dan kolaborasi.</p>
            </div>
          </div>
        </div>
      </section>

      <section class="section section--surface">
        <div class="container">
          <div class="detail-layout">
            <div>
              <span class="mono-label">Hubungan Circle P &amp; Penahitam</span>
              <h2 class="section-header__title" style="margin-top:0.4rem;">Dua Napas dalam Satu Ekosistem</h2>
              <p style="margin-top:1rem;color:var(--cream-soft);">
                Penahitam adalah sejarah sekaligus denyut yang tetap aktif pada jalur <em>independent publishing</em>, <em>artzine</em>, dan kultur komunitas. Circle P tumbuh dari pengalaman tersebut untuk menjawab kebutuhan akan payung yang lebih fleksibel—tidak terbatas pada satu medium atau satu komunitas saja.
              </p>
              <p style="color:var(--cream-muted);">
                Di website ini, keduanya tidak dipisahkan secara kaku: arsip Penahitam sejak 2012 dirawat sejajar dengan rilisan terbaru Circle P agar generasi pembaca dan kolaborator baru dapat memahami konteks utuhnya.
              </p>
            </div>

            <div class="editorial-panel" style="padding:1.75rem;">
              <span class="mono-label">Pengelola &amp; Kontak Resmi</span>
              <h3 class="editorial-panel__title" style="font-size:1.5rem;">Struktur Tim &amp; Kuratorial</h3>
              <div class="accordion-group" style="margin-top:0.5rem;">
                <div class="accordion-item" style="padding-block:0.85rem;">
                  <span class="mono-label">Publishing &amp; Archive</span>
                  <div style="margin-top:0.2rem;">Tim Editorial Penahitam / Circle P</div>
                </div>
                <div class="accordion-item" style="padding-block:0.85rem;">
                  <span class="mono-label">Projects &amp; Culture</span>
                  <div style="margin-top:0.2rem;">Program, Pameran &amp; Residensi</div>
                </div>
                <div class="accordion-item" style="padding-block:0.85rem;">
                  <span class="mono-label">Store &amp; Distribution</span>
                  <div style="margin-top:0.2rem;">Pengelolaan Produk &amp; Pengiriman</div>
                </div>
                <div class="accordion-item" style="padding-block:0.85rem;border-bottom:0;">
                  <span class="mono-label">Email Resmi</span>
                  <div style="margin-top:0.2rem;"><a href="mailto:cygnuslab.arts@gmail.com" style="color:var(--accent);text-decoration:underline;">cygnuslab.arts@gmail.com</a></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderContact() {
    const topics = [
      'General Inquiries',
      'Partnership & Collaboration',
      'Project Proposals',
      'Product & Order Inquiries',
      'Media & Press'
    ];

    const hints = {
      'General Inquiries': 'Pertanyaan umum mengenai Circle P, arsip Penahitam, atau aktivitas mendatang.',
      'Partnership & Collaboration': 'Peluang kerja sama dengan brand, ruang kreatif, institusi, maupun partner jangka panjang.',
      'Project Proposals': 'Ajuan program pameran, residensi, workshop, atau proyek lintas disiplin.',
      'Product & Order Inquiries': 'Bantuan pemesanan publikasi, pengiriman internasional, atau stok edisi terbatas.',
      'Media & Press': 'Permintaan materi publikasi, wawancara, atau dokumentasi pers.'
    };

    return `
      <section class="page-hero">
        <div class="container">
          <div class="page-hero__grid">
            <div>
              <span class="mono-label">07 · Communication Hub</span>
              <h1 class="page-hero__title">Contact &amp; Inquiries</h1>
            </div>
            <p class="page-hero__desc">
              Pintu masuk resmi untuk pertanyaan umum, kerja sama, proposal proyek, pesanan produk, dan korespondensi media.
            </p>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="detail-layout">
            <div>
              <span class="mono-label">Pilih Keperluan Anda</span>
              <h2 class="section-header__title" style="font-size:1.85rem;margin:0.4rem 0 1rem;">Topik Korespondensi</h2>
              <div class="filter-pills" style="margin-bottom:1.25rem;">
                ${topics.map((t) => `
                  <button type="button" class="filter-pill ${state.contactTopic === t ? 'is-active' : ''}" data-contact-topic="${escapeHtml(t)}">${escapeHtml(t)}</button>
                `).join('')}
              </div>

              <div class="editorial-panel" style="margin-bottom:1.5rem;">
                <span class="mono-label">Fokus Topik Terpilih</span>
                <p style="margin:0;font-size:0.95rem;color:var(--cream);">${hints[state.contactTopic]}</p>
              </div>

              <div class="editorial-panel">
                <span class="mono-label">Email Resmi</span>
                <a href="mailto:cygnuslab.arts@gmail.com" style="font-weight:700;color:var(--accent);text-decoration:underline;">cygnuslab.arts@gmail.com</a>
                <span class="mono-label" style="margin-top:0.5rem;">WhatsApp Admin · Waktu respon 1–3 hari kerja</span>
              </div>
            </div>

            <div class="editorial-panel" style="padding:1.75rem;">
              <span class="mono-label">Kirim Pesan · ${state.contactTopic}</span>
              <h2 class="section-header__title" style="font-size:1.65rem;margin:0.35rem 0 1rem;">Formulir Kontak</h2>
              ${state.contactSubmitted ? `
                <div class="form-success-box">
                  <strong style="display:block;margin-bottom:0.35rem;">Pesan Terkirim (Simulasi Prototype)</strong>
                  <p style="margin:0;font-size:0.92rem;color:var(--cream-soft);">Pesan Anda untuk kategori <strong>${escapeHtml(state.contactTopic)}</strong> telah disiapkan menuju <code>cygnuslab.arts@gmail.com</code>.</p>
                  <button type="button" class="btn btn--outline btn--sm" style="margin-top:1rem;" id="reset-contact-form">Tulis Pesan Baru</button>
                </div>
              ` : `
                <form class="form-stack" id="contact-form">
                  <div class="field">
                    <label for="cnt-name">Nama / Organisasi</label>
                    <input id="cnt-name" type="text" required placeholder="Nama lengkap atau institusi/komunitas" />
                  </div>
                  <div class="field">
                    <label for="cnt-email">Email</label>
                    <input id="cnt-email" type="email" required placeholder="email@anda.com" />
                  </div>
                  <div class="field">
                    <label for="cnt-subject">Subjek Singkat</label>
                    <input id="cnt-subject" type="text" required value="${escapeHtml(state.contactTopic)}" />
                  </div>
                  <div class="field">
                    <label for="cnt-msg">Pesan / Detail Proposal</label>
                    <textarea id="cnt-msg" rows="5" required placeholder="Tuliskan detail pertanyaan, linimasa, atau proposal kolaborasi..."></textarea>
                  </div>
                  <button type="submit" class="btn btn--cream btn--full">Kirim ke Circle P →</button>
                </form>
              `}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  /* ==========================================================================
     6. DEDICATED #search RESULTS VIEW & #cart VIEW (Breaver Architecture)
     ========================================================================== */

  function renderSearchPage() {
    const q = (state.searchQuery || '').trim();
    const ql = q.toLowerCase();

    const pool = [
      ...SHOP_ITEMS.map((s) => ({ type: 'Shop', route: 'shop', id: s.id, title: s.title, meta: `${s.category} · ${formatPrice(s.price)}`, variant: s.artVariant, code: s.code, year: s.year })),
      ...PUBLICATIONS.map((p) => ({ type: 'Publishing', route: 'publishing', id: p.id, title: p.title, meta: `${p.imprint} · ${p.format} · ${p.year}`, variant: p.artVariant, code: p.code, year: p.year })),
      ...PROJECTS.map((r) => ({ type: 'Project', route: 'projects', id: r.id, title: r.title, meta: `${r.category} · ${r.year}`, variant: r.artVariant, code: r.code, year: r.year }))
    ];

    const matches = ql
      ? pool.filter((item) => (item.title + ' ' + item.meta + ' ' + item.type + ' ' + item.code).toLowerCase().includes(ql))
      : pool;

    return `
      <section class="page-hero">
        <div class="container">
          <span class="mono-label">Archive &amp; Catalogue Search</span>
          <h1 class="page-hero__title">
            ${q ? `HASIL PENCARIAN UNTUK "${escapeHtml(q.toUpperCase())}"` : 'TELUSURI ARSIP & KATALOG'}
          </h1>

          <!-- Persistent Pill-Outlined Search Bar like /search?q=... -->
          <form class="search-page-form" id="search-page-form">
            <div class="search-page-pill">
              <svg viewBox="0 0 20 20" width="17" height="17" fill="none" aria-hidden="true">
                <circle cx="8.5" cy="8.5" r="5.5" stroke="currentColor" stroke-width="1.75" />
                <path d="M13 13L17.5 17.5" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" />
              </svg>
              <input type="search" id="search-page-input" value="${escapeHtml(q)}" placeholder="Cari zine, Penahitam, art print, proyek..." autocomplete="off" />
            </div>
          </form>
        </div>
      </section>

      <section class="section">
        <div class="container">
          ${matches.length === 0 ? `
            <div style="padding:3rem 0;">
              <p class="display-heading" style="font-size:1.45rem;margin:0 0 0.75rem;">TIDAK DITEMUKAN HASIL UNTUK "${escapeHtml(q)}"</p>
              <p style="color:var(--cream-muted);margin:0 0 1.5rem;">Coba kata kunci lain seperti <em>Penahitam</em>, <em>Zine</em>, <em>Riso</em>, atau <em>Workshop</em>.</p>
              <button type="button" class="btn btn--outline btn--sm" data-go="shop">Kembali ke Shop</button>
            </div>
          ` : `
            <p class="mono-label" style="margin-bottom:1.5rem;">${matches.length} Hasil Ditemukan</p>
            <div class="cards-grid-4">
              ${matches.map((m) => `
                <article class="tile-card" data-go="${m.route}" data-id="${m.id}">
                  <div class="tile-card__media tile-card__media--34">
                    <div class="tile-layer tile-layer--primary">
                      ${artworkSVG(m.variant, m.title, m.code, m.year, 0)}
                    </div>
                    <div class="tile-layer tile-layer--hover" aria-hidden="true">
                      ${artworkSVG(m.variant, m.title, m.code, m.year, 1)}
                    </div>
                    <span class="stamp stamp--cream tile-card__badge">${m.type}</span>
                  </div>
                  <div class="tile-meta-line">
                    <h3 class="tile-meta-line__title">${escapeHtml(m.title)}</h3>
                  </div>
                  <p class="tile-sub">${escapeHtml(m.meta)}</p>
                </article>
              `).join('')}
            </div>
          `}
        </div>
      </section>
    `;
  }

  function renderCartPage() {
    if (state.cart.length === 0) {
      return `
        <section class="section">
          <div class="container cart-empty-view">
            <h1 class="display-heading" style="font-size:clamp(1.75rem,3.6vw,2.65rem);margin:0;">
              YOUR SHOPPING CART IS EMPTY
            </h1>
            <button type="button" class="btn btn--cream btn--cta-large" style="padding-inline:2.4rem;" data-go="shop">
              START SHOPPING
            </button>
          </div>
        </section>
      `;
    }

    let subtotal = 0;
    const rowsHtml = state.cart.map((entry, idx) => {
      const product = SHOP_ITEMS.find((p) => p.id === entry.productId);
      if (!product) return '';
      const lineTotal = product.price * entry.qty;
      subtotal += lineTotal;
      return `
        <div class="cart-table-row">
          <div class="cart-row-product">
            <div class="cart-row-thumb">${artworkSVG(product.artVariant, product.title, product.code, product.year, 0)}</div>
            <div>
              <strong style="display:block;font-size:1rem;cursor:pointer;" data-go="shop" data-id="${product.id}">${product.title}</strong>
              <span class="mono-label">${escapeHtml(entry.variant)}</span>
            </div>
          </div>

          <div>
            <select class="cart-qty-select" data-cart-select="${idx}" aria-label="Jumlah ${escapeHtml(product.title)}">
              ${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => `
                <option value="${n}" ${entry.qty === n ? 'selected' : ''}>${n}</option>
              `).join('')}
            </select>
          </div>

          <div class="mono-label" style="color:var(--cream);font-size:0.95rem;">
            ${formatPrice(lineTotal)}
          </div>

          <button type="button" class="cart-remove-btn" data-ask-remove="${idx}" aria-label="Hapus ${escapeHtml(product.title)}">✕</button>
        </div>
      `;
    }).join('');

    const waLines = state.cart.map((entry) => {
      const p = SHOP_ITEMS.find((x) => x.id === entry.productId);
      return `- ${p.title} (${entry.variant}) × ${entry.qty} = ${formatPrice(p.price * entry.qty)}`;
    }).join('\n');

    return `
      <section class="page-hero">
        <div class="container">
          <div class="page-hero__grid">
            <div>
              <span class="mono-label">Independent Store · Phase 1 Checkout</span>
              <h1 class="page-hero__title">Kantong Belanja</h1>
            </div>
            <div style="display:flex;justify-content:flex-start;">
              <button type="button" class="btn btn--outline btn--sm" data-go="shop">← Kembali Belanja</button>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="cart-page-grid">
            <div>
              <div class="cart-table-header">
                <span class="mono-label">Item</span>
                <span class="mono-label">Jumlah</span>
                <span class="mono-label">Harga</span>
                <span></span>
              </div>
              ${rowsHtml}
            </div>

            <div class="cart-summary-card">
              <div style="display:flex;justify-content:space-between;align-items:baseline;">
                <span class="mono-label">Subtotal</span>
                <strong style="font-family:var(--font-mono);font-size:1.3rem;">${formatPrice(subtotal)}</strong>
              </div>

              <div>
                <span class="mono-label" style="display:block;margin-bottom:0.5rem;">Simulasi Opsi Checkout Phase 1:</span>
                <div class="mode-pills" role="group" aria-label="Mode checkout">
                  <button type="button" class="mode-pill ${state.checkoutMode === 'whatsapp' ? 'is-active' : ''}" data-checkout-mode="whatsapp">WhatsApp Order</button>
                  <button type="button" class="mode-pill ${state.checkoutMode === 'direct' ? 'is-active' : ''}" data-checkout-mode="direct">Direct Checkout</button>
                </div>
              </div>

              ${state.checkoutMode === 'whatsapp' ? `
                <div class="wa-preview-box">Halo Circle P, saya ingin memesan:\n${escapeHtml(waLines)}\n\nSubtotal: ${formatPrice(subtotal)}\nMohon info ongkir &amp; nomor rekening.</div>
                <button type="button" class="btn btn--cream btn--cta-large btn--full" id="simulate-wa-checkout">
                  ORDER VIA WHATSAPP →
                </button>
              ` : `
                <form class="form-stack" id="direct-checkout-form">
                  <div class="field">
                    <label for="chk-name">Nama Penerima</label>
                    <input id="chk-name" type="text" required placeholder="Nama lengkap" />
                  </div>
                  <div class="field">
                    <label for="chk-addr">Kota &amp; Alamat Kirim</label>
                    <input id="chk-addr" type="text" required placeholder="Alamat lengkap pengiriman" />
                  </div>
                  <div class="field">
                    <label for="chk-pay">Metode Pembayaran</label>
                    <select id="chk-pay">
                      <option>QRIS Instan</option>
                      <option>Virtual Account Bank (BCA / Mandiri)</option>
                      <option>Transfer Bank Manual</option>
                    </select>
                  </div>
                  <button type="submit" class="btn btn--cream btn--cta-large btn--full">
                    CHECKOUT — ${formatPrice(subtotal)}
                  </button>
                </form>
              `}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  /* ==========================================================================
     7. RIGHT CONFIRMATION DRAWER, REMOVE MODAL, SEARCH OVERLAY & CURRENCY MENU
     ========================================================================== */

  function addToCart(productId, variant = null) {
    const product = SHOP_ITEMS.find((p) => p.id === productId);
    if (!product) return;
    const chosenVariant = variant || state.selectedVariants[productId] || product.variants[0];
    const existing = state.cart.find((c) => c.productId === productId && c.variant === chosenVariant);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({ productId, variant: chosenVariant, qty: 1 });
    }
    state.lastAddedItem = { product, variant: chosenVariant };
    updateCartBadge(true);
    openConfirmationDrawer();
  }

  function updateCartBadge(animate = false) {
    const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const badge = document.getElementById('cart-count');
    if (!badge) return;
    badge.textContent = String(totalQty);
    badge.hidden = totalQty === 0;
    if (animate && totalQty > 0) {
      badge.classList.remove('is-pop');
      void badge.offsetWidth;
      badge.classList.add('is-pop');
    }
  }

  function openConfirmationDrawer() {
    renderConfirmationDrawer();
    document.getElementById('cart-backdrop').classList.add('is-open');
    document.getElementById('cart-drawer').classList.add('is-open');
    document.getElementById('cart-backdrop').setAttribute('aria-hidden', 'false');
    document.getElementById('cart-drawer').setAttribute('aria-hidden', 'false');
  }

  function closeConfirmationDrawer() {
    document.getElementById('cart-backdrop').classList.remove('is-open');
    document.getElementById('cart-drawer').classList.remove('is-open');
    document.getElementById('cart-backdrop').setAttribute('aria-hidden', 'true');
    document.getElementById('cart-drawer').setAttribute('aria-hidden', 'true');
  }

  function renderConfirmationDrawer() {
    const body = document.getElementById('cart-drawer-body');
    if (!body || !state.lastAddedItem) return;

    const { product, variant } = state.lastAddedItem;
    const totalItems = state.cart.reduce((s, x) => s + x.qty, 0);
    const subtotal = state.cart.reduce((s, x) => {
      const p = SHOP_ITEMS.find((it) => it.id === x.productId);
      return s + (p ? p.price * x.qty : 0);
    }, 0);

    body.innerHTML = `
      <div class="drawer-product-box">
        <div class="drawer-product-thumb">${artworkSVG(product.artVariant, product.title, product.code, product.year, 0)}</div>
        <div>
          <strong style="display:block;font-size:1.05rem;line-height:1.25;">${product.title}</strong>
          <p class="mono-label" style="margin:0.35rem 0 0;">${escapeHtml(variant)}</p>
          <p class="mono-label" style="margin:0.25rem 0 0;">Quantity: 1</p>
          <p style="margin:0.5rem 0 0;font-family:var(--font-mono);color:var(--cream);">${formatPrice(product.price)}</p>
        </div>
      </div>

      <div style="display:flex;justify-content:space-between;align-items:baseline;">
        <span class="mono-label">Cart Subtotal (${totalItems} item)</span>
        <strong style="font-family:var(--font-mono);font-size:1.1rem;">${formatPrice(subtotal)}</strong>
      </div>

      <div style="margin-top:auto;display:grid;gap:0.75rem;">
        <button type="button" class="btn btn--outline btn--full" id="drawer-view-cart">VIEW CART</button>
        <button type="button" class="btn btn--cream btn--cta-large btn--full" id="drawer-go-checkout">CHECKOUT</button>
      </div>
    `;
  }

  function openRemoveModal(index) {
    const entry = state.cart[index];
    if (!entry) return;
    const product = SHOP_ITEMS.find((p) => p.id === entry.productId);
    if (!product) return;
    state.pendingRemoveIndex = index;
    document.getElementById('confirm-remove-title').textContent =
      `APAKAH ANDA YAKIN INGIN MENGHAPUS ${product.title.toUpperCase()} DARI KANTONG?`;
    document.getElementById('confirm-remove-modal').hidden = false;
  }

  function closeRemoveModal() {
    state.pendingRemoveIndex = null;
    document.getElementById('confirm-remove-modal').hidden = true;
  }

  function openSearchOverlay() {
    const overlay = document.getElementById('header-search-overlay');
    const input = document.getElementById('header-search-input');
    overlay.classList.add('is-open');
    input.value = state.searchQuery || '';
    setTimeout(() => input.focus(), 80);
  }

  function closeSearchOverlay() {
    document.getElementById('header-search-overlay').classList.remove('is-open');
  }

  function toggleCurrencyMenu() {
    const menu = document.getElementById('currency-menu');
    const btn = document.getElementById('currency-toggle-btn');
    const willOpen = !menu.classList.contains('is-open');
    menu.classList.toggle('is-open', willOpen);
    btn.setAttribute('aria-expanded', String(willOpen));
  }

  function closeCurrencyMenu() {
    const menu = document.getElementById('currency-menu');
    const btn = document.getElementById('currency-toggle-btn');
    if (menu) menu.classList.remove('is-open');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }

  function openJournalModal(essayId) {
    const essay = JOURNAL_ESSAYS.find((e) => e.id === essayId);
    if (!essay) return;
    const modal = document.getElementById('journal-modal');
    const panel = document.getElementById('journal-modal-content');
    panel.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:1rem;padding-bottom:1rem;border-bottom:1px solid var(--rule-strong);">
        <span class="stamp stamp--cobalt">${essay.tag} · ${essay.date}</span>
        <button type="button" class="close-btn" id="close-journal-btn" aria-label="Tutup bacaan">✕</button>
      </div>
      <h2 id="journal-modal-title" class="display-heading" style="font-size:clamp(1.45rem,2.8vw,2.15rem);margin:1.25rem 0 0.65rem;">${essay.title}</h2>
      <p class="mono-label" style="margin-bottom:1.5rem;">${essay.readTime} · Circle P Editorial</p>
      <div style="display:grid;gap:1rem;font-size:1.02rem;line-height:1.72;color:var(--cream-soft);">
        ${essay.paragraphs.map((p) => `<p style="margin:0;">${p}</p>`).join('')}
      </div>
    `;
    modal.hidden = false;
  }

  function closeJournalModal() {
    document.getElementById('journal-modal').hidden = true;
  }

  function closeMobileNav() {
    const drawer = document.getElementById('mobile-nav-drawer');
    const btn = document.getElementById('mobile-menu-btn');
    if (drawer) drawer.hidden = true;
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }

  /* ==========================================================================
     8. VELTO 3D CYLINDER, EXTRUDED HEADLINE & CORNER ROLLING ENGINE
     ========================================================================== */

  let scrollRafPending = false;

  function clamp01(v) {
    return v < 0 ? 0 : v > 1 ? 1 : v;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function wrapAngle(a) {
    const twoPi = Math.PI * 2;
    let res = (a + Math.PI) % twoPi;
    if (res < 0) res += twoPi;
    return res - Math.PI;
  }

  function buildExtrusionShadow(dx, dy) {
    const layers = [];
    for (let k = 1; k <= 14; k++) {
      const f = k / 14;
      const sx = (dx * f).toFixed(2);
      const sy = (dy * f).toFixed(2);
      const r = Math.round(lerp(220, 62, f));
      const g = Math.round(lerp(42, 8, f));
      const b = Math.round(lerp(30, 6, f));
      layers.push(`${sx}px ${sy}px 0 rgb(${r},${g},${b})`);
    }
    return layers.join(', ');
  }

  function initVeltoCarousel() {
    const ring = document.getElementById('velto-ring');
    if (!ring) return;
    ring.innerHTML = '';
    velto.slices = [];

    const { cardW, cardH } = getVeltoMetrics();
    const sliceW = cardW / VELTO_SLICE_COUNT;
    const frag = document.createDocumentFragment();

    VELTO_CARDS.forEach((card, cardIdx) => {
      for (let s = 0; s < VELTO_SLICE_COUNT; s++) {
        const el = document.createElement('div');
        el.className = 'velto-slice' + (s === 0 ? ' velto-slice--first' : '') + (s === VELTO_SLICE_COUNT - 1 ? ' velto-slice--last' : '');
        el.style.width = `${(sliceW + 0.85).toFixed(2)}px`;
        el.style.height = `${cardH}px`;
        el.style.left = `${(-sliceW / 2).toFixed(2)}px`;
        el.style.top = `${(-cardH / 2).toFixed(2)}px`;
        el.style.backgroundImage = `url("assets/generated/${card.file}")`;
        el.style.backgroundSize = `${cardW}px ${cardH}px`;
        el.style.backgroundPosition = `${(-s * sliceW).toFixed(2)}px 0px`;
        el.setAttribute('data-velto-route', card.route);
        el.setAttribute('data-velto-id', card.id);
        el.setAttribute('title', card.title);
        frag.appendChild(el);
        velto.slices.push({ el, cardIdx, sliceIdx: s });
      }
    });

    ring.appendChild(frag);
    bindVeltoPointer();
    startVeltoLoop();
  }

  function refreshVeltoSliceSizes() {
    if (!velto.slices.length) return;
    const { cardW, cardH } = getVeltoMetrics();
    const sliceW = cardW / VELTO_SLICE_COUNT;
    velto.slices.forEach((item) => {
      item.el.style.width = `${(sliceW + 0.85).toFixed(2)}px`;
      item.el.style.height = `${cardH}px`;
      item.el.style.left = `${(-sliceW / 2).toFixed(2)}px`;
      item.el.style.top = `${(-cardH / 2).toFixed(2)}px`;
      item.el.style.backgroundSize = `${cardW}px ${cardH}px`;
      item.el.style.backgroundPosition = `${(-item.sliceIdx * sliceW).toFixed(2)}px 0px`;
    });
  }

  function bindVeltoPointer() {
    const stage = document.getElementById('velto-carousel-stage');
    if (!stage || stage.dataset.bound) return;
    stage.dataset.bound = '1';

    stage.addEventListener('pointerdown', (e) => {
      velto.isDragging = true;
      velto.dragStartX = e.clientX;
      velto.dragMovedPx = 0;
      velto.dragVelocity = 0;
      velto.downSlice = e.target.closest('.velto-slice');
      stage.classList.add('is-dragging');
      if (stage.setPointerCapture) stage.setPointerCapture(e.pointerId);
    });

    stage.addEventListener('pointermove', (e) => {
      const rect = stage.getBoundingClientRect();
      velto.targetMouseX = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      velto.targetMouseY = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      if (velto.isDragging) {
        const dx = e.clientX - velto.dragStartX;
        velto.dragStartX = e.clientX;
        velto.dragMovedPx += Math.abs(dx);
        const deltaAngle = dx * 0.0042;
        velto.dragAngle += deltaAngle;
        velto.dragVelocity = deltaAngle;
      }
    });

    const endDrag = () => {
      if (!velto.isDragging) return;
      velto.isDragging = false;
      stage.classList.remove('is-dragging');
      if (velto.dragMovedPx < 7 && velto.downSlice) {
        navigate(velto.downSlice.getAttribute('data-velto-route'), velto.downSlice.getAttribute('data-velto-id'));
      }
      velto.downSlice = null;
    };

    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);
  }

  function stopVeltoLoop() {
    if (velto.rafId) {
      cancelAnimationFrame(velto.rafId);
      velto.rafId = null;
    }
  }

  function startVeltoLoop() {
    stopVeltoLoop();
    velto.lastTs = performance.now();

    function frame(ts) {
      const heroEl = document.getElementById('velto-hero');
      if (!heroEl || state.route !== 'home') {
        velto.rafId = null;
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (ts - velto.lastTs) / 1000));
      velto.lastTs = ts;

      const heroRect = heroEl.getBoundingClientRect();
      const scrollSpan = Math.max(1, heroEl.offsetHeight - window.innerHeight);
      const u = clamp01(-heroRect.top / scrollSpan);
      const uEase = easeInOutCubic(u);

      // Gentle continuous rotation when cylindrical, easing to 0 when flattened (still draggable!)
      if (!velto.isDragging) {
        velto.autoAngle += dt * 0.11 * (1 - uEase * 0.92);
        velto.dragAngle += velto.dragVelocity;
        velto.dragVelocity *= 0.92;
        if (Math.abs(velto.dragVelocity) < 0.00005) velto.dragVelocity = 0;
      }

      velto.mouseX = lerp(velto.mouseX, velto.targetMouseX, 0.09);
      velto.mouseY = lerp(velto.mouseY, velto.targetMouseY, 0.09);

      // Update ring stage transform (center -> bottom flat row)
      const ring = document.getElementById('velto-ring');
      if (ring) {
        const vh = window.innerHeight;
        const ringY = lerp(0, vh * 0.30, uEase);
        const ringScale = lerp(1, window.innerWidth < 640 ? 0.68 : 0.78, uEase);
        const tiltX = lerp(-12.5 - velto.mouseY * 4.5, 0, uEase);
        const tiltZ = lerp(-1.7 + velto.mouseX * 2.4, 0, uEase);
        ring.style.transform = `translate3d(0px, ${ringY.toFixed(2)}px, 0px) scale(${ringScale.toFixed(4)}) rotateX(${tiltX.toFixed(2)}deg) rotateZ(${tiltZ.toFixed(2)}deg)`;
      }

      // Update all 132 slices (curved cylinder -> flat draggable horizontal row)
      const { cardW, radius, flatGap } = getVeltoMetrics();
      const sliceW = cardW / VELTO_SLICE_COUNT;
      const numCards = VELTO_CARDS.length;
      const stepRad = (Math.PI * 2) / numCards;
      const totalAngle = velto.autoAngle + velto.dragAngle;

      for (let idx = 0; idx < velto.slices.length; idx++) {
        const item = velto.slices[idx];
        const theta = wrapAngle(item.cardIdx * stepRad + totalAngle);
        const dxLocal = (item.sliceIdx - (VELTO_SLICE_COUNT - 1) / 2) * sliceW;

        const a = theta + dxLocal / radius;
        const xCyl = radius * Math.sin(a);
        const zCyl = radius * (Math.cos(a) - 1);
        const ryCyl = (a * 180) / Math.PI;

        const slot = theta / stepRad;
        const xFlat = slot * (cardW + flatGap) + dxLocal;
        const x = lerp(xCyl, xFlat, uEase);
        const z = lerp(zCyl, 0, uEase);
        const ry = lerp(ryCyl, 0, uEase);

        const depthFactor = clamp01((Math.cos(a) + 1) * 0.5);
        const sliceOpacity = lerp(0.42 + 0.58 * depthFactor, 1, uEase);

        item.el.style.transform = `translate3d(${x.toFixed(2)}px, 0px, ${z.toFixed(2)}px) rotateY(${ry.toFixed(2)}deg)`;
        item.el.style.opacity = sliceOpacity.toFixed(3);
      }

      // Fade initial bottom bio/links out early in scroll
      const bottomBar = document.getElementById('velto-bottom-bar');
      const topBar = document.getElementById('velto-top-bar');
      const fadeOut = 1 - clamp01(u / 0.28);
      if (bottomBar) {
        bottomBar.style.opacity = fadeOut.toFixed(3);
        bottomBar.style.transform = `translate3d(0px, ${(u * 22).toFixed(1)}px, 0px)`;
        bottomBar.style.pointerEvents = fadeOut < 0.05 ? 'none' : 'auto';
      }
      if (topBar) {
        topBar.style.opacity = fadeOut.toFixed(3);
      }

      // Staggered blurred-to-sharp reveal for Headline, Subtitle, CTAs
      const p1 = easeOutCubic(clamp01((u - 0.14) / 0.40));
      const p2 = easeOutCubic(clamp01((u - 0.30) / 0.40));
      const p3 = easeOutCubic(clamp01((u - 0.46) / 0.40));

      const headline = document.getElementById('velto-headline');
      const subtitle = document.getElementById('velto-subtitle');
      const ctas = document.getElementById('velto-ctas');

      if (headline) {
        const hRX = (-velto.mouseY * 4.5).toFixed(2);
        const hRY = (velto.mouseX * 5.2).toFixed(2);
        const exX = -velto.mouseX * 14;
        const exY = -velto.mouseY * 7 + 5;
        headline.style.opacity = p1.toFixed(3);
        headline.style.filter = `blur(${((1 - p1) * 10).toFixed(2)}px)`;
        headline.style.transform = `translate3d(0px, ${((1 - p1) * 34).toFixed(2)}px, 0px) perspective(2000px) rotateX(${hRX}deg) rotateY(${hRY}deg)`;
        headline.style.textShadow = buildExtrusionShadow(exX, exY);
      }
      if (subtitle) {
        subtitle.style.opacity = p2.toFixed(3);
        subtitle.style.filter = `blur(${((1 - p2) * 8).toFixed(2)}px)`;
        subtitle.style.transform = `translate3d(0px, ${((1 - p2) * 28).toFixed(2)}px, 0px)`;
      }
      if (ctas) {
        ctas.style.opacity = p3.toFixed(3);
        ctas.style.filter = `blur(${((1 - p3) * 8).toFixed(2)}px)`;
        ctas.style.transform = `translate3d(0px, ${((1 - p3) * 24).toFixed(2)}px, 0px)`;
        ctas.style.pointerEvents = p3 > 0.35 ? 'auto' : 'none';
      }

      velto.rafId = requestAnimationFrame(frame);
    }

    velto.rafId = requestAnimationFrame(frame);
  }

  function updateScrollEffects() {
    scrollRafPending = false;
    const marqueeSec = document.getElementById('marquee-section');
    const cornerStage = document.getElementById('hero-corner-stage');
    const cornerMover = document.getElementById('hero-corner-mover');

    if (marqueeSec && cornerStage && cornerMover) {
      const rect = marqueeSec.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = clamp01((vh - rect.top) / (vh * 0.72));
      const st = getComputedStyle(cornerStage);
      const padX = (parseFloat(st.paddingLeft) || 0) + (parseFloat(st.paddingRight) || 0);
      const travel = Math.max(0, cornerStage.clientWidth - padX - cornerMover.offsetWidth);
      cornerMover.style.transform = `translate3d(${-(progress * travel).toFixed(2)}px, 0, 0)`;

      const wheelL = document.getElementById('corner-wheel-l');
      const wheelR = document.getElementById('corner-wheel-r');
      const deg = (-progress * 720).toFixed(1);
      if (wheelL) wheelL.style.transform = `rotate(${deg}deg)`;
      if (wheelR) wheelR.style.transform = `rotate(${deg}deg)`;
    }
  }

  function scheduleScrollEffects() {
    if (!scrollRafPending) {
      scrollRafPending = true;
      window.requestAnimationFrame(updateScrollEffects);
    }
  }

  function renderApp() {
    const main = document.getElementById('app-main');
    if (!main) return;

    const views = {
      home: renderHome,
      shop: renderShop,
      publishing: renderPublishing,
      projects: renderProjects,
      community: renderCommunity,
      about: renderAbout,
      contact: renderContact,
      cart: renderCartPage,
      search: renderSearchPage
    };

    main.innerHTML = (views[state.route] || renderHome)();
    document.body.classList.toggle('is-home', state.route === 'home');
    updateNavHighlight();
    updateCartBadge(false);
    syncAccordionsDOM();
    if (state.route === 'home') {
      initVeltoCarousel();
    } else {
      stopVeltoLoop();
    }
    updateScrollEffects();
  }

  document.addEventListener('click', (e) => {
    const target = e.target;

    // Close currency menu if clicking outside it
    if (!target.closest('.currency-wrap')) {
      closeCurrencyMenu();
    }

    if (target.closest('#currency-toggle-btn')) {
      toggleCurrencyMenu();
      return;
    }

    const curOpt = target.closest('[data-set-currency]');
    if (curOpt) {
      state.currency = curOpt.getAttribute('data-set-currency');
      document.getElementById('currency-label').textContent = state.currency;
      document.querySelectorAll('[data-set-currency]').forEach((el) => {
        el.classList.toggle('is-active', el.getAttribute('data-set-currency') === state.currency);
      });
      closeCurrencyMenu();
      renderApp();
      if (!document.getElementById('cart-drawer').classList.contains('is-open')) {
        showToast(`Mata uang diubah ke ${state.currency}`);
      } else {
        renderConfirmationDrawer();
      }
      return;
    }

    if (target.closest('#velto-scroll-now')) {
      const heroEl = document.getElementById('velto-hero');
      if (heroEl) {
        const dest = heroEl.offsetTop + heroEl.offsetHeight - window.innerHeight;
        window.scrollTo({ top: dest, behavior: 'smooth' });
      }
      return;
    }

    const navEl = target.closest('[data-nav]');
    if (navEl) {
      e.preventDefault();
      navigate(navEl.getAttribute('data-nav'));
      return;
    }

    const goEl = target.closest('[data-go]');
    if (goEl) {
      e.preventDefault();
      navigate(goEl.getAttribute('data-go'), goEl.getAttribute('data-id') || null);
      return;
    }

    const slideBtn = target.closest('[data-pick-slide]');
    if (slideBtn) {
      setGallerySlide(Number(slideBtn.getAttribute('data-pick-slide')));
      return;
    }

    const accBtn = target.closest('[data-toggle-acc]');
    if (accBtn) {
      const key = accBtn.getAttribute('data-toggle-acc');
      state.openAccordions[key] = !state.openAccordions[key];
      syncAccordionsDOM();
      return;
    }

    const shopFilter = target.closest('[data-shop-filter]');
    if (shopFilter) {
      state.shopCategory = shopFilter.getAttribute('data-shop-filter');
      renderApp();
      return;
    }

    const variantBtn = target.closest('[data-pick-variant]');
    if (variantBtn) {
      state.selectedVariants[variantBtn.getAttribute('data-pick-variant')] = variantBtn.getAttribute('data-variant');
      renderApp();
      return;
    }

    const addDetail = target.closest('[data-add-detail]');
    if (addDetail) {
      addToCart(addDetail.getAttribute('data-add-detail'));
      return;
    }

    const pubImp = target.closest('[data-pub-imprint]');
    if (pubImp) {
      state.pubImprint = pubImp.getAttribute('data-pub-imprint');
      renderApp();
      return;
    }

    const pubFmt = target.closest('[data-pub-format]');
    if (pubFmt) {
      state.pubFormat = pubFmt.getAttribute('data-pub-format');
      renderApp();
      return;
    }

    const prjFilter = target.closest('[data-project-filter]');
    if (prjFilter) {
      state.projectCategory = prjFilter.getAttribute('data-project-filter');
      renderApp();
      return;
    }

    const prjView = target.closest('[data-project-view]');
    if (prjView) {
      state.projectViewMode = prjView.getAttribute('data-project-view');
      renderApp();
      return;
    }

    const topicBtn = target.closest('[data-contact-topic]');
    if (topicBtn) {
      state.contactTopic = topicBtn.getAttribute('data-contact-topic');
      state.contactSubmitted = false;
      renderApp();
      return;
    }

    if (target.closest('#reset-community-form')) {
      state.communitySubmitted = false;
      renderApp();
      return;
    }
    if (target.closest('#reset-contact-form')) {
      state.contactSubmitted = false;
      renderApp();
      return;
    }

    // Confirmation drawer controls
    if (target.closest('#close-cart-btn') || target.id === 'cart-backdrop') {
      closeConfirmationDrawer();
      return;
    }

    if (target.closest('#drawer-view-cart') || target.closest('#drawer-go-checkout')) {
      closeConfirmationDrawer();
      navigate('cart');
      return;
    }

    // Cart page controls
    const modeBtn = target.closest('[data-checkout-mode]');
    if (modeBtn) {
      state.checkoutMode = modeBtn.getAttribute('data-checkout-mode');
      renderApp();
      return;
    }

    const askRemove = target.closest('[data-ask-remove]');
    if (askRemove) {
      openRemoveModal(Number(askRemove.getAttribute('data-ask-remove')));
      return;
    }

    if (target.closest('#confirm-remove-cancel') || target.id === 'confirm-remove-modal') {
      closeRemoveModal();
      return;
    }

    if (target.closest('#confirm-remove-delete')) {
      if (state.pendingRemoveIndex !== null) {
        state.cart.splice(state.pendingRemoveIndex, 1);
      }
      closeRemoveModal();
      updateCartBadge(false);
      renderApp();
      showToast('Item dihapus dari kantong.');
      return;
    }

    if (target.closest('#simulate-wa-checkout')) {
      state.cart = [];
      updateCartBadge(false);
      renderApp();
      showToast('Simulasi: Draft pesanan WhatsApp siap dikirim ke admin Circle P.');
      return;
    }

    // Search overlay controls
    if (target.closest('#open-search-btn')) {
      openSearchOverlay();
      return;
    }
    if (target.closest('#close-search-btn')) {
      closeSearchOverlay();
      return;
    }

    // Journal reader modal
    const journalBtn = target.closest('[data-open-journal]');
    if (journalBtn) {
      openJournalModal(journalBtn.getAttribute('data-open-journal'));
      return;
    }
    if (target.closest('#close-journal-btn') || target.id === 'journal-modal') {
      closeJournalModal();
      return;
    }

    // Mobile drawer toggle
    const menuBtn = target.closest('#mobile-menu-btn');
    if (menuBtn) {
      const drawer = document.getElementById('mobile-nav-drawer');
      const isHidden = drawer.hidden;
      drawer.hidden = !isHidden;
      menuBtn.setAttribute('aria-expanded', String(isHidden));
    }
  });

  document.addEventListener('change', (e) => {
    const qtySel = e.target.closest('[data-cart-select]');
    if (qtySel) {
      const idx = Number(qtySel.getAttribute('data-cart-select'));
      const val = Number(qtySel.value);
      if (state.cart[idx] && val >= 1) {
        state.cart[idx].qty = val;
        updateCartBadge(true);
        renderApp();
      }
    }
  });

  document.addEventListener('submit', (e) => {
    if (e.target.id === 'header-search-form') {
      e.preventDefault();
      const q = document.getElementById('header-search-input').value.trim();
      state.searchQuery = q;
      closeSearchOverlay();
      navigate('search', encodeURIComponent(q));
    } else if (e.target.id === 'search-page-form') {
      e.preventDefault();
      const q = document.getElementById('search-page-input').value.trim();
      state.searchQuery = q;
      navigate('search', encodeURIComponent(q));
    } else if (e.target.id === 'community-form') {
      e.preventDefault();
      state.communitySubmitted = true;
      renderApp();
      showToast('Ajuan kolaborasi berhasil dikirim (Simulasi).');
    } else if (e.target.id === 'contact-form') {
      e.preventDefault();
      state.contactSubmitted = true;
      renderApp();
      showToast('Pesan berhasil dikirim ke Circle P (Simulasi).');
    } else if (e.target.id === 'direct-checkout-form') {
      e.preventDefault();
      state.cart = [];
      updateCartBadge(false);
      renderApp();
      showToast('Pesanan WooCommerce dibuat (Simulasi Direct Checkout).');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeConfirmationDrawer();
      closeRemoveModal();
      closeSearchOverlay();
      closeCurrencyMenu();
      closeJournalModal();
      closeMobileNav();
    }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('index-row')) {
      e.preventDefault();
      e.target.click();
    }
  });

  window.addEventListener('scroll', scheduleScrollEffects, { passive: true });
  window.addEventListener('resize', () => {
    refreshVeltoSliceSizes();
    scheduleScrollEffects();
  }, { passive: true });

  window.addEventListener('pointermove', (e) => {
    if (state.route === 'home') {
      velto.targetMouseX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      velto.targetMouseY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    }
  }, { passive: true });

  window.addEventListener('hashchange', () => {
    closeMobileNav();
    closeSearchOverlay();
    closeCurrencyMenu();
    syncFromHash();
    renderApp();
  });

  syncFromHash();
  renderApp();
})();
