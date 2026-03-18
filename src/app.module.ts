import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { RestoreCodeModule } from './restore/restore-code.module';

@Module({
  imports: [PrismaModule, RestoreCodeModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
