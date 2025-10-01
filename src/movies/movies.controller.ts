import {
  Controller,
  Delete,
  Get,
  Post,
  Query,
  UseInterceptors,
} from '@nestjs/common';
import { ApiQuery, ApiTags } from '@nestjs/swagger';
import { MoviesService } from './movies.service';
import { CacheInterceptor } from '@nestjs/cache-manager';

@ApiTags('movies')
@Controller('movies')
export class MoviesController {
  public constructor(private readonly moviesService: MoviesService) {}

  @Get()
  @UseInterceptors(CacheInterceptor)
  @ApiQuery({
    name: 'title',
    required: true,
    default: '',
    description: 'Movie title to search for',
    example: 'Inception',
  })
  @ApiQuery({
    name: 'page',
    required: false,
    description: 'Page number for paginated results',
  })
  public async searchMovies(
    @Query('title') title: string | null = null,
    @Query('page') page: number,
  ) {
    if (title === null || !title.length) {
      throw new Error('Title is required');
    }
    return this.moviesService.searchMovies({
      title,
      page: page ?? 1,
    });
  }

  @Get('favorites')
  public async getFavoriteMovies() {
    return this.moviesService.getFavoriteMovies();
  }

  @Post('favorite')
  public async favoriteMovie(@Query('imdbID') imdbID: string) {
    if (!imdbID || !imdbID.length) {
      throw new Error('imdbID is required');
    }
    return this.moviesService.favoriteMovie(imdbID);
  }

  @Delete('favorite')
  public async unfavoriteMovie(@Query('imdbID') imdbID: string) {
    if (!imdbID || !imdbID.length) {
      throw new Error('imdbID is required');
    }
    return this.moviesService.unfavoriteMovie(imdbID);
  }
}
