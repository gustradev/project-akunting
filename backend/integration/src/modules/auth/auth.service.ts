import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(private readonly jwt: JwtService) {}

  async login(username: string, password: string) {
    const allowedUser = process.env.APP_LOGIN_USER?.trim();
    const allowedPass = process.env.APP_LOGIN_PASSWORD?.trim();

    if (!allowedUser || !allowedPass) {
      throw new UnauthorizedException('Konfigurasi login belum lengkap di server');
    }

    if (username !== allowedUser || password !== allowedPass) {
      throw new UnauthorizedException('Username atau password salah');
    }

    return {
      accessToken: await this.jwt.signAsync({ sub: username, role: 'operator' })
    };
  }
}
