# Migrasi Data

## Jalur Migrasi
1. Import COA
2. Import master data (users/customers/suppliers/items/warehouse)
3. Import opening balance

## Command
```bash
npm install
npm run migration:coa
npm run migration:users
npm run migration:customers
npm run migration:suppliers
npm run migration:items
npm run migration:warehouse
npm run migration:opening-balances
```

## Sumber Data Lama
Default source path:
`/home/gustradev/bumdesa-project/accounting-sederhana`

Bisa dioverride dengan env:
`SOURCE_REPO_PATH=/path/lain`

## Catatan
- Script `scripts/import-coa-to-erpnext.ts` membaca `backend/prisma/seed.ts` dari repo lama.
- Untuk data besar, disarankan pecah batch per 100-500 record.
- Jalankan di staging terlebih dahulu sebelum produksi.
