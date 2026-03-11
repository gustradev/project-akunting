import { BadRequestException, Controller, Post, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { JwtGuard } from '../../common/jwt.guard';

@Controller('api/v1/uploads')
@UseGuards(JwtGuard)
export class UploadController {
  @Post()
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads',
        filename: (_req, file, cb) => {
          const safe = `${Date.now()}-${Math.round(Math.random() * 1e9)}${extname(file.originalname)}`;
          cb(null, safe);
        }
      }),
      limits: { fileSize: Number(process.env.UPLOAD_MAX_MB ?? 5) * 1024 * 1024 },
      fileFilter: (_req, file, cb) => {
        const allowed = ['.jpg', '.jpeg', '.png', '.pdf', '.webp'];
        if (!allowed.includes(extname(file.originalname).toLowerCase())) {
          cb(new BadRequestException('File tidak diizinkan'), false);
          return;
        }
        cb(null, true);
      }
    })
  )
  upload(@UploadedFile() file: Express.Multer.File) {
    if (!file) throw new BadRequestException('File wajib diisi');
    return { filename: file.filename, size: file.size };
  }
}
