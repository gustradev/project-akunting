import { create } from './common';

async function main() {
  const whs = [{ warehouse_name: 'Gudang Utama', is_group: 0 }];
  for (const w of whs) {
    try {
      await create('Warehouse', w);
      console.log(`OK warehouse: ${w.warehouse_name}`);
    } catch (e: any) {
      console.log(`SKIP warehouse: ${w.warehouse_name} -> ${e?.response?.data?.message ?? e.message}`);
    }
  }
}

main();
