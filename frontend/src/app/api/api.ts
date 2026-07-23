import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class Api {
  private http = inject(HttpClient);
  
  // Microservicio Usuarios (Puerto 3001)
  getUsuarios() { return this.http.get<any[]>('http://localhost:3001/usuarios'); }
  createUsuario(data: any) { return this.http.post('http://localhost:3001/usuarios', data); }
  updateUsuario(id: number, data: any) { return this.http.patch(`http://localhost:3001/usuarios/${id}`, data); }
  deleteUsuario(id: number) { return this.http.delete(`http://localhost:3001/usuarios/${id}`); }

  // Microservicio Libros (Puerto 3002)
  getLibros() { return this.http.get<any[]>('http://localhost:3002/libros'); }
  createLibro(data: any) { return this.http.post('http://localhost:3002/libros', data); }
  updateLibro(id: number, data: any) { return this.http.patch(`http://localhost:3002/libros/${id}`, data); }
  deleteLibro(id: number) { return this.http.delete(`http://localhost:3002/libros/${id}`); }

  // Microservicio Préstamos (Puerto 3003)
  getPrestamos() { return this.http.get<any[]>('http://localhost:3003/prestamos'); }
  createPrestamo(data: any) { return this.http.post('http://localhost:3003/prestamos', data); }
  devolverPrestamo(id: number) { return this.http.patch(`http://localhost:3003/prestamos/${id}/devolucion`, {}); }
}