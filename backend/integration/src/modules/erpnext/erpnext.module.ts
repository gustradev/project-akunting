import { Module } from '@nestjs/common';
import { ErpnextService } from './erpnext.service';

@Module({
  providers: [ErpnextService],
  exports: [ErpnextService]
})
export class ErpnextModule {}
