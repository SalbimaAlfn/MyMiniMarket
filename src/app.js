const express = require("express");
const crypto = require("crypto");
const path = require("path");
const {
  catalogHighlights,
  catalogProducts,
  categories,
  featuredProducts,
  promos,
  stats,
  testimonials,
} = require("./data/storeData");
const {
  adminDashboardData,
  getAdminDashboardPayload,
} = require("./data/adminDashboardData");

const app = express();
const publicPath = path.join(__dirname, "..", "public");
const sessions = new Map();
const demoUsers = [
  {
    id: 1,
    username: "admin",
    password: "admin123",
    name: "Administrator MiniMarketku",
    role: "admin",
  },
  {
    id: 2,
    username: "user",
    password: "user123",
    name: "Pelanggan MiniMarketku",
    role: "user",
  },
  {
    id: 3,
    username: "kevin",
    password: "kevinmuhammad",
    name: "Pelanggan MiniMarketku",
    role: "user",
  },
];

function getStorePayload() {
  return {
    categories,
    catalogHighlights,
    catalogProducts,
    featuredProducts,
    promos,
    stats,
    testimonials,
  };
}

function authenticateBearer(req, res, next) {
  const header = req.get("authorization") || "";
  const [scheme, token] = header.split(" ");

  if (scheme !== "Bearer" || !token || !sessions.has(token)) {
    return res.status(401).json({
      message: "Token tidak valid atau belum dikirim.",
    });
  }

  req.user = sessions.get(token);
  return next();
}

function requireRole(role) {
  return (req, res, next) => {
    if (req.user?.role !== role) {
      return res.status(403).json({
        message: "Akses ditolak. Role tidak sesuai.",
      });
    }

    return next();
  };
}

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(publicPath));

app.get("/", (_req, res) => {
  res.sendFile(path.join(publicPath, "index.html"));
});

app.get("/shop", (_req, res) => {
  res.sendFile(path.join(publicPath, "shop.html"));
});

app.get("/login", (_req, res) => {
  res.sendFile(path.join(publicPath, "login.html"));
});

app.get("/admin", (_req, res) => {
  res.sendFile(path.join(publicPath, "admin.html"));
});

app.get("/health", (_req, res) => {
  res.json({
    status: "ok",
  });
});

app.post("/api/login", (req, res) => {
  const username = String(req.body.username || "").trim();
  const password = String(req.body.password || "");

  if (!username || !password) {
    return res.status(400).json({
      message: "Username dan password wajib diisi.",
    });
  }

  const account = demoUsers.find(
    (user) => user.username === username && user.password === password
  );

  if (!account) {
    return res.status(401).json({
      message: "Username atau password salah.",
    });
  }

  const token = crypto.randomBytes(32).toString("hex");
  const user = {
    id: account.id,
    username: account.username,
    name: account.name,
    role: account.role,
    loggedInAt: new Date().toISOString(),
  };

  sessions.set(token, user);

  return res.json({
    token,
    tokenType: "Bearer",
    user,
  });
});

app.get("/api/store", (_req, res) => {
  res.json(getStorePayload());
});

app.get("/api/me", authenticateBearer, (req, res) => {
  res.json({
    user: req.user,
  });
});

app.get("/api/admin", authenticateBearer, requireRole("admin"), (_req, res) => {
  res.json({
    message: "Berhasil masuk sebagai admin.",
    summary: {
      totalProducts: catalogProducts.length,
      totalCategories: categories.length,
      totalPromos: promos.length,
    },
  });
});

app.get("/api/data", authenticateBearer, (req, res) => {
  res.json({
    user: req.user,
    store: getStorePayload(),
  });
});

app.get("/api/admin/dashboard", authenticateBearer, requireRole("admin"), (_req, res) => {
  res.json(getAdminDashboardPayload());
});

module.exports = app;
