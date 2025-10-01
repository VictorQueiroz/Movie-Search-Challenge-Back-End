import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class MovieDto {
  @ApiProperty({
    example: 'tt1375666',
  })
  @IsString()
  public imdbID: string;

  @ApiProperty({
    example: 'Inception',
  })
  @IsString()
  public Title: string;

  @ApiProperty({
    example: '2010',
  })
  @IsString()
  public Year: string;

  @ApiProperty({
    example: 'https://m.media-amazon.com/images/M/<...>.jpg',
  })
  @IsString()
  public Poster: string;
}
