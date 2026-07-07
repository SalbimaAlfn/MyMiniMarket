function formatCurrency(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

function categoryIcon(name) {
  const icons = {
    Bag: "SB",
    Cup: "MN",
    Spark: "SN",
    Home: "RT",
  };

  return icons[name] || "MK";
}

function renderStats(items) {
  const container = document.getElementById("stats");
  container.innerHTML = items
    .map(
      (item) => `
        <article class="stat-item">
          <strong>${item.value}</strong>
          <span class="muted">${item.label}</span>
        </article>
      `
    )
    .join("");
}

function renderCategories(items) {
  const container = document.getElementById("categories");
  container.innerHTML = items
    .map(
      (item) => `
        <article class="category-card">
          <span class="category-icon">${categoryIcon(item.icon)}</span>
          <h3>${item.name}</h3>
          <p>${item.description}</p>
        </article>
      `
    )
    .join("");
}

function renderProducts(items) {
  const container = document.getElementById("products");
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

function renderPromos(items) {
  const container = document.getElementById("promos");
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

function renderTestimonials(items) {
  const container = document.getElementById("testimonials");
  container.innerHTML = items
    .map(
      (item) => `
        <article class="testimonial-card">
          <p>"${item.quote}"</p>
          <strong>${item.name}</strong>
          <span class="muted">${item.role}</span>
        </article>
      `
    )
    .join("");
}

function setupGreeting() {
  const user = window.minimarketAuth?.getStoredUser();
  const welcomeBanner = document.getElementById("welcomeBanner");
  const loginLink = document.getElementById("loginLink");
  const logoutButton = document.getElementById("logoutButton");
  const adminLink = document.getElementById("adminLink");

  if (!welcomeBanner || !loginLink || !logoutButton) {
    return;
  }

  if (user?.username) {
    welcomeBanner.textContent = `Halo! ${user.username} (${user.role}), selamat berbelanja`;
    welcomeBanner.classList.remove("hidden");
    logoutButton.classList.remove("hidden");
    loginLink.classList.add("hidden");

    if (user.role === "admin") {
      adminLink?.classList.remove("hidden");
    } else {
      adminLink?.classList.add("hidden");
    }
  } else {
    welcomeBanner.classList.add("hidden");
    logoutButton.classList.add("hidden");
    loginLink.classList.remove("hidden");
    adminLink?.classList.add("hidden");
  }

  logoutButton.addEventListener("click", () => {
    window.minimarketAuth.clearUser();
    window.location.reload();
  });
}

async function bootstrapStore() {
  if (!window.minimarketAuth?.requireLogin()) {
    return;
  }

  setupGreeting();

  const token = window.minimarketAuth?.getAuthToken();
  const response = await fetch(token ? "/api/data" : "/api/store", {
    headers: window.minimarketAuth?.getAuthHeader() || {},
  });
  const payload = await response.json();
  const data = payload.store || payload;

  renderStats(data.stats);
  renderCategories(data.categories);
  renderProducts(data.featuredProducts);
  renderPromos(data.promos);
  renderTestimonials(data.testimonials);
}

bootstrapStore().catch((error) => {
  console.error("Gagal memuat data toko:", error);
});
