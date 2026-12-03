export type CategoryId =
  | 'pakaian-bayi'
  | 'perawatan-bayi'
  | 'perlengkapan-harian'
  | 'mainan-bayi'
  | 'perlengkapan-menyusui'
  | 'perlengkapan-bepergian';

export interface CategoryItem {
  id: CategoryId;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
  tintBg: string;
  accentTone: string;
}

export interface ProductItem {
  id: string;
  name: string;
  categoryId: CategoryId;
  categoryName: string;
  shortDescription: string;
  details: string;
  image: string;
  imageAlt: string;
  price?: string | null;
  popularityOrder: number;
  newestOrder: number;
  featuredLabel: 'Produk Pilihan' | 'Produk Terbaru';
  isExample: true;
  exampleNote: string;
  variantOptions: string[];
}

export interface TestimonialExample {
  id: string;
  title: string;
  authorLabel: string;
  roleLabel: string;
  rating: number;
  quote: string;
  isPlaceholder?: boolean;
}

export interface InstagramSlot {
  id: string;
  label: string;
  caption: string;
  image?: string;
  tone: 'pink' | 'cream' | 'sage' | 'rose';
}

export const STORE_INFO = {
  name: 'Melody Baby Shop',
  logoUrl: '/assets/aistudio/107905913_1543426799151578_8519657757802428821_n_1__988f6e43.jpg',
  instagramUrl: 'https://www.instagram.com/melodybabyshop07/',
  instagramHandle: '@melodybabyshop07',
  whatsappDisplay: '085105270898',
  whatsappNumber: '6285105270898',
  addressShort: 'Jl. Veteran No.34 A, Kepandean Baru, Palembang',
  addressFull:
    'Jl. Veteran No.34 A, Kepandean Baru, Ilir Timur I, Palembang, Sumatera Selatan 30126',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Melody+Baby+Shop+Jl.+Veteran+No.34+A+Kepandean+Baru+Palembang',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Jl.%20Veteran%20No.34%20A,%20Kepandean%20Baru,%20Ilir%20Timur%20I,%20Palembang%2030126&t=&z=16&ie=UTF8&iwloc=&output=embed',
  hours: {
    weekdayId: 'Senin–Sabtu: 08.30–18.00 WIB',
    sundayId: 'Minggu: 09.30–18.00 WIB',
  },
} as const;

export function buildWhatsAppUrl(productName?: string): string {
  const message = productName
    ? `Halo Melody Baby Shop, saya ingin bertanya mengenai produk ${productName}. Apakah produk tersebut masih tersedia?`
    : 'Halo Melody Baby Shop, saya ingin bertanya mengenai perlengkapan bayi yang tersedia di toko.';

  return `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'pakaian-bayi',
    name: 'Pakaian Bayi',
    description:
      'Pilihan pakaian harian, setelan lembut, dan rajutan nyaman untuk aktivitas si kecil.',
    image: '/assets/aistudio/Gemini_Generated_Image_r07hx1r07hx1r07h_950c6d41.jfif',
    imageAlt: 'Koleksi setelan pakaian bayi lengan panjang motif lucu di Melody Baby Shop',
    tintBg: '#FDECEF',
    accentTone: '#DF3F6B',
  },
  {
    id: 'perawatan-bayi',
    name: 'Perawatan Bayi',
    description:
      'Perlengkapan mandi, handuk tudung, serta kebutuhan perawatan harian yang praktis.',
    image: '/assets/aistudio/Gemini_Generated_Image_mz2x17mz2x17mz2x_65d500f6.jfif',
    imageAlt: 'Perlengkapan perawatan bayi seperti losion, bedak, minyak bayi, waslap, dan sikat lembut di Melody Baby Shop',
    tintBg: '#EFF6E6',
    accentTone: '#5A783C',
  },
  {
    id: 'perlengkapan-harian',
    name: 'Perlengkapan Harian',
    description:
      'Kebutuhan dasar seperti bedong, selimut lembut, dan perlengkapan kamar tidur bayi.',
    image: '/assets/aistudio/Gemini_Generated_Image_uquuu3uquuu3uquu_6bb72bec.jfif',
    imageAlt: 'Perlengkapan harian bayi dari atas berisi boks kayu oval, selimut lembut, keranjang pakaian, botol susu, dan mainan si kecil di Melody Baby Shop',
    tintBg: '#FFFBF3',
    accentTone: '#B5875E',
  },
  {
    id: 'mainan-bayi',
    name: 'Mainan Bayi',
    description:
      'Mainan kuda goyang, mobil dorong, sepeda roda tiga, dan beragam mainan ceria untuk si kecil.',
    image: '/assets/aistudio/Gemini_Generated_Image_hjufh0hjufh0hjuf_79980ec8.jfif',
    imageAlt: 'Koleksi mainan bayi seperti kuda goyang, mobil mainan dorong, dan sepeda roda tiga berwarna merah muda di Melody Baby Shop',
    tintBg: '#FDECEF',
    accentTone: '#DF3F6B',
  },
  {
    id: 'perlengkapan-menyusui',
    name: 'Perlengkapan Menyusui',
    description:
      'Peralatan makan dan minum si kecil, mangkuk, sendok lembut, serta cangkir latihan.',
    image: '/assets/aistudio/Gemini_Generated_Image_2cgyzz2cgyzz2cgy_f7672641.jfif',
    imageAlt: 'Perlengkapan menyusui dan makan bayi seperti botol susu, pompa ASI, kantong ASI, wadah MPASI, cangkir, dan celemek silikon di Melody Baby Shop',
    tintBg: '#EFF6E6',
    accentTone: '#5A783C',
  },
  {
    id: 'perlengkapan-bepergian',
    name: 'Perlengkapan Bepergian',
    description:
      'Gendongan kain, selimut lipat, dan perlengkapan praktis saat keluar rumah bersama keluarga.',
    image: '/assets/aistudio/Gemini_Generated_Image_u8jzgxu8jzgxu8jz_91a2975a.jfif',
    imageAlt: 'Perlengkapan bepergian bayi seperti kereta dorong lipat, gendongan bayi, tas popok, dan alas ganti di Melody Baby Shop',
    tintBg: '#FFFBF3',
    accentTone: '#B5875E',
  },
];

// Data produk katalog modern contoh — mudah disesuaikan dengan stok dan harga resmi toko.
export const SAMPLE_PRODUCTS: ProductItem[] = [
  {
    id: 'contoh-romper-katun-organik',
    name: 'Setelan Romper Katun Rib & Beanie (Contoh)',
    categoryId: 'pakaian-bayi',
    categoryName: 'Pakaian Bayi',
    shortDescription:
      'Setelan romper katun organik beresleting praktis dengan kaus kaki dan topi beanie senada untuk kenyamanan harian si kecil.',
    details:
      'Contoh tampilan produk kategori Pakaian Bayi bergaya modern dan minimalis. Potongan katun rib yang lembut dan lentur memudahkan orang tua mengganti pakaian maupun popok dengan cepat.',
    image: '/src/assets/images/modern_baby_romper_1796280910476.jpg',
    imageAlt: 'Setelan romper katun rib modern warna krem dan dusty rose beserta kaus kaki dan topi beanie bayi',
    price: null,
    popularityOrder: 1,
    newestOrder: 2,
    featuredLabel: 'Produk Pilihan',
    isExample: true,
    exampleNote: 'Contoh katalog · Harga dan ketersediaan stok dikonfirmasi melalui WhatsApp',
    variantOptions: [
      'Krem Hangat · 0–3 Bulan',
      'Dusty Rose · 3–6 Bulan',
      'Set Lengkap · 6–12 Bulan',
    ],
  },
  {
    id: 'contoh-paket-perawatan-digital',
    name: 'Paket Perawatan Digital & Sisir Halus Bayi (Contoh)',
    categoryId: 'perawatan-bayi',
    categoryName: 'Perawatan Bayi',
    shortDescription:
      'Set perawatan modern berisi termometer digital, pemotong kuku elektrik aman untuk bayi, sisir lembut, dan losion harian.',
    details:
      'Contoh tampilan produk kategori Perawatan Bayi modern untuk rutinitas kebersihan dan kesehatan si kecil di rumah. Dirancang ergonomis, senyap, dan ramah untuk kulit sensitif bayi.',
    image: '/src/assets/images/modern_baby_care_1796280909153.jpg',
    imageAlt: 'Paket perawatan bayi modern berisi termometer digital, pemotong kuku elektrik, sisir kayu, dan botol losion',
    price: null,
    popularityOrder: 2,
    newestOrder: 1,
    featuredLabel: 'Produk Terbaru',
    isExample: true,
    exampleNote: 'Contoh katalog · Harga dan ketersediaan stok dikonfirmasi melalui WhatsApp',
    variantOptions: ['Set Pastel Pink', 'Set Minimalis Krem'],
  },
  {
    id: 'contoh-bantal-tidur-bedong-bambu',
    name: 'Bantal Tidur Ergonomis & Bedong Bambu (Contoh)',
    categoryId: 'perlengkapan-harian',
    categoryName: 'Perlengkapan Harian',
    shortDescription:
      'Alas santai bayi baru lahir berdesain ergonomis yang dipadukan dengan bedong serat bambu sejuk serta klip empeng silikon.',
    details:
      'Contoh tampilan produk kategori Perlengkapan Harian modern untuk menunjang waktu tidur dan bersantai si kecil agar tetap nyaman, adem, dan tertata rapi di kamar bayi.',
    image: '/src/assets/images/modern_baby_lounger_1796280909382.jpg',
    imageAlt: 'Bantal tidur ergonomis bayi berwarna krem dengan bedong bambu dan klip empeng silikon',
    price: null,
    popularityOrder: 3,
    newestOrder: 4,
    featuredLabel: 'Produk Pilihan',
    isExample: true,
    exampleNote: 'Contoh katalog · Harga dan ketersediaan stok dikonfirmasi melalui WhatsApp',
    variantOptions: ['Krem Alami · Set Lengkap', 'Sage Lembut · Set Lengkap'],
  },
  {
    id: 'contoh-playgym-sensorik-modern',
    name: 'Play Gym Kayu & Pelangi Silikon Sensorik (Contoh)',
    categoryId: 'mainan-bayi',
    categoryName: 'Mainan Bayi',
    shortDescription:
      'Mainan edukasi modern berkonsep Montessori berupa play gym kayu minimalis, gantungan sensorik, dan susun pelangi silikon.',
    details:
      'Contoh tampilan produk kategori Mainan Bayi modern yang membantu melatih fokus visual, genggaman, dan stimulasi motorik halus si kecil dengan material aman dan warna pastel menenangkan.',
    image: '/src/assets/images/modern_baby_playgym_1796280910966.jpg',
    imageAlt: 'Play gym kayu minimalis dengan gantungan sensorik dan mainan pelangi silikon pastel',
    price: null,
    popularityOrder: 4,
    newestOrder: 3,
    featuredLabel: 'Produk Terbaru',
    isExample: true,
    exampleNote: 'Contoh katalog · Harga dan ketersediaan stok dikonfirmasi melalui WhatsApp',
    variantOptions: ['Play Gym Kayu Pastel', 'Paket Lengkap + Pelangi Silikon'],
  },
  {
    id: 'contoh-pompa-asi-set-mpasi',
    name: 'Pompa ASI Wearable & Set MPASI Silikon (Contoh)',
    categoryId: 'perlengkapan-menyusui',
    categoryName: 'Perlengkapan Menyusui',
    shortDescription:
      'Pompa ASI elektrik hands-free yang ringkas, botol anti-kolik, serta set piring sekat, sendok, dan cangkir silikon food-grade.',
    details:
      'Contoh tampilan produk kategori Perlengkapan Menyusui & MPASI modern untuk mendukung mobilitas ibu menyusui dan membantu si kecil belajar makan mandiri secara aman dan higienis.',
    image: '/src/assets/images/modern_feeding_set_1796280910071.jpg',
    imageAlt: 'Pompa ASI elektrik wearable, botol anti-kolik, serta set makan MPASI silikon berwarna dusty rose',
    price: null,
    popularityOrder: 5,
    newestOrder: 5,
    featuredLabel: 'Produk Pilihan',
    isExample: true,
    exampleNote: 'Contoh katalog · Harga dan ketersediaan stok dikonfirmasi melalui WhatsApp',
    variantOptions: ['Set Pompa ASI Portable', 'Set MPASI Dusty Rose'],
  },
  {
    id: 'contoh-stroller-cabin-diaper-bag',
    name: 'Stroller Cabin Lipat & Tas Diaper Organizer (Contoh)',
    categoryId: 'perlengkapan-bepergian',
    categoryName: 'Perlengkapan Bepergian',
    shortDescription:
      'Stroller ringan ukuran kabin yang praktis dilipat, gendongan ergonomis hip-seat, serta ransel organizer bersekat rapi.',
    details:
      'Contoh tampilan produk kategori Perlengkapan Bepergian modern bagi keluarga aktif yang mengutamakan kepraktisan, kenyamanan duduk si kecil, dan penyimpanan perlengkapan yang tertata.',
    image: '/src/assets/images/modern_travel_stroller_1796280911590.jpg',
    imageAlt: 'Stroller lipat ukuran kabin warna oat beige dengan gendongan hip-seat pink dan tas diaper minimalis',
    price: null,
    popularityOrder: 6,
    newestOrder: 6,
    featuredLabel: 'Produk Terbaru',
    isExample: true,
    exampleNote: 'Contoh katalog · Harga dan ketersediaan stok dikonfirmasi melalui WhatsApp',
    variantOptions: ['Stroller Oat Beige', 'Paket Travel + Tas Diaper'],
  },
];

export const TESTIMONIAL_EXAMPLES: TestimonialExample[] = [
  {
    id: 'ulasan-1',
    title: 'Produk Lengkap & Berkualitas',
    authorLabel: 'Bunda Pelanggan Melody',
    roleLabel: 'Pelanggan Melody Baby Shop',
    rating: 5,
    quote:
      'Belanja perlengkapan bayi di Melody Baby Shop sangat memuaskan! Produknya lucu, berkualitas, dan pilihannya banyak. Anak jadi nyaman, bunda pun senang!',
  },
  {
    id: 'ulasan-2',
    title: 'Pelayanan Ramah',
    authorLabel: 'Orang Tua di Palembang',
    roleLabel: 'Pelanggan Melody Baby Shop',
    rating: 5,
    quote:
      'Pelayanannya ramah banget, admin juga responsif membantu memilih kebutuhan si kecil. Harga terjangkau dan produknya sesuai dengan harapan. Recommended!',
  },
  {
    id: 'ulasan-3',
    title: 'Belanja Mudah & Praktis',
    authorLabel: 'Pelanggan Setia Toko',
    roleLabel: 'Pelanggan Melody Baby Shop',
    rating: 5,
    quote:
      'Senang belanja di Melody Baby Shop! Pilihan perlengkapan bayinya lengkap, kemasannya rapi, dan proses belanjanya mudah. Pasti ingin belanja lagi!',
  },
];

export const INSTAGRAM_SLOTS: InstagramSlot[] = [
  {
    id: 'ig-slot-1',
    label: 'Koleksi Pakaian & Perlengkapan · @melodybabyshop07',
    caption: 'Suasana etalase pakaian bayi, sepatu, dan perlengkapan makan di Melody Baby Shop.',
    image: '/assets/aistudio/Gemini_Generated_Image_bfo8okbfo8okbfo8__1__dde093ce.jfif',
    tone: 'pink',
  },
  {
    id: 'ig-slot-2',
    label: 'Etalase Butik Bayi · @melodybabyshop07',
    caption: 'Beragam pilihan pakaian, botol susu, dan perlengkapan bayi tertata rapi dan nyaman.',
    image: '/assets/aistudio/Gemini_Generated_Image_ix73gqix73gqix73_a4dd2f73.jfif',
    tone: 'cream',
  },
  {
    id: 'ig-slot-3',
    label: 'Area Perawatan & MPASI · @melodybabyshop07',
    caption: 'Pilihan losion harian, peralatan makan silikon, hingga perlengkapan bepergian.',
    image: '/assets/aistudio/Gemini_Generated_Image_h5f7a6h5f7a6h5f7_67d181e4.jfif',
    tone: 'sage',
  },
  {
    id: 'ig-slot-4',
    label: 'Rak Pakaian & Meja Pajangan · @melodybabyshop07',
    caption: 'Detail koleksi baju bayi pastel, set makan, botol susu, dan keranjang perlengkapan.',
    image: '/assets/aistudio/Gemini_Generated_Image_fmvb1afmvb1afmvb_975fbc00.jfif',
    tone: 'rose',
  },
  {
    id: 'ig-slot-5',
    label: 'Sudut Kasir & Stroller · @melodybabyshop07',
    caption: 'Inspirasi kado kelahiran, koleksi pakaian, serta pilihan stroller untuk si kecil.',
    image: '/assets/aistudio/Gemini_Generated_Image_o9gijyo9gijyo9gi_70e4c8bb.jfif',
    tone: 'pink',
  },
  {
    id: 'ig-slot-6',
    label: 'Suasana Toko Nyaman · @melodybabyshop07',
    caption: 'Temukan kebutuhan buah hati Anda dengan suasana belanja hangat di Melody Baby Shop.',
    image: '/assets/aistudio/Gemini_Generated_Image_bfo8okbfo8okbfo8_dde093ce.jfif',
    tone: 'sage',
  },
];
