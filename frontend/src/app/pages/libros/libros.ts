import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Api } from '../../api/api';
import { Auth} from '../../auth/auth';

@Component({
  selector: 'app-libros',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './libros.html'
})
export class Libros implements OnInit {
  api = inject(Api);
  auth = inject(Auth);
  cdr = inject(ChangeDetectorRef);
  
  libros: any[] = [];
  rolUsuario = this.auth.getRol();
  editandoId: number | null = null;
  
  nuevoLibro = { titulo: '', autor: '', isbn: '', stock_total: 1, stock_disponible: 1 };

  ngOnInit() { this.cargarLibros(); }

  cargarLibros() {
    this.api.getLibros().subscribe(res => {
      this.libros = res;
      this.cdr.detectChanges();
    });
  }

  seleccionar(libro: any) {
    this.editandoId = libro.id;
    this.nuevoLibro = { ...libro };
  }

  guardar() {
    if (this.editandoId) {
      this.api.updateLibro(this.editandoId, this.nuevoLibro).subscribe(() => {
        this.cancelarEdicion();
        this.cargarLibros();
      });
    } else {
      this.nuevoLibro.stock_disponible = this.nuevoLibro.stock_total;
      this.api.createLibro(this.nuevoLibro).subscribe(() => {
        this.cancelarEdicion();
        this.cargarLibros();
      });
    }
  }

  eliminar(id: number) {
    if (confirm('¿Seguro que deseas eliminar este libro?')) {
      this.api.deleteLibro(id).subscribe(() => this.cargarLibros());
    }
  }

  cancelarEdicion() {
    this.editandoId = null;
    this.nuevoLibro = { titulo: '', autor: '', isbn: '', stock_total: 1, stock_disponible: 1 };
  }
}