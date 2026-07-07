function formatCurrency(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

function renderSummary(summary) {
  const container = document.getElementById("summaryGrid");
  if (!container) return;

  const items = [
    { label: "Pendapatan", value: formatCurrency(summary.revenue) },
    { label: "Pesanan", value: summary.orders },
    { label: "Pelanggan aktif", value: summary.activeCustomers },
    { label: "Konversi", value: `${summary.conversionRate}%` },
  ];

  container.innerHTML = items
    .map(
      (item) => `
        <article class="admin-summary-item">
          <strong>${item.value}</strong>
          <span class="muted">${item.label}</span>
        </article>
      `
    )
    .join("");
}

function renderSalesOverview(items) {
  const container = document.getElementById("salesOverview");
  if (!container) return;

  container.innerHTML = items
    .map(
      (item) => `
        <article>
          <strong>${item.label}</strong>
          <p class="muted">${formatCurrency(item.value)}</p>
        </article>
      `
    )
    .join("");
}

function renderRecentOrders(items) {
  const container = document.getElementById("recentOrders");
  if (!container) return;

  container.innerHTML = items
    .map(
      (item) => `
        <tr>
          <td>${item.id}</td>
          <td>${item.customer}</td>
          <td>${formatCurrency(item.total)}</td>
          <td><span class="admin-badge">${item.status}</span></td>
        </tr>
      `
    )
    .join("");
}

function renderStockList(containerId, items, className) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = items
    .map(
      (item) => `
        <article class="${className}">
          <strong>${item.name}</strong>
          <p class="muted">Stok: ${item.stock} ${item.unit}</p>
        </article>
      `
    )
    .join("");
}

function renderTopSellingProducts(items) {
  const container = document.getElementById("topSellingProducts");
  if (!container) return;

  container.innerHTML = items
    .map(
      (item) => `
        <tr>
          <td>${item.name}</td>
          <td>${item.sold} terjual</td>
        </tr>
      `
    )
    .join("");
}

async function bootstrapAdminDashboard() {
  const auth = window.minimarketAuth;
  if (!auth?.requireLogin()) {
    return;
  }

  const user = auth.getStoredUser();
  const welcomeBanner = document.getElementById("welcomeBanner");
  const logoutButton = document.getElementById("logoutButton");

  if (user?.role !== "admin") {
    window.location.href = "/";
    return;
  }

  if (welcomeBanner) {
    welcomeBanner.textContent = `Halo, ${user?.name || user?.username || "Admin"}`;
  }

  logoutButton?.addEventListener("click", () => {
    auth.clearUser();
    window.location.href = "/login";
  });

  try {
    const response = await fetch("/api/admin/dashboard", {
      headers: auth.getAuthHeader(),
    });

    if (!response.ok) {
      throw new Error("Tidak bisa memuat dashboard admin");
    }

    const data = await response.json();
    renderSummary(data.summary);
    renderSalesOverview(data.salesOverview);
    renderRecentOrders(data.recentOrders);
    renderStockList("lowStockProducts", data.lowStockProducts, "low-stock");
    renderStockList("outOfStockProducts", data.outOfStockProducts, "out-of-stock");
    renderTopSellingProducts(data.topSellingProducts);
  } catch (error) {
    console.error(error);
  }
}

bootstrapAdminDashboard();
