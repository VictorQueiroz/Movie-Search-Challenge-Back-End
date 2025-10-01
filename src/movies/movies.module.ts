import { Module } from '@nestjs/common';
import { MoviesController } from './movies.controller';
import { HttpModule } from '@nestjs/axios';
import { MoviesService } from './movies.service';
import { CacheModule } from '@nestjs/cache-manager';

@Module({
  imports: [
    HttpModule,
    CacheModule.register({
      ttl: 3600,
      max: 100,
    }),
  ],
  controllers: [MoviesController],
  providers: [MoviesService],
})
export class MoviesModule {}
