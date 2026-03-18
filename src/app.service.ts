import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getStatus() {
    return {
      service: 'sobat-sql-api',
      status: 'ok',
    };
  }
}
