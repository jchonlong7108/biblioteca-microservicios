import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Prestamo } from './entities/prestamo.entity';
import { CreatePrestamoDto } from './dto/create-prestamo.dto';

@Injectable()
export class PrestamosService {
  constructor(
    @InjectRepository(Prestamo)
    private prestamoRepository: Repository<Prestamo>,
  ) {}

  async create(createPrestamoDto: CreatePrestamoDto) {
    const { id_usuario_cliente, id_libro } = createPrestamoDto;

    // 1. Comunicación con el Microservicio de Usuarios (Puerto 3001)
    // Se valida que el usuario exista en el sistema distribuido
    const resUsuario = await fetch(`http://localhost:3001/usuarios/${id_usuario_cliente}`);
    if (!resUsuario.ok) {
      throw new HttpException('El usuario no existe', HttpStatus.NOT_FOUND);
    }

    // 2. Comunicación con el Microservicio de Libros (Puerto 3002)
    // Se valida que el libro exista y tenga stock disponible
    const resLibro = await fetch(`http://localhost:3002/libros/${id_libro}`);
    if (!resLibro.ok) {
      throw new HttpException('El libro no existe', HttpStatus.NOT_FOUND);
    }
    
    const libro = await resLibro.json();
    if (libro.stock_disponible <= 0) {
      throw new HttpException('El libro no tiene stock disponible', HttpStatus.BAD_REQUEST);
    }

    // 3. Registrar el préstamo si pasó las validaciones
    const nuevoPrestamo = this.prestamoRepository.create({
      id_usuario_cliente,
      id_libro
    });
    const prestamoGuardado = await this.prestamoRepository.save(nuevoPrestamo);

    // 4. Actualizar el stock en el Microservicio de Libros (Restar 1)
    // Se envía una petición PATCH para actualizar el estado del microservicio independiente
    await fetch(`http://localhost:3002/libros/${id_libro}/restar-stock`, {
      method: 'PATCH',
    });

    return prestamoGuardado;
  }

  findAll() {
    return this.prestamoRepository.find();
  }

  // Lógica para procesar la devolución de un libro
  async devolver(id: number) {
    const prestamo = await this.prestamoRepository.findOneBy({ id });
    if (!prestamo) {
      throw new HttpException('Préstamo no encontrado', HttpStatus.NOT_FOUND);
    }
    if (prestamo.estado === 'DEVUELTO') {
      throw new HttpException('Este libro ya fue devuelto', HttpStatus.BAD_REQUEST);
    }

    // 1. Actualizar estado y fecha en db_prestamos
    prestamo.estado = 'DEVUELTO';
    prestamo.fecha_devolucion = new Date();
    await this.prestamoRepository.save(prestamo);

    // 2. Comunicarse con Libros para devolver el stock
    await fetch(`http://localhost:3002/libros/${prestamo.id_libro}/sumar-stock`, {
      method: 'PATCH',
    });

    return prestamo;
  }
}