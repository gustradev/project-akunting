import { Module } from '@nestjs/common';
import { JwtGuard } from '../../common/jwt.guard';
import { AuthModule } from '../auth/auth.module';
import { ErpnextModule } from '../erpnext/erpnext.module';
import { MasterController } from './master.controller';

@Module({
  imports: [ErpnextModule, AuthModule],
  controllers: [MasterController],
  providers: [JwtGuard]
})
export class MasterModule {}
