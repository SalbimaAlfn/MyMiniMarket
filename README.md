# Express.js + MySQL Starter

Project ini sekarang berisi web minimarket modern dengan tampilan marketplace online, dibangun menggunakan Express.js dan setup MySQL.

## Menjalankan project

1. Salin file environment:

```bash
copy .env.example .env
```

2. Sesuaikan konfigurasi database pada file `.env`.

3. Jalankan mode development:

```bash
npm run dev
```

4. Jalankan mode production:

```bash
npm start
```

## Endpoint

- `GET /` halaman web minimarket
- `GET /health` health check
- `GET /api/store` data demo untuk kategori, promo, statistik, dan produk unggulan
