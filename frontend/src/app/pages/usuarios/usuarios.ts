import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Api } from '../../api/api';
import { Auth} from '../../auth/auth';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './usuarios.html'
})
export class Usuarios implements OnInit {
  api = inject(Api);
  auth = inject(Auth);
  cdr = inject(ChangeDetectorRef);
  
  usuarios: any[] = [];
  rolUsuario = this.auth.getRol();
  editandoId: number | null = null;
  
  nuevoUsuario = { nombre: '', email: '', password_hash: '', rol: 'CLIENTE' };

  ngOnInit() { this.cargarUsuarios(); }

  cargarUsuarios() {
    this.api.getUsuarios().subscribe(res => {
      if (this.rolUsuario === 'ADMIN') {
        this.usuarios = res;
      } else {
        this.usuarios = res.filter(u => u.rol === 'CLIENTE');
      }
      this.cdr.detectChanges();
    });
  }

  seleccionar(user: any) {
    this.editandoId = user.id;
    this.nuevoUsuario = { ...user };
  }

  guardar() {
    // Si el rol es CLIENTE, nos aseguramos de que no envíe ninguna contraseña
    if (this.nuevoUsuario.rol === 'CLIENTE') {
      this.nuevoUsuario.password_hash = '';
    }

    if (this.editandoId) {
      this.api.updateUsuario(this.editandoId, this.nuevoUsuario).subscribe(() => {
        this.cancelarEdicion();
        this.cargarUsuarios();
      });
    } else {
      this.api.createUsuario(this.nuevoUsuario).subscribe(() => {
        this.cancelarEdicion();
        this.cargarUsuarios();
      });
    }
  }

  eliminar(id: number) {
    if (confirm('¿Seguro que deseas eliminar este usuario?')) {
      this.api.deleteUsuario(id).subscribe(() => this.cargarUsuarios());
    }
  }

  cancelarEdicion() {
    this.editandoId = null;
    this.nuevoUsuario = { nombre: '', email: '', password_hash: '', rol: 'CLIENTE' };
  }
}