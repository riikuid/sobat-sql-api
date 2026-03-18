import { Module } from '@nestjs/common';
import { PublishedRevisionStore } from './published-revision.store';

@Module({
  providers: [PublishedRevisionStore],
  exports: [PublishedRevisionStore],
})
export class PublishedRevisionModule {}
