import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Auth {
  private http = inject(HttpClient);
  private router = inject(Router);

  login(email: string, password_hash: string) {
    // Consultamos al microservicio de Usuarios (Puerto 3001)
    return this.http.get<any[]>('http://localhost:3001/usuarios').pipe(
      tap(usuarios => {
        const user = usuarios.find(u => u.email === email && u.password_hash === password_hash);
        if (user) {
          // Guardamos los datos del usuario en el navegador
          localStorage.setItem('user', JSON.stringify(user));
          this.router.navigate(['/dashboard']);
        } else {
          throw new Error('Credenciales incorrectas');
        }
      })
    );
  }

  logout() {
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }

  getRol(): string | null {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user).rol : null;
  }

  isLoggedIn(): boolean {
    return localStorage.getItem('user') !== null;
  }
}