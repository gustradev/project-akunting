import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { JwtGuard } from '../../common/jwt.guard';
import { ErpnextService } from '../erpnext/erpnext.service';

@Controller('api/v1/reports')
@UseGuards(JwtGuard)
export class ReportsController {
  constructor(private readonly erp: ErpnextService) {}

  @Get('balance-sheet')
  balanceSheet(@Query('from') from: string, @Query('to') to: string) {
    return this.erp.getReport('Balance Sheet', { from_fiscal_year: from, to_fiscal_year: to });
  }

  @Get('profit-loss')
  profitLoss(@Query('from') from: string, @Query('to') to: string) {
    return this.erp.getReport('Profit and Loss Statement', { from_fiscal_year: from, to_fiscal_year: to });
  }

  @Get('cashflow')
  cashflow(@Query('from') from: string, @Query('to') to: string) {
    return this.erp.getReport('Cash Flow', { from_date: from, to_date: to });
  }
}
