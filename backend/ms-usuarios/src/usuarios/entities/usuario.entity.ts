import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

// Entidad que mapea la tabla 'usuarios' de la base de datos independiente
@Entity('usuarios')
export class Usuario {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @Column()
  email: string;

  @Column()
  password_hash: string;

  @Column()
  rol: string;
}