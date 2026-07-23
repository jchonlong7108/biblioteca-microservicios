import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors(); // Permite que el frontend se conecte
  await app.listen(3001); // Puerto para Usuarios
}
bootstrap();
