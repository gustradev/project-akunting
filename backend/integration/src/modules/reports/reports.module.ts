import { Module } from '@nestjs/common';
import { JwtGuard } from '../../common/jwt.guard';
import { AuthModule } from '../auth/auth.module';
import { ErpnextModule } from '../erpnext/erpnext.module';
import { ReportsController } from './reports.controller';

@Module({
  imports: [ErpnextModule, AuthModule],
  controllers: [ReportsController],
  providers: [JwtGuard]
})
export class ReportsModule {}
