import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { Public } from './auth/decorators/public.decorators';

@ApiTags("Health Checker")
@ApiBearerAuth()
@Controller('healthcheck')
export class AppController {
  constructor(private readonly appService: AppService) { }

  @Public()
  @Get()
  @ApiOperation({
    summary: 'Checks API Health',
    description: 'This is a test end point to test api health.',
  })
  @ApiResponse({ status: 200, description: 'Api working fine' })
  @ApiResponse({ status: 400, description: 'Bad Request - Invalid input data.' })
  @ApiResponse({ status: 500, description: 'Internal server errors' })
  getHello() {
    return this.appService.getHello();
  }
}
