# Arsitektur Sistem

Arsitektur target:

Custom Client App (React + Mantine + Vite PWA)
-> Integration Layer (NestJS API Adapter)
-> ERPNext Backoffice Engine

## Prinsip Utama
- UI utama selalu aplikasi custom di `_html`.
- ERPNext dipakai untuk mesin akuntansi dan data backoffice.
- User umum tidak diarahkan ke UI ERPNext.

## Modul UI Sederhana
- Dashboard
- Sales
- Purchases
- Accounts Receivable
- Accounts Payable
- Warehouse (stok masuk/keluar)
- Cash / Bank
- Journal Entry
- Reports (Balance Sheet, P&L, Cashflow)

## Mapping API
- `POST /api/v1/sales` -> `Sales Invoice`
- `POST /api/v1/purchases` -> `Purchase Invoice`
- `POST /api/v1/payments` -> `Payment Entry`
- `POST /api/v1/journal-entries` -> `Journal Entry`
- `POST /api/v1/stock-movements` -> `Stock Entry`
- `POST /api/v1/master/customers` -> `Customer`
- `POST /api/v1/master/suppliers` -> `Supplier`

## Keamanan
- ERPNext berjalan hanya di network internal Docker.
- JWT auth ditangani integration backend.
- JWT secret wajib kuat dan tidak boleh default.
- Upload file dibatasi ukuran dan tipe file.
- Rate limit aktif di layer API.
- Swagger nonaktif default di production.
