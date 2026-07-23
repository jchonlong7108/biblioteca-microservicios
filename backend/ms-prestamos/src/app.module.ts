import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PrestamosModule } from './prestamos/prestamos.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'Ileana2015.',
      database: 'db_prestamos',
      autoLoadEntities: true,
      synchronize: false,
    }),
    PrestamosModule,
  ],
})
export class AppModule {}