function formatCurrency(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

function renderCategoryChips(items) {
  const container = document.getElementById("categoryChips");
  container.innerHTML = items
    .map((item) => `<span class="chip">${item.name}</span>`)
    .join("");
}

function renderCatalogHighlights(items) {
  const container = document.getElementById("catalogHighlights");
  container.innerHTML = items
    .map(
      (item) => `
        <article class="promo-item">
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </article>
      `
    )
    .join("");
}

function renderCatalogProducts(items) {
  const container = document.getElementById("catalogProducts");
  container.innerHTML = items
    .map(
      (item) => `
        <article class="product-card">
          <div class="product-cover">
            <img src="${item.image}" alt="${item.name}" loading="lazy" />
            <span class="badge">${item.badge}</span>
          </div>
          <div class="product-body">
            <span class="eyebrow">${item.category}</span>
            <h3>${item.name}</h3>
            <p class="product-description">${item.description}</p>
            <div class="product-meta">
              <span>${item.unit}</span>
              <span>${item.stock}</span>
            </div>
            <div class="product-meta">
              <span>Rating ${item.rating}</span>
              <span>${item.sold} terjual</span>
            </div>
            <div class="product-price">
              <strong>${formatCurrency(item.price)}</strong>
              <span>${formatCurrency(item.oldPrice)}</span>
            </div>
            <button class="primary-button product-action" type="button">Tambah ke Keranjang</button>
          </div>
        </article>
      `
    )
    .join("");
}

async function bootstrapShop() {
  if (!window.minimarketAuth?.requireLogin()) {
    return;
  }

  const token = window.minimarketAuth?.getAuthToken();
  const response = await fetch(token ? "/api/data" : "/api/store", {
    headers: window.minimarketAuth?.getAuthHeader() || {},
  });
  const payload = await response.json();
  const data = payload.store || payload;

  renderCategoryChips(data.categories);
  renderCatalogHighlights(data.catalogHighlights);
  renderCatalogProducts(data.catalogProducts);
}

bootstrapShop().catch((error) => {
  console.error("Gagal memuat katalog:", error);
});
