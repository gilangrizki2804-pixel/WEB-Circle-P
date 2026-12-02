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
      variants: ['Pure White', 'Carbon Black'],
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

  function getSavedLang() {
    try {
      const saved = window.localStorage.getItem('circlep_lang');
      if (saved === 'id' || saved === 'en') return saved;
    } catch (_) {
      /* ignore storage access errors */
    }
    return 'id';
  }

  const state = {
    lang: getSavedLang(),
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

  const I18N_STATIC = {
    id: {
      docTitle: 'Circle P — Penerbitan Independen, Seni & Platform Kreatif',
      navHome: 'Beranda',
      navShop: 'Shop',
      navPub: 'Terbitan',
      navProj: 'Proyek',
      navComm: 'Komunitas',
      navAbout: 'Tentang',
      navContact: 'Kontak',
      navCart: 'Kantong / Bag',
      mobileOfficialContact: 'Kontak Resmi',
      searchPlaceholder: 'Cari publikasi, Penahitam, art print, pameran... (tekan Enter)',
      footerManifesto: 'Rumah digital untuk penerbitan independen, seni visual, produk kreatif, proyek kolaboratif, dan pertukaran komunitas—tumbuh dari perjalanan Penahitam sejak 2012.',
      footerHand: 'dibuat untuk terus bergerak & bertumbuh.',
      footerExplore: 'Jelajah',
      footerPubArchive: 'Penerbitan & Arsip',
      footerAboutPenahitam: 'Tentang & Penahitam',
      footerContact: 'Hubungi Kami',
      footerPartner: 'Kemitraan & Kolaborasi',
      footerOpenCall: 'Open Call & Pertukaran',
      footerCart: 'Keranjang & Checkout',
      footerColophon: 'Prototipe Interaktif · Arsitektur Tema Editorial Kustom WordPress + WooCommerce (Fase 1).',
      footerKicker: 'CIRCLE P · PLATFORM DIGITAL INDEPENDEN',
      drawerAddedTitle: 'DITAMBAHKAN KE KANTONG',
      btnCancel: 'BATAL',
      btnDelete: 'HAPUS'
    },
    en: {
      docTitle: 'Circle P — Independent Publishing, Art & Creative Platform',
      navHome: 'Home',
      navShop: 'Shop',
      navPub: 'Publishing',
      navProj: 'Projects',
      navComm: 'Community',
      navAbout: 'About',
      navContact: 'Contact',
      navCart: 'Bag / Cart',
      mobileOfficialContact: 'Official Contact',
      searchPlaceholder: 'Search publications, Penahitam, art prints, exhibitions... (press Enter)',
      footerManifesto: 'A digital home for independent publishing, visual art, creative goods, collaborative projects, and cultural exchange—rooted in Penahitam since 2012.',
      footerHand: 'crafted to keep moving & growing.',
      footerExplore: 'Explore',
      footerPubArchive: 'Publishing & Archive',
      footerAboutPenahitam: 'About & Penahitam',
      footerContact: 'Connect',
      footerPartner: 'Partnership & Collaboration',
      footerOpenCall: 'Open Call & Exchange',
      footerCart: 'Cart & Checkout',
      footerColophon: 'Interactive Prototype · Custom WordPress + WooCommerce Editorial Theme Architecture (Phase 1 Core).',
      footerKicker: 'CIRCLE P · INDEPENDENT DIGITAL PLATFORM',
      drawerAddedTitle: 'ADDED TO BAG',
      btnCancel: 'CANCEL',
      btnDelete: 'REMOVE'
    }
  };

  const CAT_LABELS_ID = {
    All: 'Semua',
    'Publications & Zines': 'Publikasi & Zine',
    'Art Prints & Posters': 'Art Print & Poster',
    'Apparel & Merchandise': 'Pakaian & Merchandise',
    'Objects & Creative Goods': 'Objek & Produk Kreatif',
    'Limited Editions & Collaborations': 'Edisi Terbatas & Kolaborasi',
    'Books & Artbooks': 'Buku & Artbook',
    'Special Editions': 'Edisi Khusus',
    Exhibition: 'Pameran',
    Workshop: 'Lokakarya',
    'Creative Events': 'Acara Kreatif',
    Collaborations: 'Kolaborasi',
    'Residency & Cultural Projects': 'Residensi & Proyek Budaya',
    'Visual & Design Projects': 'Proyek Visual & Desain',
    'General Inquiries': 'Pertanyaan Umum',
    'Partnership & Collaboration': 'Kemitraan & Kolaborasi',
    'Project Proposals': 'Proposal Proyek',
    'Product & Order Inquiries': 'Produk & Pesanan',
    'Media & Press': 'Media & Pers'
  };

  const EN_DATA = {
    shop: {
      'cp-shop-01': {
        title: 'Line & Space Anthology #01',
        stockLabel: 'In Stock',
        material: '148 pages · Bookpaper 90gsm & Fedrigoni 260gsm Cover · Risograph + Offset Print',
        shipping: 'Dispatched within 2–3 business days in plastic-free protective board mailers.',
        excerpt: 'A compilation of printed works, independent practice essays, and a visual archive spanning Penahitam since 2012 into Circle P.',
        details: [
          'Brings together selected works from a decade of Penahitam alongside the opening chapter of Circle P in one portable anthology volume.',
          'Includes a complete contributor index, archival zine page reproductions, and a two-color risograph tipped-in insert.'
        ],
        variantsEN: { 'Edisi Reguler': 'Regular Edition', 'Edisi Signed + Sisipan Riso': 'Signed Edition + Riso Insert' }
      },
      'cp-shop-02': {
        title: 'Field Notes: Zine Culture',
        stockLabel: 'In Stock',
        material: '76 pages · Saddle-stitched · 100gsm Recycled Stock · 2-color Riso',
        shipping: 'Ships from the studio in 1–2 business days.',
        excerpt: 'Worktable notes, conversations on independent print rooms, and reflections from a decade of DIY publishing.',
        details: [
          'Transcripts of worktable dialogues with zine makers across cities plus practical notes on sustainable self-publishing.'
        ],
        variantsEN: { 'Cetakan Kedua (2025)': 'Second Printing (2025)' }
      },
      'cp-shop-03': {
        title: 'Nocturne Press Riso Print (Ed. 50)',
        stockLabel: 'Edition of 50 · In Stock',
        material: 'Munken Polar Rough 300gsm · Vermilion & Carbon Black Soy Ink · Signed & Numbered',
        shipping: 'Shipped rolled in heavy cardboard tubes (or protective flat box when framed).',
        excerpt: 'Two-layer risograph print exploring the tension between mechanical halftone rasters and raw hand-drawn ink gestures.',
        details: [
          'Strictly limited to 50 numbered sheets printed with our partner studio with no reprints once sold out.'
        ],
        variantsEN: { 'A3 Tanpa Bingkai': 'A3 Unframed', 'A3 + Bingkai Kayu Jati Muda': 'A3 + Young Teak Frame' }
      },
      'cp-shop-04': {
        title: 'Heavyweight Tee: Print Guild',
        stockLabel: 'In Stock',
        material: '240gsm 20s Combed Cotton · Waterbased Discharge Ink · Charcoal / Bone',
        shipping: 'Ships within 2 business days with woven colophon label.',
        excerpt: 'Relaxed-fit heavyweight shirt featuring stamped typography graphics and back edition numbering.',
        details: [
          'Designed for daily studio wear and print sessions with breathable ink absorbed smoothly into the cotton weave.'
        ]
      },
      'cp-shop-05': {
        title: 'Canvas Book Tote & Zine Sleeve',
        stockLabel: 'In Stock',
        material: '14oz Marsoto Canvas · Dedicated A5 Zine Pocket · Double Bartack Stitching',
        shipping: 'Ready to ship from studio.',
        excerpt: 'An everyday studio tote tailored to carry artbooks, A5 zines, and field drawing tools cleanly.',
        details: [
          'Fitted with a padded inner divider to keep softcover books and zine spines crisp in transit.'
        ]
      },
      'cp-shop-06': {
        title: 'Archive Box: Circle P × Print Room',
        stockLabel: '4 Boxes Left',
        material: 'Linen clamshell box · Contains 2 artzines, 3 letterpress postcards & thread-sewn sketchbook',
        shipping: 'Insured delivery with individual numbered certificate.',
        excerpt: 'Collector archive box co-produced by graphic designers, illustrators, and independent letterpress workshops.',
        details: [
          'Hand-assembled in an edition numbered 1 to 30 as a tactile record of cross-medium collaboration.'
        ]
      }
    },
    pubs: {
      'pub-01': {
        title: 'Penahitam × Circle P: Line & Space Anthology #01',
        editionInfo: 'First Printing · 300 Copies · 148 Pages',
        contributors: '18 Cross-Collective Artists, Designers & Writers',
        summary: 'Opening volume bridging a decade-long Penahitam archive with Circle P’s expanded creative platform.',
        body: [
          'Line & Space Anthology #01 documents how drawing, zine making, and self-publishing keep evolving across generations without surrendering autonomy.',
          'Structured into three chapters—Street & Studio Archive (2012–2018), Paper & Media Experiments (2019–2023), and Circle P Open Space—combining rare zine spreads, visual essays, and print production logs.'
        ]
      },
      'pub-02': {
        title: 'Field Notes: Zine Culture & Collective Labor',
        editionInfo: 'Second Printing · 200 Copies · 76 Pages',
        summary: 'Collected transcripts, manual print notes, and inter-city DIY zine distribution maps.',
        body: [
          'Born out of oral documentation inside local zine circles, this pocket volume maps how independent collectives sustain print production without major corporate sponsors.',
          'Each copy is two-color riso printed and saddle-stitched in partner print workshops.'
        ]
      },
      'pub-03': {
        title: 'Special Edition: Letterpress & Experimental Inserts',
        editionInfo: 'Numbered Edition of 30 Boxes · Print Room Collaboration',
        contributors: 'Circle P × Local Print Workshop',
        summary: 'Boxed archive publication testing the boundaries between book object, art print, and archival record.',
        body: [
          'Refusing conventional binding, this edition invites readers to sequence letterpress broadsheets, accordion-fold zines, and curatorial notes themselves.'
        ]
      },
      'pub-04': {
        title: 'Penahitam Artzine Vol. VII — Ink & Photocopy',
        editionInfo: 'Single Run · 250 Copies · Out of Print',
        contributors: '24 Independent Illustrators & Comic Artists',
        summary: 'A pivotal release from the inter-city expansion period of Penahitam’s independent drawing community.',
        body: [
          'Produced with high-contrast photocopy grain and hand-pulled single-color screenprint covers, Vol. VII captures raw Chinese-ink hatching and experimental visual narratives.',
          'Now preserved as a digital archive entry and reading-room copy in the Circle P physical library.'
        ]
      },
      'pub-05': {
        title: 'Practice Journal #03: Beyond the Social Feed',
        editionInfo: 'Digital Editorial & Limited Printed Booklet',
        contributors: 'Circle P Editorial Team',
        summary: 'Introductory essay on why autonomous archiving and dedicated studio websites remain vital for cultural workers.',
        body: [
          'Social media feeds are engineered for speed and amnesia, not lasting memory. This journal unpacks strategies for building a permanent digital home beside physical print practice.'
        ]
      },
      'pub-06': {
        title: 'Penahitam Artzine Vol. II — Small Rooms (2014)',
        editionInfo: 'Debut Run · 100 Copies · Out of Print',
        contributors: 'Penahitam Founders & Early Circle',
        summary: 'Early milestone tracing Penahitam’s leap from intimate living-room gatherings into independent zine publishing.',
        body: [
          'Built from cut-and-pasted hand drawings, song lyrics, and notes on DIY ethics—standing as early proof before expanding into Circle P.'
        ]
      }
    },
    projects: {
      'prj-01': {
        title: 'Reading Room & Zine Exhibition: Moving Lines',
        location: 'Yogyakarta & Jakarta',
        collaborators: 'Circle P, Penahitam, 14 Indie Publishers',
        summary: 'Cross-decade retrospective displaying over 120 zines, original sketchbooks, and an open reading table.',
        narrative: [
          'Designed not as passive gallery walls, but as an active reading room treating independent publishing as both visual artwork and living social archive.',
          'Visitors trace Penahitam releases from 2012 onward alongside new Circle P experiments during nightly book talks.'
        ]
      },
      'prj-02': {
        title: '48-Hour Zine Binding & Publishing Workshop',
        location: 'Collective Studio, Bandung',
        collaborators: 'Circle P × Independent Print Community',
        summary: 'Intensive hands-on workshop guiding illustrators, writers, and designers from raw layout to bound edition in two days.',
        narrative: [
          'Over 48 hours, 20 participants prototype outside commercial print constraints—testing folds, photocopy textures, and two-color risograph runs together.'
        ]
      },
      'prj-03': {
        title: 'Cross-Medium Residency: Paper, Sound & City',
        location: 'Solo — Malang',
        collaborators: '3 Visual Artists, 2 Experimental Musicians',
        summary: 'Three-week residency pairing printmakers and sound designers in a shared production space.',
        narrative: [
          'Resulted in screenprinted graphic scores and live urban archive readings documented openly for community access.'
        ]
      },
      'prj-04': {
        title: 'Visual Identity & Catalogue System: Indie Art Market',
        location: 'Surabaya',
        collaborators: 'Circle P Design Lab × Art Market Collective',
        summary: 'Modular graphic identity, wayfinding signage, and foldout printed catalogue for an independent art & book fair.',
        narrative: [
          'Engineered around a tight two-color grid so everything from flyers to booth signs stays affordable to print locally.'
        ]
      },
      'prj-05': {
        title: 'Open Community Night & Inter-City Zine Swap',
        location: 'Alternative Space, South Jakarta',
        collaborators: 'Penahitam Chapter & Space Partners',
        summary: 'Unjuried open gathering where anyone brings printed matter, trades zines, and starts collaborative dialogues.',
        narrative: [
          'Returning directly to our 2012 ethos—casual, unpretentious, and centered on face-to-face exchange between makers.'
        ]
      }
    },
    essays: {
      'jrn-01': {
        tag: 'Identity & History',
        date: 'November 2026',
        readTime: '4 Min Read',
        title: 'From Penahitam 2012 to Circle P: Expanding Space Without Leaving Roots',
        excerpt: 'How drawing circles, zine culture, and small room gatherings grew into a cross-disciplinary creative platform.',
        paragraphs: [
          'When Penahitam began around 2012, there was no grand business plan—only making work with friends and sharing photocopied sheets across small circles. Out of music, drawing tables, and DIY stubbornness grew a habit of producing independently.',
          'Over ten years later, experiments sparked in those rooms outgrew a single zine format—expanding into exhibitions, residencies, design systems, and limited objects that needed an open shared roof.',
          'Circle P is here not to replace Penahitam, but to widen the worktable—where Penahitam remains alive as a publishing pulse while new cross-disciplinary practices grow side by side.'
        ]
      },
      'jrn-02': {
        tag: 'Archive & Media',
        date: 'October 2026',
        readTime: '3 Min Read',
        title: 'Why We Build a Digital Home Outside Social Algorithms',
        excerpt: 'Notes on timeline amnesia, searchable public archives, and independent cultural sovereignty.',
        paragraphs: [
          'Social platforms help spark conversation, yet they are terrible libraries. Work posted two years ago quickly becomes impossible for new readers or collaborators to find in context.',
          'The official Circle P site serves as a permanent documentation center—letting social channels act as front doors while full print records, project logs, and our store live on sovereign ground.'
        ]
      },
      'jrn-03': {
        tag: 'Print Process',
        date: 'September 2026',
        readTime: '5 Min Read',
        title: 'Behind Anthology #01: Choosing Paper, Ink & Page Rhythm',
        excerpt: 'Re-examining physical material decisions when producing independent print editions in a hyper-digital era.',
        paragraphs: [
          'In making Anthology #01, the decisive moment was never on a monitor—it was holding uncoated sheets to test how risograph soy inks bleed gently along fine hatching lines.',
          'That tactile honesty is what we carry directly into Circle P’s digital presence: bold typography, room to breathe around artwork, and transparent production specs.'
        ]
      }
    },
    calls: {
      'OC-2026-01': {
        status: 'Open until 30 Jan 2027',
        title: 'Contributor Open Call: Experimental Artzine #15',
        desc: 'Inviting illustrators, graphic designers, photographers, and independent writers to submit visual works or short essays on "Growing Rooms".'
      },
      'OC-2026-02': {
        status: 'Rolling Year-Round',
        title: 'Workshop, Screening & Community Zine Swap Proposals',
        desc: 'Open to creative spaces, student collectives, and independent organizers to co-host reading sessions or joint launches.'
      }
    }
  };

  function tr(idText, enText) {
    return state.lang === 'en' ? enText : idText;
  }

  function trCat(key) {
    if (state.lang === 'en') return key;
    return CAT_LABELS_ID[key] || key;
  }

  function loc(group, record) {
    if (!record || state.lang !== 'en') return record;
    const ov = EN_DATA[group] && EN_DATA[group][record.id || record.code];
    if (!ov) return record;
    return { ...record, ...ov };
  }

  function locVariant(item, variantLabel) {
    if (state.lang !== 'en') return variantLabel;
    const ov = EN_DATA.shop[item.id];
    return (ov && ov.variantsEN && ov.variantsEN[variantLabel]) || variantLabel;
  }

  function syncStaticLangDOM() {
    const dict = I18N_STATIC[state.lang] || I18N_STATIC.id;
    document.documentElement.lang = state.lang;
    document.title = dict.docTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });

    const searchInput = document.getElementById('header-search-input');
    if (searchInput) searchInput.placeholder = dict.searchPlaceholder;

    document.querySelectorAll('[data-set-lang]').forEach((btn) => {
      const active = btn.getAttribute('data-set-lang') === state.lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function setLanguage(lang) {
    if (lang !== 'id' && lang !== 'en') return;
    if (state.lang === lang) return;
    state.lang = lang;
    try {
      window.localStorage.setItem('circlep_lang', lang);
    } catch (_) {
      /* ignore storage access errors */
    }
    syncStaticLangDOM();
    renderApp();
    if (document.getElementById('cart-drawer') && document.getElementById('cart-drawer').classList.contains('is-open')) {
      renderConfirmationDrawer();
    }
    showToast(lang === 'en' ? 'Language switched to English' : 'Bahasa diubah ke Bahasa Indonesia');
  }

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
        <text x="24" y="200" font-family="'Space Mono', monospace" font-size="18" fill="#FFFFFF">${safeTitle}</text>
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
    const d = loc('shop', item);
    return `
      <article class="tile-card" data-go="shop" data-id="${d.id}">
        <div class="tile-card__media tile-card__media--34">
          <div class="tile-layer tile-layer--primary">
            ${artworkSVG(d.artVariant, d.title, d.code, d.year, 0)}
          </div>
          <div class="tile-layer tile-layer--hover" aria-hidden="true">
            ${artworkSVG(d.artVariant, d.title, d.code, d.year, 1)}
          </div>
          ${d.stock <= 5 ? `<span class="stamp stamp--accent tile-card__badge">${d.stockLabel}</span>` : ''}
        </div>
        <div class="tile-meta-line">
          <h3 class="tile-meta-line__title">${d.title}</h3>
          <span class="tile-meta-line__right">${formatPrice(d.price)}</span>
        </div>
        <p class="tile-sub">${trCat(d.category)}</p>
      </article>
    `;
  }

  function renderPubTile(pub) {
    const d = loc('pubs', pub);
    return `
      <article class="tile-card" data-go="publishing" data-id="${d.id}">
        <div class="tile-card__media tile-card__media--34">
          <div class="tile-layer tile-layer--primary">
            ${artworkSVG(d.artVariant, d.title, d.code, d.year, 0)}
          </div>
          <div class="tile-layer tile-layer--hover" aria-hidden="true">
            ${artworkSVG(d.artVariant, d.title, d.code, d.year, 1)}
          </div>
          <span class="stamp ${d.status === 'available' ? 'stamp--accent' : 'stamp--cobalt'} tile-card__badge">
            ${d.status === 'available' ? tr('Tersedia · In Print', 'In Print') : tr('Arsip · Out of Print', 'Out of Print')}
          </span>
        </div>
        <div class="tile-meta-line">
          <h3 class="tile-meta-line__title">${d.title}</h3>
          <span class="tile-meta-line__right">${d.year}</span>
        </div>
        <p class="tile-sub">${d.imprint} · ${trCat(d.format)}</p>
      </article>
    `;
  }

  function renderCornerMoverMarkup() {
    return `
      <div class="hero-corner-mover" id="hero-corner-mover" aria-hidden="true">
        <div style="position:relative;display:flex;flex-direction:column;align-items:center;">
          <!-- Official Circle P Logo Medallion riding the flame skateboard/brayer -->
          <div style="width:52%;aspect-ratio:1/1;border-radius:999px;background:#141210;border:2.5px solid #D6241C;padding:8%;box-shadow:0 0 24px rgba(214,36,28,0.65);margin-bottom:-10px;z-index:2;transform:rotate(-5deg);">
            <img src="assets/circle-p-logo-white.png" alt="" style="width:100%;height:100%;object-fit:contain;display:block;" />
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
              <path d="M142,58 C176,52 204,42 228,30 C212,48 202,55 224,60 C196,65 182,70 202,77 C174,74 152,70 135,68 Z" fill="#FF5818" opacity="0.9"/>
            </g>
            <!-- Skateboard / Brayer Deck -->
            <path d="M22,50 Q38,66 64,66 L168,66 Q192,66 206,50 L202,42 Q188,56 168,56 L64,56 Q42,56 28,42 Z" fill="#FFFFFF" stroke="#141210" stroke-width="2"/>
            <!-- Trucks -->
            <rect x="64" y="66" width="14" height="10" fill="#B0B0B0"/>
            <rect x="154" y="66" width="14" height="10" fill="#B0B0B0"/>
            <!-- Spinning Fiery Red Wheels -->
            <g id="corner-wheel-l" style="transform-origin:71px 84px;">
              <circle cx="71" cy="84" r="14" fill="#D6241C" stroke="#FFFFFF" stroke-width="2"/>
              <line x1="71" y1="73" x2="71" y2="95" stroke="#141210" stroke-width="2.5"/>
              <line x1="60" y1="84" x2="82" y2="84" stroke="#141210" stroke-width="2.5"/>
              <circle cx="71" cy="84" r="4" fill="#FFFFFF"/>
            </g>
            <g id="corner-wheel-r" style="transform-origin:161px 84px;">
              <circle cx="161" cy="84" r="14" fill="#D6241C" stroke="#FFFFFF" stroke-width="2"/>
              <line x1="161" y1="73" x2="161" y2="95" stroke="#141210" stroke-width="2.5"/>
              <line x1="150" y1="84" x2="172" y2="84" stroke="#141210" stroke-width="2.5"/>
              <circle cx="161" cy="84" r="4" fill="#FFFFFF"/>
            </g>
          </svg>
        </div>
      </div>
    `;
  }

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
    hoveredCardIdx: -1,
    downCard: null,
    cards: []
  };

  function getVeltoMetrics() {
    const w = window.innerWidth;
    if (w < 640) return { cardW: 148, cardH: 198, radius: 330, flatGap: 14 };
    if (w < 960) return { cardW: 186, cardH: 248, radius: 410, flatGap: 18 };
    return { cardW: 218, cardH: 290, radius: 480, flatGap: 24 };
  }

  // Bespoke typographic specimen glyphs for the experimental manifesto poster
  const EXP_G = {
    G_box: '<svg class="exp-g exp-g--wide" viewBox="0 0 88 100" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="5.2" stroke-linejoin="round" d="M 16,6 L 78,6 L 78,34 M 78,64 L 78,94 L 10,94 L 10,20 L 24,6 Z"/><path fill="none" stroke="currentColor" stroke-width="4.2" d="M 12,92 L 76,8"/><path fill="currentColor" d="M 42,46 L 82,46 L 82,82 C 82,92 72,96 58,96 L 34,96 L 34,82 L 66,82 L 66,58 L 42,58 Z"/></svg>',
    E_pill: '<svg class="exp-g" viewBox="0 0 82 100" aria-hidden="true"><rect x="6" y="4" width="22" height="92" rx="11" fill="currentColor"/><rect x="6" y="4" width="70" height="26" rx="13" fill="currentColor"/><rect x="6" y="37" width="60" height="26" rx="13" fill="currentColor"/><rect x="6" y="70" width="70" height="26" rx="13" fill="currentColor"/></svg>',
    A_swash: '<svg class="exp-g exp-g--swash" viewBox="0 0 92 100" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" d="M -6,28 C 14,2 68,-6 62,14 C 54,40 16,74 -4,98 C 4,84 22,52 54,12 L 72,96"/><path fill="none" stroke="currentColor" stroke-width="5.8" stroke-linecap="round" d="M 55,10 L 73,95"/><path fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" d="M 10,64 C 36,52 64,56 88,44"/></svg>',
    P_flag: '<svg class="exp-g exp-g--wide" viewBox="0 0 102 100" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M 6,4 L 30,4 L 28,96 L 6,96 L 12,86 L 12,14 Z M 24,4 L 98,4 L 98,28 L 24,62 Z M 32,16 L 32,45 L 82,22 L 82,16 Z"/></svg>',
    O_block: '<svg class="exp-g" viewBox="0 0 84 100" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M 6,4 L 78,4 L 78,96 L 6,96 Z M 24,20 C 38,14 66,44 64,72 C 62,88 38,84 22,56 C 14,40 16,24 24,20 Z"/></svg>',
    i_serif: '<svg class="exp-g exp-g--narrow" viewBox="0 0 38 100" aria-hidden="true"><circle cx="19" cy="14" r="7.5" fill="currentColor"/><path fill="currentColor" d="M 8,32 L 24,32 L 24,88 L 32,92 L 32,96 L 6,96 L 6,92 L 14,88 L 14,36 L 8,35 Z"/></svg>',
    O_flower: '<svg class="exp-g exp-g--flower" viewBox="0 0 102 100" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M 51,12 A 38,38 0 1,0 51.1,12 Z M 51,34 A 16,16 0 1,1 50.9,34 Z"/><g fill="currentColor"><circle cx="85.0" cy="50.0" r="12.2"/><circle cx="80.4" cy="67.0" r="12.2"/><circle cx="68.0" cy="79.4" r="12.2"/><circle cx="51.0" cy="84.0" r="12.2"/><circle cx="34.0" cy="79.4" r="12.2"/><circle cx="21.6" cy="67.0" r="12.2"/><circle cx="17.0" cy="50.0" r="12.2"/><circle cx="21.6" cy="33.0" r="12.2"/><circle cx="34.0" cy="20.6" r="12.2"/><circle cx="51.0" cy="16.0" r="12.2"/><circle cx="68.0" cy="20.6" r="12.2"/><circle cx="80.4" cy="33.0" r="12.2"/></g></svg>',
    S_pixel: '<svg class="exp-g" viewBox="0 0 84 100" aria-hidden="true"><g fill="currentColor"><rect x="14.8" y="4.0" width="13.9" height="13.5"/><rect x="28.4" y="4.0" width="13.9" height="13.5"/><rect x="42.0" y="4.0" width="13.9" height="13.5"/><rect x="55.6" y="4.0" width="13.9" height="13.5"/><rect x="1.2" y="17.2" width="13.9" height="13.5"/><rect x="14.8" y="17.2" width="13.9" height="13.5"/><rect x="55.6" y="17.2" width="13.9" height="13.5"/><rect x="69.2" y="17.2" width="13.9" height="13.5"/><rect x="1.2" y="30.4" width="13.9" height="13.5"/><rect x="14.8" y="30.4" width="13.9" height="13.5"/><rect x="14.8" y="43.6" width="13.9" height="13.5"/><rect x="28.4" y="43.6" width="13.9" height="13.5"/><rect x="42.0" y="43.6" width="13.9" height="13.5"/><rect x="55.6" y="43.6" width="13.9" height="13.5"/><rect x="55.6" y="56.8" width="13.9" height="13.5"/><rect x="69.2" y="56.8" width="13.9" height="13.5"/><rect x="1.2" y="70.0" width="13.9" height="13.5"/><rect x="14.8" y="70.0" width="13.9" height="13.5"/><rect x="55.6" y="70.0" width="13.9" height="13.5"/><rect x="69.2" y="70.0" width="13.9" height="13.5"/><rect x="14.8" y="83.2" width="13.9" height="13.5"/><rect x="28.4" y="83.2" width="13.9" height="13.5"/><rect x="42.0" y="83.2" width="13.9" height="13.5"/><rect x="55.6" y="83.2" width="13.9" height="13.5"/></g></svg>',
    R_our: '<svg class="exp-g" viewBox="0 0 86 100" aria-hidden="true"><path fill="currentColor" d="M 8,4 L 24,4 L 24,96 L 8,96 Z M 24,4 C 68,4 78,24 72,44 C 66,56 42,56 24,52 L 24,38 C 46,38 56,34 56,26 C 56,18 46,16 24,16 Z M 26,48 C 66,48 80,66 80,96 L 56,96 C 56,74 44,62 24,62 Z"/></svg>',
    Y_step: '<svg class="exp-g" viewBox="0 0 84 100" aria-hidden="true"><path fill="currentColor" d="M 4,4 L 26,4 L 42,38 L 58,4 L 80,4 L 80,22 L 66,34 L 54,54 L 54,96 L 30,96 L 30,54 L 18,34 L 4,22 Z"/></svg>',
    G_maze: '<svg class="exp-g" viewBox="0 0 88 100" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="6.5" stroke-linecap="square" d="M 74,24 C 64,10 22,8 14,34 C 6,62 18,90 48,92 C 74,94 80,72 80,52 L 46,52 L 46,66"/><path fill="none" stroke="currentColor" stroke-width="5.2" d="M 60,30 C 50,22 28,24 26,42 C 24,62 34,78 52,78 C 66,78 68,66 68,64"/></svg>',
    B_block: '<svg class="exp-g" viewBox="0 0 86 100" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M 6,4 L 68,4 L 80,16 L 80,42 L 70,50 L 82,60 L 82,84 L 68,96 L 6,96 Z M 24,18 L 24,42 L 58,42 L 62,36 L 62,24 L 58,18 Z M 24,56 L 24,82 L 60,82 L 64,76 L 64,62 L 58,56 Z"/></svg>',
    H_dots: '<svg class="exp-g" viewBox="0 0 86 100" aria-hidden="true"><g fill="currentColor"><circle cx="14" cy="14" r="10"/><circle cx="72" cy="14" r="10"/><circle cx="14" cy="32" r="10"/><circle cx="72" cy="32" r="10"/><circle cx="14" cy="50" r="10"/><circle cx="72" cy="50" r="10"/><circle cx="14" cy="68" r="10"/><circle cx="72" cy="68" r="10"/><circle cx="14" cy="86" r="10"/><circle cx="72" cy="86" r="10"/><circle cx="33" cy="50" r="9.5"/><circle cx="53" cy="50" r="9.5"/></g></svg>',
    S_slat: '<svg class="exp-g" viewBox="0 0 76 100" aria-hidden="true"><rect x="6" y="4" width="16" height="54" rx="8" fill="currentColor"/><rect x="6" y="76" width="16" height="20" rx="8" fill="currentColor"/><rect x="28" y="4" width="18" height="24" rx="8" fill="currentColor"/><rect x="28" y="34" width="18" height="32" rx="8" fill="currentColor"/><rect x="28" y="72" width="18" height="24" rx="8" fill="currentColor"/><rect x="52" y="4" width="16" height="20" rx="8" fill="currentColor"/><rect x="52" y="42" width="16" height="54" rx="8" fill="currentColor"/></svg>',
    R_blob: '<svg class="exp-g exp-g--wide" viewBox="0 0 88 100" aria-hidden="true"><path fill="currentColor" d="M 8,4 L 46,4 C 74,4 82,22 82,50 L 52,50 L 52,96 L 34,96 L 34,56 L 26,56 L 26,96 L 8,96 Z"/></svg>',
    Stars: '<svg class="exp-g exp-g--stars" viewBox="0 0 28 100" aria-hidden="true"><g fill="currentColor"><path d="M14,12 L17,22 L27,18 L20,26 L27,34 L17,30 L14,40 L11,30 L1,34 L8,26 L1,18 L11,22 Z"/><path d="M14,58 L17,68 L27,64 L20,72 L27,80 L17,76 L14,86 L11,76 L1,80 L8,72 L1,64 L11,68 Z"/></g></svg>'
  };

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
            <h1 class="velto-headline" id="velto-headline" aria-label="CIRCLE P">
              <span class="sr-only">CIRCLE P</span>
              <svg class="velto-headline__svg" viewBox="-26 -24 912 216" role="img" aria-hidden="true">
                <defs>
                  <pattern id="hero-papercut-grain" width="140" height="140" patternUnits="userSpaceOnUse">
                    <path d="M6.7,138.2 6.3,138.7 5.9,138.2 6.2,137.8zM42.9,127.3 42.6,127.6 42.2,127.2 42.6,127.1zM122.2,92.0 122.0,92.5 121.5,92.0 121.8,91.5zM115.1,96.2 115.0,96.4 114.6,96.2 114.9,95.8zM42.9,124.1 41.1,125.6 40.3,124.4 41.9,122.9zM76.2,41.6 75.1,42.3 73.8,41.9 75.0,40.4zM105.6,54.9 104.9,55.8 104.3,55.3 104.9,54.5zM41.7,46.1 41.1,46.6 40.8,46.1 41.3,46.0zM88.6,26.1 88.1,26.5 87.8,25.9 88.1,25.6zM87.5,57.9 87.0,58.4 86.0,58.0 87.0,57.3zM46.9,43.3 46.0,43.6 45.5,42.8 45.9,42.2zM3.6,63.2 3.2,63.5 2.8,63.2 3.1,62.8zM96.7,17.5 96.2,17.9 95.9,17.3 96.5,16.9zM59.1,133.9 58.7,134.3 58.2,134.0 58.7,133.6zM124.9,4.8 124.5,5.0 124.0,4.7 124.5,4.3zM90.3,123.3 89.3,124.5 88.2,123.9 89.1,123.0zM23.1,70.1 22.1,71.4 20.0,69.7 21.8,68.7zM87.3,106.0 86.9,106.3 86.6,106.1 86.9,105.7zM106.3,20.5 106.1,20.8 105.4,20.6 106.1,20.1zM66.4,96.2 65.8,96.7 65.4,96.2 65.9,95.7zM3.8,113.8 2.8,114.7 2.5,114.0 2.9,113.4zM67.1,109.9 66.5,110.3 65.6,109.9 66.4,109.0zM55.6,39.8 54.8,40.5 54.3,39.7 55.2,39.2zM111.6,75.8 111.0,77.2 110.0,75.9 110.7,75.0zM61.7,58.7 60.8,60.2 60.0,59.0 60.4,58.0zM120.9,5.8 119.7,6.5 119.2,5.6 119.9,4.9zM136.0,92.8 135.7,93.5 135.0,92.9 135.3,92.2zM89.6,115.7 89.2,116.2 88.6,115.8 89.2,115.5zM128.2,21.4 127.7,22.5 126.8,21.8 127.3,21.2zM10.8,113.8 10.3,114.2 9.9,113.8 10.4,113.6zM84.4,53.3 83.7,53.8 83.1,53.3 83.7,52.9zM4.6,76.1 4.0,76.8 3.4,76.0 4.1,75.5zM65.0,123.8 64.6,124.1 64.4,123.9 64.6,123.3zM104.4,49.6 103.5,50.3 102.4,49.8 103.6,48.3zM116.1,96.8 115.4,97.6 115.1,96.8 115.5,96.2zM95.1,73.2 94.4,74.4 93.7,73.4 94.6,72.6zM28.1,111.8 27.8,112.2 27.3,111.9 27.6,111.6zM17.4,138.4 16.2,139.7 15.5,138.9 16.6,138.0zM40.3,57.9 40.1,58.3 39.7,57.9 40.0,57.4zM46.4,64.5 46.1,64.7 45.6,64.3 46.1,64.0zM66.0,0.3 65.5,0.9 64.9,0.5 65.7,-0.2zM110.5,75.2 110.4,75.7 110.0,75.3 110.2,74.9zM19.5,81.3 18.6,82.0 18.2,81.3 18.7,81.0zM78.0,125.5 77.4,125.9 76.6,125.5 77.3,124.7zM42.4,134.9 41.9,135.5 41.8,135.1 41.9,134.7zM40.4,4.9 39.7,5.4 39.1,4.7 39.9,4.5zM42.7,67.1 42.1,67.4 41.5,66.9 41.9,66.4zM19.4,80.9 18.7,81.2 18.0,80.8 18.6,79.9zM21.5,65.6 20.5,66.4 20.0,65.5 20.9,64.3zM20.8,115.8 19.6,116.7 19.0,115.9 19.3,114.9zM78.0,88.4 77.5,89.1 77.0,88.4 77.5,87.9zM95.3,53.3 94.6,53.9 93.8,53.8 94.4,53.1zM71.4,118.7 71.0,119.2 70.4,118.7 71.0,118.2zM91.2,26.4 90.4,27.5 89.2,26.3 90.3,25.5zM77.1,50.0 76.6,50.4 76.1,50.0 76.7,49.6zM53.9,84.6 53.5,84.9 52.9,84.3 53.3,84.0zM140.2,134.8 139.5,135.5 139.2,134.9 139.5,134.1zM18.6,113.4 18.2,114.0 17.7,113.5 18.1,113.2zM65.1,3.9 64.5,4.5 63.5,3.8 64.3,3.2zM52.7,108.8 52.0,109.5 51.4,108.7 51.8,108.3zM124.8,45.1 123.7,46.4 122.3,45.1 124.1,43.7zM90.4,109.1 89.6,110.2 88.8,109.3 89.8,108.5zM74.8,26.7 74.5,27.5 73.9,26.6 74.3,26.0zM137.2,56.9 136.5,57.8 135.5,57.2 136.3,56.4zM119.3,106.1 118.2,106.7 117.8,106.2 118.5,105.2zM61.3,23.6 60.7,24.2 60.4,23.5 60.8,23.1zM138.6,107.2 138.3,107.5 137.9,107.3 138.4,106.7zM85.8,82.6 85.0,83.3 84.7,82.8 85.1,82.2zM78.9,58.0 77.8,58.9 77.6,57.8 78.5,56.9zM39.9,27.6 38.6,28.6 37.8,27.7 38.4,26.7zM139.7,135.9 139.2,136.3 138.8,135.9 139.4,135.3zM95.0,77.0 94.3,77.4 94.1,76.9 94.3,76.5zM72.3,126.1 71.8,126.5 71.6,125.9 71.8,125.6zM126.3,94.3 125.9,94.5 125.4,94.1 125.8,93.9zM66.2,88.2 65.4,89.1 65.1,88.5 65.7,87.8zM41.7,56.5 41.2,57.0 40.7,56.5 41.2,56.1zM11.2,22.7 10.3,23.3 9.8,22.8 10.4,22.1zM126.9,13.0 126.2,13.4 126.0,12.8 126.5,12.6zM52.1,120.0 51.6,120.6 51.3,120.0 51.7,119.7zM73.7,132.9 73.2,133.4 72.8,132.9 73.1,132.6zM10.6,24.1 9.8,24.5 9.3,24.2 10.1,23.6zM28.1,19.9 27.2,21.0 25.9,19.6 26.6,18.8zM95.5,40.2 95.1,40.4 94.6,40.1 95.1,39.2zM91.8,139.7 91.3,140.0 91.1,139.6 91.3,139.4zM89.4,10.5 89.0,11.0 88.0,10.1 89.0,9.8zM44.7,127.0 44.5,127.4 44.1,127.1 44.3,126.5zM123.5,3.9 123.0,4.4 122.8,3.8 123.2,3.6zM112.4,76.2 111.5,76.8 110.8,75.9 111.5,75.5zM21.4,63.0 21.1,63.2 20.5,62.9 21.0,62.5zM44.8,71.4 44.2,71.7 43.6,71.2 44.4,70.8zM82.8,76.7 82.5,76.8 82.2,76.5 82.6,76.2zM89.3,30.6 88.3,31.2 87.5,30.6 88.3,29.9zM139.1,109.5 138.1,110.0 137.2,109.6 138.3,108.4zM126.5,100.5 126.1,101.1 125.5,100.6 126.0,100.4zM22.8,112.2 22.2,112.8 21.6,112.2 22.3,111.5zM100.8,5.7 99.9,6.5 99.3,5.9 99.9,5.3zM3.5,1.3 3.2,1.7 2.7,1.4 3.2,0.8zM70.3,87.4 69.4,88.0 67.8,87.2 69.2,86.0zM135.7,50.3 135.2,50.7 134.8,50.1 135.4,49.7zM22.3,79.1 21.8,79.3 21.3,79.0 21.7,78.8zM2.3,101.6 1.7,102.1 1.4,101.7 1.7,101.4zM81.8,2.4 81.2,3.0 80.8,2.3 81.4,1.9zM12.9,130.0 12.7,131.8 11.0,130.1 12.0,128.8zM19.3,123.2 18.8,124.0 18.1,123.1 18.8,122.6zM4.0,114.2 3.5,114.5 3.1,114.3 3.7,113.9zM40.7,104.0 40.0,104.4 39.6,103.8 40.2,103.5zM30.1,15.0 29.0,15.5 27.8,14.5 28.8,14.2zM139.4,54.6 139.1,55.1 138.5,54.8 138.9,54.1zM39.0,100.5 38.4,101.8 37.2,100.7 38.2,99.7zM31.8,116.3 31.0,117.0 30.5,116.3 31.3,116.0zM95.0,93.7 94.1,94.3 93.8,93.3 94.4,92.7zM134.5,30.4 133.8,30.9 132.7,29.9 133.7,29.3zM49.7,14.4 49.4,15.4 48.9,14.6 49.2,13.7zM59.2,22.0 58.6,22.7 58.1,22.2 58.7,21.6zM76.3,2.1 75.7,2.4 75.0,2.2 75.8,1.4zM36.7,132.0 36.3,132.4 36.1,131.9 36.4,131.6zM13.1,36.8 12.9,37.3 12.3,36.9 12.8,36.5zM125.8,116.1 125.5,116.7 124.9,116.2 125.3,116.0zM128.0,81.8 127.0,82.7 126.7,82.1 127.2,81.5zM41.9,82.6 41.2,83.0 40.6,82.6 41.5,82.1zM62.0,121.1 61.2,121.5 60.6,120.8 61.4,120.2zM65.8,74.5 65.5,74.9 65.1,74.3 65.4,74.1zM51.2,110.2 50.8,110.8 50.2,110.1 50.9,109.3zM4.6,9.5 4.2,9.9 3.6,9.6 4.0,9.2zM86.0,125.8 85.2,126.1 84.6,125.8 85.3,125.2zM132.9,20.2 132.0,21.6 131.1,20.6 131.7,19.4zM104.4,68.9 104.1,69.2 103.6,69.1 104.1,68.4zM2.7,2.6 2.1,3.1 1.7,2.6 2.1,2.3zM62.9,0.2 62.5,0.7 62.2,0.1 62.4,-0.4zM15.3,96.3 14.6,97.1 13.8,96.1 14.5,95.7zM100.4,114.2 99.7,115.1 98.2,114.4 99.6,112.7zM9.4,97.8 9.0,98.4 8.1,97.8 8.6,97.0zM117.9,37.5 116.8,38.1 116.0,37.5 117.0,36.8zM65.7,34.0 65.0,34.6 64.0,33.8 65.2,33.1zM133.0,78.7 132.7,79.3 132.1,78.9 132.5,78.5zM52.5,138.3 52.1,138.8 51.7,138.4 52.1,137.4zM38.8,60.4 38.5,60.7 38.1,60.3 38.5,59.9zM99.4,2.9 98.8,3.2 98.5,2.8 99.0,2.4zM134.2,125.6 133.8,126.2 133.5,125.5 133.8,125.3zM134.1,120.7 133.2,121.8 132.0,121.1 133.2,120.4zM116.1,137.5 115.8,137.8 115.4,137.3 115.8,137.2zM80.0,37.2 79.7,37.6 79.4,37.2 79.7,36.8zM97.2,71.5 96.5,72.1 95.9,71.6 96.5,71.0zM77.6,108.8 76.5,110.4 74.8,109.4 75.8,107.9zM64.0,61.9 63.3,62.5 62.2,61.8 63.6,61.1zM46.5,104.4 45.8,105.3 45.1,104.4 46.0,103.9zM133.3,58.7 132.9,59.3 132.5,58.9 132.9,58.5zM76.2,66.2 75.9,66.5 75.6,66.1 75.8,65.8zM118.9,46.6 118.5,47.0 118.1,46.4 118.6,46.2zM45.0,71.1 44.5,72.3 43.5,71.2 44.6,70.0zM16.2,48.9 15.9,49.2 15.4,48.9 15.9,48.6zM57.8,94.9 57.0,95.8 56.0,95.2 56.6,94.0zM20.1,58.4 19.6,59.1 18.2,58.5 19.3,57.8zM139.0,57.6 138.5,57.9 137.9,57.6 138.3,57.1zM139.5,10.1 139.2,10.6 138.8,10.2 139.0,9.7zM82.7,118.7 82.1,119.0 81.7,118.6 82.2,118.3zM73.5,69.5 72.7,70.3 72.2,69.5 72.8,68.8zM27.9,129.8 26.7,130.9 26.2,130.0 27.1,129.0zM53.2,67.6 52.8,67.9 52.1,67.5 52.7,67.3zM41.3,97.2 41.0,97.4 40.4,97.2 41.0,96.7zM66.8,113.3 66.1,113.9 64.9,112.9 65.9,112.4zM134.2,65.3 133.8,65.7 133.6,65.4 133.9,65.0zM3.2,38.7 2.3,39.2 1.6,38.6 2.3,38.3zM16.2,101.3 15.5,102.5 14.3,101.6 15.8,100.2zM14.7,33.8 14.3,34.4 13.7,34.1 14.2,33.3zM94.1,82.6 93.3,83.4 92.5,82.6 93.3,81.9zM20.5,88.6 19.1,89.5 18.5,88.7 19.6,87.6zM109.8,127.1 109.2,127.9 108.6,127.2 109.3,126.5zM111.4,79.6 110.7,80.6 110.1,79.8 110.8,79.5zM117.7,69.2 117.3,69.7 116.5,69.2 116.9,68.3zM28.2,12.6 27.7,13.0 27.5,12.6 27.6,12.3zM82.1,94.8 81.4,95.2 80.9,94.7 81.5,93.9zM120.6,45.2 120.0,45.5 119.6,45.1 120.1,44.9zM92.6,69.9 92.1,70.2 91.6,69.8 92.1,69.6zM68.5,99.3 67.9,99.7 67.7,99.2 68.0,98.9zM73.3,129.7 72.6,130.1 71.8,129.7 72.7,129.1zM12.7,69.2 12.2,69.9 11.7,69.4 12.2,68.9zM49.5,71.0 49.1,71.5 48.7,71.0 49.1,70.7zM23.8,111.3 23.3,111.9 23.0,111.4 23.3,110.8zM88.1,23.7 87.4,24.5 86.0,23.6 87.0,22.8zM27.6,75.6 27.2,76.0 26.6,75.8 26.9,75.0zM103.2,109.2 102.9,109.5 102.4,109.0 102.7,108.8zM27.1,85.1 26.9,85.6 26.3,85.1 26.6,84.7zM67.0,140.2 66.0,140.5 64.9,139.6 66.2,139.2zM15.6,105.0 15.1,106.2 14.1,104.8 14.8,103.9zM42.9,133.0 42.1,134.0 41.7,132.9 42.1,132.2zM107.7,67.8 107.2,68.1 106.4,67.8 107.0,66.9zM103.6,102.4 103.1,103.0 102.8,102.6 103.1,102.1zM118.5,122.0 118.1,122.4 117.7,121.9 118.1,121.7zM100.0,108.0 98.9,109.0 98.4,107.8 99.1,107.2zM81.3,115.5 81.0,115.8 80.4,115.5 80.9,115.2zM117.6,95.9 117.3,96.5 116.9,96.1 117.1,95.5zM82.7,0.4 82.1,1.0 81.4,0.4 82.1,-0.1zM140.1,52.9 139.7,53.2 139.4,52.9 139.8,52.3zM98.8,107.8 98.3,108.3 98.0,107.9 98.2,107.4zM56.0,19.3 55.6,19.7 55.2,19.1 55.8,18.8zM110.8,18.0 110.2,18.1 109.9,18.0 110.4,17.4zM19.4,90.1 18.7,90.7 18.0,90.1 18.9,89.5zM94.2,113.4 93.8,113.9 93.4,113.5 93.9,113.0zM137.6,77.0 137.2,77.5 136.8,76.8 137.3,76.0zM45.2,127.2 45.1,127.7 44.5,127.1 44.8,126.8zM109.0,9.8 108.6,10.3 108.5,9.9 108.8,9.6zM87.2,139.8 86.8,140.2 86.3,139.7 86.8,139.5zM11.9,123.2 11.4,123.7 10.9,123.2 11.6,122.8zM42.7,121.5 41.8,122.2 41.5,121.6 42.2,120.9zM54.6,39.9 53.9,40.9 52.5,40.4 53.3,39.1zM70.0,29.6 69.6,30.1 69.0,29.3 69.7,28.7zM34.0,61.8 33.2,63.0 32.0,61.6 32.6,61.0zM122.2,3.1 121.9,3.5 121.5,3.2 122.0,2.8zM127.5,126.2 126.9,126.6 126.6,126.1 127.1,125.8zM104.5,81.9 104.1,82.3 103.6,82.0 104.1,81.6zM82.0,108.6 81.6,109.1 81.0,108.6 81.4,108.2zM96.2,71.1 95.6,71.5 95.3,71.0 95.7,70.7zM46.8,26.7 46.3,27.0 45.9,26.7 46.2,26.3zM80.9,22.6 80.0,23.7 79.2,22.7 79.8,22.1zM135.6,25.9 135.4,26.5 134.9,26.0 135.3,25.5zM109.1,13.0 108.0,13.4 106.9,13.1 108.1,12.2zM107.8,29.5 107.5,29.9 107.0,29.6 107.4,29.2zM16.7,28.6 15.9,29.6 14.7,28.7 16.1,27.9zM61.7,86.9 61.0,87.4 60.4,87.0 61.3,86.0zM98.2,67.8 97.5,68.9 96.3,67.8 97.3,67.0zM40.4,135.1 39.5,136.0 38.2,135.3 39.0,134.0zM47.9,25.6 47.5,25.7 47.2,25.4 47.5,25.0zM91.9,21.9 91.5,22.4 90.9,21.8 91.4,21.5zM121.3,64.6 120.6,65.1 119.4,64.7 120.6,63.3zM28.3,62.4 27.8,63.3 27.0,62.5 27.8,62.1zM135.5,98.2 135.0,98.6 134.7,98.2 135.1,98.0zM41.7,30.4 41.1,31.0 40.9,30.3 41.2,30.2zM102.0,56.8 100.9,58.0 99.9,57.0 101.2,55.9zM98.3,68.9 97.0,70.3 96.2,68.9 97.5,67.7zM89.9,100.6 89.1,101.2 88.7,100.7 89.2,100.0zM90.9,135.7 90.2,136.3 89.2,135.5 90.5,134.4zM2.7,50.1 2.2,50.5 1.7,50.1 2.3,49.7zM73.2,88.8 72.9,89.2 72.5,88.7 72.9,88.5zM116.3,59.7 115.7,60.3 115.4,59.7 115.9,59.5zM139.0,47.8 138.4,48.2 138.0,47.8 138.5,47.5zM28.8,5.4 28.1,6.0 27.2,5.6 28.0,4.8zM98.6,14.2 97.4,15.9 95.9,15.0 97.5,13.3zM134.6,120.4 134.1,120.9 133.5,120.3 134.2,119.8zM57.6,105.0 57.1,105.6 56.3,105.1 56.9,104.7zM46.4,6.6 45.2,7.2 44.1,6.7 45.1,6.1zM24.1,14.7 23.8,15.1 23.3,14.6 23.7,14.2zM90.5,68.9 90.2,69.8 89.6,68.9 90.2,68.2zM112.7,49.6 112.0,50.6 111.5,49.7 112.4,48.6zM47.5,56.7 47.0,57.5 46.5,56.9 47.0,56.1zM89.5,17.8 89.2,18.1 88.7,17.9 89.1,17.5zM43.2,67.7 42.8,68.4 42.2,67.7 42.5,67.2zM35.9,82.3 35.1,83.6 33.1,81.9 34.3,81.1zM37.2,68.4 37.0,68.8 36.4,68.3 37.0,67.8zM11.9,15.6 10.7,16.5 10.3,15.5 11.0,14.4zM90.9,42.0 90.8,42.6 90.3,42.0 90.6,41.6zM57.3,56.0 56.9,56.4 56.4,55.8 56.7,55.4zM8.8,69.1 7.9,70.1 7.6,69.2 8.0,68.8zM20.9,0.9 20.4,1.8 19.5,0.7 20.3,0.5zM94.4,67.6 93.8,68.0 93.1,67.5 93.9,66.8zM50.5,45.5 50.0,45.9 49.7,45.3 50.1,44.8zM75.7,120.5 75.4,121.6 73.9,120.4 74.8,119.8zM33.2,119.2 33.0,119.5 32.6,119.0 32.9,118.8zM130.8,22.6 130.0,23.2 129.0,22.8 129.6,21.7zM93.8,126.2 93.5,126.6 93.1,126.1 93.3,125.6zM102.8,105.3 102.3,105.6 102.0,105.3 102.4,104.9zM99.9,100.3 98.6,101.4 97.9,100.4 98.8,99.6zM23.9,30.1 23.5,30.4 23.2,30.1 23.5,29.7zM17.6,90.9 16.9,91.4 16.4,90.6 17.2,90.3zM96.6,33.9 95.8,34.3 95.1,34.1 95.6,33.4zM82.8,28.7 82.0,29.2 81.6,28.6 82.1,27.9zM11.3,33.5 10.5,34.0 10.1,33.6 10.3,32.7zM115.4,33.7 115.1,34.4 114.1,33.6 114.9,33.1zM10.6,62.8 10.2,63.4 9.8,62.9 10.4,62.4zM7.8,117.2 7.3,117.7 6.0,117.0 7.4,115.9zM54.7,135.3 53.5,136.3 53.0,135.6 53.8,134.8zM136.7,80.9 136.0,81.8 135.8,81.1 136.5,80.2zM47.7,9.2 47.1,9.7 46.9,9.3 47.2,9.0zM64.7,29.8 63.9,30.7 63.6,30.1 64.0,29.3zM46.1,30.6 45.6,31.0 45.4,30.8 45.6,30.2zM27.6,67.3 27.4,67.6 26.7,67.1 27.2,66.7zM99.6,3.8 98.8,4.5 98.2,4.1 98.9,3.6zM73.4,91.7 72.8,92.4 72.4,91.6 72.9,91.1zM112.4,28.5 111.9,28.9 111.5,28.5 111.8,28.0zM51.3,115.9 50.8,116.4 50.4,115.7 50.8,115.3zM140.4,79.1 140.0,79.6 139.5,79.2 140.0,78.9zM64.1,10.0 63.7,10.5 62.9,9.7 63.6,9.5zM87.4,34.7 86.5,35.6 85.8,35.0 86.7,34.2zM20.5,3.5 20.2,3.7 19.8,3.6 20.2,3.1zM73.8,117.2 73.3,117.6 73.0,117.4 73.2,116.9zM19.3,34.0 18.8,34.7 18.2,33.8 18.8,33.2zM64.5,8.7 64.0,8.8 63.6,8.5 64.1,8.2zM11.0,68.6 10.6,69.1 10.1,68.5 10.3,67.8zM4.9,133.6 4.7,134.0 4.2,133.6 4.5,133.2zM94.3,62.9 93.9,63.6 92.8,62.4 93.8,61.5zM2.8,84.6 2.3,85.3 1.9,84.4 2.4,83.8zM36.7,138.3 36.0,139.0 35.6,138.6 36.1,137.9zM138.0,30.5 137.8,30.8 137.2,30.2 137.8,29.9zM140.2,88.1 139.8,88.6 139.5,88.2 139.9,87.7zM125.9,81.9 125.1,83.0 123.5,82.1 125.4,81.2zM37.6,4.1 37.1,4.7 36.7,4.2 37.2,3.6zM49.8,96.4 48.9,97.1 48.2,96.0 49.1,95.5zM114.4,9.2 113.6,10.3 112.4,9.1 113.5,8.5zM59.9,2.2 59.4,2.9 58.4,2.0 59.3,1.5zM85.2,82.8 84.8,83.1 84.2,82.7 84.9,82.2zM129.0,62.9 128.4,64.2 127.0,62.9 128.0,62.0zM65.3,64.1 64.8,64.4 64.6,64.0 64.8,63.5zM35.9,26.2 35.4,26.7 34.6,26.4 35.2,25.8zM108.8,17.1 108.5,17.4 108.2,17.0 108.6,16.8zM100.5,107.4 99.9,107.9 99.3,107.2 99.9,106.5zM110.3,109.6 109.8,109.9 109.5,109.6 109.8,109.3zM118.3,123.7 118.0,124.0 117.6,123.6 118.0,123.3zM136.3,8.3 135.4,9.4 134.9,8.3 135.7,7.3zM36.7,114.7 36.4,114.9 35.9,114.8 36.4,114.3zM85.5,24.4 85.1,24.7 84.5,24.5 84.9,23.9zM46.3,103.2 46.0,103.7 45.5,103.4 45.8,103.0zM76.6,117.8 75.8,118.2 75.3,117.6 75.9,117.1zM87.4,47.4 86.5,48.2 85.7,47.6 86.6,46.6zM77.3,106.2 76.3,106.6 75.6,105.7 76.1,105.0zM75.8,47.2 75.5,48.4 74.2,47.5 75.1,46.5zM45.0,134.0 44.0,134.7 43.5,134.2 44.4,133.7zM61.0,54.6 60.6,55.2 60.1,54.6 60.8,54.1zM45.5,106.8 45.1,107.1 44.5,106.6 45.2,106.3zM37.3,124.7 36.7,125.2 36.3,124.8 36.7,124.4zM128.9,71.6 127.6,72.8 126.9,71.7 128.2,70.7zM118.0,25.5 117.6,26.0 117.0,25.4 117.4,24.7zM87.8,5.4 87.1,6.1 86.6,5.0 87.1,4.1zM75.9,37.4 75.5,38.0 75.1,37.5 75.4,37.2zM85.1,58.2 83.6,59.1 82.9,57.6 83.9,57.3zM128.7,107.2 127.7,107.9 127.3,107.1 127.9,106.5zM14.8,32.9 14.4,33.5 14.0,33.2 14.4,32.7zM90.0,93.3 89.4,93.8 88.9,93.2 89.5,92.6zM53.3,69.7 53.1,70.1 52.5,69.8 53.0,69.5zM48.0,40.4 47.5,40.9 47.0,40.6 47.4,40.2zM40.4,27.6 40.1,28.0 39.6,27.6 40.2,27.3zM23.1,130.1 22.6,130.7 22.2,130.1 22.7,130.0zM95.0,103.5 94.5,103.8 93.7,103.4 94.2,102.8zM81.8,57.0 81.5,57.9 80.8,57.0 81.1,56.3zM32.7,70.3 31.8,71.1 31.3,70.3 32.1,69.8zM39.8,74.4 39.5,74.9 38.9,74.7 39.2,74.1zM73.3,22.8 73.1,23.3 72.6,22.9 72.9,22.6zM55.5,13.7 54.8,14.4 54.1,13.7 54.6,13.2zM131.6,21.7 130.8,22.8 129.4,21.4 130.5,20.2zM129.3,44.6 128.8,45.2 128.3,44.7 128.8,44.4zM113.9,66.5 113.6,67.0 113.1,66.5 113.5,66.2zM114.8,46.9 114.3,47.3 113.5,46.7 114.6,46.1zM72.6,1.2 72.2,1.6 71.7,1.2 72.2,1.0zM3.9,55.0 3.2,55.7 2.5,55.2 3.2,54.6zM44.0,91.7 43.8,91.9 43.3,91.5 43.6,91.3zM76.7,137.4 75.7,138.3 74.7,137.6 76.2,136.5zM129.0,29.5 128.5,30.4 127.8,29.8 128.5,28.9zM73.9,81.8 73.4,82.4 73.2,81.9 73.6,81.7zM42.7,118.0 42.0,118.3 41.3,117.6 41.9,117.2zM103.9,101.4 103.3,101.8 103.0,101.5 103.3,100.6zM100.8,43.3 100.1,44.1 99.4,43.4 100.3,43.2zM139.8,94.5 139.3,95.5 138.5,94.5 139.2,93.9zM82.3,124.4 81.6,125.0 80.8,124.9 81.7,124.0zM130.4,134.6 130.1,135.5 129.1,134.6 130.0,134.2zM31.6,16.4 31.2,16.8 30.7,16.6 31.1,16.2zM34.8,105.3 34.3,106.2 33.8,105.5 34.6,104.7zM92.7,107.9 92.1,109.2 91.0,108.2 91.9,107.1zM45.6,44.8 44.8,45.8 43.7,44.9 45.1,43.6zM34.7,7.2 34.4,7.6 34.1,7.3 34.5,7.0zM38.7,10.9 38.5,11.5 37.8,11.2 38.4,10.6zM141.0,75.6 139.8,77.5 138.8,75.9 139.8,74.6zM33.6,35.9 32.4,36.2 31.5,35.8 32.3,34.8zM37.4,133.0 36.9,133.6 36.6,133.2 36.8,132.8zM79.9,118.3 79.3,119.1 78.5,118.4 79.5,117.9zM40.3,55.9 40.0,56.5 39.4,55.9 39.8,55.6zM105.5,98.9 105.3,99.5 105.0,99.0 105.1,98.5zM109.7,23.5 109.3,23.8 108.8,23.7 109.2,23.2zM78.9,25.6 78.0,26.5 77.4,25.6 78.3,25.2zM27.3,44.3 26.9,44.9 26.2,44.4 26.7,43.5zM7.4,30.8 6.7,31.3 5.6,30.7 6.8,29.8zM52.7,88.8 52.3,89.4 51.8,88.8 52.2,88.5zM81.8,40.8 81.0,41.6 79.6,41.0 81.0,40.2zM78.7,49.2 77.9,50.0 77.3,49.5 78.1,48.9zM39.8,23.5 39.3,24.2 38.0,23.7 38.8,22.3zM31.1,79.6 30.8,80.0 30.4,79.7 30.8,79.4zM55.2,132.0 54.7,132.4 54.2,132.0 54.7,131.3zM26.2,72.3 25.2,73.4 24.5,72.5 25.8,71.4zM74.6,55.0 74.4,55.4 73.8,54.7 74.4,54.5zM99.0,40.4 98.5,41.0 98.1,40.6 98.5,40.2zM124.8,90.5 123.5,91.5 122.7,90.3 123.8,89.9zM104.2,18.9 104.0,19.7 103.3,19.0 103.7,18.5zM123.0,30.1 121.7,30.7 121.4,29.7 122.1,28.7zM79.1,107.9 78.0,108.8 76.8,107.8 78.0,107.1zM24.7,114.0 24.3,114.4 23.7,113.8 24.4,113.5zM65.7,49.9 65.1,50.0 64.8,49.7 65.2,49.5zM114.7,47.8 114.0,48.3 113.5,47.8 113.8,47.3zM128.3,56.2 128.0,56.8 127.2,56.5 127.9,55.7zM37.0,77.9 36.4,78.4 35.9,77.9 36.5,77.2zM138.9,112.4 137.9,112.9 137.1,112.3 138.0,110.8zM38.7,133.4 38.3,133.7 37.9,133.4 38.2,132.9zM16.3,140.1 16.1,140.3 15.8,140.1 16.1,139.5zM115.3,12.3 114.8,12.7 114.3,12.3 115.1,11.6zM42.1,40.8 41.8,41.2 41.5,40.8 41.7,40.5zM74.5,23.0 73.3,24.1 72.5,22.8 73.8,22.2zM88.1,36.4 87.3,36.8 86.5,36.2 87.3,35.9zM75.4,92.9 75.0,93.3 74.7,93.1 75.1,92.7zM91.8,134.8 91.4,135.2 91.0,134.7 91.6,134.6zM126.7,65.4 126.5,65.7 126.1,65.5 126.5,65.0zM109.1,139.9 108.3,140.0 107.8,139.6 108.4,139.1zM4.0,36.0 3.4,36.4 2.7,36.2 3.3,35.3zM115.0,32.5 114.8,33.1 114.2,32.7 114.8,32.1zM124.4,74.1 124.0,74.5 123.6,74.1 123.9,73.6zM3.4,121.6 3.1,122.5 2.2,121.4 2.8,121.1zM122.1,48.2 121.7,48.6 121.2,48.2 121.8,48.0zM39.7,53.0 38.9,53.9 38.3,53.1 39.3,52.6zM115.8,118.4 115.3,118.6 114.9,118.4 115.3,118.0zM138.7,98.3 138.1,99.0 137.6,98.4 138.0,97.9zM135.4,132.2 134.7,133.0 133.6,131.9 134.1,130.8zM63.6,33.9 62.7,34.4 62.2,33.8 63.0,33.2zM96.5,44.8 95.6,45.3 95.1,44.8 95.7,44.2zM10.5,105.6 9.7,106.0 9.2,105.4 9.9,105.1zM53.0,73.9 52.4,74.2 52.2,73.7 52.6,73.5zM99.3,65.9 98.1,66.3 97.7,65.8 98.3,64.9zM10.5,34.0 9.9,35.2 8.1,34.3 9.7,32.5zM123.5,66.8 123.0,67.4 122.7,66.7 123.1,66.1zM116.3,54.6 115.8,54.8 114.8,54.5 115.5,54.0zM52.5,68.3 52.1,68.6 51.8,68.2 52.3,67.7zM33.3,128.5 32.7,129.2 31.9,128.4 32.7,128.1zM10.2,50.1 10.0,50.5 9.6,50.2 9.8,49.7zM94.0,124.4 93.7,125.2 93.0,124.2 93.5,123.8zM37.6,131.5 36.9,132.1 36.1,131.5 36.8,131.0zM29.8,45.0 28.6,45.8 27.7,45.3 28.9,44.0zM131.0,121.2 130.8,121.5 130.2,121.2 130.6,120.7zM3.2,38.9 2.7,39.5 1.8,38.8 2.6,38.2zM8.5,4.7 7.5,5.6 6.5,5.0 7.5,4.1zM52.0,99.4 51.4,99.7 50.8,99.4 51.3,98.8zM33.3,100.2 32.9,100.7 32.3,99.9 32.8,99.4zM16.3,24.8 15.4,25.9 15.1,24.7 15.3,23.9zM100.1,123.0 99.5,123.1 99.2,122.8 99.6,122.4zM124.6,55.4 123.7,55.8 123.5,55.1 124.0,54.7zM45.4,64.1 44.8,64.7 43.9,64.4 44.9,63.5zM131.4,99.1 130.0,100.5 129.5,99.4 130.2,98.2zM119.3,60.2 118.9,60.5 118.2,60.3 119.0,59.5zM55.7,46.0 54.3,47.1 53.1,45.3 54.9,44.1zM50.0,16.7 49.7,17.0 49.2,16.9 49.7,16.2zM68.9,84.8 67.7,85.7 67.2,84.8 67.8,84.2zM120.3,33.1 119.8,34.1 119.0,33.4 119.3,32.4zM136.7,75.3 136.3,76.4 135.4,75.4 135.8,74.8zM137.7,99.4 137.2,100.3 136.3,99.4 136.8,98.8zM65.5,61.0 65.0,61.2 64.5,60.8 64.9,60.4zM21.3,72.0 20.6,72.7 20.4,71.9 20.7,71.1zM19.4,53.4 19.1,54.2 18.4,53.5 19.0,52.6zM100.3,40.6 100.0,41.3 99.1,40.4 100.0,40.2zM49.6,83.0 48.8,83.5 48.2,83.2 48.6,82.2zM118.8,50.0 118.5,50.5 118.0,50.2 118.5,49.6zM108.8,60.5 108.2,60.7 107.9,60.3 108.3,60.1zM101.4,87.0 100.9,87.3 100.5,86.8 101.0,86.5zM12.7,138.0 12.2,138.3 12.0,138.1 12.2,137.5zM71.1,66.7 70.6,67.1 70.4,66.6 70.7,66.4zM134.9,98.0 134.7,98.4 134.2,97.9 134.5,97.6zM36.4,47.6 36.0,48.5 35.5,47.5 35.8,46.9zM32.5,21.0 32.1,21.4 31.5,20.9 31.9,20.5zM49.0,12.7 48.6,13.0 48.1,12.6 48.6,12.1zM50.1,89.6 49.6,89.8 49.3,89.4 49.6,89.0zM117.8,49.8 117.4,50.3 117.2,49.7 117.5,49.3zM38.7,119.3 38.3,120.1 37.4,119.6 38.3,119.0zM136.7,122.5 136.4,123.1 136.1,122.6 136.5,122.1zM95.4,45.3 95.0,45.8 94.4,45.4 95.1,45.0zM10.3,86.3 9.6,86.7 8.9,86.2 9.5,85.7zM119.2,58.7 118.7,59.5 118.1,59.0 118.8,58.0zM28.4,36.5 28.3,37.0 27.6,36.7 28.1,36.3z" fill="#262626" opacity="0.52"/>
                  </pattern>
                  <mask id="hero-papercut-mask" maskUnits="userSpaceOnUse" x="-26" y="-24" width="912" height="216">
                    <rect x="-26" y="-24" width="912" height="216" fill="#FFFFFF"/>
                    <rect x="-26" y="-24" width="912" height="216" fill="url(#hero-papercut-grain)"/>
                  </mask>
                  <g id="circle-p-glyphs" fill-rule="evenodd">
                    <path d="M 118,52 L 114,22 L 62,14 L 18,34 L 6,86 L 16,144 L 64,164 L 118,148 L 110,112 L 72,118 L 54,104 L 54,66 L 76,54 Z"/>
                    <path d="M 128,18 L 184,22 L 176,88 L 182,156 L 130,160 L 136,88 Z"/>
                    <path d="M 196,20 L 274,14 C 304,16 312,44 306,72 C 302,90 288,100 270,104 L 310,156 L 266,162 L 240,118 L 238,160 L 194,158 Z M 238,44 L 266,42 C 272,54 268,68 238,70 Z"/>
                    <path d="M 426,48 L 418,18 L 364,18 L 324,42 L 318,98 L 332,150 L 380,162 L 424,144 L 414,108 L 382,116 L 362,102 L 364,66 L 386,54 Z"/>
                    <path d="M 436,18 L 484,14 L 478,112 L 534,104 L 528,156 L 434,160 Z"/>
                    <path d="M 544,20 L 646,16 L 642,54 L 590,58 L 590,72 L 634,68 L 632,100 L 590,102 L 592,118 L 646,112 L 642,158 L 548,162 Z"/>
                    <path d="M 706,16 L 800,10 C 842,14 856,48 850,86 C 844,122 810,132 762,126 L 760,166 L 708,164 Z M 758,44 L 792,42 C 804,58 798,80 758,82 Z"/>
                  </g>
                </defs>
                <g id="velto-headline-extrude">
                  <use href="#circle-p-glyphs" data-ex-depth="1.00" fill="#3e0806" transform="translate(-8, 5)"/>
                  <use href="#circle-p-glyphs" data-ex-depth="0.82" fill="#630f0b" transform="translate(-6.5, 4.1)"/>
                  <use href="#circle-p-glyphs" data-ex-depth="0.64" fill="#8b1711" transform="translate(-5.1, 3.2)"/>
                  <use href="#circle-p-glyphs" data-ex-depth="0.46" fill="#b32018" transform="translate(-3.7, 2.3)"/>
                  <use href="#circle-p-glyphs" data-ex-depth="0.28" fill="#d6241c" transform="translate(-2.2, 1.4)"/>
                  <use href="#circle-p-glyphs" data-ex-depth="0.14" fill="#ea3b2a" transform="translate(-1.1, 0.7)"/>
                </g>
                <use href="#circle-p-glyphs" fill="#FFFFFF" mask="url(#hero-papercut-mask)"/>
              </svg>
            </h1>
            <p class="velto-subtitle" id="velto-subtitle">
              ${tr(
                'Platform penerbitan independen, seni visual, produk kreatif, dan kolaborasi lintas disiplin — tumbuh dari perjalanan Penahitam sejak 2012.',
                'An independent publishing platform, visual art studio, creative editions store, and cross-disciplinary hub — rooted in Penahitam since 2012.'
              )}
            </p>
            <div class="velto-ctas" id="velto-ctas">
              <button type="button" class="btn-velto-sweep" data-go="shop">
                <span class="btn-velto-sweep__bg" aria-hidden="true"></span>
                <span class="btn-velto-sweep__label">
                  <span class="btn-velto-sweep__track">
                    <span>${tr('Jelajahi Shop & Terbitan', 'Explore Shop & Editions')}</span>
                    <span>${tr('Jelajahi Shop & Terbitan', 'Explore Shop & Editions')}</span>
                  </span>
                </span>
                <span class="btn-velto-sweep__circle" aria-hidden="true">→</span>
              </button>

              <button type="button" class="btn-velto-underline" data-go="publishing">
                <span>${tr('Arsip Publishing', 'Publishing Archive')}</span>
                <span class="btn-velto-underline__arrow" aria-hidden="true">↓</span>
              </button>
            </div>
          </div>

          <!-- 3D Orbital Card Carousel (12 Unified Translucent Cards) -->
          <div class="velto-carousel-stage" id="velto-carousel-stage" aria-label="${tr('Etalase 3D Circle P — geser untuk memutar', 'Circle P 3D Display — drag to spin')}">
            <div class="velto-ring" id="velto-ring"></div>
          </div>

          <!-- Initial Hero Bottom Info Bar (Fades out as you scroll) -->
          <div class="velto-bottom-bar" id="velto-bottom-bar">
            <div class="velto-bottom-links">
              <a href="#publishing" class="btn-velto-underline" data-nav="publishing">${tr('Arsip', 'Archive')}</a>
              <a href="#projects" class="btn-velto-underline" data-nav="projects">${tr('Proyek', 'Projects')}</a>
              <a href="#contact" class="btn-velto-underline" data-nav="contact">${tr('Kontak', 'Contact')}</a>
            </div>
            <p class="velto-bottom-bio">
              ${tr(
                'CIRCLE P ADALAH RUANG DIGITAL INDEPENDEN UNTUK ZINE, ARTBOOK, PAMERAN, DAN PERTUKARAN KREATIF.',
                'CIRCLE P IS AN INDEPENDENT DIGITAL SPACE FOR ZINES, ARTBOOKS, EXHIBITIONS, AND CREATIVE EXCHANGE.'
              )}
            </p>
            <button type="button" class="btn-velto-underline velto-scroll-cue" id="velto-scroll-now">
              <span>${tr('Gulir ke Bawah', 'Scroll Now')}</span>
              <span class="btn-velto-underline__arrow" aria-hidden="true">↓</span>
            </button>
          </div>
        </div>
      </section>

      <!-- Dual Marquee Framing Banner + Corner Rolling Emblem -->
      <section class="marquee-banner" id="marquee-section" aria-label="${tr('Pernyataan & Ticker Circle P', 'Circle P Manifesto & Ticker')}">
        <div class="hero-corner-stage" id="hero-corner-stage" style="margin-top:0;padding-top:1rem;background:transparent;">
          ${renderCornerMoverMarkup()}
        </div>

        <div class="marquee-strip">
          <div class="marquee-track">
            <span class="marquee-chunk">${marqueeCopy}</span>
            <span class="marquee-chunk" aria-hidden="true">${marqueeCopy}</span>
          </div>
        </div>

        <div class="marquee-center-statement">
          ${state.lang === 'en' ? `
          <div class="exp-poster" role="region" aria-label="EVOLVING PENAHITAM 2012 INTO THE ECOSYSTEM CIRCLE P THAT GROWS WITH SHARED WORK.">
            <span class="exp-poster__meta">EST. 2012</span>
            <p class="marquee-quote marquee-quote--experimental" aria-hidden="true">
              <span class="exp-row">
                <span class="exp-word">EV${EXP_G.O_block}LV${EXP_G.i_serif}N${EXP_G.G_box}</span>
                <span class="tilted-badge tilted-badge--red exp-badge"><span class="exp-word">${EXP_G.P_flag}ENAHITAM 2${EXP_G.O_block}12</span></span>
              </span>
              <span class="exp-row">
                <span class="exp-word">INT${EXP_G.O_flower}</span>
                <span class="exp-word">TH${EXP_G.E_pill}</span>
                <span class="exp-word">EC${EXP_G.O_flower}SY${EXP_G.S_pixel}TEM</span>
              </span>
              <span class="exp-row">
                <span class="tilted-badge tilted-badge--cream exp-badge"><span class="exp-word">CI${EXP_G.R_our}CLE&nbsp;P</span></span>
                <span class="exp-word">TH${EXP_G.A_swash}T</span>
                <span class="exp-word">${EXP_G.G_maze}R${EXP_G.O_block}W${EXP_G.S_slat}</span>
              </span>
              <span class="exp-row">
                <span class="exp-word">W${EXP_G.i_serif}T${EXP_G.H_dots}</span>
                <span class="exp-word">SHA${EXP_G.R_blob}ED</span>
                <span class="exp-word">WORK.${EXP_G.Stars}</span>
              </span>
            </p>
            <span class="exp-poster__meta">VOL. 01</span>
          </div>
          ` : `
          <div class="exp-poster" role="region" aria-label="MENGEMBANGKAN PENAHITAM 2012 MENJADI EKOSISTEM CIRCLE P YANG TUMBUH BERSAMA KARYA.">
            <span class="exp-poster__meta">EST. 2012</span>
            <p class="marquee-quote marquee-quote--experimental" aria-hidden="true">
              <span class="exp-row">
                <span class="exp-word">M${EXP_G.E_pill}N${EXP_G.G_box}EMB${EXP_G.A_swash}NGKAN</span>
                <span class="tilted-badge tilted-badge--red exp-badge"><span class="exp-word">${EXP_G.P_flag}ENAHITAM 2${EXP_G.O_block}12</span></span>
              </span>
              <span class="exp-row">
                <span class="exp-word">MENJAD${EXP_G.i_serif}</span>
                <span class="exp-word">EK${EXP_G.O_flower}SI${EXP_G.S_pixel}TEM</span>
              </span>
              <span class="exp-row">
                <span class="tilted-badge tilted-badge--cream exp-badge"><span class="exp-word">CI${EXP_G.R_our}CLE&nbsp;P</span></span>
                <span class="exp-word">${EXP_G.Y_step}AN${EXP_G.G_maze}</span>
                <span class="exp-word">TUM${EXP_G.B_block}U${EXP_G.H_dots}</span>
              </span>
              <span class="exp-row">
                <span class="exp-word">BER${EXP_G.S_slat}AMA</span>
                <span class="exp-word">KA${EXP_G.R_blob}YA.${EXP_G.Stars}</span>
              </span>
            </p>
            <span class="exp-poster__meta">VOL. 01</span>
          </div>
          `}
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
          <div class="pillar-strip" style="margin-top:0;" aria-label="${tr('Lima Area Aktivitas Circle P', 'Five Core Pillars of Circle P')}">
            <a href="#publishing" class="pillar-cell" data-nav="publishing">
              <span class="mono-label">${tr('A · Terbitan', 'A · Publishing')}</span>
              <strong class="pillar-cell__title">${tr('Zine & Artbook', 'Zines & Artbooks')}</strong>
              <p class="pillar-cell__desc">${tr('Penerbitan independen Circle P & Penahitam.', 'Independent releases from Circle P & Penahitam.')}</p>
            </a>
            <a href="#projects" class="pillar-cell" data-nav="projects">
              <span class="mono-label">${tr('B · Karya & Agenda', 'B · Creative Works')}</span>
              <strong class="pillar-cell__title">${tr('Proyek & Pameran', 'Projects & Events')}</strong>
              <p class="pillar-cell__desc">${tr('Pameran, workshop, residensi, & dokumentasi.', 'Exhibitions, workshops, residencies & logs.')}</p>
            </a>
            <a href="#shop" class="pillar-cell" data-nav="shop">
              <span class="mono-label">${tr('C · Katalog', 'C · Store')}</span>
              <strong class="pillar-cell__title">${tr('Shop & Edisi', 'Shop & Editions')}</strong>
              <p class="pillar-cell__desc">${tr('Publikasi, art print, dan edisi terbatas.', 'Publications, art prints & limited runs.')}</p>
            </a>
            <a href="#community" class="pillar-cell" data-nav="community">
              <span class="mono-label">${tr('D · Pertukaran', 'D · Exchange')}</span>
              <strong class="pillar-cell__title">${tr('Komunitas', 'Community')}</strong>
              <p class="pillar-cell__desc">${tr('Open call, ruang temu, & pertukaran karya.', 'Open calls, gatherings & creative exchange.')}</p>
            </a>
            <a href="#contact" class="pillar-cell" data-nav="contact">
              <span class="mono-label">${tr('E · Terhubung', 'E · Connect')}</span>
              <strong class="pillar-cell__title">${tr('Kolaborasi', 'Collaboration')}</strong>
              <p class="pillar-cell__desc">${tr('Kemitraan & proyek lintas disiplin.', 'Cross-disciplinary partnerships & inquiries.')}</p>
            </a>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <span class="mono-label">${tr('01 · Rilisan & Produk Terpilih (Arahkan kursor untuk lihat spread)', '01 · Selected Releases & Goods (Hover thumbnail to preview spread)')}</span>
              <h2 class="section-header__title">${tr('Selamat Datang di Shop & Terbitan!', 'Welcome to Shop & Editions!')}</h2>
            </div>
            <button type="button" class="section-header__link" data-go="shop">${tr('Semua Produk →', 'All Products →')}</button>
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
              <span class="mono-label">${tr('02 · Arsip Proyek & Inisiatif', '02 · Project & Initiative Archive')}</span>
              <h2 class="section-header__title">${tr('Proyek Pilihan', 'Featured Projects')}</h2>
            </div>
            <button type="button" class="section-header__link" data-go="projects">${tr('Seluruh Proyek →', 'All Projects →')}</button>
          </div>

          <div class="index-list">
            ${featuredProjects.map((rawPrj) => {
              const prj = loc('projects', rawPrj);
              return `
              <div class="index-row" role="button" tabindex="0" data-go="projects" data-id="${prj.id}">
                <span class="mono-label">${prj.year}</span>
                <strong class="index-row__title">${prj.title}</strong>
                <span class="mono-label index-row__hide-sm">${trCat(prj.category)}</span>
                <span class="mono-label index-row__hide-sm">${prj.location}</span>
                <span class="index-row__arrow">${tr('Detail →', 'Details →')}</span>
              </div>`;
            }).join('')}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <span class="mono-label">${tr('03 · Jurnal & Catatan Proses', '03 · Journal & Process Notes')}</span>
              <h2 class="section-header__title">${tr('Catatan Editorial', 'Editorial Notes')}</h2>
            </div>
            <button type="button" class="section-header__link" data-go="about">${tr('Kisah Penahitam → Circle P', 'Penahitam → Circle P Story')}</button>
          </div>

          <div class="cards-grid-3">
            ${JOURNAL_ESSAYS.map((rawEssay) => {
              const essay = loc('essays', rawEssay);
              return `
              <article class="editorial-panel">
                <div style="display:flex;justify-content:space-between;gap:0.5rem;align-items:center;">
                  <span class="stamp stamp--cobalt">${essay.tag}</span>
                  <span class="mono-label">${essay.readTime}</span>
                </div>
                <h3 class="editorial-panel__title">${essay.title}</h3>
                <p class="editorial-panel__excerpt">${essay.excerpt}</p>
                <div class="editorial-panel__foot">
                  <span class="mono-label">${essay.date}</span>
                  <button type="button" class="section-header__link" data-open-journal="${essay.id}">${tr('Baca →', 'Read →')}</button>
                </div>
              </article>`;
            }).join('')}
          </div>
        </div>
      </section>

      <section class="section section--bordered">
        <div class="container">
          <div class="page-hero__grid" style="align-items:center;">
            <div>
              <span class="mono-label">${tr('04 · Komunitas & Kolaborasi', '04 · Community & Collaboration')}</span>
              <h2 class="section-header__title" style="margin-top:0.5rem;">
                ${tr('Mari Membangun Ruang Bersama.', 'Let’s Build This Space Together.')}
              </h2>
              <p style="color:var(--cream-muted);max-width:56ch;margin-top:0.9rem;">
                ${tr(
                  'Terbuka untuk kontributor zine, lokakarya, pameran bersama, hingga kemitraan jangka panjang yang berbagi semangat independen.',
                  'Open to zine contributors, workshop hosts, joint exhibitions, and long-term creative partners sharing an independent ethos.'
                )}
              </p>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:0.75rem;">
              <button type="button" class="btn btn--cream" data-go="community">${tr('Lihat Open Call', 'View Open Calls')}</button>
              <button type="button" class="btn btn--accent" data-go="contact">${tr('Ajukan Kolaborasi →', 'Start a Collaboration →')}</button>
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
              <span class="mono-label">${tr('02 · Toko Independen', '02 · Independent Store')}</span>
              <h1 class="page-hero__title">${tr('Shop & Edisi', 'Shop & Editions')}</h1>
            </div>
            <p class="page-hero__desc">
              ${tr(
                'Kanal distribusi mandiri untuk publikasi cetak, art print, merchandise, dan edisi kolaborasi terbatas Circle P & Penahitam.',
                'An independent distribution channel for printed matter, risograph art prints, guild apparel, and limited Circle P & Penahitam editions.'
              )}
            </p>
          </div>
        </div>
      </section>

      <div class="filter-bar">
        <div class="container filter-bar__inner">
          <div class="filter-pills" role="group" aria-label="${tr('Filter kategori produk', 'Filter product category')}">
            ${SHOP_CATEGORIES.map((cat) => `
              <button type="button" class="filter-pill ${state.shopCategory === cat ? 'is-active' : ''}" data-shop-filter="${escapeHtml(cat)}">${escapeHtml(trCat(cat))}</button>
            `).join('')}
          </div>
          <span class="mono-label">${filtered.length} ${tr('Item', filtered.length === 1 ? 'Item' : 'Items')}</span>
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
        <div class="thumb-strip" role="group" aria-label="${tr('Pilih tampilan galeri', 'Choose gallery view')}">
          ${[0, 1, 2].map((idx) => `
            <button type="button" class="thumb-btn ${state.gallerySlide === idx ? 'is-active' : ''}" data-pick-slide="${idx}" aria-label="${tr('Tampilan', 'View')} ${idx + 1}">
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
          <div class="gallery-dots" role="group" aria-label="${tr('Navigasi galeri', 'Gallery navigation')}">
            ${[0, 1, 2].map((idx) => `
              <button type="button" class="gallery-dot ${state.gallerySlide === idx ? 'is-active' : ''}" data-pick-slide="${idx}" aria-label="Slide ${idx + 1}"></button>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function renderShopDetail(rawItem) {
    const item = loc('shop', rawItem);
    const activeVariant = state.selectedVariants[item.id] || item.variants[0];
    const rawLinkedPub = item.linkedPubId ? PUBLICATIONS.find((p) => p.id === item.linkedPubId) : null;
    const linkedPub = rawLinkedPub ? loc('pubs', rawLinkedPub) : null;

    return `
      <div class="breadcrumb">
        <div class="container breadcrumb-inner">
          <button type="button" data-go="shop">Shop</button>
          <span class="mono-label">/</span>
          <span class="mono-label">${trCat(item.category)}</span>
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
                <span class="mono-label">${tr('Pilih Variasi / Edisi', 'Select Variant / Edition')}</span>
                <div class="variant-pills">
                  ${item.variants.map((v) => `
                    <button type="button" class="variant-pill ${activeVariant === v ? 'is-active' : ''}" data-pick-variant="${item.id}" data-variant="${escapeHtml(v)}">${escapeHtml(locVariant(rawItem, v))}</button>
                  `).join('')}
                </div>
              </div>

              <div style="margin-top:1.65rem;">
                <button type="button" class="btn btn--cream btn--cta-large btn--full" data-add-detail="${item.id}">
                  ${tr('TAMBAH KE KANTONG', 'ADD TO BAG')}
                </button>
              </div>

              <div class="accordion-group">
                ${renderAccordion('spec', tr('Spesifikasi Material &amp; Cetak', 'Material &amp; Print Specs'), `<p style="margin:0;">${item.material}</p><p style="margin:0.5rem 0 0;">${tr('Tahun rilis:', 'Release year:')} ${item.year} · ${tr('Kode:', 'Code:')} ${item.code}</p>`)}
                ${renderAccordion('ship', tr('Pengiriman &amp; Jaminan Kualitas', 'Shipping &amp; Quality Assurance'), `<p style="margin:0;">${item.shipping}</p><p style="margin:0.5rem 0 0;">${tr('Mendukung Transfer Bank, QRIS, maupun konfirmasi langsung via WhatsApp Admin (Phase 1).', 'Supports Bank Transfer, QRIS, and direct confirmation via Admin WhatsApp (Phase 1).')}</p>`)}
              </div>

              ${linkedPub ? `
                <div class="cross-link-box">
                  <span class="mono-label">${tr('Terhubung dengan Publishing Archive', 'Linked to Publishing Archive')}</span>
                  <strong>${tr('Baca catatan kuratorial, daftar kontributor, dan colophon edisi ini.', 'Read the curatorial notes, contributor list, and colophon for this edition.')}</strong>
                  <div>
                    <button type="button" class="btn btn--outline btn--sm" data-go="publishing" data-id="${linkedPub.id}">
                      ${tr('Buka Arsip Publikasi', 'Open Publication Archive')} (${linkedPub.code}) →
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
              <span class="mono-label">${tr('03 · Penerbitan &amp; Arsip', '03 · Publishing &amp; Archive')}</span>
              <h1 class="page-hero__title">${tr('Arsip Circle P &amp; Penahitam', 'Circle P &amp; Penahitam Archive')}</h1>
            </div>
            <p class="page-hero__desc">
              ${tr(
                'Arsip terbuka seluruh artzine, zine, buku seni, dan edisi editorial sejak 2012. Terhubung langsung ke Shop untuk rilisan yang masih dicetak.',
                'An open archive of every artzine, zine, artbook, and editorial release since 2012—linked directly to the Shop for titles still in print.'
              )}
            </p>
          </div>
        </div>
      </section>

      <div class="filter-bar">
        <div class="container filter-bar__inner">
          <div style="display:flex;flex-direction:column;gap:0.6rem;">
            <div class="filter-pills">
              ${PUB_IMPRINTS.map((imp) => `
                <button type="button" class="filter-pill ${state.pubImprint === imp ? 'is-active' : ''}" data-pub-imprint="${escapeHtml(imp)}">${escapeHtml(imp === 'All' ? trCat('All') : imp)}</button>
              `).join('')}
            </div>
            <div class="filter-pills">
              ${PUB_FORMATS.map((fmt) => `
                <button type="button" class="filter-pill ${state.pubFormat === fmt ? 'is-active' : ''}" data-pub-format="${escapeHtml(fmt)}">${escapeHtml(trCat(fmt))}</button>
              `).join('')}
            </div>
          </div>
          <span class="mono-label">${filtered.length} ${tr('Entri Arsip', 'Archive Entries')}</span>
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

  function renderPublishingDetail(rawPub) {
    const pub = loc('pubs', rawPub);
    const rawLinkedProduct = pub.linkedProductId ? SHOP_ITEMS.find((s) => s.id === pub.linkedProductId) : null;
    const linkedProduct = rawLinkedProduct ? loc('shop', rawLinkedProduct) : null;

    return `
      <div class="breadcrumb">
        <div class="container breadcrumb-inner">
          <button type="button" data-go="publishing">${tr('Terbitan', 'Publishing')}</button>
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
                  ${pub.status === 'available' ? tr('Tersedia di Shop', 'Available in Shop') : tr('Arsip · Out of Print', 'Archive · Out of Print')}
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
                    ${tr('TAMBAH KE KANTONG', 'ADD TO BAG')} — ${formatPrice(linkedProduct.price)}
                  </button>
                  <button type="button" class="btn btn--outline btn--full" data-go="shop" data-id="${linkedProduct.id}">
                    ${tr('Lihat Halaman Produk di Shop →', 'View Product Page in Shop →')}
                  </button>
                </div>
              ` : `
                <div class="cross-link-box">
                  <span class="mono-label">${tr('Catatan Arsip', 'Archive Note')}</span>
                  <strong>${tr('Edisi cetak fisik telah habis (Out of Print) dan dirawat sebagai arsip dokumentasi Penahitam / Circle P.', 'Physical print edition is Out of Print and preserved as part of the Penahitam / Circle P documentary archive.')}</strong>
                  <div>
                    <button type="button" class="btn btn--outline btn--sm" data-go="contact">${tr('Ajukan Akses Riset / Pameran →', 'Request Research / Exhibition Access →')}</button>
                  </div>
                </div>
              `}

              <div class="accordion-group">
                ${renderAccordion('colophon', tr('Colophon &amp; Informasi Edisi', 'Colophon &amp; Edition Info'), `
                  <p style="margin:0;"><strong>${tr('Kode Katalog:', 'Catalog Code:')}</strong> ${pub.code}</p>
                  <p style="margin:0.4rem 0 0;"><strong>${tr('Format &amp; Tahun:', 'Format &amp; Year:')}</strong> ${trCat(pub.format)} (${pub.year})</p>
                  <p style="margin:0.4rem 0 0;"><strong>${tr('Edisi:', 'Edition:')}</strong> ${pub.editionInfo}</p>
                  <p style="margin:0.4rem 0 0;"><strong>${tr('Kontributor:', 'Contributors:')}</strong> ${pub.contributors}</p>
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
              <span class="mono-label">${tr('04 · Dokumentasi &amp; Karya Budaya', '04 · Documentation &amp; Cultural Works')}</span>
              <h1 class="page-hero__title">${tr('Proyek &amp; Inisiatif', 'Projects &amp; Initiatives')}</h1>
            </div>
            <p class="page-hero__desc">
              ${tr(
                'Rekam jejak pameran, lokakarya, residensi seni, proyek visual, dan kolaborasi lintas disiplin yang dijalankan Circle P bersama jejaringnya.',
                'An index of exhibitions, workshops, art residencies, visual systems, and cross-disciplinary collaborations run by Circle P and partners.'
              )}
            </p>
          </div>
        </div>
      </section>

      <div class="filter-bar">
        <div class="container filter-bar__inner">
          <div class="filter-pills">
            ${PROJECT_CATEGORIES.map((cat) => `
              <button type="button" class="filter-pill ${state.projectCategory === cat ? 'is-active' : ''}" data-project-filter="${escapeHtml(cat)}">${escapeHtml(trCat(cat))}</button>
            `).join('')}
          </div>

          <div class="view-toggle" role="group" aria-label="${tr('Mode tampilan proyek', 'Project view mode')}">
            <button type="button" class="${state.projectViewMode === 'grid' ? 'is-active' : ''}" data-project-view="grid">${tr('Grid', 'Grid')}</button>
            <button type="button" class="${state.projectViewMode === 'index' ? 'is-active' : ''}" data-project-view="index">${tr('Indeks', 'Index')}</button>
          </div>
        </div>
      </div>

      <section class="section">
        <div class="container">
          ${state.projectViewMode === 'grid' ? `
            <div class="cards-grid-2">
              ${filtered.map((rawPrj) => {
                const prj = loc('projects', rawPrj);
                return `
                <article class="tile-card" data-go="projects" data-id="${prj.id}">
                  <div class="tile-card__media tile-card__media--43">
                    <div class="tile-layer tile-layer--primary">
                      ${artworkSVG(prj.artVariant, prj.title, prj.code, prj.year)}
                    </div>
                    <span class="stamp stamp--cream tile-card__badge">${prj.year} · ${trCat(prj.category)}</span>
                  </div>
                  <div class="tile-meta-line">
                    <h3 class="tile-meta-line__title" style="font-size:1.15rem;">${prj.title}</h3>
                    <span class="tile-meta-line__right">${prj.year}</span>
                  </div>
                  <p class="tile-sub">${prj.location} · ${prj.collaborators}</p>
                </article>`;
              }).join('')}
            </div>
          ` : `
            <div class="index-list">
              ${filtered.map((rawPrj) => {
                const prj = loc('projects', rawPrj);
                return `
                <div class="index-row" role="button" tabindex="0" data-go="projects" data-id="${prj.id}">
                  <span class="mono-label">${prj.year}</span>
                  <strong class="index-row__title">${prj.title}</strong>
                  <span class="mono-label index-row__hide-sm">${trCat(prj.category)}</span>
                  <span class="mono-label index-row__hide-sm">${prj.collaborators}</span>
                  <span class="index-row__arrow">${tr('Detail →', 'Details →')}</span>
                </div>`;
              }).join('')}
            </div>
          `}
        </div>
      </section>
    `;
  }

  function renderProjectDetail(rawPrj) {
    const prj = loc('projects', rawPrj);
    const rawLinkedPub = prj.linkedPubId ? PUBLICATIONS.find((p) => p.id === prj.linkedPubId) : null;
    const linkedPub = rawLinkedPub ? loc('pubs', rawLinkedPub) : null;

    return `
      <div class="breadcrumb">
        <div class="container breadcrumb-inner">
          <button type="button" data-go="projects">${tr('Proyek', 'Projects')}</button>
          <span class="mono-label">/</span>
          <span class="mono-label">${trCat(prj.category)}</span>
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
              <p class="mono-label" style="margin:0.85rem 0 0;">${tr('Plate Dokumentasi', 'Documentation Plate')} · ${prj.location} (${prj.year})</p>
            </div>

            <div>
              <span class="stamp stamp--accent">${trCat(prj.category)}</span>
              <h1 class="detail-title">${prj.title}</h1>
              <p style="margin-top:1rem;font-size:1.05rem;color:var(--cream);">${prj.summary}</p>

              <div style="margin-top:1rem;display:grid;gap:0.85rem;color:var(--cream-muted);">
                ${prj.narrative.map((p) => `<p style="margin:0;">${p}</p>`).join('')}
              </div>

              <div class="accordion-group">
                ${renderAccordion('spec', tr('Informasi Pelaksanaan &amp; Kolaborator', 'Program Notes &amp; Collaborators'), `
                  <p style="margin:0;"><strong>${tr('Tahun:', 'Year:')}</strong> ${prj.year}</p>
                  <p style="margin:0.4rem 0 0;"><strong>${tr('Lokasi:', 'Location:')}</strong> ${prj.location}</p>
                  <p style="margin:0.4rem 0 0;"><strong>${tr('Kolaborator:', 'Collaborators:')}</strong> ${prj.collaborators}</p>
                `)}
              </div>

              ${linkedPub ? `
                <div class="cross-link-box">
                  <span class="mono-label">${tr('Publikasi Terkait Proyek Ini', 'Related Publication')}</span>
                  <strong>${linkedPub.title}</strong>
                  <div>
                    <button type="button" class="btn btn--cream btn--sm" data-go="publishing" data-id="${linkedPub.id}">
                      ${tr('Buka Arsip Publikasi →', 'Open Publication Archive →')}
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
              <span class="mono-label">${tr('05 · Komunitas &amp; Pertukaran Kreatif', '05 · Community &amp; Creative Exchange')}</span>
              <h1 class="page-hero__title">${tr('Kultur Kerja Bersama', 'Collective Work Culture')}</h1>
            </div>
            <p class="page-hero__desc">
              ${tr(
                'Ruang pertemuan terbuka bagi individu, kolektif, seniman, desainer, dan penerbit independen untuk bertukar gagasan, mengikuti open call, dan merancang proyek bersama.',
                'An open meeting ground for individuals, collectives, artists, designers, and indie publishers to swap ideas, join open calls, and initiate projects together.'
              )}
            </p>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="cards-grid-3">
            <div class="editorial-panel">
              <span class="mono-label">${tr('Prinsip 01', 'Principle 01')}</span>
              <h3 class="editorial-panel__title">${tr('Mulai Tanpa Menunggu', 'Start Without Waiting')}</h3>
              <p class="editorial-panel__excerpt">${tr('Berakar dari kultur DIY Penahitam: kreativitas dapat bergerak dari sumber daya yang ada tanpa harus menunggu pengakuan institusi besar.', 'Rooted in Penahitam’s DIY culture: creative practice starts with available resources rather than waiting for institutional permission.')}</p>
            </div>
            <div class="editorial-panel">
              <span class="mono-label">${tr('Prinsip 02', 'Principle 02')}</span>
              <h3 class="editorial-panel__title">${tr('Pertukaran Lintas Disiplin', 'Cross-Disciplinary Exchange')}</h3>
              <p class="editorial-panel__excerpt">${tr('Menghubungkan seni visual, desain grafis, penerbitan cetak, musik, serta praktik sosial dalam ruang dialog yang setara.', 'Bridging visual art, graphic design, independent print, sound, and social practice on equal collaborative footing.')}</p>
            </div>
            <div class="editorial-panel">
              <span class="mono-label">${tr('Prinsip 03', 'Principle 03')}</span>
              <h3 class="editorial-panel__title">${tr('Terbuka &amp; Berkelanjutan', 'Open &amp; Sustainable')}</h3>
              <p class="editorial-panel__excerpt">${tr('Fokus pada pertemuan nyata dan proyek bermakna—bukan sekadar forum digital yang pasif.', 'Focused on tangible real-world gatherings and meaningful editions rather than passive online feeds.')}</p>
            </div>
          </div>
        </div>
      </section>

      <section class="section section--surface">
        <div class="container">
          <div class="detail-layout">
            <div>
              <span class="mono-label">${tr('Open Call &amp; Program Berjalan', 'Open Calls &amp; Ongoing Programs')}</span>
              <h2 class="section-header__title" style="margin-bottom:1.5rem;">${tr('Peluang Partisipasi', 'Ways to Participate')}</h2>
              <div style="display:grid;gap:1.15rem;">
                ${OPEN_CALLS.map((rawOc) => {
                  const oc = loc('calls', rawOc);
                  return `
                  <div class="editorial-panel" style="background:var(--bg);">
                    <div style="display:flex;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;">
                      <span class="mono-label">${oc.code}</span>
                      <span class="stamp stamp--accent">${oc.status}</span>
                    </div>
                    <h3 class="editorial-panel__title">${oc.title}</h3>
                    <p class="editorial-panel__excerpt">${oc.desc}</p>
                  </div>`;
                }).join('')}
              </div>
            </div>

            <div class="editorial-panel" style="padding:1.75rem;">
              <span class="mono-label">${tr('Ajukan Keterlibatan', 'Submit Involvement')}</span>
              <h2 class="section-header__title" style="font-size:1.55rem;margin-bottom:0.75rem;">${tr('Formulir Pertukaran &amp; Open Call', 'Exchange &amp; Open Call Form')}</h2>
              ${state.communitySubmitted ? `
                <div class="form-success-box">
                  <strong style="display:block;margin-bottom:0.35rem;">${tr('Ajuan Partisipasi Diterima (Simulasi)', 'Submission Received (Simulation)')}</strong>
                  <p style="margin:0;font-size:0.92rem;color:var(--cream-soft);">${tr('Terima kasih telah berbagi gagasan dengan Circle P. Tim kuratorial akan meninjau pengajuan Anda dan menghubungi kembali melalui email.', 'Thank you for sharing your idea with Circle P. Our curatorial team will review your proposal and follow up via email.')}</p>
                  <button type="button" class="btn btn--outline btn--sm" style="margin-top:1rem;" id="reset-community-form">${tr('Kirim Ajuan Lain', 'Send Another Submission')}</button>
                </div>
              ` : `
                <form class="form-stack" id="community-form">
                  <div class="field">
                    <label for="comm-name">${tr('Nama / Kolektif', 'Name / Collective')}</label>
                    <input id="comm-name" type="text" required placeholder="${tr('Contoh: Studio Garis / Raka Pratama', 'e.g. Studio Garis / Alex Rivera')}" />
                  </div>
                  <div class="field">
                    <label for="comm-email">${tr('Email Kontak', 'Contact Email')}</label>
                    <input id="comm-email" type="email" required placeholder="${tr('nama@domain.com', 'you@domain.com')}" />
                  </div>
                  <div class="field">
                    <label for="comm-type">${tr('Jenis Partisipasi', 'Participation Type')}</label>
                    <select id="comm-type">
                      <option>${tr('Open Call Kontributor Artzine #15', 'Contributor Open Call: Artzine #15')}</option>
                      <option>${tr('Usulan Workshop / Ruang Baca', 'Workshop / Reading Room Proposal')}</option>
                      <option>${tr('Pertukaran Zine &amp; Arsip', 'Zine &amp; Archive Exchange')}</option>
                      <option>${tr('Inisiatif Komunitas Lintas Kota', 'Inter-City Community Initiative')}</option>
                    </select>
                  </div>
                  <div class="field">
                    <label for="comm-msg">${tr('Ringkasan Gagasan / Tautan Portofolio', 'Brief Proposal / Portfolio Link')}</label>
                    <textarea id="comm-msg" rows="4" required placeholder="${tr('Ceritakan singkat gagasan atau karya yang ingin Anda bawa...', 'Tell us briefly about the work or program you want to propose...')}"></textarea>
                  </div>
                  <button type="submit" class="btn btn--cream btn--full">${tr('Kirim Pengajuan →', 'Submit Proposal →')}</button>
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
              <span class="mono-label">${tr('06 · Tentang Circle P', '06 · About Circle P')}</span>
              <h1 class="page-hero__title">${tr('Dari Penahitam Menuju Circle P', 'From Penahitam to Circle P')}</h1>
            </div>
            <p class="page-hero__desc">
              ${tr(
                'Circle P bukan pengganti Penahitam, melainkan perluasan ruang untuk merangkul seni, desain, penerbitan independen, produk kreatif, dan kerja budaya lintas disiplin.',
                'Circle P does not replace Penahitam—it widens the table to embrace visual art, design, independent publishing, creative goods, and cross-disciplinary work.'
              )}
            </p>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <span class="mono-label">${tr('Perjalanan Lebih Dari Satu Dekade', 'Over a Decade of Independent Work')}</span>
              <h2 class="section-header__title">${tr('Garis Waktu Ekosistem', 'Ecosystem Timeline')}</h2>
            </div>
            <span class="hand-note">${tr('tidak pernah terputus dari akarnya', 'never severed from its roots')}</span>
          </div>

          <div class="timeline-grid">
            <div class="timeline-item">
              <div class="timeline-item__year">2012</div>
              <h3 class="timeline-item__title">${tr('Lahirnya Penahitam', 'Origins of Penahitam')}</h3>
              <p style="margin:0;color:var(--cream-muted);font-size:0.93rem;">${tr('Berangkat dari ruang-ruang kecil dan pertemanan: pertemuan antara seni gambar, desain grafis, zine culture, musik, dan etos DIY.', 'Started in small rooms and friendships—where drawing, graphic design, zine culture, music, and DIY ethics converged.')}</p>
            </div>
            <div class="timeline-item">
              <div class="timeline-item__year">2015–2023</div>
              <h3 class="timeline-item__title">${tr('Artzine, Pameran &amp; Jejaring', 'Artzines, Shows &amp; Network')}</h3>
              <p style="margin:0;color:var(--cream-muted);font-size:0.93rem;">${tr('Berkembang melalui seri Penahitam Artzine, pameran keliling, workshop, dan pertemuan komunitas lintas kota secara independen.', 'Expanded through the Penahitam Artzine series, touring exhibitions, binding workshops, and autonomous inter-city gatherings.')}</p>
            </div>
            <div class="timeline-item">
              <div class="timeline-item__year">${tr('Kini', 'Present')}</div>
              <h3 class="timeline-item__title">${tr('Perluasan Ruang Circle P', 'Circle P Expansion')}</h3>
              <p style="margin:0;color:var(--cream-muted);font-size:0.93rem;">${tr('Penahitam terus hidup di ranah penerbitan &amp; komunitas, sementara Circle P membuka wadah lebih luas untuk karya, produk, residensi, dan kolaborasi.', 'Penahitam beats on inside publishing and community circuits, while Circle P opens a broader roof for goods, residencies, and collaborations.')}</p>
            </div>
          </div>
        </div>
      </section>

      <section class="section section--surface">
        <div class="container">
          <div class="detail-layout">
            <div>
              <span class="mono-label">${tr('Hubungan Circle P &amp; Penahitam', 'Circle P × Penahitam Connection')}</span>
              <h2 class="section-header__title" style="margin-top:0.4rem;">${tr('Dua Napas dalam Satu Ekosistem', 'Two Breaths, One Ecosystem')}</h2>
              <p style="margin-top:1rem;color:var(--cream-soft);">
                ${tr(
                  'Penahitam adalah sejarah sekaligus denyut yang tetap aktif pada jalur <em>independent publishing</em>, <em>artzine</em>, dan kultur komunitas. Circle P tumbuh dari pengalaman tersebut untuk menjawab kebutuhan akan payung yang lebih fleksibel—tidak terbatas pada satu medium atau satu komunitas saja.',
                  'Penahitam is both our lineage and a living pulse across independent publishing, artzines, and community culture. Circle P grew directly from that journey to create a flexible platform spanning mediums without boundaries.'
                )}
              </p>
              <p style="color:var(--cream-muted);">
                ${tr(
                  'Di website ini, keduanya tidak dipisahkan secara kaku: arsip Penahitam sejak 2012 dirawat sejajar dengan rilisan terbaru Circle P agar generasi pembaca dan kolaborator baru dapat memahami konteks utuhnya.',
                  'On this site, the two are never walled apart: Penahitam archives since 2012 sit alongside the newest Circle P editions so readers and collaborators can explore the full continuum.'
                )}
              </p>
            </div>

            <div class="editorial-panel" style="padding:1.75rem;">
              <span class="mono-label">${tr('Pengelola &amp; Kontak Resmi', 'Stewards &amp; Official Contact')}</span>
              <h3 class="editorial-panel__title" style="font-size:1.4rem;">${tr('Struktur Tim &amp; Kuratorial', 'Editorial &amp; Curatorial Structure')}</h3>
              <div class="accordion-group" style="margin-top:0.5rem;">
                <div class="accordion-item" style="padding-block:0.85rem;">
                  <span class="mono-label">Publishing &amp; Archive</span>
                  <div style="margin-top:0.2rem;">${tr('Tim Editorial Penahitam / Circle P', 'Penahitam / Circle P Editorial Team')}</div>
                </div>
                <div class="accordion-item" style="padding-block:0.85rem;">
                  <span class="mono-label">Projects &amp; Culture</span>
                  <div style="margin-top:0.2rem;">${tr('Program, Pameran &amp; Residensi', 'Programs, Exhibitions &amp; Residencies')}</div>
                </div>
                <div class="accordion-item" style="padding-block:0.85rem;">
                  <span class="mono-label">Store &amp; Distribution</span>
                  <div style="margin-top:0.2rem;">${tr('Pengelolaan Produk &amp; Pengiriman', 'Editions Management &amp; Dispatch')}</div>
                </div>
                <div class="accordion-item" style="padding-block:0.85rem;border-bottom:0;">
                  <span class="mono-label">${tr('Email Resmi', 'Official Email')}</span>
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

    const hints = state.lang === 'en' ? {
      'General Inquiries': 'General questions regarding Circle P, the Penahitam archive, or upcoming events.',
      'Partnership & Collaboration': 'Partnership opportunities with brands, independent spaces, institutions, or long-term peers.',
      'Project Proposals': 'Exhibition proposals, residencies, binding workshops, or cross-disciplinary initiatives.',
      'Product & Order Inquiries': 'Support with publication orders, international shipping, or limited collector runs.',
      'Media & Press': 'Press kits, interview requests, or editorial documentation inquiries.'
    } : {
      'General Inquiries': 'Pertanyaan umum mengenai Circle P, arsip Penahitam, atau aktivitas mendatang.',
      'Partnership & Collaboration': 'Peluang kerja sama dengan brand, ruang kreatif, institusi, maupun partner jangka panjang.',
      'Project Proposals': 'Ajuan program pameran, residensi, workshop, atau proyek lintas disiplin.',
      'Product & Order Inquiries': 'Bantuan pemesanan publikasi, pengiriman internasional, atau stok edisi terbatas.',
      'Media & Press': 'Permintaan materi publikasi, wawancara, atau dokumentasi pers.'
    };

    const topicLabel = trCat(state.contactTopic);

    return `
      <section class="page-hero">
        <div class="container">
          <div class="page-hero__grid">
            <div>
              <span class="mono-label">${tr('07 · Pusat Korespondensi', '07 · Communication Hub')}</span>
              <h1 class="page-hero__title">${tr('Kontak &amp; Ajuan', 'Contact &amp; Inquiries')}</h1>
            </div>
            <p class="page-hero__desc">
              ${tr(
                'Pintu masuk resmi untuk pertanyaan umum, kerja sama, proposal proyek, pesanan produk, dan korespondensi media.',
                'Direct channel for general questions, partnerships, project proposals, store orders, and press correspondence.'
              )}
            </p>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="detail-layout">
            <div>
              <span class="mono-label">${tr('Pilih Keperluan Anda', 'Choose Your Subject')}</span>
              <h2 class="section-header__title" style="font-size:1.75rem;margin:0.4rem 0 1rem;">${tr('Topik Korespondensi', 'Inquiry Topic')}</h2>
              <div class="filter-pills" style="margin-bottom:1.25rem;">
                ${topics.map((t) => `
                  <button type="button" class="filter-pill ${state.contactTopic === t ? 'is-active' : ''}" data-contact-topic="${escapeHtml(t)}">${escapeHtml(trCat(t))}</button>
                `).join('')}
              </div>

              <div class="editorial-panel" style="margin-bottom:1.5rem;">
                <span class="mono-label">${tr('Fokus Topik Terpilih', 'Selected Topic Focus')}</span>
                <p style="margin:0;font-size:0.95rem;color:var(--cream);">${hints[state.contactTopic]}</p>
              </div>

              <div class="editorial-panel">
                <span class="mono-label">${tr('Email Resmi', 'Official Email')}</span>
                <a href="mailto:cygnuslab.arts@gmail.com" style="font-weight:700;color:var(--accent);text-decoration:underline;">cygnuslab.arts@gmail.com</a>
                <span class="mono-label" style="margin-top:0.5rem;">${tr('WhatsApp Admin · Waktu respon 1–3 hari kerja', 'Admin WhatsApp · Typical reply in 1–3 business days')}</span>
              </div>
            </div>

            <div class="editorial-panel" style="padding:1.75rem;">
              <span class="mono-label">${tr('Kirim Pesan', 'Send Message')} · ${escapeHtml(topicLabel)}</span>
              <h2 class="section-header__title" style="font-size:1.55rem;margin:0.35rem 0 1rem;">${tr('Formulir Kontak', 'Contact Form')}</h2>
              ${state.contactSubmitted ? `
                <div class="form-success-box">
                  <strong style="display:block;margin-bottom:0.35rem;">${tr('Pesan Terkirim (Simulasi Prototype)', 'Message Sent (Prototype Simulation)')}</strong>
                  <p style="margin:0;font-size:0.92rem;color:var(--cream-soft);">${tr('Pesan Anda untuk kategori', 'Your message for category')} <strong>${escapeHtml(topicLabel)}</strong> ${tr('telah disiapkan menuju', 'has been prepared for')} <code>cygnuslab.arts@gmail.com</code>.</p>
                  <button type="button" class="btn btn--outline btn--sm" style="margin-top:1rem;" id="reset-contact-form">${tr('Tulis Pesan Baru', 'Write Another Message')}</button>
                </div>
              ` : `
                <form class="form-stack" id="contact-form">
                  <div class="field">
                    <label for="cnt-name">${tr('Nama / Organisasi', 'Name / Organization')}</label>
                    <input id="cnt-name" type="text" required placeholder="${tr('Nama lengkap atau institusi/komunitas', 'Full name, studio, or community')}" />
                  </div>
                  <div class="field">
                    <label for="cnt-email">Email</label>
                    <input id="cnt-email" type="email" required placeholder="${tr('email@anda.com', 'you@domain.com')}" />
                  </div>
                  <div class="field">
                    <label for="cnt-subject">${tr('Subjek Singkat', 'Subject')}</label>
                    <input id="cnt-subject" type="text" required value="${escapeHtml(topicLabel)}" />
                  </div>
                  <div class="field">
                    <label for="cnt-msg">${tr('Pesan / Detail Proposal', 'Message / Proposal Details')}</label>
                    <textarea id="cnt-msg" rows="5" required placeholder="${tr('Tuliskan detail pertanyaan, linimasa, atau proposal kolaborasi...', 'Share your question, timeline, or collaboration idea...')}"></textarea>
                  </div>
                  <button type="submit" class="btn btn--cream btn--full">${tr('Kirim ke Circle P →', 'Send to Circle P →')}</button>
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
      ...SHOP_ITEMS.map((rawS) => {
        const s = loc('shop', rawS);
        return { type: 'Shop', route: 'shop', id: s.id, title: s.title, meta: `${trCat(s.category)} · ${formatPrice(s.price)}`, variant: s.artVariant, code: s.code, year: s.year };
      }),
      ...PUBLICATIONS.map((rawP) => {
        const p = loc('pubs', rawP);
        return { type: tr('Terbitan', 'Publishing'), route: 'publishing', id: p.id, title: p.title, meta: `${p.imprint} · ${trCat(p.format)} · ${p.year}`, variant: p.artVariant, code: p.code, year: p.year };
      }),
      ...PROJECTS.map((rawR) => {
        const r = loc('projects', rawR);
        return { type: tr('Proyek', 'Project'), route: 'projects', id: r.id, title: r.title, meta: `${trCat(r.category)} · ${r.year}`, variant: r.artVariant, code: r.code, year: r.year };
      })
    ];

    const matches = ql
      ? pool.filter((item) => (item.title + ' ' + item.meta + ' ' + item.type + ' ' + item.code).toLowerCase().includes(ql))
      : pool;

    return `
      <section class="page-hero">
        <div class="container">
          <span class="mono-label">${tr('Pencarian Arsip &amp; Katalog', 'Archive &amp; Catalogue Search')}</span>
          <h1 class="page-hero__title">
            ${q ? `${tr('HASIL PENCARIAN UNTUK', 'SEARCH RESULTS FOR')} "${escapeHtml(q.toUpperCase())}"` : tr('TELUSURI ARSIP &amp; KATALOG', 'EXPLORE ARCHIVE &amp; CATALOGUE')}
          </h1>

          <!-- Persistent Pill-Outlined Search Bar like /search?q=... -->
          <form class="search-page-form" id="search-page-form">
            <div class="search-page-pill">
              <svg viewBox="0 0 20 20" width="17" height="17" fill="none" aria-hidden="true">
                <circle cx="8.5" cy="8.5" r="5.5" stroke="currentColor" stroke-width="1.75" />
                <path d="M13 13L17.5 17.5" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" />
              </svg>
              <input type="search" id="search-page-input" value="${escapeHtml(q)}" placeholder="${tr('Cari zine, Penahitam, art print, proyek...', 'Search zines, Penahitam, art prints, projects...')}" autocomplete="off" />
            </div>
          </form>
        </div>
      </section>

      <section class="section">
        <div class="container">
          ${matches.length === 0 ? `
            <div style="padding:3rem 0;">
              <p class="display-heading" style="font-size:1.45rem;margin:0 0 0.75rem;">${tr('TIDAK DITEMUKAN HASIL UNTUK', 'NO RESULTS FOUND FOR')} "${escapeHtml(q)}"</p>
              <p style="color:var(--cream-muted);margin:0 0 1.5rem;">${tr('Coba kata kunci lain seperti <em>Penahitam</em>, <em>Zine</em>, <em>Riso</em>, atau <em>Workshop</em>.', 'Try another keyword such as <em>Penahitam</em>, <em>Zine</em>, <em>Riso</em>, or <em>Workshop</em>.')}</p>
              <button type="button" class="btn btn--outline btn--sm" data-go="shop">${tr('Kembali ke Shop', 'Back to Shop')}</button>
            </div>
          ` : `
            <p class="mono-label" style="margin-bottom:1.5rem;">${matches.length} ${tr('Hasil Ditemukan', 'Results Found')}</p>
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
              ${tr('KANTONG BELANJA ANDA KOSONG', 'YOUR SHOPPING BAG IS EMPTY')}
            </h1>
            <button type="button" class="btn btn--cream btn--cta-large" style="padding-inline:2.4rem;" data-go="shop">
              ${tr('MULAI BELANJA', 'START SHOPPING')}
            </button>
          </div>
        </section>
      `;
    }

    let subtotal = 0;
    const rowsHtml = state.cart.map((entry, idx) => {
      const rawProduct = SHOP_ITEMS.find((p) => p.id === entry.productId);
      if (!rawProduct) return '';
      const product = loc('shop', rawProduct);
      const lineTotal = product.price * entry.qty;
      subtotal += lineTotal;
      return `
        <div class="cart-table-row">
          <div class="cart-row-product">
            <div class="cart-row-thumb">${artworkSVG(product.artVariant, product.title, product.code, product.year, 0)}</div>
            <div>
              <strong style="display:block;font-size:1rem;cursor:pointer;" data-go="shop" data-id="${product.id}">${product.title}</strong>
              <span class="mono-label">${escapeHtml(locVariant(rawProduct, entry.variant))}</span>
            </div>
          </div>

          <div>
            <select class="cart-qty-select" data-cart-select="${idx}" aria-label="${tr('Jumlah', 'Quantity')} ${escapeHtml(product.title)}">
              ${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => `
                <option value="${n}" ${entry.qty === n ? 'selected' : ''}>${n}</option>
              `).join('')}
            </select>
          </div>

          <div class="mono-label" style="color:var(--cream);font-size:0.95rem;">
            ${formatPrice(lineTotal)}
          </div>

          <button type="button" class="cart-remove-btn" data-ask-remove="${idx}" aria-label="${tr('Hapus', 'Remove')} ${escapeHtml(product.title)}">✕</button>
        </div>
      `;
    }).join('');

    const waLines = state.cart.map((entry) => {
      const rawP = SHOP_ITEMS.find((x) => x.id === entry.productId);
      const p = loc('shop', rawP);
      return `- ${p.title} (${locVariant(rawP, entry.variant)}) × ${entry.qty} = ${formatPrice(p.price * entry.qty)}`;
    }).join('\n');

    return `
      <section class="page-hero">
        <div class="container">
          <div class="page-hero__grid">
            <div>
              <span class="mono-label">${tr('Toko Independen · Checkout Fase 1', 'Independent Store · Phase 1 Checkout')}</span>
              <h1 class="page-hero__title">${tr('Kantong Belanja', 'Shopping Bag')}</h1>
            </div>
            <div style="display:flex;justify-content:flex-start;">
              <button type="button" class="btn btn--outline btn--sm" data-go="shop">${tr('← Kembali Belanja', '← Continue Shopping')}</button>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="cart-page-grid">
            <div>
              <div class="cart-table-header">
                <span class="mono-label">${tr('Item', 'Item')}</span>
                <span class="mono-label">${tr('Jumlah', 'Qty')}</span>
                <span class="mono-label">${tr('Harga', 'Price')}</span>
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
                <span class="mono-label" style="display:block;margin-bottom:0.5rem;">${tr('Simulasi Opsi Checkout Phase 1:', 'Simulated Phase 1 Checkout Modes:')}</span>
                <div class="mode-pills" role="group" aria-label="${tr('Mode checkout', 'Checkout mode')}">
                  <button type="button" class="mode-pill ${state.checkoutMode === 'whatsapp' ? 'is-active' : ''}" data-checkout-mode="whatsapp">WhatsApp Order</button>
                  <button type="button" class="mode-pill ${state.checkoutMode === 'direct' ? 'is-active' : ''}" data-checkout-mode="direct">Direct Checkout</button>
                </div>
              </div>

              ${state.checkoutMode === 'whatsapp' ? `
                <div class="wa-preview-box">${tr('Halo Circle P, saya ingin memesan:', 'Hello Circle P, I would like to order:')}\n${escapeHtml(waLines)}\n\nSubtotal: ${formatPrice(subtotal)}\n${tr('Mohon info ongkir &amp; nomor rekening.', 'Please share shipping quote &amp; payment details.')}</div>
                <button type="button" class="btn btn--cream btn--cta-large btn--full" id="simulate-wa-checkout">
                  ${tr('PESAN VIA WHATSAPP →', 'ORDER VIA WHATSAPP →')}
                </button>
              ` : `
                <form class="form-stack" id="direct-checkout-form">
                  <div class="field">
                    <label for="chk-name">${tr('Nama Penerima', 'Recipient Name')}</label>
                    <input id="chk-name" type="text" required placeholder="${tr('Nama lengkap', 'Full name')}" />
                  </div>
                  <div class="field">
                    <label for="chk-addr">${tr('Kota &amp; Alamat Kirim', 'City &amp; Shipping Address')}</label>
                    <input id="chk-addr" type="text" required placeholder="${tr('Alamat lengkap pengiriman', 'Full delivery address')}" />
                  </div>
                  <div class="field">
                    <label for="chk-pay">${tr('Metode Pembayaran', 'Payment Method')}</label>
                    <select id="chk-pay">
                      <option>${tr('QRIS Instan', 'Instant QRIS')}</option>
                      <option>${tr('Virtual Account Bank (BCA / Mandiri)', 'Bank Virtual Account')}</option>
                      <option>${tr('Transfer Bank Manual', 'Manual Bank Transfer')}</option>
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

    const { product: rawProduct, variant } = state.lastAddedItem;
    const product = loc('shop', rawProduct);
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
          <p class="mono-label" style="margin:0.35rem 0 0;">${escapeHtml(locVariant(rawProduct, variant))}</p>
          <p class="mono-label" style="margin:0.25rem 0 0;">${tr('Jumlah', 'Quantity')}: 1</p>
          <p style="margin:0.5rem 0 0;font-family:var(--font-mono);color:var(--cream);">${formatPrice(product.price)}</p>
        </div>
      </div>

      <div style="display:flex;justify-content:space-between;align-items:baseline;">
        <span class="mono-label">${tr('Subtotal Kantong', 'Cart Subtotal')} (${totalItems} ${tr('item', totalItems === 1 ? 'item' : 'items')})</span>
        <strong style="font-family:var(--font-mono);font-size:1.1rem;">${formatPrice(subtotal)}</strong>
      </div>

      <div style="margin-top:auto;display:grid;gap:0.75rem;">
        <button type="button" class="btn btn--outline btn--full" id="drawer-view-cart">${tr('LIHAT KANTONG', 'VIEW CART')}</button>
        <button type="button" class="btn btn--cream btn--cta-large btn--full" id="drawer-go-checkout">${tr('PEMBAYARAN', 'CHECKOUT')}</button>
      </div>
    `;
  }

  function openRemoveModal(index) {
    const entry = state.cart[index];
    if (!entry) return;
    const rawProduct = SHOP_ITEMS.find((p) => p.id === entry.productId);
    if (!rawProduct) return;
    const product = loc('shop', rawProduct);
    state.pendingRemoveIndex = index;
    document.getElementById('confirm-remove-title').textContent =
      tr(
        `APAKAH ANDA YAKIN INGIN MENGHAPUS ${product.title.toUpperCase()} DARI KANTONG?`,
        `REMOVE ${product.title.toUpperCase()} FROM YOUR SHOPPING BAG?`
      );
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
    const rawEssay = JOURNAL_ESSAYS.find((e) => e.id === essayId);
    if (!rawEssay) return;
    const essay = loc('essays', rawEssay);
    const modal = document.getElementById('journal-modal');
    const panel = document.getElementById('journal-modal-content');
    panel.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:1rem;padding-bottom:1rem;border-bottom:1px solid var(--rule-strong);">
        <span class="stamp stamp--cobalt">${essay.tag} · ${essay.date}</span>
        <button type="button" class="close-btn" id="close-journal-btn" aria-label="${tr('Tutup bacaan', 'Close article')}">✕</button>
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
    velto.cards = [];
    velto.hoveredCardIdx = -1;

    const { cardW, cardH } = getVeltoMetrics();
    const frag = document.createDocumentFragment();

    VELTO_CARDS.forEach((card, cardIdx) => {
      const el = document.createElement('div');
      el.className = 'velto-card';
      el.style.width = `${cardW}px`;
      el.style.height = `${cardH}px`;
      el.style.marginLeft = `${(-cardW / 2).toFixed(2)}px`;
      el.style.marginTop = `${(-cardH / 2).toFixed(2)}px`;
      el.setAttribute('data-velto-route', card.route);
      el.setAttribute('data-velto-id', card.id);
      el.setAttribute('data-velto-idx', String(cardIdx));
      el.setAttribute('title', card.title);
      el.innerHTML = `
        <img class="velto-card__img" src="assets/generated/${card.file}" alt="${escapeHtml(card.title)}" loading="eager" draggable="false" />
        <span class="velto-card__scrim" aria-hidden="true"></span>
      `;
      frag.appendChild(el);
      velto.cards.push({ el, cardIdx });
    });

    ring.appendChild(frag);
    bindVeltoPointer();
    startVeltoLoop();
  }

  function refreshVeltoCardSizes() {
    if (!velto.cards.length) return;
    const { cardW, cardH } = getVeltoMetrics();
    velto.cards.forEach((item) => {
      item.el.style.width = `${cardW}px`;
      item.el.style.height = `${cardH}px`;
      item.el.style.marginLeft = `${(-cardW / 2).toFixed(2)}px`;
      item.el.style.marginTop = `${(-cardH / 2).toFixed(2)}px`;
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
      velto.downCard = e.target.closest('.velto-card');
      stage.classList.add('is-dragging');
      if (stage.setPointerCapture) stage.setPointerCapture(e.pointerId);
    });

    stage.addEventListener('pointermove', (e) => {
      const rect = stage.getBoundingClientRect();
      velto.targetMouseX = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      velto.targetMouseY = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      const hoverEl = e.target.closest('.velto-card');
      velto.hoveredCardIdx = hoverEl ? Number(hoverEl.getAttribute('data-velto-idx')) : -1;
      if (velto.isDragging) {
        const dx = e.clientX - velto.dragStartX;
        velto.dragStartX = e.clientX;
        velto.dragMovedPx += Math.abs(dx);
        const deltaAngle = dx * 0.0042;
        velto.dragAngle += deltaAngle;
        velto.dragVelocity = deltaAngle;
      }
    });

    stage.addEventListener('pointerleave', () => {
      velto.hoveredCardIdx = -1;
    });

    const endDrag = () => {
      if (!velto.isDragging) return;
      velto.isDragging = false;
      stage.classList.remove('is-dragging');
      if (velto.dragMovedPx < 7 && velto.downCard) {
        navigate(velto.downCard.getAttribute('data-velto-route'), velto.downCard.getAttribute('data-velto-id'));
      }
      velto.downCard = null;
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

      // Fluid continuous rotation when cylindrical, easing gently when flattened (still draggable!)
      if (!velto.isDragging) {
        velto.autoAngle += dt * 0.16 * (1 - uEase * 0.92);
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

      // Update all 12 unified cards with true 3D depth sorting & dynamic uniform transparency
      const { cardW, radius, flatGap } = getVeltoMetrics();
      const numCards = VELTO_CARDS.length;
      const stepRad = (Math.PI * 2) / numCards;
      const totalAngle = velto.autoAngle + velto.dragAngle;
      const kineticFactor = clamp01(Math.abs(velto.dragVelocity) * 28);

      for (let idx = 0; idx < velto.cards.length; idx++) {
        const item = velto.cards[idx];
        const theta = wrapAngle(item.cardIdx * stepRad + totalAngle);

        const xCyl = radius * Math.sin(theta);
        const zCyl = radius * (Math.cos(theta) - 1);
        const ryCyl = (theta * 180) / Math.PI;

        const slot = theta / stepRad;
        const xFlat = slot * (cardW + flatGap);
        const x = lerp(xCyl, xFlat, uEase);
        const z = lerp(zCyl, 0, uEase);
        const ry = lerp(ryCyl, 0, uEase);

        // Even, card-wide opacity & depth illumination reacting dynamically to rotation, cursor, and drag velocity
        const frontness = clamp01((Math.cos(theta) + 1) * 0.5);
        const smoothFront = Math.pow(frontness, 1.45);
        const cursorMatch = 1 - clamp01(Math.abs(Math.sin(theta) - velto.mouseX * 0.72) / 1.05);
        const cursorBoost = cursorMatch * (1 - frontness * 0.55) * (1 - uEase);
        const breath = Math.sin(ts * 0.0016 + item.cardIdx * 0.75) * 0.045 * (1 - smoothFront) * (1 - uEase);
        const hoverLift = velto.hoveredCardIdx === item.cardIdx && !velto.isDragging ? 1 : 0;

        const ringOpacity = clamp01(
          0.16 +
          0.84 * smoothFront +
          cursorBoost * 0.22 +
          breath +
          hoverLift * 0.28 -
          kineticFactor * (1 - frontness) * 0.12
        );
        const cardOpacity = lerp(ringOpacity, 1, uEase);

        const ringBright = clamp01(0.40 + 0.60 * smoothFront + cursorBoost * 0.20 + hoverLift * 0.18);
        const cardBright = lerp(ringBright, 1, uEase);
        const cardScale = lerp(1 + hoverLift * 0.045 * frontness, 1, uEase);
        const zOrder = Math.round(1000 + Math.cos(theta) * 500 + hoverLift * 20);

        item.el.style.zIndex = String(zOrder);
        item.el.style.transform = `translate3d(${x.toFixed(2)}px, 0px, ${z.toFixed(2)}px) rotateY(${ry.toFixed(2)}deg) scale(${cardScale.toFixed(3)})`;
        item.el.style.opacity = cardOpacity.toFixed(3);
        item.el.style.filter = cardBright >= 0.995 ? 'none' : `brightness(${cardBright.toFixed(3)})`;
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
        const exX = -velto.mouseX * 15;
        const exY = -velto.mouseY * 8 + 6;
        headline.style.opacity = p1.toFixed(3);
        headline.style.filter = `blur(${((1 - p1) * 10).toFixed(2)}px)`;
        headline.style.transform = `translate3d(0px, ${((1 - p1) * 34).toFixed(2)}px, 0px) perspective(2000px) rotateX(${hRX}deg) rotateY(${hRY}deg)`;

        if (!headline._exLayers) {
          headline._exLayers = Array.from(headline.querySelectorAll('#velto-headline-extrude [data-ex-depth]'));
        }
        if (headline._exLayers.length) {
          for (let i = 0; i < headline._exLayers.length; i++) {
            const layer = headline._exLayers[i];
            const d = parseFloat(layer.getAttribute('data-ex-depth')) || 0;
            layer.setAttribute('transform', `translate(${(exX * d).toFixed(2)}, ${(exY * d).toFixed(2)})`);
          }
        } else {
          headline.style.textShadow = buildExtrusionShadow(exX, exY);
        }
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

    const langBtn = target.closest('[data-set-lang]');
    if (langBtn) {
      setLanguage(langBtn.getAttribute('data-set-lang'));
      return;
    }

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
        showToast(tr(`Mata uang diubah ke ${state.currency}`, `Currency switched to ${state.currency}`));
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
      showToast(tr('Item dihapus dari kantong.', 'Item removed from bag.'));
      return;
    }

    if (target.closest('#simulate-wa-checkout')) {
      state.cart = [];
      updateCartBadge(false);
      renderApp();
      showToast(tr('Simulasi: Draft pesanan WhatsApp siap dikirim ke admin Circle P.', 'Simulation: WhatsApp order draft is ready for Circle P admin.'));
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
      showToast(tr('Ajuan kolaborasi berhasil dikirim (Simulasi).', 'Collaboration proposal submitted (Simulation).'));
    } else if (e.target.id === 'contact-form') {
      e.preventDefault();
      state.contactSubmitted = true;
      renderApp();
      showToast(tr('Pesan berhasil dikirim ke Circle P (Simulasi).', 'Message sent to Circle P (Simulation).'));
    } else if (e.target.id === 'direct-checkout-form') {
      e.preventDefault();
      state.cart = [];
      updateCartBadge(false);
      renderApp();
      showToast(tr('Pesanan WooCommerce dibuat (Simulasi Direct Checkout).', 'WooCommerce order placed (Simulated Direct Checkout).'));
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
    refreshVeltoCardSizes();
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

  syncStaticLangDOM();
  syncFromHash();
  renderApp();
})();
