import { Controller, Post, Get, Body, Req } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Request } from 'express';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { Public } from './decorators/public.decorators';
import { ResponseHandler } from 'src/lib/common/responseDto';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('register')
  @ApiOperation({ summary: 'Register a new user' })
  async register(@Body() dto: RegisterDto) {
    const data = await this.authService.register(dto);
    return ResponseHandler.handleCreated('User registered successfully', data);
  }

  @Public()
  @Post('login')
  @ApiOperation({ summary: 'Login with email and password' })
  async login(@Body() dto: LoginDto) {
    const data = await this.authService.login(dto);
    return ResponseHandler.handleOk('Login successful', data);
  }

  @Get('me')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get the authenticated user profile' })
  async getProfile(@Req() req: Request & { user: { sub: string } }) {
    const data = await this.authService.getProfile(req.user.sub);
    return ResponseHandler.handleOk('Profile retrieved', data);
  }
}
