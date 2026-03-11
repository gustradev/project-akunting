import { create } from './common';

async function main() {
  const customers = [{ customer_name: 'Pelanggan Umum', customer_type: 'Company' }];
  for (const c of customers) {
    try {
      await create('Customer', c);
      console.log(`OK customer: ${c.customer_name}`);
    } catch (e: any) {
      console.log(`SKIP customer: ${c.customer_name} -> ${e?.response?.data?.message ?? e.message}`);
    }
  }
}

main();
