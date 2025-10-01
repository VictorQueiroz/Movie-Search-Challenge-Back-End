import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { plainToInstance } from 'class-transformer';
import { firstValueFrom } from 'rxjs';
import { MovieDto } from './dto/movie.dto';

export interface IMovie {
  Title: string;
  Year: string;
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Writer: string;
  Actors: string;
  Plot: string;
  Language: string;
  Country: string;
  Awards: string;
  Poster: string;
  Ratings: IMovieRating[];
  Metascore: string;
  imdbRating: string;
  imdbVotes: string;
  imdbID: string;
  Type: string;
  DVD: string;
  BoxOffice: string;
  Production: string;
  Website: string;
  Response: string;
}

export interface IMovieRating {
  Source: string;
  Value: string;
}

export interface ISearchMoviesResult {
  Search: {
    Title: string;
    Year: string;
    imdbID: string;
    Type: string;
    Poster: string;
  }[];
}

export interface ISearchMoviesOptions {
  title: string;
  page: number;
}

@Injectable()
export class MoviesService {
  readonly #apiKey: string;
  readonly #favoriteMovieIds = new Set<string>();
  readonly #movies = new Map<string, MovieDto>();

  public constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {
    this.#apiKey = this.configService.getOrThrow<string>('OMDB_API_KEY');
  }

  public async searchMovies(
    options: ISearchMoviesOptions,
  ): Promise<MovieDto[]> {
    const params: {
      apikey: string;
      s?: string;
      page: number;
      r: 'json';
    } = {
      r: 'json',
      page: options.page,
      apikey: this.#apiKey,
    };

    if (options.title !== null) {
      params.s = options.title;
    }

    const movies = (
      await firstValueFrom(
        this.httpService.get<
          | ISearchMoviesResult
          | {
              Response: 'False';
              Error: string;
            }
        >('http://www.omdbapi.com', {
          params,
        }),
      )
    ).data;

    if ('Error' in movies) {
      throw new Error(movies.Error);
    }

    const uniqueMovies = Array.from(
      // Remove duplicates since the API can return duplicates across pages
      new Map(movies.Search.map((m) => [m.imdbID, m] as const)).values(),
    ).map((movie) => plainToInstance(MovieDto, movie));

    for (const movie of uniqueMovies) {
      this.#movies.set(movie.imdbID, movie);
    }

    return uniqueMovies;
  }

  public favoriteMovie(imdbID: string): Promise<void> {
    this.#favoriteMovieIds.add(imdbID);
    return Promise.resolve();
  }

  public async unfavoriteMovie(imdbID: string): Promise<void> {
    this.#favoriteMovieIds.delete(imdbID);
    return Promise.resolve();
  }

  public getFavoriteMovies(): Promise<MovieDto[]> {
    return Promise.resolve(
      Array.from(this.#favoriteMovieIds).map((id) => {
        const movie = this.#movies.get(id) ?? null;
        if (movie === null) {
          throw new Error(`Movie with ID ${id} not found`);
        }
        return movie;
      }),
    );
  }
}
