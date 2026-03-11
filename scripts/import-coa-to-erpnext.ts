import axios from 'axios';
import fs from 'fs';
import path from 'path';

type CoaRow = {
  code: string;
  name: string;
  accountType: 'asset' | 'liability' | 'equity' | 'revenue' | 'expense';
  parentCode?: string;
};

const sourceRepo = process.env.SOURCE_REPO_PATH ?? '/home/gustradev/bumdesa-project/accounting-sederhana';
const seedFile = path.join(sourceRepo, 'backend/prisma/seed.ts');

const ERP_BASE_URL = (process.env.ERP_BASE_URL ?? 'http://localhost:8080').replace(/\/$/, '');
const ERP_API_KEY = process.env.ERP_API_KEY ?? '';
const ERP_API_SECRET = process.env.ERP_API_SECRET ?? '';
const ERP_COMPANY = process.env.ERP_COMPANY ?? 'Default Company';

if (!ERP_API_KEY || !ERP_API_SECRET) {
  throw new Error('ERP_API_KEY dan ERP_API_SECRET wajib diisi');
}

const http = axios.create({
  baseURL: ERP_BASE_URL,
  headers: {
    Authorization: `token ${ERP_API_KEY}:${ERP_API_SECRET}`,
    'Content-Type': 'application/json'
  }
});

function parseCoaFromSeed(text: string): CoaRow[] {
  const blockMatch = text.match(/const\s+coa\s*=\s*\[(.*?)\]\s+as\s+const/s);
  if (!blockMatch) throw new Error('Blok COA tidak ditemukan di seed.ts');

  const rows: CoaRow[] = [];
  const rowRegex = /\{\s*code:\s*'([^']+)'\s*,\s*name:\s*'([^']+)'\s*,\s*accountType:\s*'([^']+)'(?:\s*,\s*normalBalance:\s*'[^']+')?\s*\}/g;

  let m: RegExpExecArray | null;
  while ((m = rowRegex.exec(blockMatch[1])) !== null) {
    const accountType = m[3] as CoaRow['accountType'];
    if (!['asset', 'liability', 'equity', 'revenue', 'expense'].includes(accountType)) continue;
    rows.push({ code: m[1], name: m[2], accountType });
  }

  return rows;
}

function mapRootAccount(accountType: CoaRow['accountType']): string {
  if (accountType === 'asset') return 'Current Assets';
  if (accountType === 'liability') return 'Current Liabilities';
  if (accountType === 'equity') return 'Equity';
  if (accountType === 'revenue') return 'Income';
  return 'Expenses';
}

function mapErpnextAccountType(accountType: CoaRow['accountType']): string {
  if (accountType === 'asset') return 'Asset';
  if (accountType === 'liability') return 'Liability';
  if (accountType === 'equity') return 'Equity';
  if (accountType === 'revenue') return 'Income Account';
  return 'Expense Account';
}

async function createAccount(row: CoaRow): Promise<void> {
  const accountName = `${row.code} - ${row.name}`;
  const parent = mapRootAccount(row.accountType);

  await http.post('/api/resource/Account', {
    account_name: accountName,
    company: ERP_COMPANY,
    parent_account: `${parent} - ${ERP_COMPANY}`,
    account_type: mapErpnextAccountType(row.accountType),
    is_group: 0
  });
}

async function main() {
  const sourceText = fs.readFileSync(seedFile, 'utf8');
  const coaRows = parseCoaFromSeed(sourceText);

  if (!coaRows.length) {
    throw new Error('COA kosong dari source');
  }

  for (const row of coaRows) {
    try {
      await createAccount(row);
      console.log(`OK: ${row.code} ${row.name}`);
    } catch (error: any) {
      const message = error?.response?.data?.exception || error?.message;
      console.log(`SKIP/ERR: ${row.code} ${row.name} -> ${message}`);
    }
  }

  console.log('Selesai import COA ke ERPNext.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
