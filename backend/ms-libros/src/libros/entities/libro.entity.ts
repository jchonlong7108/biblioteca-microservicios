import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

// Entidad que maneja el inventario y el control de stock de la biblioteca
@Entity('libros')
export class Libro {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  titulo: string;

  @Column()
  autor: string;

  @Column()
  isbn: string;

  @Column()
  stock_total: number;

  @Column()
  stock_disponible: number;
}