import { Module } from '@nestjs/common';
import { JwtGuard } from '../../common/jwt.guard';
import { AuthModule } from '../auth/auth.module';
import { ErpnextModule } from '../erpnext/erpnext.module';
import { AccountingController } from './accounting.controller';
import { AccountingService } from './accounting.service';

@Module({
  imports: [ErpnextModule, AuthModule],
  controllers: [AccountingController],
  providers: [AccountingService, JwtGuard]
})
export class AccountingModule {}
