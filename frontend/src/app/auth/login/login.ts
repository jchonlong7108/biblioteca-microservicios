import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms'; // <-- Necesario para los formularios
import { Auth } from '../auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule], // <-- Importar aquí
  templateUrl: './login.html'
})
export class Login {
  email = '';
  password = '';
  errorMessage = '';
  
  private authService = inject(Auth);

  onLogin() {
    this.authService.login(this.email, this.password).subscribe({
      error: () => this.errorMessage = 'Correo o contraseña incorrectos'
    });
  }
}