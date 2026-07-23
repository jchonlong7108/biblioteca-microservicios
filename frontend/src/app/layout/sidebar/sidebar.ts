import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Auth } from '../../auth/auth';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterModule], // <-- IMPORTANTE
  templateUrl: './sidebar.html'
})
export class Sidebar {
  private authService = inject(Auth);
  rolUsuario = this.authService.getRol(); 

  onLogout() {
    this.authService.logout();
  }
}