import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { JwtGuard } from '../../common/jwt.guard';
import { AccountingService } from './accounting.service';

@Controller('api/v1')
@UseGuards(JwtGuard)
export class AccountingController {
  constructor(private readonly service: AccountingService) {}

  @Post('sales')
  createSales(@Body() body: Record<string, unknown>) {
    return this.service.createSalesInvoice(body);
  }

  @Post('purchases')
  createPurchase(@Body() body: Record<string, unknown>) {
    return this.service.createPurchaseInvoice(body);
  }

  @Post('payments')
  createPayment(@Body() body: Record<string, unknown>) {
    return this.service.createPaymentEntry(body);
  }

  @Post('journal-entries')
  createJournal(@Body() body: Record<string, unknown>) {
    return this.service.createJournalEntry(body);
  }

  @Post('stock-movements')
  createStock(@Body() body: Record<string, unknown>) {
    return this.service.createStockEntry(body);
  }
}
