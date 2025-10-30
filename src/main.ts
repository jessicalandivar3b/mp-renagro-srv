import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api');

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
    })
  );
  app.enableCors({
    // origin: 'http://localhost:4200',
    // origin: ['http://localhost:4200', 'https://tu-dominio-prod.com'],
    origin: '*',

    // Define qué métodos HTTP están permitidos
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',

    // Permite que las credenciales (cookies, headers de autenticación) sean enviadas
    credentials: true,
  });
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
