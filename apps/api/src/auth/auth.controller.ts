import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { IsString, MinLength } from 'class-validator';
import { AdminGuard } from './admin.guard';
import { AuthService } from './auth.service';

class LoginDto {
  @IsString()
  @MinLength(1)
  password!: string;
}

@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Post('login')
  login(@Body() dto: LoginDto) {
    return this.auth.loginWithPassword(dto.password);
  }

  @Get('me')
  @UseGuards(AdminGuard)
  me(@Req() req: { user: unknown }) {
    return { ok: true, user: req.user };
  }
}
