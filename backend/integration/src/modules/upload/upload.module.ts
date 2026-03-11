import { Module } from '@nestjs/common';
import { JwtGuard } from '../../common/jwt.guard';
import { AuthModule } from '../auth/auth.module';
import { UploadController } from './upload.controller';

@Module({
  imports: [AuthModule],
  controllers: [UploadController],
  providers: [JwtGuard]
})
export class UploadModule {}
