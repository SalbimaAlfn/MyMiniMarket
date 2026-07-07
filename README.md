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
- `POST /api/login` login API untuk mendapatkan bearer token
- `GET /api/me` data pribadi pengguna, wajib memakai header `Authorization: Bearer <token>`
- `GET /api/data` data toko yang dilindungi bearer token
- `GET /api/admin` data khusus admin, wajib memakai bearer token dengan role `admin`

## Akun contoh

| Role | Username | Password |
| --- | --- | --- |
| Admin | `admin` | `admin123` |
| User | `user` | `user123` |

## Contoh login API

Login sebagai admin:

```bash
curl -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d "{\"username\":\"admin\",\"password\":\"admin123\"}"
```

Login sebagai user:

```bash
curl -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d "{\"username\":\"user\",\"password\":\"user123\"}"
```

Response berhasil:

```json
{
  "token": "contoh-token",
  "tokenType": "Bearer",
  "user": {
    "id": 1,
    "username": "admin",
    "name": "Administrator MiniMarketku",
    "role": "admin",
    "loggedInAt": "2026-06-28T00:00:00.000Z"
  }
}
```

## Contoh cek data pribadi

```bash
curl http://localhost:3000/api/me \
  -H "Authorization: Bearer <token-dari-login>"
```

## Contoh cek akses admin

```bash
curl http://localhost:3000/api/admin \
  -H "Authorization: Bearer <token-admin>"
```

Token user biasa akan mendapat response `403` saat mengakses `/api/admin`.
