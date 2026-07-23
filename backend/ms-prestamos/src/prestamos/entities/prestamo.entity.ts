import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

// Entidad transaccional que registra a quién y qué libro se prestó
@Entity('prestamos')
export class Prestamo {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  id_usuario_cliente: number;

  @Column()
  id_libro: number;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  fecha_prestamo: Date;

  @Column({ type: 'timestamp', nullable: true })
  fecha_devolucion: Date;

  @Column({ default: 'ACTIVO' })
  estado: string;
}