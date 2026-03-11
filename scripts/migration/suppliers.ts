import { create } from './common';

async function main() {
  const suppliers = [{ supplier_name: 'Pemasok Utama', supplier_type: 'Company' }];
  for (const s of suppliers) {
    try {
      await create('Supplier', s);
      console.log(`OK supplier: ${s.supplier_name}`);
    } catch (e: any) {
      console.log(`SKIP supplier: ${s.supplier_name} -> ${e?.response?.data?.message ?? e.message}`);
    }
  }
}

main();
