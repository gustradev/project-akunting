import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { JwtGuard } from '../../common/jwt.guard';
import { ErpnextService } from '../erpnext/erpnext.service';

@Controller('api/v1/master')
@UseGuards(JwtGuard)
export class MasterController {
  constructor(private readonly erp: ErpnextService) {}

  @Post('customers')
  createCustomer(@Body() body: Record<string, unknown>) {
    return this.erp.createResource('Customer', body);
  }

  @Post('suppliers')
  createSupplier(@Body() body: Record<string, unknown>) {
    return this.erp.createResource('Supplier', body);
  }

  @Post('items')
  createItem(@Body() body: Record<string, unknown>) {
    return this.erp.createResource('Item', body);
  }

  @Post('warehouses')
  createWarehouse(@Body() body: Record<string, unknown>) {
    return this.erp.createResource('Warehouse', body);
  }
}
