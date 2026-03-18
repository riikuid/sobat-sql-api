import { Module } from '@nestjs/common';
import { PublishedRevisionModule } from '../publish/published-revision.module';
import { AdminContentService } from './admin-content.service';

@Module({
  imports: [PublishedRevisionModule],
  providers: [AdminContentService],
  exports: [AdminContentService],
})
export class AdminContentModule {}
