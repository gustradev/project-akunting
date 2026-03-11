import { create } from './common';

async function main() {
  const openingJournal = {
    voucher_type: 'Opening Entry',
    posting_date: '2026-03-01',
    user_remark: 'Migrasi saldo awal',
    accounts: []
  };

  try {
    await create('Journal Entry', openingJournal);
    console.log('OK opening balances journal');
  } catch (e: any) {
    console.log(`ERR opening balances -> ${e?.response?.data?.message ?? e.message}`);
  }
}

main();
