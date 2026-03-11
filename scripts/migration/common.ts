import axios from 'axios';

const ERP_BASE_URL = (process.env.ERP_BASE_URL ?? 'http://localhost:8080').replace(/\/$/, '');
const ERP_API_KEY = process.env.ERP_API_KEY ?? '';
const ERP_API_SECRET = process.env.ERP_API_SECRET ?? '';

if (!ERP_API_KEY || !ERP_API_SECRET) {
  throw new Error('ERP_API_KEY dan ERP_API_SECRET wajib diisi');
}

export const erp = axios.create({
  baseURL: ERP_BASE_URL,
  headers: {
    Authorization: `token ${ERP_API_KEY}:${ERP_API_SECRET}`,
    'Content-Type': 'application/json'
  }
});

export async function create(doctype: string, payload: Record<string, unknown>) {
  return erp.post(`/api/resource/${encodeURIComponent(doctype)}`, payload);
}
