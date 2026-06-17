const express = require("express");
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

const app = express();
const publicPath = path.join(__dirname, "..", "public");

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

app.get("/health", (_req, res) => {
  res.json({
    status: "ok",
  });
});

app.get("/api/store", (_req, res) => {
  res.json({
    categories,
    catalogHighlights,
    catalogProducts,
    featuredProducts,
    promos,
    stats,
    testimonials,
  });
});

module.exports = app;
