import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Api } from '../../api/api';

@Component({
  selector: 'app-prestamos',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './prestamos.html'
})
export class Prestamos implements OnInit {
  api = inject(Api);
  cdr = inject(ChangeDetectorRef);
  
  prestamos: any[] = [];
  todosLosUsuarios: any[] = []; // Guardamos todos para buscar nombres en la tabla
  usuariosClientes: any[] = []; // Solo clientes para el desplegable del formulario
  todosLosLibros: any[] = []; 
  librosDisponibles: any[] = []; 
  
  nuevoPrestamo = { id_usuario_cliente: '', id_libro: '' };

  ngOnInit() { this.cargarDatos(); }

  cargarDatos() {
    this.api.getPrestamos().subscribe(res => { 
      this.prestamos = res; 
      this.cdr.detectChanges(); 
    });

    this.api.getUsuarios().subscribe(res => { 
      this.todosLosUsuarios = res;
      // Filtramos exclusivamente los usuarios con rol CLIENTE para la lista de selección
      this.usuariosClientes = res.filter(u => u.rol === 'CLIENTE'); 
      this.cdr.detectChanges(); 
    });

    this.api.getLibros().subscribe(res => { 
      this.todosLosLibros = res;
      this.librosDisponibles = res.filter(l => l.stock_disponible > 0);
      this.cdr.detectChanges();
    });
  }

  getNombreCliente(id: number) {
    const u = this.todosLosUsuarios.find(x => x.id === id);
    return u ? u.nombre : id;
  }

  getTituloLibro(id: number) {
    const l = this.todosLosLibros.find(x => x.id === id);
    return l ? l.titulo : id;
  }

  crear() {
    if (!this.nuevoPrestamo.id_usuario_cliente || !this.nuevoPrestamo.id_libro) return;
    this.api.createPrestamo({
      id_usuario_cliente: Number(this.nuevoPrestamo.id_usuario_cliente),
      id_libro: Number(this.nuevoPrestamo.id_libro)
    }).subscribe({
      next: () => {
        this.cargarDatos();
        this.nuevoPrestamo = { id_usuario_cliente: '', id_libro: '' };
      }
    });
  }

  devolver(id: number) {
    this.api.devolverPrestamo(id).subscribe(() => this.cargarDatos());
  }
}