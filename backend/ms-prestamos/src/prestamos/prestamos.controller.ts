import { Controller, Get, Post, Body, Patch, Param } from '@nestjs/common';
import { PrestamosService } from './prestamos.service';
import { CreatePrestamoDto } from './dto/create-prestamo.dto';

@Controller('prestamos')
export class PrestamosController {
  constructor(private readonly prestamosService: PrestamosService) {}

  @Post()
  create(@Body() createPrestamoDto: CreatePrestamoDto) {
    return this.prestamosService.create(createPrestamoDto);
  }

  @Get()
  findAll() {
    return this.prestamosService.findAll();
  }

  // Endpoint para que el bibliotecario registre una devolución
  @Patch(':id/devolucion')
  devolver(@Param('id') id: string) {
    return this.prestamosService.devolver(+id);
  }
}