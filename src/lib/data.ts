export type Category = 'klasik' | 'dingin' | 'signature' | 'single';

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  badge?: string;
  temperature: 'Panas' | 'Dingin' | 'Panas / Dingin';
  origin: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'espresso',
    name: 'Espresso',
    subtitle: 'Pekat & berani',
    description:
      'Dua shot dari perpaduan biji Gayo dan Toraja, diseduh 27 detik pada rasio 1:2. Karamel gelap, cokelat pahit, dan aftertaste yang panjang.',
    price: 28000,
    category: 'klasik',
    image: '/images/products/espresso.jpg',
    badge: 'Paling Laris',
    temperature: 'Panas',
    origin: 'Gayo · Toraja',
  },
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    subtitle: 'Lembut & seimbang',
    description:
      'Sepertiga espresso, sepertiga susu, sepertiga busa tebal. Dibangun di atas biji Kintamani dengan karakter jeruk dan madu yang lembut.',
    price: 38000,
    category: 'klasik',
    image: '/images/products/cappuccino.jpg',
    temperature: 'Panas',
    origin: 'Kintamani, Bali',
  },
  {
    id: 'iced-latte',
    name: 'Iced Latte',
    subtitle: 'Dingin & creamy',
    description:
      'EspressoGayo disiram susu segar dingin di atas es batu kristal. Ringan, manis alami, dan menyegarkan di sore hari.',
    price: 42000,
    category: 'dingin',
    image: '/images/products/iced-latte.jpg',
    temperature: 'Dingin',
    origin: 'Gayo, Aceh',
  },
  {
    id: 'velvet-caramel-latte',
    name: 'Velvet Caramel Latte',
    subtitle: 'Manis & mewah',
    description:
      'Latte dengan saus karamel buatan sendiri, garam laut tipis, dan susu yang dikukus hingga bertektur beludru. Signature paling dicari.',
    price: 48000,
    category: 'signature',
    image: '/images/products/caramel-latte.jpg',
    badge: 'Signature',
    temperature: 'Panas / Dingin',
    origin: 'Toraja, Sulawesi',
  },
  {
    id: 'mocha',
    name: 'Mocha',
    subtitle: 'Kaya rasa',
    description:
      'Cokelat 70% dari petani lokal dilebur bersama espresso dan susu. Ditutup dengan whipped cream dan serpihan cokelat pahit.',
    price: 46000,
    category: 'klasik',
    image: '/images/products/mocha.jpg',
    temperature: 'Panas',
    origin: 'Gayo · Cokelat 70%',
  },
  {
    id: 'citrus-cold-brew',
    name: 'Citrus Cold Brew',
    subtitle: 'Segar & fruity',
    description:
      'Diseduh dingin selama 18 jam, lalu diberi kulit jeruk dan sedikit soda. Cerah, bersih, dengan acidity yang menari.',
    price: 44000,
    category: 'dingin',
    image: '/images/products/citrus-cold-brew.jpg',
    badge: 'Seduh 18 Jam',
    temperature: 'Dingin',
    origin: 'Kintamani, Bali',
  },
  {
    id: 'kopi-susu-aren',
    name: 'Kopi Susu Aren',
    subtitle: 'Gurih & manis alami',
    description:
      'Espresso, susu, dan gula aren cair yang dimasak langsung dari nira aren. Rasa manis karamel asli khas Nusantara, tanpa gula tambahan.',
    price: 32000,
    category: 'signature',
    image: '/images/products/kopi-susu-aren.jpg',
    badge: 'Rasa Nusantara',
    temperature: 'Dingin',
    origin: 'Gayo · Gula aren',
  },
  {
    id: 'manual-brew-gayo',
    name: 'Manual Brew Gayo',
    subtitle: 'Bersih & aromatik',
    description:
      'Single origin Gayo proses wine, diseduh V60 dengan rasio 1:15. Fruity, wangi, dan sangat bersih — untuk mereka yang ingin mencicipi bijinya sendiri.',
    price: 45000,
    category: 'single',
    image: '/images/products/manual-brew.jpg',
    badge: 'Single Origin',
    temperature: 'Panas',
    origin: 'Gayo, Aceh',
  },
];

export interface FilterOption {
  id: 'semua' | Category;
  label: string;
}

export const FILTERS: FilterOption[] = [
  { id: 'semua', label: 'Semua' },
  { id: 'klasik', label: 'Klasik' },
  { id: 'dingin', label: 'Dingin' },
  { id: 'signature', label: 'Signature' },
  { id: 'single', label: 'Single Origin' },
];

export interface ValueItem {
  id: string;
  title: string;
  description: string;
}

export const VALUES: ValueItem[] = [
  { id: 'bean', title: 'Biji Terpilih', description: 'Single origin dataran tinggi' },
  { id: 'brew', title: 'Diseduh Ahli', description: 'Barista tersertifikasi SCA' },
  { id: 'care', title: 'Dibuat dengan Hati', description: 'Resep diracik dengan teliti' },
  { id: 'source', title: 'Sumber Berkelanjutan', description: 'Kemitraan langsung dengan petani' },
  { id: 'gear', title: 'Peralatan Presisi', description: 'Alat seduh modern & terkalibrasi' },
];

export interface Stat {
  value: string;
  label: string;
}

export const STATS: Stat[] = [
  { value: '12', label: 'Tahun meracik' },
  { value: '8', label: 'Daerah asal biji' },
  { value: '40+', label: 'Petani mitra' },
];

export interface AtelierItem {
  number: string;
  title: string;
  description: string;
  image: string;
}

export const ATELIER_ITEMS: AtelierItem[] = [
  {
    number: '01',
    title: 'Ruang Seduh',
    description:
      'Atelier utama di Kemang dengan 24 kursi, meja seduh komunal, dan rak biji yang bisa dicium langsung.',
    image: '/images/atelier-space.jpg',
  },
  {
    number: '02',
    title: 'Cupping Session',
    description:
      'Sesi cupping setiap Sabtu pagi bersama tim roasting. Gratis untuk anggota Kirana.',
    image: '/images/atelier-cupping.jpg',
  },
  {
    number: '03',
    title: 'Kelas Barista',
    description:
      'Kelas dasar latte art dan kalibrasi espresso untuk pemula. Maksimal 6 orang per sesi.',
    image: '/images/atelier-class.jpg',
  },
];

export interface JournalPost {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  readTime: string;
  body: string[];
}

export const JOURNAL_POSTS: JournalPost[] = [
  {
    id: 'panduan-v60',
    category: 'Teknik Seduh',
    title: 'Panduan Seduh V60 di Rumah Tanpa Ribet',
    excerpt:
      'Rasio, suhu air, dan teknik menuang yang membuat kopi seduhan rumahan terasa seperti buatan barista.',
    image: '/images/products/manual-brew.jpg',
    date: '18 November 2026',
    readTime: '6 menit baca',
    body: [
      'Menyeduh V60 di rumah tidak memerlukan alat mahal. Yang dibutuhkan hanyalah timbangan, timer, dan sedikit kesabaran. Mulailah dari rasio 1:15 — 15 gram kopi untuk 225 gram air.',
      'Suhu air yang ideal berada di antara 92–96 derajat Celsius. Jika tidak termometer, diamkan air mendidih selama 30 detik sebelum digunakan. Gilingan kopi sebaiknya sedang-kasar, mirip gula pasir.',
      'Lakukan proses bloom: tuangkan 30 gram air, tunggu 30 detik hingga gas karbondioksida keluar dan lapisan kopi mengembang. Setelah itu, tuang secara memutar dalam dua hingga tiga tahap.',
      'Total waktu seduh idealnya 2.30–3.00 menit. Jika terlalu cepat, gilingan terlalu kasar; jika terlalu lama dan terasa pahit, gilingan terlalu halus.',
    ],
  },
  {
    id: 'perjalanan-gayo',
    category: 'Origin',
    title: 'Dari Kebun ke Cangkir: Perjalanan Biji Gayo',
    excerpt:
      'Empat petani, satu koperasi, dan perjalanan 1.200 meter di atas laut yang membentuk rasa kopi Gayo.',
    image: '/images/journal-farm.jpg',
    date: '5 November 2026',
    readTime: '8 menit baca',
    body: [
      'Dataran tinggi Gayo di Aceh Tengah berada pada ketinggian 1.200–1.500 meter. Tanah vulkanis dan udara sejuk membuat biji ceri kopi matang lebih lambat, sehingga gula dan asam berkembang lebih kompleks.',
      'Kami bekerja dengan koperasi kecil di Bener Meriah sejak 2019. Petani memetik ceri merah secara selektif, lalu memprosesnya dengan metode semi-washed yang menghasilkan kebersihan rasa khas Gayo.',
      'Setiap bulan, tim roasting kami menerima sampel lot baru. Lot terbaik dipanggang dalam profil medium untuk mempertahankan karakter fruity dan aroma rempah.',
      'Bagi kami, kopi yang baik selalu bercerita tentang tempat dan orang. Itulah sebabnya setiap kemasan Kirana mencantumkan nama petani dan tanggal panen.',
    ],
  },
  {
    id: 'gula-aren',
    category: 'Resep',
    title: 'Mengapa Gula Aren Cocok untuk Kopi Susu',
    excerpt:
      'Bukan sekadar pengganti gula. Gula aren punya karakter karamel dan earthy yang menyatu dengan susu.',
    image: '/images/journal-gula-aren.jpg',
    date: '27 Oktober 2026',
    readTime: '5 menit baca',
    body: [
      'Gula aren dibuat dari nira bunga aren yang dimasak berjam-jam hingga mengental. Proses ini menghasilkan gula dengan catatan karamel, toffee, dan sedikit rasa earthy yang tidak dimiliki gula pasir.',
      'Ketika bertemu susu, gula aren menciptakan rasa manis yang lebih bulat dan tidak mendominasi. Karena itu, Kopi Susu Aren kami hanya menggunakan tiga bahan: espresso, susu segar, dan gula aren asli.',
      'Untuk membuat versi rumahan, larutkan satu sendok makan gula aren cair dengan dua sendok makan air panas, lalu tambahkan espresso dan susu dingin. Aduk dengan sendok panjang agar lapisannya tetap terlihat.',
    ],
  },
  {
    id: 'profil-sangrai',
    category: 'Pengetahuan',
    title: 'Profil Sangrai: Light, Medium, atau Dark?',
    excerpt:
      'Memahami bagaimana tingkat sangrai mengubah rasa, aroma, dan tubuh kopi Anda.',
    image: '/images/journal-roasting.jpg',
    date: '12 Oktober 2026',
    readTime: '7 menit baca',
    body: [
      'Sangrai light mempertahankan acidity dan karakter origin. Cocok untuk kopi proses wine atau single origin yang kompleks, diseduh dengan V60 atau Aeropress.',
      'Sangrai medium menyeimbangkan antara rasa manis dan acidity. Ini profil yang kami gunakan untuk sebagian besar biji Kirana karena bekerja baik di espresso maupun seduh manual.',
      'Sangrai dark menghasilkan rasa pahit pekat, tubuh tebal, dan aroma smoky. Cocok untuk mereka yang menyukai kopi dengan susu atau espresso berbasis rasa bold.',
      'Tidak ada profil yang paling benar. Yang penting adalah keseimbangan antara rasa, aroma, dan aftertaste yang Anda nikmati.',
    ],
  },
];

export interface Perk {
  id: string;
  title: string;
  description: string;
}

export const PERKS: Perk[] = [
  { id: 'points', title: 'Poin Tukar Hadiah', description: 'Setiap Rp10.000 menjadi 1 poin' },
  { id: 'discount', title: 'Diskon Anggota', description: '10% setiap hari Selasa' },
  { id: 'early', title: 'Akses Lebih Dulu', description: 'Produk baru sebelum rilis' },
];

export interface JourneyStep {
  year: string;
  title: string;
  description: string;
}

export const JOURNEY: JourneyStep[] = [
  {
    year: '2014',
    title: 'Roastery pertama di garasi rumah',
    description:
      'Dimulai dengan satu mesin sangrai 2 kilogram dan empat petani mitra di Gayo. Kopi dijual langsung ke tetangga dan kedai kecil di Kemang.',
  },
  {
    year: '2017',
    title: 'Atelier Kemang dibuka',
    description:
      'Ruang seduh pertama dengan 24 kursi, meja komunal, dan jendela besar yang menghadap taman. Antrean terbentuk sejak minggu pertama.',
  },
  {
    year: '2021',
    title: 'Kemitraan 40+ petani',
    description:
      'Kerja sama langsung dengan petani di Gayo, Toraja, Kintamani, dan Flores. Harga beli di atas harga pasar dengan kontrak jangka panjang.',
  },
  {
    year: '2026',
    title: 'Atelier kedua & program Keanggotaan',
    description:
      'Atelier baru di Senopati, program keanggotaan, dan kelas barista untuk publik. Rasa yang sama, cerita yang lebih luas.',
  },
];

export interface FooterColumn {
  title: string;
  links: Array<{ label: string; href: string; action?: 'help' | 'anchor' }>;
}

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: 'Kopi',
    links: [
      { label: 'Semua Koleksi', href: '#koleksi' },
      { label: 'Klasik', href: '#koleksi' },
      { label: 'Dingin', href: '#koleksi' },
      { label: 'Signature', href: '#koleksi' },
      { label: 'Single Origin', href: '#koleksi' },
    ],
  },
  {
    title: 'Atelier',
    links: [
      { label: 'Ruang Seduh', href: '#atelier' },
      { label: 'Cupping Session', href: '#atelier' },
      { label: 'Kelas Barista', href: '#atelier' },
      { label: 'Reservasi Meja', href: '#atelier' },
    ],
  },
  {
    title: 'Tentang',
    links: [
      { label: 'Cerita Kami', href: '#tentang' },
      { label: 'Jurnal', href: '#jurnal' },
      { label: 'Keanggotaan', href: '#keanggotaan' },
      { label: 'Karier', href: 'mailto:halo@kirana.id' },
    ],
  },
  {
    title: 'Bantuan',
    links: [
      { label: 'Pertanyaan Umum', href: '#bantuan', action: 'help' },
      { label: 'Pengiriman', href: '#bantuan', action: 'help' },
      { label: 'Pengembalian', href: '#bantuan', action: 'help' },
    ],
  },
];
