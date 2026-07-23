import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { LibrosService } from './libros.service';
import { Libro } from './entities/libro.entity';

@Controller('libros')
export class LibrosController {
  constructor(private readonly librosService: LibrosService) {}

  @Post()
  create(@Body() libroData: Partial<Libro>) {
    return this.librosService.create(libroData);
  }

  @Get()
  findAll() {
    return this.librosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.librosService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateData: Partial<Libro>) {
    return this.librosService.update(+id, updateData);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.librosService.remove(+id);
  }

  @Patch(':id/restar-stock')
  restarStock(@Param('id') id: string) {
    return this.librosService.restarStock(+id);
  }

  @Patch(':id/sumar-stock')
  sumarStock(@Param('id') id: string) {
    return this.librosService.sumarStock(+id);
  }
}