import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Libro } from './entities/libro.entity';

@Injectable()
export class LibrosService {
  constructor(
    @InjectRepository(Libro)
    private libroRepository: Repository<Libro>,
  ) {}

  create(libroData: Partial<Libro>) {
    const nuevoLibro = this.libroRepository.create(libroData);
    return this.libroRepository.save(nuevoLibro);
  }

  findAll() {
    return this.libroRepository.find();
  }

  async findOne(id: number) {
    const libro = await this.libroRepository.findOneBy({ id });
    if (!libro) throw new NotFoundException(`Libro con ID ${id} no encontrado`);
    return libro;
  }

  async update(id: number, updateData: Partial<Libro>) {
    await this.libroRepository.update(id, updateData);
    return this.findOne(id);
  }

  async remove(id: number) {
    const libro = await this.findOne(id);
    return this.libroRepository.remove(libro);
  }

  async restarStock(id: number) {
    const libro = await this.findOne(id);
    if (libro.stock_disponible <= 0) throw new BadRequestException('No hay stock disponible para este libro');
    libro.stock_disponible -= 1;
    return this.libroRepository.save(libro);
  }

  async sumarStock(id: number) {
    const libro = await this.findOne(id);
    libro.stock_disponible += 1;
    return this.libroRepository.save(libro);
  }
}