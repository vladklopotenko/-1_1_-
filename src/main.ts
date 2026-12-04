import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
async function bootstrap() {
 const app = await NestFactory.create(AppModule);
 app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true, transformOptions: { enableImplicitConversion: false } }));
 const config = new DocumentBuilder().setTitle('Cinema API').setVersion('1.0').build();
 SwaggerModule.setup('docs', app, SwaggerModule.createDocument(app, config));
 await app.listen(Number(process.env.PORT || 3000));
}
void bootstrap();
