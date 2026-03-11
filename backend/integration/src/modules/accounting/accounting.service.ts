import { Injectable } from '@nestjs/common';
import { ErpnextService } from '../erpnext/erpnext.service';

@Injectable()
export class AccountingService {
  constructor(private readonly erp: ErpnextService) {}

  createSalesInvoice(payload: Record<string, unknown>) {
    return this.erp.createResource('Sales Invoice', payload);
  }

  createPurchaseInvoice(payload: Record<string, unknown>) {
    return this.erp.createResource('Purchase Invoice', payload);
  }

  createPaymentEntry(payload: Record<string, unknown>) {
    return this.erp.createResource('Payment Entry', payload);
  }

  createJournalEntry(payload: Record<string, unknown>) {
    return this.erp.createResource('Journal Entry', payload);
  }

  createStockEntry(payload: Record<string, unknown>) {
    return this.erp.createResource('Stock Entry', payload);
  }
}
