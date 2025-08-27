import { Injectable } from '@nestjs/common';
import { ResponseDto, ResponseHandler } from './lib/common/responseDto';

@Injectable()
export class AppService {
  getHello(): ResponseDto {
    return ResponseHandler.handleOk("Hello server is working fine!!!")
  }
}
