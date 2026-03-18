import { Module } from '@nestjs/common';
import { RestoreCodeStore } from './restore-code.store';

@Module({
  providers: [RestoreCodeStore],
  exports: [RestoreCodeStore],
})
export class RestoreCodeModule {}
