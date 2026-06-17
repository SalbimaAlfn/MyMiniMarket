const categories = [
  {
    id: 1,
    name: "Sembako",
    icon: "Bag",
    description: "Beras, minyak, gula, tepung, dan kebutuhan dapur harian.",
  },
  {
    id: 2,
    name: "Minuman",
    icon: "Cup",
    description: "Kopi, teh, susu, minuman dingin, dan paket hemat keluarga.",
  },
  {
    id: 3,
    name: "Snack",
    icon: "Spark",
    description: "Camilan favorit, biskuit, keripik, dan makanan ringan kekinian.",
  },
  {
    id: 4,
    name: "Rumah Tangga",
    icon: "Home",
    description: "Sabun, tisu, deterjen, pewangi, dan perlengkapan rumah.",
  },
];

const featuredProducts = [
  {
    id: 1,
    name: "Paket Hemat Sembako",
    category: "Sembako",
    price: 129000,
    oldPrice: 149000,
    rating: 4.9,
    sold: "1.4rb",
    badge: "Best Seller",
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    name: "Kopi Susu Literan Premium",
    category: "Minuman",
    price: 38000,
    oldPrice: 45000,
    rating: 4.8,
    sold: "900+",
    badge: "Promo",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    name: "Snack Box Weekend",
    category: "Snack",
    price: 54000,
    oldPrice: 62000,
    rating: 4.7,
    sold: "700+",
    badge: "Favorit",
    image:
      "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    name: "Paket Bersih Rumah",
    category: "Rumah Tangga",
    price: 89000,
    oldPrice: 104000,
    rating: 4.9,
    sold: "1.1rb",
    badge: "Super Hemat",
    image:
      "https://images.unsplash.com/photo-1583947582886-f40ec95dd752?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 5,
    name: "Fresh Fruit Box",
    category: "Buah Segar",
    price: 76000,
    oldPrice: 85000,
    rating: 4.8,
    sold: "500+",
    badge: "Segar Hari Ini",
    image:
      "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 6,
    name: "Frozen Food Combo",
    category: "Makanan Beku",
    price: 112000,
    oldPrice: 129000,
    rating: 4.8,
    sold: "850+",
    badge: "Express",
    image:
      "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=900&q=80",
  },
];

const promos = [
  {
    title: "Gratis Ongkir Area Kota",
    description: "Belanja minimum Rp75.000 langsung dapat pengiriman gratis.",
  },
  {
    title: "Flash Sale Jam Makan",
    description: "Diskon hingga 35% untuk produk minuman dan snack pilihan.",
  },
  {
    title: "Belanja Cepat 15 Menit",
    description: "Pesanan prioritas diproses cepat untuk kebutuhan mendadak.",
  },
];

const stats = [
  { value: "12k+", label: "Pelanggan aktif" },
  { value: "250+", label: "Produk favorit" },
  { value: "15 min", label: "Pengiriman tercepat" },
  { value: "4.9/5", label: "Rating layanan" },
];

const testimonials = [
  {
    name: "Rina Pratiwi",
    role: "Ibu Rumah Tangga",
    quote:
      "Tampilannya enak dilihat, checkout cepat, dan barang datang rapi. Cocok banget buat belanja harian.",
  },
  {
    name: "Bagas Ramadhan",
    role: "Karyawan Hybrid",
    quote:
      "Mirip marketplace modern tapi fokus ke kebutuhan minimarket. Saya paling suka paket promo dan repeat order-nya.",
  },
  {
    name: "Nadia Lestari",
    role: "Mahasiswi",
    quote:
      "Bisa cari snack, minuman, sampai kebutuhan kos dalam satu tempat. Responsive juga kalau dibuka dari HP.",
  },
];

const catalogProducts = [
  {
    id: 101,
    name: "Beras Premium 5 Kg",
    category: "Sembako",
    price: 78500,
    oldPrice: 85000,
    rating: 4.9,
    sold: "2rb+",
    badge: "Hemat",
    unit: "per pack",
    stock: "Stok 48",
    image:
      "https://images.unsplash.com/photo-1586201375761-83865001e31b?auto=format&fit=crop&w=900&q=80",
    description: "Beras pulen premium untuk kebutuhan rumah tangga harian.",
  },
  {
    id: 102,
    name: "Minyak Goreng 2 L",
    category: "Sembako",
    price: 39800,
    oldPrice: 43000,
    rating: 4.8,
    sold: "1.7rb",
    badge: "Wajib Ada",
    unit: "per pouch",
    stock: "Stok 65",
    image:
      "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=900&q=80",
    description: "Minyak goreng praktis dengan harga stabil untuk belanja bulanan.",
  },
  {
    id: 103,
    name: "Gula Pasir 1 Kg",
    category: "Sembako",
    price: 18500,
    oldPrice: 21000,
    rating: 4.7,
    sold: "1.2rb",
    badge: "Promo",
    unit: "per pack",
    stock: "Stok 80",
    image:
      "https://images.unsplash.com/photo-1581441363689-1f3c3c414635?auto=format&fit=crop&w=900&q=80",
    description: "Gula pasir putih bersih untuk dapur, minuman, dan kebutuhan baking.",
  },
  {
    id: 104,
    name: "Air Mineral 600 ml",
    category: "Minuman",
    price: 4500,
    oldPrice: 5500,
    rating: 4.8,
    sold: "4rb+",
    badge: "Fast Moving",
    unit: "per botol",
    stock: "Stok 150",
    image:
      "https://images.unsplash.com/photo-1564419433225-2c847dca0208?auto=format&fit=crop&w=900&q=80",
    description: "Air mineral segar untuk kebutuhan harian di rumah dan perjalanan.",
  },
  {
    id: 105,
    name: "Susu UHT Cokelat 1 L",
    category: "Minuman",
    price: 19700,
    oldPrice: 22500,
    rating: 4.8,
    sold: "900+",
    badge: "Favorit Anak",
    unit: "per kotak",
    stock: "Stok 34",
    image:
      "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=900&q=80",
    description: "Susu UHT rasa cokelat untuk stok sarapan dan bekal keluarga.",
  },
  {
    id: 106,
    name: "Mi Instan Goreng Pack 5",
    category: "Makanan Instan",
    price: 16800,
    oldPrice: 19000,
    rating: 4.9,
    sold: "3.1rb",
    badge: "Best Seller",
    unit: "per bundle",
    stock: "Stok 92",
    image:
      "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=900&q=80",
    description: "Mi instan favorit untuk stok cepat saji di rumah atau kos.",
  },
  {
    id: 107,
    name: "Keripik Kentang Family Pack",
    category: "Snack",
    price: 23400,
    oldPrice: 27000,
    rating: 4.7,
    sold: "850+",
    badge: "Cemilan",
    unit: "per pack",
    stock: "Stok 46",
    image:
      "https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=900&q=80",
    description: "Keripik gurih ukuran keluarga cocok untuk santai dan kumpul.",
  },
  {
    id: 108,
    name: "Biskuit Cokelat Kaleng",
    category: "Snack",
    price: 42900,
    oldPrice: 48000,
    rating: 4.8,
    sold: "700+",
    badge: "Bundle",
    unit: "per kaleng",
    stock: "Stok 29",
    image:
      "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=80",
    description: "Biskuit renyah manis untuk suguhan tamu dan camilan rumah.",
  },
  {
    id: 109,
    name: "Sabun Cuci Piring 800 ml",
    category: "Rumah Tangga",
    price: 14800,
    oldPrice: 17000,
    rating: 4.8,
    sold: "1rb+",
    badge: "Bersih Maksimal",
    unit: "per pouch",
    stock: "Stok 55",
    image:
      "https://images.unsplash.com/photo-1583947582886-f40ec95dd752?auto=format&fit=crop&w=900&q=80",
    description: "Sabun cuci piring ekonomis dengan busa melimpah dan wangi segar.",
  },
  {
    id: 110,
    name: "Tisu Wajah Soft Pack",
    category: "Rumah Tangga",
    price: 9600,
    oldPrice: 11000,
    rating: 4.7,
    sold: "1.5rb",
    badge: "Daily Use",
    unit: "per pack",
    stock: "Stok 87",
    image:
      "https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=900&q=80",
    description: "Tisu lembut untuk meja makan, kamar, mobil, dan aktivitas harian.",
  },
  {
    id: 111,
    name: "Sosis Frozen 500 gr",
    category: "Makanan Beku",
    price: 33800,
    oldPrice: 38000,
    rating: 4.8,
    sold: "620+",
    badge: "Cepat Saji",
    unit: "per pack",
    stock: "Stok 21",
    image:
      "https://images.unsplash.com/photo-1529692236671-f1de5e995dd1?auto=format&fit=crop&w=900&q=80",
    description: "Sosis frozen praktis untuk sarapan, bekal, atau stok mingguan.",
  },
  {
    id: 112,
    name: "Telur Ayam 1 Tray",
    category: "Protein Segar",
    price: 56000,
    oldPrice: 61000,
    rating: 4.9,
    sold: "1.3rb",
    badge: "Segar",
    unit: "per tray",
    stock: "Stok 18",
    image:
      "https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&w=900&q=80",
    description: "Telur ayam segar kualitas pilihan untuk kebutuhan rumah tangga.",
  },
];

const catalogHighlights = [
  {
    title: "Belanja lengkap per kategori",
    description: "Sembako, snack, minuman, dan kebutuhan rumah tangga dalam satu halaman.",
  },
  {
    title: "Produk detail dan mudah dipilih",
    description: "Setiap kartu produk menampilkan harga, stok, unit, dan deskripsi singkat.",
  },
  {
    title: "Siap dikembangkan ke checkout",
    description: "Struktur halaman ini mudah dilanjutkan ke keranjang, pembayaran, dan pesanan.",
  },
];

module.exports = {
  categories,
  catalogHighlights,
  catalogProducts,
  featuredProducts,
  promos,
  stats,
  testimonials,
};
