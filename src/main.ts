import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = new DocumentBuilder()
    .setTitle('Movies API')
    .setDescription('API for searching movies')
    .setVersion('1.0')
    .build();
  SwaggerModule.setup(
    'documentation',
    app,
    SwaggerModule.createDocument(app, config),
    {
      jsonDocumentUrl: 'json',
    },
  );
  // Set cors
  app.enableCors();
  await app.listen(process.env.PORT ?? 3000);
}

bootstrap().catch((err) => {
  console.error('Error during application bootstrap:', err);
  process.exitCode = 1;
});
