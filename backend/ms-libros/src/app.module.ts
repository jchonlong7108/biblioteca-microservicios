import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LibrosModule } from './libros/libros.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'Ileana2015.',
      database: 'db_libros',
      autoLoadEntities: true,
      synchronize: false,
    }),
    LibrosModule,
  ],
})
export class AppModule {}