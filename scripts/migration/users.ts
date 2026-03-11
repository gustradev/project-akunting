import { create } from './common';

async function main() {
  const users = [
    { email: 'operator@desa.local', first_name: 'Operator', send_welcome_email: 0, enabled: 1 }
  ];

  for (const u of users) {
    try {
      await create('User', u);
      console.log(`OK user: ${u.email}`);
    } catch (e: any) {
      console.log(`SKIP user: ${u.email} -> ${e?.response?.data?.message ?? e.message}`);
    }
  }
}

main();
