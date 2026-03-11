import { Module } from '@nestjs/common';
import { ThrottlerModule } from '@nestjs/throttler';
import { loadEnv } from './common/env';
import { AccountingModule } from './modules/accounting/accounting.module';
import { AuthModule } from './modules/auth/auth.module';
import { HealthModule } from './modules/health/health.module';
import { MasterModule } from './modules/master/master.module';
import { ReportsModule } from './modules/reports/reports.module';
import { UploadModule } from './modules/upload/upload.module';

const env = loadEnv();

@Module({
  imports: [
    ThrottlerModule.forRoot([{ ttl: env.rateLimitTtl * 1000, limit: env.rateLimitLimit }]),
    HealthModule,
    AuthModule,
    AccountingModule,
    MasterModule,
    ReportsModule,
    UploadModule
  ]
})
export class AppModule {}
