import { create } from './common';

async function main() {
  const items = [{ item_code: 'ITEM-001', item_name: 'Barang Umum', stock_uom: 'Nos', is_stock_item: 1 }];
  for (const i of items) {
    try {
      await create('Item', i);
      console.log(`OK item: ${i.item_code}`);
    } catch (e: any) {
      console.log(`SKIP item: ${i.item_code} -> ${e?.response?.data?.message ?? e.message}`);
    }
  }
}

main();
