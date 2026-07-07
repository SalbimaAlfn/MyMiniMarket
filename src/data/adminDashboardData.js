const adminDashboardData = {
  summary: {
    revenue: 18340000,
    orders: 248,
    activeCustomers: 132,
    conversionRate: 8.4,
  },
  salesOverview: [
    { label: "Senin", value: 1820000 },
    { label: "Selasa", value: 2140000 },
    { label: "Rabu", value: 1960000 },
    { label: "Kamis", value: 2380000 },
    { label: "Jumat", value: 2590000 },
    { label: "Sabtu", value: 3120000 },
    { label: "Minggu", value: 2870000 },
  ],
  recentOrders: [
    { id: "ORD-1042", customer: "Rina", total: 184500, status: "Selesai" },
    { id: "ORD-1043", customer: "Doni", total: 129900, status: "Diproses" },
    { id: "ORD-1044", customer: "Lia", total: 248000, status: "Menunggu Pembayaran" },
    { id: "ORD-1045", customer: "Adit", total: 87500, status: "Selesai" },
  ],
  lowStockProducts: [
    { name: "Telur Ayam 1 Tray", stock: 8, unit: "tray" },
    { name: "Susu UHT Cokelat 1 L", stock: 11, unit: "kotak" },
    { name: "Sabun Cuci Piring 800 ml", stock: 6, unit: "pouch" },
  ],
  outOfStockProducts: [
    { name: "Air Mineral 600 ml", stock: 0, unit: "botol" },
    { name: "Biskuit Cokelat Kaleng", stock: 0, unit: "kaleng" },
  ],
  topSellingProducts: [
    { name: "Beras Premium 5 Kg", sold: 182 },
    { name: "Mi Instan Goreng Pack 5", sold: 156 },
    { name: "Keripik Kentang Family Pack", sold: 134 },
  ],
};

function getAdminDashboardPayload() {
  return {
    summary: adminDashboardData.summary,
    salesOverview: adminDashboardData.salesOverview,
    recentOrders: adminDashboardData.recentOrders,
    lowStockProducts: adminDashboardData.lowStockProducts,
    outOfStockProducts: adminDashboardData.outOfStockProducts,
    topSellingProducts: adminDashboardData.topSellingProducts,
  };
}

module.exports = {
  adminDashboardData,
  getAdminDashboardPayload,
};
