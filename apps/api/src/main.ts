import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Enable CORS for the Angular frontend
  app.enableCors({
    origin: 'http://localhost:4200',
    credentials: true,
  });
  
  app.setGlobalPrefix('api');
  
  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`🇳🇱 My Dutch Teacher API is running on: http://localhost:${port}`);
}

bootstrap();
