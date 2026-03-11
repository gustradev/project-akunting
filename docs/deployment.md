# Deployment

## 1. Persiapan
- Copy `.env.example` ke `.env`.
- Isi semua secret produksi (`JWT_SECRET`, `ERP_API_KEY`, `ERP_API_SECRET`, `ERPNEXT_DB_ROOT_PASSWORD`).

## 2. Build dan Jalankan
```bash
docker compose up -d --build
```

## 3. Akses
- Client UI: `http://localhost:4173`
- Integration API (internal host): `http://127.0.0.1:8000`

ERPNext tidak dipublish ke internet/public port.

## 4. Branding
Sinkronkan branding dari repo lama:
```bash
npm install
npm run branding:sync
```

## 5. Produksi
- Letakkan reverse proxy di depan `frontend` saja.
- Jangan expose service `erpnext-*`.
- Simpan `.env` di secret manager.
