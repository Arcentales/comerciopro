import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'ComercioPro API is running! Access the frontend at http://localhost:4321';
  }
}
