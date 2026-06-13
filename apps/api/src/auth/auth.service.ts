import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { timingSafeEqual } from 'crypto';

@Injectable()
export class AuthService {
  constructor(private readonly jwt: JwtService) {}

  loginWithPassword(password: string): { token: string } {
    const expected = process.env.ADMIN_PASSWORD ?? '';
    if (!expected) {
      throw new UnauthorizedException('ADMIN_PASSWORD не налаштовано на сервері');
    }
    if (!safeEqual(password, expected)) {
      throw new UnauthorizedException('Невірний пароль');
    }
    return { token: this.jwt.sign({ sub: 'admin' }) };
  }
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}
