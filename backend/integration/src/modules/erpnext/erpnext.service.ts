import { Injectable } from '@nestjs/common';
import axios, { AxiosInstance } from 'axios';
import { loadEnv } from '../../common/env';

@Injectable()
export class ErpnextService {
  private readonly env = loadEnv();
  private readonly http: AxiosInstance;

  constructor() {
    this.http = axios.create({
      baseURL: this.env.erpBaseUrl,
      timeout: 20000,
      headers: {
        Authorization: `token ${this.env.erpApiKey}:${this.env.erpApiSecret}`,
        'Content-Type': 'application/json'
      }
    });
  }

  async createResource(doctype: string, payload: Record<string, unknown>) {
    const { data } = await this.http.post(`/api/resource/${encodeURIComponent(doctype)}`, payload);
    return data;
  }

  async listResource(doctype: string, filters?: unknown) {
    const params: Record<string, string> = {};
    if (filters) params.filters = JSON.stringify(filters);
    const { data } = await this.http.get(`/api/resource/${encodeURIComponent(doctype)}`, { params });
    return data;
  }

  async getReport(reportName: string, filters: Record<string, unknown>) {
    const { data } = await this.http.get('/api/method/frappe.desk.query_report.run', {
      params: {
        report_name: reportName,
        filters: JSON.stringify(filters)
      }
    });
    return data;
  }
}
